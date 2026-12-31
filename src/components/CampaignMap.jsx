import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useMotionTemplate, useMotionValue, useMotionValueEvent } from 'motion/react';
import { buildWorld } from '../lib/mapWorld.js';
import { buildLand } from '../lib/mapArt.js';
import { chapterForNode, eraById, expandRef, ayah, nodeScenes, timeline } from '../lib/story.js';
import { getState, lightNode, setPref, useStore } from '../lib/store.js';
import { closeGuide, guiding, nextStep, stepCopy, stepHref } from '../lib/journey.js';
import { go } from '../lib/router.js';
import { ambience } from '../lib/audio.js';
import { clamp, roman } from '../lib/geo.js';
import { Icon, Rule, starPath } from './Ornaments.jsx';
import Hint from './Hint.jsx';

const world = buildWorld(timeline);
const land = buildLand(world);

const tint = (c, k) => ({ round: ['#58c26a', '#8fe37f'], cypress: ['#2f9a7a', '#5fd09a'], pink: ['#ff7aa8', '#ffb0c8'] })[c][k];
/** One small thing standing on a hill, its foot at 0,0. */
function Thing({ kind, layer }) {
  switch (kind) {
    case 'round':
    case 'pink':
      return (
        <>
          <rect x="-3" y="-30" width="6" height="32" rx="3" fill="#7a3b5e" />
          <circle cy="-44" r="24" fill={tint(kind, 0)} />
          <circle cx="-6" cy="-49" r="15" fill={tint(kind, 1)} />
        </>
      );
    case 'cypress':
      return (
        <>
          <rect x="-2.5" y="-14" width="5" height="16" fill="#7a3b5e" />
          <path d="M0 -92 C 17 -58 17 -26 0 -10 C -17 -26 -17 -58 0 -92Z" fill={tint(kind, 0)} />
          <path d="M-2 -82 C -13 -54 -12 -30 -2 -16Z" fill={tint(kind, 1)} />
        </>
      );
    case 'palm':
      return (
        <>
          <path d="M0 0 Q7 -34 0 -66" stroke="#8a4a5e" strokeWidth="7" fill="none" strokeLinecap="round" />
          <g fill="none" strokeWidth="8" strokeLinecap="round" stroke="#3fae7a">
            <path d="M0 -66 q-20 -12 -36 8 M0 -66 q20 -12 36 8 M0 -66 q-14 -22 -32 -16 M0 -66 q14 -22 32 -16" />
          </g>
          <path d="M0 -66 q-20 -12 -36 8 M0 -66 q14 -22 32 -16" fill="none" stroke="#8fe37f" strokeWidth="3" strokeLinecap="round" />
        </>
      );
    case 'house':
      return (
        <>
          <rect x="-34" y="-40" width="42" height="42" rx="3" fill="#fff0d8" />
          <rect x="-4" y="-58" width="38" height="60" rx="3" fill="#ffd9a8" />
          <rect x="22" y="-58" width="12" height="60" rx="3" fill="#d98a7a" />
          <path d="M-26 2 v-18 a8 8 0 0 1 16 0 v18Z" fill="#7a3b5e" />
          <rect x="4" y="-44" width="9" height="11" rx="4" fill="#7a3b5e" />
        </>
      );
    case 'tower':
      return (
        <>
          <rect x="-15" y="-88" width="30" height="90" rx="3" fill="#ffe3b8" />
          <rect x="5" y="-88" width="10" height="90" rx="3" fill="#d98a7a" />
          <path d="M-20 -86 v-14 h9 v7 h7 v-7 h8 v7 h7 v-7 h9 v14Z" fill="#fff0d8" />
          <rect x="-8" y="-64" width="8" height="12" rx="4" fill="#7a3b5e" />
        </>
      );
    case 'tent':
      return (
        <>
          <path d="M-42 2 L0 -48 L42 2Z" fill="#ff6d6a" />
          <path d="M0 -48 L42 2 H20Z" fill="#c23c6a" />
          <path d="M-11 2 L0 -26 L11 2Z" fill="#4a1a5e" />
        </>
      );
    case 'peak':
      return (
        <>
          <path d="M-84 4 L-8 -112 L74 4Z" fill={layer.light} />
          <path d="M-8 -112 L74 4 H14 L2 -40 L-14 -62Z" fill={layer.foot} />
          <path d="M-8 -112 L-28 -82 L-14 -88 L-6 -76 L6 -92Z" fill="#fff9ee" />
        </>
      );
    default: // rock
      return (
        <>
          <path d="M-60 4 L-30 -70 L-6 -44 L18 -96 L58 4Z" fill={layer.light} opacity=".55" />
          <path d="M18 -96 L58 4 H16 L4 -44Z" fill={layer.foot} />
        </>
      );
  }
}

