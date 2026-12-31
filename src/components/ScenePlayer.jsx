import { Component, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useReducedMotion } from 'motion/react';
import { Stage, useCamera } from './Stage.jsx';
import { PendingCaption, VerseCaption } from './Captions.jsx';
import { Chronicle } from './Chronicle.jsx';
import { Icon, SourceBadge } from './Ornaments.jsx';
import { Toast, useToast } from './Toast.jsx';
import { BridgeCard } from './Bridge.jsx';
import { GUIDE_CLOSED } from './GuideBar.jsx';
import { cameraAt, chapterByNumber, chapterScenes, nextNodeId, nextScene, nodeById, prevScene, sceneById, verseArabic } from '../lib/story.js';
import { captionHoldMs } from '../lib/pacing.js';
import { ambience } from '../lib/audio.js';
import { getState, lightNode, markSeen, setLast, setPref, useStore } from '../lib/store.js';
import { closeGuide, nextHref, skipStep, stepCopy, stepHref, stopAfter } from '../lib/journey.js';
import { IS_WEB } from '../lib/pwa.js';
import { inMode, useMode } from '../lib/words.js';
import { unitForChapter, unitStatus } from '../lib/pyramid.js';
import { lessonAfter, lessonKey, watchForAt } from '../lib/lessons.js';
import { track } from '../lib/usage.js';
import { go } from '../lib/router.js';
import { roman } from '../lib/geo.js';
import { useTitle } from '../lib/title.js';
import { lazyPage } from '../lib/lazyPage.js';

// WebGL scenes load their renderer (Three.js) only when one is played.
const GLStage = lazyPage(() => import('../gl/GLStage.jsx'));

// Can this device draw the 3D scenes at all? Asked once. Without it (an old phone, some in-app browsers, a machine
// with its graphics turned off) the scene is still told: its words, verses and buttons over its own colours.
let draws3d;
function canDraw3d() {
  if (draws3d === undefined) {
    try {
      const c = document.createElement('canvas');
      draws3d = !!(c.getContext('webgl2') || c.getContext('webgl'));
    } catch {
      draws3d = false;
    }
  }
  return draws3d;
}

/** A 3D stage that fails while drawing falls back to the flat one, so the story goes on instead of an error page. */
class StageGuard extends Component {
  state = { failed: null };
  static getDerivedStateFromError(error) {
    return { failed: error || new Error('stage') };
  }
  componentDidCatch(error) {
    console.error('[amanah] the 3D stage failed; telling the scene in words', error);
  }
  render() {
    const { failed } = this.state;
    if (!failed) return this.props.children;
    // a renderer file that could not be downloaded (offline) is the page's to explain, not a drawing failure
    if (navigator.onLine === false || /dynamically imported|Failed to fetch|Importing a module|ChunkLoad/i.test(String(failed?.message))) throw failed;
    return this.props.fallback;
  }
}

/** The scene without its pictures: its own haze, and one quiet line saying why. */
function FlatStage({ scene }) {
  const tint = scene.world?.fog || scene.base || '#1a1630';
  return (
    <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 50% 35%, ${tint} 0%, #05060d 78%)` }}>
      <p className="absolute inset-x-0 top-20 mx-auto max-w-[30rem] px-6 text-center font-body text-[1rem] italic text-ivory/60">
        This device can&apos;t draw the moving pictures, so the story is told in words.
      </p>
    </div>
  );
}

const EASE = { inOut: [0.45, 0, 0.25, 1], out: [0.15, 0.6, 0.3, 1], in: [0.6, 0, 0.9, 0.5], linear: 'linear' };
const TITLE_MS = 2800;
const WATCH_MS = 6500; // long enough to read the question to watch for
const PENDING_MS = 6000; // a verse moment still waiting for its text holds only this long, not the verse's reading time

