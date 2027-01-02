import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { ambience } from '../lib/audio.js';
import { HUNDRED, placeAt, source, speaker, visit } from '../lib/hundred.js';
import { picture } from '../lib/hundredPictures.js';
import { go } from '../lib/router.js';
import { setPref, useStore } from '../lib/store.js';
import { useTitle } from '../lib/title.js';
import { Icon } from './Ornaments.jsx';
import './hundred.css';

// each group's places are one file, fetched when one of them is opened
const SCENES = {
  water: () => import('../hundred/scenes/water.js'),
  sea: () => import('../hundred/scenes/sea.js'),
  trees: () => import('../hundred/scenes/trees.js'),
  animals: () => import('../hundred/scenes/animals.js'),
  road: () => import('../hundred/scenes/road.js'),
  sky: () => import('../hundred/scenes/sky.js'),
  home: () => import('../hundred/scenes/home.js'),
  mosque: () => import('../hundred/scenes/mosque.js'),
  work: () => import('../hundred/scenes/work.js'),
  signs: () => import('../hundred/scenes/signs.js'),
};
const paint = () => new Promise((done) => requestAnimationFrame(() => setTimeout(done, 0)));

/** #/hadith/:id: the place a hadith speaks of, all around the reader, with its words on a card. */
export default function HadithPlace({ id }) {
  const k = placeAt(id);
  useEffect(() => {
    if (k < 0) go('/hadith', { replace: true });
  }, [k]);
  return k < 0 ? null : <Around h={HUNDRED[k]} k={k} />;
}

/**
 * The picture fills the screen; a drag, or the arrow keys, turns the reader around in it. The words wait on a card at
 * the foot (a column at the side on a wide screen), and the middle of the view moves clear of the card, so what the
 * hadith is about is never behind it. The card folds away for the whole view. The still of the place stands in until
 * the place is built, and stays where 3D cannot run: the words are always there.
 */
