import { FIRE, PARADISE, stopById, stopName } from '../lib/abodes.js';

/*
 * The first screen of the two abodes (#/abodes): one painted diagram of the whole, sized to fit a phone's screen.
 *
 * At the top, a wide gilded canopy labelled "The Throne, which God created": a created thing, never a point, a sun or
 * a figure, because God is not pictured. Its light falls over the gardens. Under it, the seven gardens as stepped
 * terraces, each with a hedge of trees along its brow, the highest (al-Firdaus) nearest the Throne and brightest; the
 * rivers of Paradise run down from it (Bukhari 7423: "from it the rivers of Paradise gush forth"). At the waist, the
 * bridge over the dark between the two. Below, the Fire's seven levels as strata of cracked rock with ember light in
 * their seams, narrowing to the lowest depth (4:145). No one is drawn anywhere, and no flame is shaped. Each level is
 * a button that takes the reader down the scroll to that level (onPick).
 */

export const W = 400;
const C = W / 2;
const TT = 14; // the canopy's top
const TB = 80; // the canopy's base
const LH = 34; // one level's height (about 30 px on a phone)
const PT = TB + 18; // the gardens' top
const PB = PT + 7 * LH; // the gardens' foot
const BH = 44; // the ground between the two
const FT = PB + BH; // the Fire's top
const FB = FT + 7 * LH; // the Fire's foot
export const H = FB + 36;

const r1 = (n) => Math.round(n * 10) / 10;
const rnd = (n) => Math.abs(Math.sin(n * 127.1 + 311.7) * 43758.5453) % 1;
const G_HALF = (i) => 96 + (i * (188 - 96)) / 6; // a garden's half width at its foot
const F_HALF = (i) => 190 - (i * (190 - 92)) / 6; // a Fire level's half width at its top

export const LEVELS = [
  ...PARADISE.map((l, i) => ({ id: l.id, side: 'paradise', i, y0: PT + i * LH, y1: PT + (i + 1) * LH })),
  ...FIRE.map((l, i) => ({ id: l.id, side: 'fire', i, y0: FT + i * LH, y1: FT + (i + 1) * LH })),
];

// a name that fits its course: smaller type only when a long name (an English meaning, say) would overrun it
function fit(text, width, max = 18) {
  const est = text.length * 0.47; // the body face's average letter, as a share of its size
  return Math.max(11.5, Math.min(max, (width * 0.86) / est));
}

function act(fn) {
  return {
    onClick: fn,
    onKeyDown: (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        fn();
      }
    },
  };
}

// ── the gardens ─────────────────────────────────────────

// garden light: brightest under the Throne, deepening to the green-gold of the lower gardens
const STONE_TOP = ['#fff6dc', '#fbefcc', '#f3e6b4', '#e9dca0', '#dcd08e', '#cec683', '#beba78'];
const STONE_FOOT = ['#e8cf93', '#dcc283', '#d0b674', '#c2aa68', '#b39e5e', '#a39255', '#93864c'];
const LEAF = ['#7fa35a', '#749a52', '#6a904b', '#5f8644', '#557c3e', '#4b7238', '#426832'];