export default function ScenePlayer({ id, beat, still = false, moment, back, until }) {
  const scene = sceneById[id];
  useTitle(scene ? scene.title : 'Scene not found');
  if (!scene) {
    return (
      <div className="parchment-night grid h-full place-items-center p-6 text-center">
        <div>
          <h1 className="font-display text-[1.5rem] font-semibold text-gold-hi">That scene does not exist</h1>
          <p className="mt-2 font-body text-lg text-ivory/80">No scene is called “{id}”. Your progress is safe.</p>
          <button type="button" className="btn-gold mt-6" onClick={() => go('/story')} autoFocus>
            Open your journey
          </button>
        </div>
      </div>
    );
  }
  const start = Math.min(scene.beats.length - 1, Math.max(0, parseInt(beat, 10) || 0));
  return <Player scene={scene} start={start} still={still} moment={moment} back={back} until={until} />;
}

/*
 * Player state machine
 *   playing ──beat timer──▶ next beat … last beat ──▶ ended (rest on final frame, Continue offered)
 *   playing ◀──Play/Pause──▶ paused        (timer frozen; ambient motion keeps breathing)
 *   any ──Next──▶ next beat (skip) · on ended ──Next──▶ next scene or map interlude
 *   any ──Prev──▶ previous beat · at beat 0 ──▶ previous scene
 *   reading the full ayat (or the help sheet) freezes the timer without changing play state.
 */
/*
 * `still` (#/scene/<id>?beat=n&still) holds one moment for review: paused, no title card, the camera
 * already where that beat ends; `moment` (&t=0–1) holds a WebGL scene's walks and moves part way through.
 */