function Around({ h, k }) {
  const calm = !!useReducedMotion();
  const sound = useStore((s) => !!s.prefs.sound);
  const page = useRef(null);
  const canvas = useRef(null);
  const card = useRef(null);
  const words = useRef(null);
  const labels = useRef(null);
  const view = useRef(null);
  const clear = useRef({ top: 0, foot: 1 }); // the part of the screen no card covers
  const [live, setLive] = useState(null); // the hadith whose place is on show
  const [flat, setFlat] = useState(false); // no 3D here: the still stays
  const [marks, setMarks] = useState([]);
  const [turned, setTurned] = useState(false);
  const [folded, setFolded] = useState(false);
  const [whole, setWhole] = useState(false);
  const [long, setLong] = useState(false);
  useTitle(h.title);

  useEffect(() => {
    visit.last = h.id;
  }, [h.id]);

  // ── the picture ──
  useEffect(() => {
    let off = false;
    let v = null;
    const show = () => (document.hidden ? v?.stop() : v?.start());
    import('../hundred/engine.js')
      .then(({ createViewer, Place }) => {
        if (off) return;
        v = createViewer(canvas.current, { calm, onMarks: (list) => settle(list, labels.current, page.current, clear.current) });
        if (!v) return setFlat(true);
        v.Place = Place;
        view.current = v;
        document.addEventListener('visibilitychange', show);
      })
      .catch(() => !off && setFlat(true));
    return () => {
      off = true;
      document.removeEventListener('visibilitychange', show);
      v?.close();
      view.current = null;
      ambience.setBeds([]);
    };
  }, [calm]);

  // the viewer, once it is there (null when this page has been left, or has no 3D)
  const ready = useCallback(async (left) => {
    while (!view.current && !left()) await new Promise((r) => setTimeout(r, 40));
    return view.current;
  }, []);
  useEffect(() => {
    if (flat) return undefined;
    let off = false;
    setWhole(false);
    (async () => {
      const [v, file] = await Promise.all([ready(() => off), SCENES[h.theme]()]);
      await paint();
      if (off || !v) return;
      const place = new v.Place(7);
      file.default[h.scene](place);
      await paint();
      if (off) return;
      v.open(place);
      v.start();
      setMarks(place.marks.map((m) => m.text));
      setLive(h.id);
      ambience.setBeds(place.sound);
      // the next place may be in another file: have it ready
      const next = HUNDRED[k + 1];
      if (next && next.theme !== h.theme) SCENES[next.theme]().catch(() => {});
    })().catch((error) => {
      console.error('[amanah] a place could not be drawn', error);
      if (!off) setFlat(true);
    });
    return () => {
      off = true;
    };
  }, [h, k, flat, ready]);

  // ── the card ── where it stands decides where the middle of the view goes
  const fit = useCallback(() => {
    const p = page.current?.getBoundingClientRect();
    const c = card.current?.getBoundingClientRect();
    if (!p || !c) return;
    const wide = c.width < p.width * 0.6;
    const foot = wide ? 1 : (c.top - p.top) / p.height;
    clear.current = { top: 60 / p.height, foot, left: wide ? (c.right - p.left) / p.width : 0 };
    view.current?.centre(wide ? clear.current.left * 0.8 : 0, wide ? 0 : Math.max(0, 1 - foot - 0.07));
    const w = words.current;
    if (w && !whole) setLong(w.scrollHeight > w.clientHeight + 4);
  }, [whole]);
  useLayoutEffect(() => {
    fit();
    const watch = new ResizeObserver(fit);
    if (card.current) watch.observe(card.current);
    if (page.current) watch.observe(page.current);
    return () => watch.disconnect();
  }, [fit, h.id, folded, live]);

  // ── looking around ──
  const drag = useRef(null);
  const down = (e) => {
    if (drag.current) return;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp };
    e.currentTarget.setPointerCapture?.(e.pointerId);
    view.current?.hold(true);
  };
  const move = (e) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    view.current?.turn(dx, dy, (e.timeStamp - d.t) / 1000);
    drag.current = { id: d.id, x: e.clientX, y: e.clientY, t: e.timeStamp };
    if (Math.abs(dx) + Math.abs(dy) > 2) setTurned(true);
  };
  const up = (e) => {
    if (drag.current?.id !== e.pointerId) return;
    // a finger that stopped before it lifted leaves the view where it is
    if (e.timeStamp - drag.current.t > 90) view.current?.hold(true);
    drag.current = null;
    view.current?.hold(false);
  };
  const keys = (e) => {
    const by = { ArrowLeft: [-42, 0], ArrowRight: [42, 0], ArrowUp: [0, 30], ArrowDown: [0, -30] }[e.key];
    if (!by) return;
    e.preventDefault();
    setTurned(true);
    view.current?.nudge(...by);
  };

  const before = HUNDRED[k - 1];
  const after = HUNDRED[k + 1];
  const open = (to) => go(`/hadith/${to.id}`);
  const shown = live === h.id && !flat;
  const who = speaker(h);

  return (
    <main ref={page} className="place" data-shown={shown || undefined} data-flat={flat || undefined}>
      <canvas ref={canvas} className="place-view" tabIndex={flat ? -1 : 0} role="img" aria-label={`The place in this hadith: ${h.title}. Drag, or use the arrow keys, to look around.`} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={keys} />
      <img key={h.id} className="place-still" src={picture(h)} alt="" />
      <div ref={labels} className="place-marks" aria-hidden="true">
        {shown && marks.map((m, i) => <span key={`${h.id}-${i}`}>{m}</span>)}
      </div>

      <div className="place-top">
        <button type="button" className="hud-btn icon" onClick={() => go('/hadith')} aria-label="All the hadith">
          <Icon name="back" className="h-5 w-5" />
        </button>
        {shown && !turned && <p className="place-hint">Drag to look around</p>}
        <button
          type="button"
          className="hud-btn icon"
          aria-pressed={sound}
          aria-label="Sound"
          onClick={() => {
            setPref('sound', !sound);
            ambience.setEnabled(!sound);
          }}
        >
          <Icon name={sound ? 'soundOn' : 'soundOff'} className="h-[18px] w-[18px]" />
        </button>
      </div>

      <section ref={card} className="place-card parchment" aria-labelledby="place-title">
        <div className="flex items-start justify-between gap-2">
          <h1 id="place-title" className="pt-[9px] font-body text-[1.42rem] font-semibold leading-[1.1] text-ink">
            {h.title}
          </h1>
          <button type="button" className="place-fold" aria-expanded={!folded} aria-controls="place-words" aria-label={folded ? 'Show the words' : 'Hide the words'} onClick={() => setFolded(!folded)}>
            <Icon name="chevron" className={`h-5 w-5 ${folded ? 'rotate-180' : ''}`} />
          </button>
        </div>
        <div id="place-words" hidden={folded}>
          <div key={h.id} ref={words} className={`place-words thin-scroll ${whole ? 'whole' : ''} ${long && !whole ? 'more' : ''}`} tabIndex={whole ? 0 : undefined}>
            {who && <p className="italic text-ink-soft">{who}:</p>}
            {h.lead && <p className="text-ink-soft">{h.lead}</p>}
            <p className="place-said">{h.en}</p>
            {h.after && <p className="text-ink-soft">{h.after}</p>}
          </div>
          {long && (
            <button type="button" className="place-more" aria-expanded={whole} onClick={() => setWhole(!whole)}>
              {whole ? 'Show less' : 'Read all of it'}
            </button>
          )}
          <p className="mt-1 font-body text-[0.98rem] italic leading-snug text-ink-soft">{source(h)}.</p>
        </div>
        <div className="mt-2 flex items-center justify-between gap-2">
          <button type="button" className="btn-ink" disabled={!before} onClick={() => before && open(before)}>
            Back
          </button>
          <span className="font-body text-[1rem] text-ink-soft">
            {k + 1} of {HUNDRED.length}
          </span>
          <button type="button" className="btn-ink strong" onClick={() => (after ? open(after) : go('/hadith'))}>
            {after ? 'Next' : 'All of them'}
          </button>
        </div>
      </section>
    </main>
  );
}

/** Put each mark's words over the thing they name, clear of the card, the screen's edges and one another. */
function settle(list, box, page, clear) {
  if (!box || !page || !box.children.length) return;
  const W = page.clientWidth;
  const H = page.clientHeight;
  const used = [];
  list.forEach((m, i) => {
    const el = box.children[i];
    if (!el) return;
    const w = (el.w ||= el.offsetWidth);
    const t = (el.h ||= el.offsetHeight);
    const left = clear.left * W;
    const x = m.x * W;
    let y = m.y * H;
    // what stands just past an edge keeps its words at that edge, so the reader knows there is something to turn to
    const on = m.on && x > left - W * 0.14 && x < W * 1.14 && y > -H * 0.05 && y < clear.foot * H - 10;
    el.style.opacity = on ? 1 : 0;
    if (!on) return;
    const cx = Math.min(W - w / 2 - 8, Math.max(left + w / 2 + 8, x));
    y = Math.max(y, clear.top * H + t + 9);
    for (const u of used) if (Math.abs(u.x - cx) < (u.w + w) / 2 + 6 && Math.abs(u.y - y) < t + 4) y = u.y - t - 5;
    used.push({ x: cx, y, w });
    el.style.setProperty('--stem', `${Math.min(w - 10, Math.max(10, x - cx + w / 2))}px`);
    el.style.transform = `translate3d(${cx - w / 2}px, ${y - t - 9}px, 0)`;
  });
}