function Garden({ l, name, onPick }) {
  const { i, y0, y1 } = l;
  const foot = G_HALF(i);
  const brow = foot - 7; // each terrace leans back a little
  const hedge = y0 + 10; // the line of trees along the brow
  const face = `${r1(C - brow)},${hedge} ${r1(C + brow)},${hedge} ${r1(C + foot)},${y1} ${r1(C - foot)},${y1}`;
  // the hedge: overlapping crowns along the brow, in two tones, with a few taller trees at the ends
  const crowns = [];
  const n = Math.round((brow * 2) / 9);
  for (let k = 0; k <= n; k++) {
    const x = C - brow + (k * brow * 2) / n;
    const r = 3.8 + rnd(i * 31 + k) * 2.8;
    crowns.push(<circle key={`c${k}`} cx={r1(x)} cy={r1(hedge - r * 0.35)} r={r1(r)} fill={LEAF[i]} />);
  }
  for (let k = 0; k <= n; k += 2) {
    const x = C - brow + (k * brow * 2) / n + 2;
    const r = 2.4 + rnd(i * 17 + k) * 1.8;
    crowns.push(<circle key={`h${k}`} cx={r1(x - 1)} cy={r1(hedge - r - 2.4)} r={r1(r)} fill="#b9d98a" opacity=".55" />);
  }
  const tall = [-1, 1].map((s) => {
    const x = C + s * (brow - 5);
    return (
      <g key={s}>
        <ellipse cx={x} cy={hedge - 9} rx="3.6" ry="9" fill={LEAF[Math.min(6, i + 1)]} />
        <ellipse cx={x - 1} cy={hedge - 11} rx="1.6" ry="5" fill="#c6e39a" opacity=".45" />
      </g>
    );
  });
  // the rivers running down from al-Firdaus, one at each side of the name
  const rivers = [-1, 1].map((s) => {
    const xt = C + s * brow * 0.62;
    const xb = C + s * foot * 0.62;
    return (
      <g key={s}>
        <path d={`M${r1(xt)} ${hedge - 1} L${r1(xb)} ${y1}`} stroke="#bfe8f4" strokeWidth="2.8" strokeLinecap="round" opacity=".85" />
        <path d={`M${r1(xt)} ${hedge - 1} L${r1(xb)} ${y1}`} stroke="#fff" strokeWidth="1" strokeLinecap="round" opacity=".9" />
        <ellipse cx={r1(xb)} cy={y1 - 0.5} rx="6" ry="1.8" fill="#e6f8ff" opacity=".7" />
      </g>
    );
  });
  const w = 2 * foot * 0.62 - 22; // the room between the two rivers
  return (
    <g className="ab-hit ab-dlv" style={{ '--d': `${i * 55}ms` }} data-level={l.id} role="button" tabIndex={0} aria-label={`${name}, garden ${i + 1} of 7`} {...act(() => onPick(l.id))}>
      <polygon points={face} fill={`url(#ab-gs${i})`} className="ab-course" />
      <polygon points={face} fill="url(#ab-pat-wall)" opacity=".55" />
      <polygon points={face} fill="url(#ab-gold-side)" opacity=".5" />
      {rivers}
      {crowns}
      {tall}
      <path d={`M${r1(C - foot)} ${y1 - 0.6} H${r1(C + foot)}`} stroke="#6f5524" strokeOpacity=".55" strokeWidth="1.2" />
      <text x={C} y={y1 - 6.5} textAnchor="middle" className="ab-t-g" style={{ fontSize: `${fit(name, w)}px` }}>
        {name}
      </text>
      <text x={r1(C - foot + 12)} y={y1 - 6.5} className="ab-t-num">
        {i + 1}
      </text>
    </g>
  );
}

// ── the Fire ────────────────────────────────────────────

function Stratum({ l, name, onPick }) {
  const { i, y0, y1 } = l;
  const top = F_HALF(i);
  const foot = F_HALF(i + 1) + 4;
  const ledge = `${r1(C - top)},${y0} ${r1(C + top)},${y0} ${r1(C + foot)},${y1} ${r1(C - foot)},${y1}`;
  // a few cracks with ember light in them, never shaped as flames
  const cracks = [];
  for (let k = 0; k < 3; k++) {
    const side = k % 2 ? 1 : -1;
    const x = Math.max(C - foot + 30, Math.min(C + foot - 14, C + side * (top * (0.5 + rnd(i * 7 + k) * 0.3))));
    const y = y0 + 4;
    let d = `M${r1(x)} ${y}`;
    let cx = x;
    let cy = y;
    for (let j = 0; j < 4; j++) {
      cx += (rnd(i * 11 + k * 5 + j) - 0.5) * 7;
      cy += LH * (0.12 + rnd(i * 13 + k + j * 3) * 0.1);
      d += ` L${r1(cx)} ${r1(Math.min(cy, y1 - 2))}`;
      if (j === 1) d += ` l${r1((rnd(k + j) - 0.5) * 10)} ${r1(LH * 0.1)} M${r1(cx)} ${r1(cy)}`;
    }
    cracks.push(<path key={k} d={d} stroke="#ff8a45" strokeWidth="1" strokeLinejoin="round" fill="none" opacity={0.6 + i * 0.05} filter="url(#ab-ember)" />);
  }
  const w = 2 * foot - 40;
  return (
    <g className="ab-hit ab-dlv ab-dlv-f" style={{ '--d': `${(7 + i) * 55}ms` }} data-level={l.id} role="button" tabIndex={0} aria-label={`${name}, level ${i + 1} of 7`} {...act(() => onPick(l.id))}>
      <polygon points={ledge} fill={`url(#ab-fs${i})`} className="ab-course" />
      <polygon points={ledge} fill="url(#ab-pat-rock)" opacity=".5" />
      {/* the seam of ember light along the top of each level */}
      <path d={`M${r1(C - top + 3)} ${y0 + 0.8} H${r1(C + top - 3)}`} stroke="#ff8a45" strokeWidth="2.2" opacity={0.5 + i * 0.06} filter="url(#ab-ember)" />
      <path d={`M${r1(C - top + 3)} ${y0 + 0.8} H${r1(C + top - 3)}`} stroke="#ffd2a0" strokeWidth=".6" opacity={0.3 + i * 0.05} />
      {cracks}
      <text x={C} y={y1 - 10} textAnchor="middle" className="ab-t-f" style={{ fontSize: `${fit(name, w, 17)}px` }}>
        {name}
      </text>
      <text x={r1(C - foot + 12)} y={y1 - 10} className="ab-t-num ab-t-num-f">
        {i + 1}
      </text>
    </g>
  );
}