function Player({ scene, start = 0, still = false, moment, back, until }) {
  const state = useStore();
  const prefs = state.prefs;
  const reduced = useReducedMotion();
  const cam = useCamera();
  const [beat, setBeat] = useState(start);
  const [playing, setPlaying] = useState(!still);
  const [ended, setEnded] = useState(false);
  const [titleCard, setTitleCard] = useState(!still);
  // the page between stories opens a chapter's first scene (not a still, not a scene entered part way)
  const [bridge, setBridge] = useState(() => !still && start === 0 && !!chapterByNumber[scene.chapter]?.bridge && chapterScenes(scene.chapter)[0]?.id === scene.id);
  const [ayahOpen, setAyahOpen] = useState(false);
  const [help, setHelp] = useState(false);
  const [dock, setDock] = useState(0); // how far up the screen the chronicle reaches
  const [crowded, setCrowded] = useState(false); // a long verse on a small phone: the chronicle folds away for that moment
  const onCrowded = useCallback(() => setCrowded(true), []);
  useEffect(() => setCrowded(false), [beat, scene.id]);
  // On a phone held upright the chronicle sits just above the transport; when the transport grows (the guide's stop,
  // the end-of-scene buttons) the chronicle rises with it instead of being covered.
  const transport = useRef(null);
  const [lift, setLift] = useState(84);
  useEffect(() => {
    const el = transport.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(() => setLift(Math.max(84, Math.round(el.offsetHeight) + 2))); // its own padding already leaves a gap
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const [toast, showToast] = useToast();
  const swipe = useRef(null);
  const wheelAt = useRef(0);
  // the counts: a scene that starts, one that ends, one left before its end (never on a still)
  const countedEnd = useRef(false);
  const beatRef = useRef(start);
  beatRef.current = beat;

  const beats = scene.beats;
  const last = beats.length - 1;
  const b = beats[beat];
  const chapter = chapterByNumber[scene.chapter];
  // Where this scene stands in its chapter ("Scene 3 of 19"). The global order stays the scene's own number in the
  // data and in reports, but a reader counts within the chapter they are watching.
  const inChapter = chapterScenes(scene.chapter);
  const place = { n: inChapter.findIndex((s) => s.id === scene.id) + 1, of: inChapter.length };
  const next = nextScene(scene.id);
  // while this scene plays, the next WebGL scene paints its opening cards in the background
  useEffect(() => {
    if (still || next?.renderer !== 'gl' || !canDraw3d()) return undefined;
    const t = setTimeout(() => import('../gl/GLStage.jsx').then((m) => m.prepaint(next)), 5000);
    return () => clearTimeout(t);
  }, [next, still]);
  const prev = prevScene(scene.id);
  // a part that has a lesson opens with the question to watch for (on the bridge page for a chapter's first part)
  const watchFor = still || start !== 0 ? null : watchForAt(scene);
  const learned = useStore((s) => s.learned);

  const durations = useMemo(
    () =>
      beats.map((bt) => {
        const ms = Math.max(bt.dur ?? 6000, captionHoldMs({ en: bt.verse?.en || '', ar: bt.verse ? verseArabic(bt.verse) : '', say: bt.say || '' }));
        return bt.pendingVerse && !bt.verse ? Math.min(ms, PENDING_MS) : ms;
      }),
    [beats],
  );

  useEffect(() => {
    const c0 = cameraAt(scene, still ? start + 1 : start);
    cam.x.set(c0.x);
    cam.y.set(c0.y);
    cam.z.set(c0.z);
    cam.r.set(c0.r);
    if (!back) setLast(scene.id, scene.title); // a scene replayed from a lesson is not where the reader left the story
    lightNode(scene.node);
    if (bridge) return undefined;
    const t = setTimeout(() => setTitleCard(false), watchFor ? WATCH_MS : TITLE_MS);
    return () => clearTimeout(t);
  }, [scene, cam, start, still, bridge, watchFor]);

  // The counts: a scene that starts (never a still, which is a review, not a watching).
  useEffect(() => {
    if (still) return undefined;
    track('scene.start', scene.id);
    return () => {
      // leaving before the end: the moment the reader stopped at
      if (!countedEnd.current) track('scene.leave', scene.id, beatRef.current);
    };
  }, [scene.id, still]);

  // Camera: each beat glides (or cuts) to its framing; skipping ahead interrupts and re-aims.
  useEffect(() => {
    const c = b.cam;
    if (!c) return undefined;
    const opts = c.cut || reduced || still ? { duration: 0 } : { duration: (c.dur ?? durations[beat]) / 1000, ease: EASE[c.ease || 'inOut'] };
    const runs = ['x', 'y', 'z', 'r'].filter((k) => c[k] !== undefined).map((k) => animate(cam[k], c[k], opts));
    return () => runs.forEach((r) => r.stop());
  }, [b, beat, cam, durations, reduced, still]);

  // Sound cues: "sfx": "thunder" | ["a", { "name": "b", "at": 900 }]; "sfxAt" delays plain names.
  useEffect(() => {
    ambience.setBeds(b.ambient ?? scene.ambient ?? []);
    const timers = [].concat(b.sfx || []).map((s) => {
      const name = typeof s === 'string' ? s : s.name;
      const at = typeof s === 'string' ? (b.sfxAt ?? 0) : (s.at ?? 0);
      return setTimeout(() => ambience.sfx(name), at);
    });
    return () => timers.forEach(clearTimeout);
  }, [b, scene]);

  useEffect(() => {
    const onVis = () => document.hidden && setPlaying(false);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  const finish = useCallback(() => {
    setEnded(true);
    markSeen(scene.id);
    if (!countedEnd.current) {
      countedEnd.current = true;
      track('scene.end', scene.id);
    }
  }, [scene.id]);

  const onBeatTimer = useCallback(() => {
    if (beat < last) setBeat(beat + 1);
    else finish();
  }, [beat, last, finish]);

  // Where the story goes on from here, when it is not playing for a lesson, a unit or a path. The last scene of
  // the chronicle leads to the closing page, not back to the map.
  const onward = useMemo(() => {
    const crossesNode = !next || next.node !== scene.node;
    return !next ? '/end' : scene.then === 'map' ? `/map?from=${scene.node}&arrive=${crossesNode && next ? next.node : nextNodeId(scene.node)}` : `/scene/${next.id}`;
  }, [scene, next]);
  // The end of a part with a lesson not yet taken: the lesson is offered beside the way on, never forced. The reader
  // chooses; an unread lesson waits on Progress.
  const lessonPart = back ? null : lessonAfter(scene);
  const lessonWaiting = lessonPart !== null && !learned[lessonKey(scene.chapter, lessonPart)];

  // The guide's stop (src/lib/journey.js): for a reader following the guide, where it goes once this scene has
  // played, when that is not simply the story's next scene (the part's lesson, a place, a pyramid lesson). It takes
  // the place of the usual buttons; closing the guide here brings them back.
  const stop = ended && !back && !still ? stopAfter(state, scene.id, next?.id) : null;
  const stopCopy = stop && stepCopy(stop, state, (t) => inMode(t, state.prefs.mode));
  const followGuide = useCallback(() => {
    if (!stop) return;
    markSeen(scene.id);
    go(stepHref(stop, getState()));
  }, [stop, scene.id]);
  const skipGuideStep = useCallback(() => {
    if (!stop) return;
    markSeen(scene.id);
    skipStep(stop);
    go(nextHref(getState()));
  }, [stop, scene.id]);

  const continueOn = useCallback(() => {
    markSeen(scene.id);
    // played from a lesson or a pyramid unit: go back there, at once or (with ?until=<scene>) once that
    // scene has played, carrying the way back along through the scenes between
    if (back) {
      if (!until || scene.id === until || !next) return go(back);
      return go(`/scene/${next.id}?back=${encodeURIComponent(back)}&until=${until}`);
    }
    go(onward);
  }, [scene, next, back, until, onward]);

  // The lesson, which then continues to where the story goes on.
  const takeLesson = useCallback(() => {
    markSeen(scene.id);
    go(`/lesson/${scene.chapter}/${lessonPart}?then=${encodeURIComponent(onward)}`);
  }, [scene, lessonPart, onward]);

  // A part's last scene flows straight into the map ("the camera pulls back into the campaign map")
  // when the viewer is watching hands-free; in manual mode the Continue button waits for them. When a lesson is
  // waiting it waits too: the reader chooses between the lesson and the map.
  useEffect(() => {
    if (!ended || scene.then !== 'map' || !prefs.auto || lessonWaiting || stop) return undefined;
    const t = setTimeout(continueOn, 700);
    return () => clearTimeout(t);
  }, [ended, scene.then, prefs.auto, lessonWaiting, stop, continueOn]);

  // A tap, a swipe or → at the end of a part never skips past the lesson on offer: it says the choice is on screen.
  // The Continue buttons themselves still go on. Following the guide, it takes the guide's next step: nothing is
  // passed by, and that step is what the reader has been moving towards.
  const goNext = useCallback(() => {
    if (ended && stop) followGuide();
    else if (ended && lessonWaiting) showToast('A short lesson is waiting: take it, or choose to go on.');
    else if (ended) continueOn();
    else if (beat < last) setBeat(beat + 1);
    else finish();
  }, [ended, stop, followGuide, lessonWaiting, beat, last, continueOn, finish, showToast]);

  const goPrev = useCallback(() => {
    if (ended) setEnded(false);
    if (beat > 0) setBeat(beat - 1);
    else if (prev) go(`/scene/${prev.id}`);
  }, [ended, beat, prev]);

  const toggleSound = useCallback(() => {
    const on = !prefs.sound;
    setPref('sound', on);
    ambience.setEnabled(on);
    showToast(on ? 'Ambient sound on: wind, fire and water. No music.' : 'Sound off');
  }, [prefs.sound, showToast]);

  const toggleAuto = useCallback(() => {
    setPref('auto', !prefs.auto);
    showToast(prefs.auto ? 'Manual: tap or press → for each moment' : 'Auto-advance on');
  }, [prefs.auto, showToast]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const onButton = e.target.closest?.('button, a, [role="button"]');
      if (help && e.key !== '?') {
        if (e.key === 'Escape') setHelp(false);
        return;
      }
      switch (e.key) {
        case 'ArrowRight':
          e.preventDefault();
          goNext();
          break;
        case ' ':
        case 'Enter':
          if (onButton) return;
          e.preventDefault();
          goNext();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          goPrev();
          break;
        case 'p':
        case 'P':
        case 'k':
        case 'K':
          setPlaying((p) => !p);
          break;
        case 'a':
        case 'A':
          if (!prefs.chronicle) setPref('chronicle', true);
          setAyahOpen((o) => !o);
          break;
        case 's':
        case 'S':
          toggleSound();
          break;
        case 'm':
        case 'M':
          go('/map');
          break;
        case 'Escape':
          // the way out leads back along the line: to the page that opened the scene, or the journey
          if (ayahOpen) setAyahOpen(false);
          else go(back || '/story');
          break;
        case '?':
          setHelp((h) => !h);
          break;
        default:
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goNext, goPrev, help, ayahOpen, prefs.chronicle, toggleSound, back]);

  const { mode } = useMode();
  const lines = useMemo(() => beats.slice(0, beat + 1).filter((bt) => bt.say).map((bt) => inMode(bt.say, mode)), [beats, beat, mode]);
  const frozen = !playing || ayahOpen || help || bridge;
  const relatedUnit = !back && (!next || next.chapter !== scene.chapter) ? unitForChapter(scene.chapter) : null;
  const related = relatedUnit && unitStatus(relatedUnit.id) === 'ready' ? relatedUnit : null; // only units with a lesson path yet
  // where the top-left button and Escape lead: back to the page that opened the scene, else the journey
  const out = !back
    ? { to: '/story', label: 'Journey', name: 'Your journey' }
    : back.startsWith('/path')
      ? { to: back, label: 'Path', name: 'Back to the path' }
      : back === '/abodes'
        ? { to: back, label: 'Two abodes', name: 'Back to the two abodes' }
        : { to: back, label: 'Lesson', name: 'Back to the lesson' };
  const nextLabel = back ? (until && scene.id !== until && next ? `Next: ${next.title}` : back.startsWith('/path') ? 'Back to the path' : back === '/abodes' ? 'Back to the two abodes' : 'Back to the lesson') : !next ? 'The end of the chronicle' : scene.then === 'map' ? `To the map: ${nodeById[next && next.node !== scene.node ? next.node : nextNodeId(scene.node)]?.title ?? 'onward'}` : `Next: ${next.title}`;

  return (
    <div className="relative h-full w-full select-none overflow-hidden bg-night">
      {scene.renderer === 'gl' && !canDraw3d() ? (
        <FlatStage scene={scene} />
      ) : scene.renderer === 'gl' ? (
        <StageGuard key={scene.id} fallback={<FlatStage scene={scene} />}>
          {/* while the 3D renderer loads, the scene's own haze rather than the black behind it */}
          <Suspense fallback={<div className="absolute inset-0" style={{ background: scene.world?.fog || scene.base || '#07060a' }} />}>
            <GLStage scene={scene} beat={beat} start={start} still={still} moment={moment === undefined ? 1 : Number(moment)} reduced={reduced} durations={durations} />
          </Suspense>
        </StageGuard>
      ) : (
        <Stage scene={scene} beat={beat} cam={cam} reduced={reduced} />
      )}

      {/* Tap / swipe / wheel surface: the whole picture is a "next" button, with visible buttons as the alternative. */}
      <div
        className="absolute inset-0 z-10 cursor-pointer touch-pan-y touch-pinch-zoom select-none"
        onPointerDown={(e) => (swipe.current = { x: e.clientX, y: e.clientY })}
        onPointerUp={(e) => {
          const s = swipe.current;
          swipe.current = null;
          if (!s) return;
          const dx = e.clientX - s.x;
          if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(e.clientY - s.y)) (dx < 0 ? goNext : goPrev)();
          else if (Math.abs(dx) < 8 && Math.abs(e.clientY - s.y) < 8) goNext();
        }}
        onWheel={(e) => {
          const now = performance.now();
          if (Math.abs(e.deltaY) < 40 || now - wheelAt.current < 1100) return;
          wheelAt.current = now;
          (e.deltaY > 0 ? goNext : goPrev)();
        }}
        aria-hidden="true"
      />

      <AnimatePresence>{bridge && <BridgeCard chapter={chapter} watchFor={watchFor} onBegin={() => setBridge(false)} />}</AnimatePresence>

      <AnimatePresence>
        {titleCard && !bridge && (
          <motion.div key="title" className="pointer-events-none absolute inset-0 z-20 grid place-items-center px-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 1.1 } }}>
            <div className="text-center" style={{ textShadow: '0 2px 24px rgb(0 0 0 / .9)' }}>
              <p className="font-body text-[1.05rem] italic leading-snug text-gold/90">
                Chapter {roman(chapter?.number || 1)}, {chapter?.title}
              </p>
              <p className="font-body text-[1.05rem] font-semibold leading-snug text-gold-hi">
                Scene {place.n} of {place.of}
              </p>
              <h1 className="font-display text-[clamp(20px,2.7vw,36px)] leading-tight text-ivory">{scene.title}</h1>
              <div className="mt-4 flex justify-center">
                <SourceBadge source={scene.source} />
              </div>
              {scene.source === 'tradition' && <p className="mt-2 font-body text-[1rem] italic text-ivory/80">Based on hadith and classical narrations, not the Quran.</p>}
              {watchFor && (
                <p className="mx-auto mt-5 max-w-[46ch] font-body text-[1.1rem] leading-snug text-ivory">
                  <span className="mr-1.5 font-semibold italic text-gold-hi">Watch for:</span>
                  {inMode(watchFor, mode)}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">{!titleCard && b.verse && <VerseCaption key={`${scene.id}-${beat}`} verse={b.verse} tone={scene.captions} dock={dock} pen={!!scene.pen} onCrowded={onCrowded} />}</AnimatePresence>
      <AnimatePresence mode="wait">{!titleCard && !b.verse && b.pendingVerse && <PendingCaption key={`${scene.id}-${beat}`} pending={b.pendingVerse} dock={dock} />}</AnimatePresence>

      {!(titleCard && !bridge) && <h1 className="sr-only">{scene.title}</h1>}

      {/* Top bar. The shade behind it keeps the scene's number and the buttons readable over a bright sky. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[calc(6rem+env(safe-area-inset-top))] bg-gradient-to-b from-black/70 via-black/45 to-transparent short:h-16" />
      <div className="pointer-events-none absolute left-[env(safe-area-inset-left)] right-[env(safe-area-inset-right)] top-[env(safe-area-inset-top)] z-30 flex items-start justify-between gap-3 p-3 sm:p-5 short:p-2">
        <div className="pointer-events-auto flex items-center gap-3">
          <button type="button" className="hud-btn" onClick={() => go(out.to)} aria-label={`${out.name} (Esc)`}>
            <Icon name={back ? 'back' : 'book'} className="h-4 w-4" />
            <span className="hidden sm:inline">{out.label}</span>
          </button>
          <div className="hidden leading-tight sm:block short:!hidden" style={{ textShadow: '0 1px 8px #000' }}>
            <div className="font-body text-[0.95rem] italic text-gold/85">
              Chapter {roman(chapter?.number || 1)}, {chapter?.title}
            </div>
            <div className="font-display text-[0.86rem] text-ivory">
              <span className="text-ivory/60">Scene {place.n} of {place.of}:</span> {scene.title}
            </div>
          </div>
          <div className="font-body text-[1rem] font-semibold tabular-nums text-ivory/85 sm:hidden" style={{ textShadow: '0 1px 8px #000' }}>
            {place.n} of {place.of}
          </div>
        </div>
        <div className="pointer-events-auto flex items-center gap-2">
          <button type="button" className="hud-btn icon" aria-pressed={prefs.auto} onClick={toggleAuto} aria-label={prefs.auto ? 'Auto-advance is on' : 'Auto-advance is off'} title="Auto-advance">
            <Icon name="auto" className="h-[18px] w-[18px]" />
          </button>
          {/* The name stays "Sound" (pressed or not), so a voice command that reads the button still finds it. */}
          <button type="button" className="hud-btn icon sm:w-auto sm:px-4" aria-pressed={!!prefs.sound} onClick={toggleSound} aria-label="Sound" aria-keyshortcuts="S" title="Ambient sound (S)">
            <Icon name={prefs.sound ? 'soundOn' : 'soundOff'} className="h-[18px] w-[18px]" />
            <span className="hidden sm:inline" aria-hidden="true">
              {prefs.sound ? 'Sound on' : 'Sound off'}
            </span>
          </button>
          <button type="button" className="hud-btn icon hidden sm:inline-flex" onClick={() => setHelp(true)} aria-label="Keyboard shortcuts (?)">
            <Icon name="help" className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>

      <Chronicle scene={scene} hidden={titleCard || bridge} lines={ended ? lines : lines.slice(-1)} open={prefs.chronicle && !crowded} onToggle={() => (crowded ? setCrowded(false) : setPref('chronicle', !prefs.chronicle))} ayahOpen={ayahOpen} onAyah={() => setAyahOpen((o) => !o)} onTop={setDock} lift={lift} />

      {/* Transport */}
      <div ref={transport} className="pointer-events-none absolute bottom-0 right-[env(safe-area-inset-right)] z-30 flex w-full flex-col items-stretch gap-2 p-3 max-sm:pb-[max(12px,env(safe-area-inset-bottom))] sm:w-auto sm:items-end sm:p-6 short:max-w-[46vw] short:p-2">
        <AnimatePresence>
          {stop && (
            <motion.section
              key="guide"
              aria-label="Your guide"
              className="pointer-events-auto flex flex-col items-end gap-1 self-end rounded-2xl border border-gold/25 bg-black/55 p-3 text-right backdrop-blur-md sm:max-w-[380px]"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <p className="font-body text-[0.98rem] italic leading-snug text-gold/85">Next in your guide: {stopCopy.title}</p>
              <button type="button" className="btn-gold" onClick={followGuide} autoFocus data-tap="primary">
                <Icon name={stop.kind === 'lesson' ? 'book' : 'next'} className="h-4 w-4" />
                <span className="max-w-[62vw] whitespace-normal text-left leading-tight sm:max-w-[300px]">{stopCopy.action}</span>
              </button>
              <div className="-mr-2 flex flex-wrap justify-end">
                <button type="button" className="inline-flex min-h-[44px] items-center rounded-full px-3 font-body text-[1rem] text-ivory/70 hover:bg-ivory/5 hover:text-ivory" onClick={skipGuideStep}>
                  Skip this step
                </button>
                <button
                  type="button"
                  className="inline-flex min-h-[44px] items-center rounded-full px-3 font-body text-[1rem] text-ivory/70 hover:bg-ivory/5 hover:text-ivory"
                  onClick={() => {
                    closeGuide();
                    showToast(GUIDE_CLOSED);
                  }}
                >
                  Close the guide
                </button>
              </div>
            </motion.section>
          )}
          {ended && !stop && lessonWaiting && (
            <motion.button key="lesson" type="button" className="btn-gold pointer-events-auto self-end" onClick={takeLesson} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} autoFocus>
              <Icon name="book" className="h-4 w-4" />
              <span className="max-w-[62vw] truncate sm:max-w-[340px]">Take the short lesson</span>
            </motion.button>
          )}
          {ended && !stop && (
            <motion.button key="continue" type="button" className={`${lessonWaiting ? 'hud-btn' : 'btn-gold'} pointer-events-auto self-end`} onClick={continueOn} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} autoFocus={!lessonWaiting}>
              <span className="max-w-[62vw] whitespace-normal text-left leading-tight sm:max-w-[340px]">{nextLabel}</span>
              <Icon name="next" className="h-4 w-4" />
            </motion.button>
          )}
          {ended && !stop && related && (
            <motion.button key="related" type="button" className="hud-btn pointer-events-auto self-end" onClick={() => go(`/unit/${related.id}`)} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <span className="max-w-[62vw] whitespace-normal text-left leading-tight sm:max-w-[340px]">
                The pyramid: {related.title}, {related.english}
              </span>
            </motion.button>
          )}
        </AnimatePresence>
        <div className="pointer-events-auto flex items-center justify-between gap-1 rounded-full border border-gold/25 bg-black/45 px-2 py-1.5 backdrop-blur-md sm:justify-end sm:gap-3">
          <button type="button" className="hud-btn icon border-transparent bg-transparent" onClick={goPrev} disabled={beat === 0 && !prev} aria-label="Previous moment (←)">
            <Icon name="prev" className="h-4 w-4" />
          </button>
          {/* On a phone, long scenes squeeze their marks to fit instead of pushing the buttons off screen. */}
          <div className="flex min-w-0 flex-1 items-center justify-center gap-1 px-1 sm:flex-none sm:gap-1.5" role="group" aria-label="Moments in this scene">
            {beats.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setBeat(i);
                  setEnded(false);
                }}
                className="group grid h-11 w-6 min-w-[7px] shrink place-items-center" aria-label={`Moment ${i + 1} of ${beats.length}`} aria-current={i === beat ? 'step' : undefined}>
                <span className={`relative block h-1.5 overflow-hidden rounded-full transition-all ${i === beat ? 'w-full bg-gold/30' : i < beat || ended ? 'w-1.5 bg-gold' : 'w-1.5 bg-ivory/30 group-hover:bg-ivory/60'}`}>
                  {i === beat && prefs.auto && !ended && (
                    <span
                      key={`${scene.id}-${beat}`}
                      className="beat-progress absolute inset-0 bg-gold"
                      style={{ animationDuration: `${durations[beat]}ms`, animationPlayState: frozen ? 'paused' : 'running' }}
                      onAnimationEnd={onBeatTimer}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>
          <button type="button" className="hud-btn icon border-transparent bg-transparent" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause (P)' : 'Play (P)'} disabled={!prefs.auto || ended}>
            <Icon name={playing ? 'pause' : 'play'} className="h-4 w-4" />
          </button>
          <button type="button" className={`hud-btn icon border-transparent bg-transparent ${!prefs.auto && !ended ? 'text-gold-hi' : ''}`} onClick={ended ? (stop ? followGuide : continueOn) : goNext} aria-label={ended ? (stop ? stopCopy.action : 'Continue') : 'Next moment (→)'}>
            <Icon name="next" className="h-4 w-4" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {help && (
          <motion.div key="help" className="absolute inset-0 z-50 grid place-items-center bg-black/55 p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setHelp(false)}>
            <div className="parchment ruled cartouche w-[min(92vw,420px)] p-6" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Keyboard shortcuts">
              <h2 className="font-display text-lg font-semibold text-ink">Moving through the story</h2>
              <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 font-body text-[1.05rem] text-ink">
                {[
                  ['→, Space, click', 'next moment'],
                  ['←', 'previous moment'],
                  ['P', 'pause or play'],
                  ['A', mode === 'curious' ? 'read the full verses' : 'read the full ayat'],
                  ['S', 'ambient sound'],
                  ['M', 'the map of time'],
                  ['Esc', back ? out.name.replace('Back to', 'back to') : 'your journey'],
                  ['Swipe', 'next or previous (touch)'],
                ].map(([k, v]) => (
                  <div key={k} className="contents">
                    <dt className="font-body text-[0.98rem] font-semibold leading-7 text-ink-soft">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <button type="button" className="btn-ink mt-5" onClick={() => setHelp(false)}>
                Close
              </button>
              <button
                type="button"
                className="mt-3 block min-h-[44px] font-body text-[1rem] text-ink-soft underline decoration-[#8a6a4e] underline-offset-4"
                onClick={() => {
                  setHelp(false);
                  go('/guide');
                }}
              >
                How Amanah works
              </button>
              {IS_WEB && (
                <button
                  type="button"
                  className="mt-1 block min-h-[44px] font-body text-[1rem] text-ink-soft underline decoration-[#8a6a4e] underline-offset-4"
                  onClick={() => {
                    setHelp(false);
                    go(`/report?where=${encodeURIComponent(`${chapter?.title || 'Chapter ' + scene.chapter}, scene ${place.n}: ${scene.title}`)}`);
                  }}
                >
                  Report a mistake in this scene
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Toast message={toast} />
    </div>
  );
}