/** The land of the map: flat hills from the first night down to the Last Day, and the names of the ages. */
const Terrain = memo(function Terrain() {
  const { W } = world;
  return (
    <g>
      <defs>
        <linearGradient id="map-night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#150b48" />
          <stop offset="1" stopColor="#4a2cb4" />
        </linearGradient>
        {land.layers.map((l) => (
          <linearGradient key={l.id} id={`h-${l.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={l.fill} />
            <stop offset="1" stopColor={l.foot} />
          </linearGradient>
        ))}
      </defs>
      <rect width={W} height="1100" fill="url(#map-night)" />
      {land.stars.map((st, i) => (
        <circle key={i} cx={st.x.toFixed(0)} cy={st.y.toFixed(0)} r={st.s.toFixed(1)} fill={st.c} />
      ))}
      {/* the worlds and swirls of the Creation */}
      <g strokeLinecap="round" fill="none">
        <g transform="translate(330 250)">
          <path d="M-120 20 C -90 -70 60 -90 100 -20 C 120 30 40 60 0 40 C -30 24 -20 -10 14 -8" stroke="#8a5cff" strokeWidth="26" />
          <path d="M-96 8 C -66 -52 50 -66 78 -16" stroke="#c0a4ff" strokeWidth="8" />
        </g>
        <g transform="translate(1390 210) scale(-.9 .9)">
          <path d="M-120 20 C -90 -70 60 -90 100 -20 C 120 30 40 60 0 40 C -30 24 -20 -10 14 -8" stroke="#ff6fae" strokeWidth="24" />
          <path d="M-96 8 C -66 -52 50 -66 78 -16" stroke="#ffc0dc" strokeWidth="7" />
        </g>
      </g>
      {[[610, 130, 34, '#ffc53d', '#f08a3a'], [1130, 330, 46, '#46b3ff', '#2f5fd8'], [170, 470, 26, '#1fc7b6', '#137f9a'], [1560, 470, 32, '#ff8a5c', '#c93f66']].map(([x, y, r, a, b]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <circle r={r} fill={a} />
          <path d={`M${r * 0.3} ${-r * 0.954} A${r} ${r} 0 0 1 ${-r * 0.3} ${r * 0.954} A${r * 1.25} ${r * 1.25} 0 0 0 ${r * 0.3} ${-r * 0.954}Z`} fill={b} />
        </g>
      ))}

      {land.layers.map((l) => (
        <g key={l.id}>
          {l.things.map((q, i) => (
            <g key={i} transform={`translate(${q.x.toFixed(0)} ${q.y.toFixed(0)}) scale(${q.s.toFixed(2)})`}>
              <Thing kind={q.kind} layer={l} />
            </g>
          ))}
          <path d={l.d} fill={`url(#h-${l.id})`} />
          <path d={l.rim} fill="none" stroke={l.light} strokeWidth="5" opacity=".7" />
        </g>
      ))}
      {/* the last day: light in the cracks of the ground */}
      {world.scenery.cracks.map((c, i) => (
        <path key={`cr-${i}`} d={c.d} fill="none" stroke="#ff8a4a" strokeWidth={(c.w * 2.2).toFixed(1)} strokeLinecap="round" strokeLinejoin="round" />
      ))}
      {world.scenery.embers.map((e, i) => (
        <circle key={`e-${i}`} cx={e.x.toFixed(0)} cy={e.y.toFixed(0)} r={(e.s * 1.8).toFixed(1)} fill="#ffb870" />
      ))}

      {/* the era names, in the left margin */}
      {world.regions.map((g) => (
        <text key={`${g.id}-name`} x="66" y={g.cy} textAnchor="middle" fontFamily="var(--font-display)" fontSize="44" fontWeight="800" fill="#fff" transform={`rotate(-90 66 ${g.cy})`}>
          {g.title}
        </text>
      ))}
    </g>
  );
});
function nodeState(n, store) {
  const scenes = nodeScenes(n.id);
  const seen = scenes.filter((s) => store.seen[s.id]).length;
  return {
    scenes,
    seen,
    ready: scenes.length > 0,
    lit: !!store.lit[n.id],
    complete: scenes.length > 0 && seen === scenes.length,
    frac: scenes.length ? seen / scenes.length : 0,
  };
}

// The names are drawn in the world, so they shrink as the map zooms out: `zk` (the zoom, in steps of 0.05) sets them
// back to about 14 px on screen, up to 2.4 times their size (two lines still clear the next seal on the same side, 113
// units down), and widens each seal's invisible target so it stays near 44 px without reaching its neighbour.
function MapNode({ n, st, selected, igniting, onSelect, zk = 1 }) {
  const ls = clamp(14 / (19 * zk), 1, 2.4);
  const hit = clamp(24 / zk, 40, 56);
  const soon = !st.ready;
  const seal = soon ? '#b9a8e0' : st.complete ? '#ffc53d' : '#ff6d6a';
  const status = soon ? 'marked in time' : st.complete ? 'watched' : st.seen ? `${st.seen} of ${st.scenes.length} scenes watched` : `${st.scenes.length} scenes`;
  return (
    <g
      className="map-node cursor-pointer"
      transform={`translate(${n.x} ${n.y})`}
      tabIndex={0}
      role="button"
      aria-label={`${n.title}. ${status}`}
      aria-pressed={selected}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(n.id);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(n.id);
        }
      }}
    >
      <circle r={hit} fill="transparent" />
      <circle r="66" className="node-focus" fill="none" stroke="#46b3ff" strokeWidth="7" opacity="0" />
      {st.lit && st.ready && !st.complete && <circle r="58" fill="#fff" opacity=".45" className="halo-pulse" />}
      {igniting && (
        <g>
          <motion.circle r={30} fill="none" stroke="#fff" strokeWidth="9" initial={{ r: 30, opacity: 1 }} animate={{ r: 170, opacity: 0 }} transition={{ duration: 1.6, ease: 'easeOut' }} />
          {Array.from({ length: 12 }, (_, i) => (
            <motion.line key={i} x1="0" y1="0" x2="0" y2="-120" stroke="#ffd968" strokeWidth="8" strokeLinecap="round" transform={`rotate(${i * 30})`} initial={{ pathLength: 0, opacity: 1 }} animate={{ pathLength: 1, opacity: 0 }} transition={{ duration: 1.4, ease: 'easeOut' }} />
          ))}
        </g>
      )}
      <motion.g whileHover={{ scale: 1.08 }} animate={selected ? { scale: 1.1 } : { scale: 1 }} style={{ transformBox: 'fill-box', transformOrigin: '50% 50%' }}>
        {selected && <circle r="52" fill="#fff" />}
        <circle r="43" fill="#170d4d" />
        {st.ready && st.frac > 0 && !st.complete && <circle r="41" fill="none" stroke="#ffc53d" strokeWidth="9" strokeDasharray={`${st.frac * 257.6} 400`} transform="rotate(-90)" strokeLinecap="round" />}
        <circle r="34" fill={seal} />
        <path d={starPath(22, 0.72)} fill="#fff9ee" />
        {st.complete && <path d="M-9,0 L-3,7 L10,-8" stroke="#24124f" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
        {st.lit && !st.complete && <circle r="7" fill={soon ? '#8a72c8' : '#ff6d6a'} />}
      </motion.g>
      {/* the name sits beside the seal, not below it: in the crowded centuries two
          seals can be level with one another, and a label underneath would land on
          the next seal down. The name is also kept off the thread — it lies outward
          from the seal, away from the centre line, so it never crosses the light.
          White on a dark edge, so the same label reads on every colour of hill. */}
      <g transform={`translate(${n.side === 'left' ? -52 : 52} 0) scale(${ls})`}>
        <text
          y="-2"
          textAnchor={n.side === 'left' ? 'end' : 'start'}
          fontFamily="var(--font-display)"
          fontSize="20"
          fill="#fff"
          fontWeight="800"
          stroke="#24124f"
          strokeWidth="5"
          paintOrder="stroke"
          strokeLinejoin="round"
        >
          {n.short}
        </text>
        {n.alt && (
          <text
            y="16"
            textAnchor={n.side === 'left' ? 'end' : 'start'}
            fontFamily="var(--font-body)"
            fontSize="16"
            fontWeight="800"
            fill="#ffe9a6"
            stroke="#24124f"
            strokeWidth="4.4"
            paintOrder="stroke"
            strokeLinejoin="round"
          >
            {n.alt}
          </text>
        )}
      </g>
    </g>
  );
}