export default function AbodesDiagram({ mode, say, onPick, className = '' }) {
  const canopy = `M${C - 156} ${TB} C${C - 126} ${TT - 6}, ${C + 126} ${TT - 6}, ${C + 156} ${TB} Z`;
  const inner = `M${C - 132} ${TB - 6} C${C - 104} ${TT + 10}, ${C + 104} ${TT + 10}, ${C + 132} ${TB - 6} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`ab-diagram ${className}`} role="group" aria-label="The two abodes: the Throne, the seven gardens, the ground between and the seven levels of the Fire">
      <defs>
        {/* gilding: dark bronze at the base, bright gold, a pale crest */}
        <linearGradient id="ab-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3c8" />
          <stop offset=".35" stopColor="#f0cd86" />
          <stop offset=".7" stopColor="#c08a3e" />
          <stop offset="1" stopColor="#7a5122" />
        </linearGradient>
        <linearGradient id="ab-gold-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity=".35" />
          <stop offset=".25" stopColor="#000" stopOpacity="0" />
          <stop offset=".75" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".35" />
        </linearGradient>
        <linearGradient id="ab-inner" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffaf0" stopOpacity=".95" />
          <stop offset="1" stopColor="#f6dca0" stopOpacity=".85" />
        </linearGradient>
        {/* the light from the canopy over the gardens: broad, falling, never from a point */}
        <linearGradient id="ab-fall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff1c8" stopOpacity=".2" />
          <stop offset="1" stopColor="#fff1c8" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="ab-halo" cx="50%" cy="60%" r="50%">
          <stop offset="0" stopColor="#ffe9b0" stopOpacity=".5" />
          <stop offset=".6" stopColor="#d9a54e" stopOpacity=".12" />
          <stop offset="1" stopColor="#d9a54e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ab-chasm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d0c18" stopOpacity="0" />
          <stop offset=".5" stopColor="#0a0910" stopOpacity=".85" />
          <stop offset="1" stopColor="#3a1209" stopOpacity=".9" />
        </linearGradient>
        {GARDEN_GRADIENTS}
        {FIRE_GRADIENTS}
        {/* painted grain: stone in the gardens' walls, rough rock in the Fire */}
        <filter id="ab-grain-f" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".9 .5" numOctaves="2" seed="4" />
          <feColorMatrix values="0 0 0 0 .35  0 0 0 0 .25  0 0 0 0 .12  0 0 0 .55 0" />
        </filter>
        <pattern id="ab-pat-wall" width="400" height="760" patternUnits="userSpaceOnUse">
          <rect width="400" height="760" filter="url(#ab-grain-f)" />
        </pattern>
        <filter id="ab-rock-f" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="turbulence" baseFrequency=".035 .09" numOctaves="3" seed="9" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1.6 -.55" />
        </filter>
        <pattern id="ab-pat-rock" width="400" height="760" patternUnits="userSpaceOnUse">
          <rect width="400" height="760" filter="url(#ab-rock-f)" />
        </pattern>
        <filter id="ab-ember" x="-20%" y="-200%" width="140%" height="500%">
          <feGaussianBlur stdDeviation="1.6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="ab-bloom" x="-30%" y="-60%" width="160%" height="220%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id="ab-mist" x="-20%" y="-200%" width="140%" height="500%">
          <feGaussianBlur stdDeviation="3.5" />
        </filter>
        <filter id="ab-shadow" x="-10%" y="-10%" width="120%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#000" floodOpacity=".55" />
        </filter>
      </defs>

      {/* the canopy's halo and the light that falls from it over the gardens */}
      <ellipse cx={C} cy={TB - 14} rx="196" ry="70" fill="url(#ab-halo)" />
      {/* clouds of light at the canopy's sides */}
      {[
        [C - 150, TB - 4, 46, 12],
        [C + 150, TB - 4, 46, 12],
        [C - 118, TB + 6, 54, 9],
        [C + 118, TB + 6, 54, 9],
        [C, TB + 10, 120, 8],
      ].map(([x, y, rx, ry], k) => (
        <ellipse key={k} cx={x} cy={y} rx={rx} ry={ry} fill="#fff4d6" opacity=".35" filter="url(#ab-mist)" />
      ))}

      {/* the Throne: a wide gilded canopy, a created thing, with its label inside it */}
      <g className="ab-hit ab-throne" data-level="throne" role="button" tabIndex={0} aria-label={say('The Throne, which God created')} {...act(() => onPick('throne'))}>
        <path d={canopy} fill="#f0cd86" opacity=".45" filter="url(#ab-bloom)" />
        <path d={canopy} fill="url(#ab-gold)" stroke="#fff0c0" strokeWidth="1" className="ab-course" />
        <path d={canopy} fill="url(#ab-gold-side)" />
        <path d={inner} fill="url(#ab-inner)" stroke="#a87634" strokeWidth=".8" />
        {/* the canopy's folds */}
        <clipPath id="ab-inner-clip">
          <path d={inner} />
        </clipPath>
        <g clipPath="url(#ab-inner-clip)">
          {Array.from({ length: 21 }, (_, k) => {
            const x = C - 130 + k * 13;
            return <path key={k} d={`M${x} ${TB - 6} Q${C + (x - C) * 0.55} ${TT + 14} ${C + (x - C) * 0.35} ${TT}`} stroke="#c9974a" strokeOpacity=".28" strokeWidth="1" fill="none" />;
          })}
        </g>
        {/* the arcade along its base and a row of studs */}
        {Array.from({ length: 13 }, (_, k) => {
          const x = C - 130 + k * 20;
          return <path key={k} d={`M${x} ${TB - 1} v-7 a10 7 0 0 1 20 0 v7`} fill="#5c3d18" fillOpacity=".55" stroke="#fff0c0" strokeOpacity=".6" strokeWidth=".7" />;
        })}
        <path d={`M${C - 156} ${TB} H${C + 156}`} stroke="#fff3c8" strokeWidth="1.4" />
        {Array.from({ length: 16 }, (_, k) => (
          <path key={k} d={`M${C - 150 + k * 20} ${TB + 0.5} q10 9 20 0`} fill="#d9a54e" fillOpacity=".5" stroke="#fff0c0" strokeOpacity=".55" strokeWidth=".7" />
        ))}
        <text x={C} y={TT + 34} textAnchor="middle" className="ab-t-throne">
          The Throne
        </text>
        <text x={C} y={TT + 50} textAnchor="middle" className="ab-t-sub">
          {say('which God created')}
        </text>
      </g>

      {/* the two sides, named in the empty corners */}
      <text x={12} y={PT + 20} className="ab-t-side ab-g">
        Paradise
      </text>
      <text x={12} y={PT + 37} className="ab-t-hint">
        seven gardens
      </text>
      <text x={W - 12} y={PT + 20} textAnchor="end" className="ab-t-hint">
        the highest
      </text>
      <text x={12} y={FB - 18} className="ab-t-side ab-f">
        The Fire
      </text>
      <text x={12} y={FB - 1} className="ab-t-hint">
        seven levels
      </text>
      <text x={W - 12} y={FB - 1} textAnchor="end" className="ab-t-hint">
        the lowest depth
      </text>

      <g filter="url(#ab-shadow)">
        {LEVELS.filter((l) => l.side === 'paradise').map((l) => (
          <Garden key={l.id} l={l} name={stopName(stopById[l.id], mode)} onPick={onPick} />
        ))}
      </g>
      {/* mist where one garden meets the next */}
      {PARADISE.slice(1).map((_, k) => (
        <ellipse key={k} cx={C} cy={PT + (k + 1) * LH + 1} rx={G_HALF(k) * 0.9} ry="2.4" fill="#fffaf0" opacity=".35" filter="url(#ab-mist)" pointerEvents="none" />
      ))}

      {/* the ground between: a dark gulf with ember light rising from below, and the bridge laid over it */}
      <g className="ab-hit ab-between" data-level="between" role="button" tabIndex={0} aria-label="Between the two: the bridge, the wall with a door and the heights" {...act(() => onPick('between'))}>
        <rect x={C - 194} y={PB + 2} width="388" height={BH - 2} rx="10" fill="url(#ab-chasm)" />
        <path d={`M${C - 196} ${PB + BH / 2 + 4} Q${C} ${PB + BH / 2 - 8} ${C + 196} ${PB + BH / 2 + 4}`} stroke="#f6e7c2" strokeWidth="2.2" fill="none" opacity=".5" filter="url(#ab-ember)" />
        <path d={`M${C - 196} ${PB + BH / 2 + 4} Q${C} ${PB + BH / 2 - 8} ${C + 196} ${PB + BH / 2 + 4}`} stroke="#fffaf0" strokeWidth=".9" fill="none" className="ab-bridge" />
        <rect x={C - 74} y={PB + BH / 2 - 15} width="148" height="26" rx="4" fill="#17131f" stroke="#c9a6ff" strokeOpacity=".5" />
        <rect x={C - 70} y={PB + BH / 2 - 11} width="140" height="18" rx="2" fill="none" stroke="#c9a6ff" strokeOpacity=".22" />
        <text x={C} y={PB + BH / 2 + 3} textAnchor="middle" className="ab-t-between">
          Between the two
        </text>
      </g>

      {/* the glow of the lowest depth, under the last level */}
      <ellipse cx={C} cy={FB - 6} rx="92" ry="22" fill="#ff6a2a" opacity=".38" filter="url(#ab-bloom)" />
      <g filter="url(#ab-shadow)">
        {LEVELS.filter((l) => l.side === 'fire').map((l) => (
          <Stratum key={l.id} l={l} name={stopName(stopById[l.id], mode)} onPick={onPick} />
        ))}
      </g>
      {/* embers drifting up from below, only round sparks */}
      {Array.from({ length: 14 }, (_, k) => (
        <circle key={k} className="ab-spark" style={{ '--d': `${(k * 0.43) % 4}s` }} cx={r1(C - 110 + rnd(k * 9) * 220)} cy={r1(FT + 40 + rnd(k * 5) * (FB - FT))} r={r1(0.7 + rnd(k) * 1.1)} fill="#ffb070" opacity=".75" pointerEvents="none" />
      ))}
    </svg>
  );
}

const GARDEN_GRADIENTS = Array.from({ length: 7 }, (_, i) => (
  <linearGradient key={i} id={`ab-gs${i}`} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor={STONE_TOP[i]} />
    <stop offset="1" stopColor={STONE_FOOT[i]} />
  </linearGradient>
));
const FIRE_GRADIENTS = Array.from({ length: 7 }, (_, i) => (
  <linearGradient key={i} id={`ab-fs${i}`} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor={['#4a2a22', '#43251e', '#3b201b', '#341c18', '#2d1815', '#261412', '#20100f'][i]} />
    <stop offset=".7" stopColor={['#2c1714', '#271411', '#22110f', '#1d0f0d', '#190c0b', '#150a09', '#120808'][i]} />
    <stop offset="1" stopColor={['#5a2416', '#5e2416', '#632416', '#6a2516', '#722616', '#7c2816', '#8a2b16'][i]} />
  </linearGradient>
));