function Dossier({ n, st, onClose, seen }) {
  const cta = useRef(null);
  // Keyboard users land on the action, but without scrolling the sheet past its title on phones.
  useEffect(() => cta.current?.focus({ preventScroll: true }), [n.id]);
  const era = eraById[n.era];
  const first = st.scenes.find((s) => !seen[s.id]);
  const target = first || st.scenes[0];
  const label = !st.ready ? null : st.seen === 0 ? 'Begin' : first ? `Continue: ${first.title}` : 'Watch again';
  const refs = (n.ayahs || []).flatMap(expandRef);
  const planned = chapterForNode(n.id);
  return (
    <motion.aside
      key={n.id}
      className="parchment ruled cartouche thin-scroll pointer-events-auto absolute bottom-3 left-3 right-3 z-30 max-h-[64vh] overflow-y-auto p-6 shadow-[0_30px_70px_-20px_rgba(0,0,0,.85)] sm:bottom-24 sm:left-auto sm:right-6 sm:top-24 sm:max-h-none sm:w-[390px]"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 30 }}
      transition={{ duration: 0.35 }}
      aria-label={n.title}
    >
      <button type="button" onClick={onClose} className="absolute right-2 top-2 grid h-11 w-11 place-items-center rounded-full text-ink-soft hover:bg-black/5" aria-label="Close">
        <Icon name="close" className="h-4 w-4" />
      </button>
      <div className="pr-10 font-body text-[0.98rem] text-ink-soft">{era?.title}</div>
      <h2 className="font-display text-[1.35rem] font-bold leading-tight text-ink">{n.title}</h2>
      {n.alt && <div className="font-body text-[1.05rem] text-ink-soft">{n.alt}</div>}
      {n.date && <div className="mt-1 font-body text-[0.98rem] text-ink-soft">{n.date}</div>}
      <p className="mt-3 font-body text-[1.12rem] leading-snug text-ink">{n.summary}</p>

      {planned?.bridge && (
        <details className="mt-3 rounded-xl border border-parchment-2 bg-parchment-2/70 px-3 py-2">
          <summary className="flex min-h-[44px] cursor-pointer items-center font-body text-[1.02rem] font-bold text-ink">Before this story, chapter {roman(planned.number)}</summary>
          {planned.bridge.where && <p className="mt-2 font-body text-[0.98rem] leading-snug text-ink-soft">{planned.bridge.where}</p>}
          {planned.bridge.line?.length > 0 && <p className="mt-1 font-display text-[0.92rem] text-ink">{planned.bridge.line.join(' → ')}</p>}
          {(planned.bridge.text || []).map((t, i) => (
            <p key={i} className="mt-2 font-body text-[1rem] leading-snug text-ink">
              {t}
            </p>
          ))}
        </details>
      )}

      {refs.length > 0 && (
        <div className="mt-4 space-y-3">
          {refs.map((ref) => {
            const a = ayah(ref);
            return (
              a && (
                <div key={ref}>
                  <p lang="ar" className="quran text-[1.35rem] text-ink">
                    {a.ar}
                  </p>
                  <p className="font-body text-[1rem] leading-snug text-ink">
                    “{a.en}” <span className="whitespace-nowrap text-ink-soft">({ref})</span>
                  </p>
                </div>
              )
            );
          })}
        </div>
      )}

      <Rule className="mx-auto my-4 h-3 w-40 text-bronze" />

      {st.ready ? (
        <>
          <ol className="space-y-1">
            {st.scenes.map((s, i) => (
              <li key={s.id}>
                <button type="button" onClick={() => go(`/scene/${s.id}`)} className="flex min-h-[44px] w-full items-center gap-3 rounded-xl px-2 py-1.5 text-left hover:bg-black/5">
                  <span className="w-6 shrink-0 font-body text-[0.98rem] tabular-nums text-ink-soft">{i + 1}</span>
                  <span className="flex-1 font-body text-[1.04rem] leading-tight text-ink">{s.title}</span>
                  {seen[s.id] && <Icon name="check" className="h-4 w-4 text-bronze" />}
                </button>
              </li>
            ))}
          </ol>
          <button ref={cta} type="button" className="btn-gold mt-5 w-full" onClick={() => go(`/scene/${target.id}`)}>
            <span className="truncate">{label}</span>
            <Icon name="play" className="h-4 w-4" />
          </button>
        </>
      ) : (
        <div className="rounded-xl border border-parchment-2 bg-parchment-2/70 p-4">
          <div className="font-body text-[1.02rem] font-bold text-ink">Marked in time</div>
          <p className="mt-1 font-body text-[1.04rem] leading-snug text-ink">
            This stop is marked in its place in time. Its story is not told in scenes.
          </p>
        </div>
      )}

      {/* a page beyond the scenes that belongs to this stop (timeline.json `see`: { label, to }) */}
      {n.see && (
        <button type="button" className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-parchment-2 px-3 py-2 font-body text-[1.05rem] text-ink hover:bg-black/5" onClick={() => go(n.see.to)}>
          {n.see.label}
          <Icon name="next" className="h-4 w-4" />
        </button>
      )}
    </motion.aside>
  );
}

export default function CampaignMap({ query = {} }) {
  const store = useStore();
  const viewport = useRef(null);
  const [vs, setVs] = useState({ w: window.innerWidth, h: window.innerHeight });
  const [selected, setSelected] = useState(null);
  const [listOpen, setListOpen] = useState(false);
  const [arrival, setArrival] = useState(null);
  const sound = !!store.prefs.sound;
  const guideStep = guiding(store) ? nextStep(store) : null;
  const guideCopy = guideStep && stepCopy(guideStep, store);
  const toggleSound = () => {
    setPref('sound', !sound);
    ambience.setEnabled(!sound);
  };
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const k = useMotionValue(1);
  const transform = useMotionTemplate`translate3d(${x}px, ${y}px, 0) scale(${k})`;
  // the zoom in coarse steps, for the seals' names and targets (a re-render per step, not per frame)
  const [zk, setZk] = useState(1);
  useMotionValueEvent(k, 'change', (v) => {
    const q = Math.max(0.05, Math.round(v * 20) / 20);
    setZk((p) => (p === q ? p : q));
  });
  const drag = useRef({ pointers: new Map() });

  // The world is a tall column of time, so the map is read by scrolling down it.
  // The zoom that shows the whole width is the floor; the zoom that shows the whole
  // height is the ceiling, and the reader may go a little past both.
  const kMin = clamp((vs.w / world.W) * 0.95, 0.2, 0.9);
  const kMax = 1.7;
  const states = useMemo(() => Object.fromEntries(world.nodes.map((n) => [n.id, nodeState(n, store)])), [store]);
  const frontier = useMemo(() => Math.max(0, ...world.nodes.filter((n) => store.lit[n.id]).map((n) => n.i)), [store.lit]);

  const bound = useCallback(
    (nx, ny, nk) => {
      const W = world.W * nk;
      const H = world.H * nk;
      // Phones get extra slack at the bottom: the dossier sheet covers the lower part of the screen,
      // so a selected seal must be able to rise above it.
      const slack = vs.w < 768 ? vs.h * 0.6 : 60;
      const bx = W < vs.w ? [(vs.w - W) / 2, (vs.w - W) / 2] : [vs.w - W - 60, 60];
      const by = H + slack < vs.h ? [(vs.h - H) / 2, (vs.h - H) / 2] : [vs.h - H - slack, 60];
      return [clamp(nx, bx[0], bx[1]), clamp(ny, by[0], by[1])];
    },
    [vs],
  );

  const flyTo = useCallback(
    (id, { zoom, instant = false, duration = 1.1 } = {}) => {
      const n = world.byId[id];
      if (!n) return;
      const nk = clamp(zoom ?? k.get(), kMin, kMax);
      const wide = vs.w >= 768;
      const fx = wide && id === selected ? vs.w * 0.36 : vs.w * 0.5;
      const fy = wide ? vs.h * 0.5 : vs.h * 0.22;
      const [tx, ty] = bound(fx - n.x * nk, fy - n.y * nk, nk);
      const opts = instant ? { duration: 0 } : { duration, ease: [0.45, 0, 0.2, 1] };
      animate(k, nk, opts);
      animate(x, tx, opts);
      animate(y, ty, opts);
    },
    [vs, bound, k, x, y, kMin, selected],
  );

  const select = useCallback(
    (id) => {
      setSelected(id);
      setListOpen(false);
      ambience.sfx('page');
    },
    [],
  );

  useEffect(() => {
    if (selected) flyTo(selected);
  }, [selected]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onResize = () => setVs({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // First view: the arrival ceremony if we came from a chapter's end, else the story's frontier.
  // Opens at the zoom that shows the whole width of the thread, so the ages are in view.
  useEffect(() => {
    const from = world.byId[query.from];
    const to = world.byId[query.arrive];
    const overview = clamp((vs.w / world.W) * 1.05, 0.42, 0.9);
    k.set(overview);
    if (from && to) {
      try {
        window.history.replaceState(null, '', '#/map');
      } catch {
        /* sandboxed hosts may refuse history changes; the ceremony still plays */
      }
      flyTo(from.id, { instant: true, zoom: overview });
      setArrival({ from: from.id, to: to.id, lit: false });
      const timers = [
        setTimeout(() => flyTo(to.id, { duration: 2.4 }), 500),
        setTimeout(() => {
          lightNode(to.id);
          ambience.sfx('ignite');
          setArrival((a) => a && { ...a, lit: true });
        }, 2700),
        setTimeout(() => setSelected(to.id), 3600),
      ];
      return () => timers.forEach(clearTimeout);
    }
    // #/map?at=<stop>: another page sending the reader to one stop (the two abodes to the Day of Judgment)
    const at = world.byId[query.at];
    if (at) {
      flyTo(at.id, { instant: true, zoom: overview });
      setSelected(at.id);
      return undefined;
    }
    const last = store.last && world.nodes.find((n) => nodeScenes(n.id).some((s) => s.id === store.last));
    flyTo(last?.id || world.nodes[frontier]?.id || 'earth', { instant: true, zoom: overview });
    return undefined;
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Pan (drag / wheel / trackpad), zoom (ctrl+wheel / pinch / buttons).
  useEffect(() => {
    const el = viewport.current;
    const onWheel = (e) => {
      e.preventDefault();
      if (e.ctrlKey) {
        const nk = clamp(k.get() * Math.exp(-e.deltaY * 0.0022), kMin, kMax);
        const f = nk / k.get();
        const [tx, ty] = bound(e.clientX - (e.clientX - x.get()) * f, e.clientY - (e.clientY - y.get()) * f, nk);
        k.set(nk);
        x.set(tx);
        y.set(ty);
      } else {
        const [tx, ty] = bound(x.get() - e.deltaX - e.deltaY, y.get() - (e.shiftKey ? e.deltaY : 0), k.get());
        x.set(tx);
        y.set(ty);
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [bound, k, x, y, kMin]);

  const onPointerDown = (e) => {
    if (e.target.closest?.('.map-node')) return;
    const d = drag.current;
    d.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    d.start = { x: x.get(), y: y.get(), k: k.get(), px: e.clientX, py: e.clientY, dist: null, moved: false };
    if (d.pointers.size === 2) {
      const [a, b] = [...d.pointers.values()];
      d.start.dist = Math.hypot(a.x - b.x, a.y - b.y);
      d.start.mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    }
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d.pointers.has(e.pointerId)) return;
    d.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const s = d.start;
    if (d.pointers.size === 2 && s.dist) {
      const [a, b] = [...d.pointers.values()];
      const nk = clamp(s.k * (Math.hypot(a.x - b.x, a.y - b.y) / s.dist), kMin, kMax);
      const f = nk / s.k;
      const [tx, ty] = bound(s.mid.x - (s.mid.x - s.x) * f, s.mid.y - (s.mid.y - s.y) * f, nk);
      k.set(nk);
      x.set(tx);
      y.set(ty);
    } else {
      const dx = e.clientX - s.px;
      const dy = e.clientY - s.py;
      if (Math.abs(dx) + Math.abs(dy) > 4) s.moved = true;
      const [tx, ty] = bound(s.x + dx, s.y + dy, k.get());
      x.set(tx);
      y.set(ty);
    }
  };
  const onPointerUp = (e) => {
    const d = drag.current;
    d.pointers.delete(e.pointerId);
    if (d.pointers.size === 0 && d.start && !d.start.moved) setSelected(null);
    if (d.pointers.size === 1) {
      const [p] = [...d.pointers.values()];
      d.start = { x: x.get(), y: y.get(), k: k.get(), px: p.x, py: p.y, moved: true };
    }
  };

  const zoomBy = (f) => {
    const nk = clamp(k.get() * f, kMin, kMax);
    const cx = vs.w / 2;
    const cy = vs.h / 2;
    const [tx, ty] = bound(cx - (cx - x.get()) * (nk / k.get()), cy - (cy - y.get()) * (nk / k.get()), nk);
    animate(k, nk, { duration: 0.35 });
    animate(x, tx, { duration: 0.35 });
    animate(y, ty, { duration: 0.35 });
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const idx = world.nodes.findIndex((n) => n.id === selected);
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const ni = clamp((idx < 0 ? frontier : idx) + (e.key === 'ArrowRight' ? 1 : -1), 0, world.nodes.length - 1);
        select(world.nodes[ni].id);
      } else if (e.key === '+' || e.key === '=') zoomBy(1.25);
      else if (e.key === '-') zoomBy(0.8);
      else if (e.key === 'Escape') {
        if (listOpen) setListOpen(false);
        else if (selected) setSelected(null);
        else go('/story');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const sel = selected && world.byId[selected];
  const arrivalSeg = arrival && world.segs.find((s) => s.from === arrival.from && s.to === arrival.to);

  return (
    <div className="relative h-full w-full overflow-hidden bg-night">
      <div
        ref={viewport}
        className="absolute inset-0 cursor-grab touch-none active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <motion.div className="absolute left-0 top-0 origin-top-left" style={{ width: world.W, height: world.H, transform }}>
          <svg width={world.W} height={world.H} viewBox={`0 0 ${world.W} ${world.H}`} className="absolute inset-0" role="group" aria-label="The map of time">
            <Terrain />

            {world.segs.map((s) => {
              const done = store.lit[s.from] && store.lit[s.to];
              return done ? (
                <g key={`${s.from}-${s.to}`}>
                  <path d={s.d} fill="none" stroke="#24124f" strokeWidth="20" strokeLinecap="round" />
                  <path d={s.d} fill="none" stroke="#ffc53d" strokeWidth="11" strokeLinecap="round" />
                </g>
              ) : (
                <path key={`${s.from}-${s.to}`} d={s.d} fill="none" stroke="#fff" strokeWidth="9" strokeDasharray="1 24" strokeLinecap="round" opacity="0.9" />
              );
            })}
            {arrivalSeg && (
              <g>
                <motion.path d={arrivalSeg.d} fill="none" stroke="#24124f" strokeWidth="20" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.2, delay: 0.5, ease: 'easeInOut' }} />
                <motion.path d={arrivalSeg.d} fill="none" stroke="#ffc53d" strokeWidth="11" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.2, delay: 0.5, ease: 'easeInOut' }} />
              </g>
            )}

            {world.nodes.map((n) => (
              <MapNode key={n.id} n={n} st={states[n.id]} zk={zk} selected={selected === n.id} igniting={arrival?.lit && arrival.to === n.id} onSelect={select} />
            ))}
          </svg>
        </motion.div>
      </div>

      {/* Top bar */}
      <div className="pointer-events-none absolute left-[env(safe-area-inset-left)] right-[env(safe-area-inset-right)] top-[env(safe-area-inset-top)] z-20 flex items-start justify-between gap-3 p-3 sm:p-5">
        {/* the way out leads back along the line, to the journey (Escape too), never sideways */}
        <button type="button" className="hud-btn pointer-events-auto" onClick={() => go('/story')} aria-label="Your journey (Esc)">
          <Icon name="book" className="h-5 w-5" />
          <span className="hidden sm:inline">Journey</span>
        </button>
        {/* the page's name: a card from md up, read aloud only on a phone */}
        <div className="parchment cartouche pointer-events-none text-center max-md:sr-only md:px-6 md:py-2">
          <h1 className="font-display text-[1rem] font-bold text-ink">The map of time</h1>
          <p className="font-body text-[0.95rem] leading-tight text-ink-soft">From the Creation to the Last Day</p>
        </div>
        <div className="pointer-events-auto flex gap-2">
          {/* Sound, with its state written on it (not an icon alone), on every screen size. */}
          <button type="button" className="hud-btn" aria-pressed={sound} onClick={toggleSound} title="Ambient sound">
            <Icon name={sound ? 'soundOn' : 'soundOff'} className="h-[18px] w-[18px]" />
            <span>Sound</span>
            <span className={sound ? 'text-gold-hi' : 'text-ivory/75'} aria-hidden="true">
              {sound ? 'on' : 'off'}
            </span>
          </button>
          <button type="button" className="hud-btn" aria-pressed={listOpen} onClick={() => setListOpen((o) => !o)} aria-label="All events as a list">
            <Icon name="list" className="h-4 w-4" />
            <span className="hidden sm:inline">List</span>
          </button>
        </div>
      </div>

      {/* Zoom + the rail of time */}
      <div className="pointer-events-none absolute bottom-0 left-[env(safe-area-inset-left)] right-[env(safe-area-inset-right)] z-20 flex items-end justify-between gap-3 p-3 max-sm:bottom-[calc(62px+env(safe-area-inset-bottom))] max-sm:justify-end sm:p-5">
        <div className="pointer-events-auto flex flex-col gap-2">
          <button type="button" className="hud-btn icon" onClick={() => zoomBy(1.25)} aria-label="Zoom in (+)">
            <Icon name="plus" className="h-4 w-4" />
          </button>
          <button type="button" className="hud-btn icon" onClick={() => zoomBy(0.8)} aria-label="Zoom out (−)">
            <Icon name="minus" className="h-4 w-4" />
          </button>
          <button type="button" className="hud-btn icon" onClick={() => flyTo(world.nodes[frontier].id)} aria-label="Back to where the story has reached">
            <Icon name="target" className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* The rail of time: the five eras, tappable. On a wide screen it reads downward like the thread itself; on a
          phone it is one row along the foot, under the thumb and off the map's seals */}
      <nav
        className={`absolute right-[max(8px,env(safe-area-inset-right))] top-1/2 z-20 flex -translate-y-1/2 flex-col items-end gap-1.5 transition-opacity max-sm:inset-x-0 max-sm:bottom-0 max-sm:top-auto max-sm:translate-y-0 max-sm:flex-row max-sm:items-stretch max-sm:gap-0.5 max-[359px]:!gap-0 max-sm:overflow-x-auto max-sm:bg-night max-sm:px-1.5 max-[359px]:!px-0.5 max-sm:pb-[max(10px,env(safe-area-inset-bottom))] max-sm:pt-2 sm:right-[max(16px,env(safe-area-inset-right))] ${sel ? 'pointer-events-none opacity-0' : 'pointer-events-auto opacity-100'}`}
        aria-label="Eras"
      >
        {world.regions.map((g) => {
          // `sel` is a node object, not an id: the era rail must ask the node itself.
          const active = !!sel && sel.era === g.id;
          return (
            <button
              key={g.id}
              type="button"
              className="hud-btn !px-3 !text-[0.95rem] max-sm:flex-auto max-sm:!min-w-max max-sm:!px-1.5 max-sm:!text-[0.9rem] max-[359px]:!px-1 max-[359px]:!text-[0.8rem]"
              aria-current={active ? 'true' : undefined}
              aria-label={g.title}
              onClick={() => flyTo(g.first, { zoom: k.get() })}
            >
              {/* phones get the era's short name (timeline.json `short`): its first letters said "THE" three times */}
              <span className="hidden sm:inline">{g.title}</span>
              <span className="sm:hidden">{g.short ?? g.title}</span>
            </button>
          );
        })}
      </nav>

      {/* The guide's next step (src/lib/journey.js), small and at the foot of the map, so the map stays the reader's own;
          it steps aside while a seal or the list is open, and during an arrival, whose own way on is the guide's too. */}
      {guideStep && !sel && !listOpen && !query.arrive && (
        <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex gap-1 pl-[4.25rem] pr-3 max-sm:bottom-[calc(70px+env(safe-area-inset-bottom))] max-sm:pl-3 max-sm:pr-[4.25rem] sm:bottom-5 sm:justify-center sm:px-16" role="region" aria-label="Your guide">
          <button type="button" className="hud-btn pointer-events-auto min-w-0 max-w-full border-gold text-gold-hi" onClick={() => go(stepHref(guideStep, getState()))}>
            {/* a phone has room for the action only; the hidden span drops out of the button's name, so it reads as seen */}
            <span className="truncate sm:hidden">{guideCopy.action}</span>
            <span className="hidden truncate sm:inline">Next in your guide: {guideCopy.title}</span>
            <Icon name="arrow" className="h-4 w-4 shrink-0" />
          </button>
          <button type="button" className="hud-btn icon pointer-events-auto shrink-0" aria-label="Close the guide" title="Close the guide" onClick={closeGuide}>
            <Icon name="close" className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* A first visit's pointer, over open sky below the top bar; it steps aside while anything is open. */}
      {!sel && !listOpen && !query.arrive && (
        <div className="pointer-events-auto absolute left-1/2 top-[68px] z-30 w-[min(88vw,420px)] -translate-x-1/2 sm:top-[92px]">
          <Hint id="map">The map of time: the Creation at the top, the Last Day at the bottom. Tap a seal to see its stories. Sound is at the top right.</Hint>
        </div>
      )}

      <AnimatePresence>{sel && <Dossier n={sel} st={states[sel.id]} seen={store.seen} onClose={() => setSelected(null)} />}</AnimatePresence>

      <AnimatePresence>
        {listOpen && (
          <motion.div key="list" className="parchment ruled cartouche thin-scroll absolute bottom-3 left-3 right-3 top-20 z-40 overflow-y-auto p-6 sm:left-6 sm:right-auto sm:w-[380px]" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} role="dialog" aria-label="All events">
            {timeline.eras.map((e) => (
              <section key={e.id} className="mb-4">
                <h3 className="mb-1 font-body text-[1rem] font-bold text-ink-soft">{e.title}</h3>
                <ul>
                  {world.nodes
                    .filter((n) => n.era === e.id)
                    .map((n) => {
                      const st = states[n.id];
                      return (
                        <li key={n.id}>
                          <button type="button" className="flex min-h-[44px] w-full items-center gap-3 rounded-xl px-2 py-1.5 text-left hover:bg-black/5" onClick={() => select(n.id)}>
                            <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${st.complete ? 'bg-gold' : st.ready ? 'bg-coral' : 'bg-parchment-2'}`} />
                            <span className="flex-1 font-body text-[1.05rem] leading-tight text-ink">{n.title}</span>
                            <span className="font-body text-[0.92rem] tabular-nums text-ink-soft">{st.ready ? `${st.seen} of ${st.scenes.length}` : 'marked in time'}</span>
                          </button>
                        </li>
                      );
                    })}
                </ul>
              </section>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
