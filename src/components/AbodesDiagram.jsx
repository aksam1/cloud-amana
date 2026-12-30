import { FIRE, PARADISE, stopById, stopName } from '../lib/abodes.js';

/*
 * The first screen of the two abodes (#/abodes): one diagram of the whole, sized to fit a phone's screen.
 *
 * At the top, a wide canopy labelled "The Throne, which God created": a created thing, never a point, a sun or a
 * figure, because God is not pictured. Under it, the seven gardens as terraces of light, the highest (al-Firdaus)
 * nearest the Throne and the lowest the widest ("a garden as wide as the heavens and earth", 3:133). At the waist,
 * the ground between the two. Below, the Fire's seven levels as courses of dark stone with faint ember seams,
 * narrowing to the lowest depth (4:145). No one is drawn anywhere. Each level is a button: it takes the reader down
 * the scroll to that level (onPick).
 */

export const W = 400;
const C = W / 2;
const TH = 72; // the Throne's canopy, from 0 to here
const LH = 36; // one level's height (about 30 px on a phone)
const GAP = 3; // the seam between two levels
const PT = TH + 10; // the gardens' top
const PB = PT + 7 * LH; // the gardens' foot
const BH = 46; // the ground between the two
const FT = PB + BH; // the Fire's top
const FB = FT + 7 * LH; // the Fire's foot
export const H = FB + 34;

const lerp = (a, b, t) => a + (b - a) * t;
const r1 = (n) => Math.round(n * 10) / 10;
const G_TOP = 96; // half the width at the highest garden
const WIDE = 190; // half the width at the waist
const F_FOOT = 74; // half the width at the lowest depth
const halfAt = (y) => (y <= PB ? lerp(G_TOP, WIDE, (y - PT) / (PB - PT)) : y < FT ? WIDE : lerp(WIDE, F_FOOT, (y - FT) / (FB - FT)));
const quad = (y0, y1) => {
  const a = halfAt(y0);
  const b = halfAt(y1);
  return `${r1(C - a)},${y0} ${r1(C + a)},${y0} ${r1(C + b)},${y1} ${r1(C - b)},${y1}`;
};

export const LEVELS = [
  ...PARADISE.map((l, i) => ({ id: l.id, side: 'paradise', i, y0: PT + i * LH, y1: PT + (i + 1) * LH - GAP })),
  ...FIRE.map((l, i) => ({ id: l.id, side: 'fire', i, y0: FT + i * LH + GAP, y1: FT + (i + 1) * LH })),
];

// garden light: ivory near the Throne, deepening to the green-gold of the gardens below
const GARDEN = ['#fbf0cf', '#f3e3b0', '#e8d898', '#d6d08a', '#bfc884', '#a6bd7e', '#8fb07a'];
const STONE = ['#3b2724', '#33211f', '#2c1c1b', '#251818', '#1f1415', '#191112', '#140d0f'];

// a name that fits its course: smaller type only when a long name (an English meaning, say) would overrun it
function fit(text, width, max = 19) {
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

export default function AbodesDiagram({ mode, say, onPick, className = '' }) {
  const canopy = `M${C - 150} ${TH - 4} C${C - 118} ${6}, ${C + 118} ${6}, ${C + 150} ${TH - 4} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`ab-diagram ${className}`} role="group" aria-label="The two abodes: the Throne, the seven gardens, the ground between and the seven levels of the Fire">
      <defs>
        <linearGradient id="ab-canopy" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff6dc" stopOpacity=".55" />
          <stop offset=".7" stopColor="#f0cd86" stopOpacity=".18" />
          <stop offset="1" stopColor="#f0cd86" stopOpacity=".05" />
        </linearGradient>
        <linearGradient id="ab-sheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".28" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ab-glowdown" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3cf" stopOpacity=".22" />
          <stop offset="1" stopColor="#fff3cf" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* a soft wash of light from the canopy down over the gardens */}
      <polygon points={`${C - 160},${TH} ${C + 160},${TH} ${C + WIDE + 6},${PB} ${C - WIDE - 6},${PB}`} fill="url(#ab-glowdown)" />

      {/* the Throne: a wide canopy, a created thing, with its label inside it */}
      <g className="ab-hit ab-throne" data-level="throne" role="button" tabIndex={0} aria-label={say('The Throne, which God created')} {...act(() => onPick('throne'))}>
        <path d={canopy} fill="url(#ab-canopy)" stroke="#f0cd86" strokeWidth="1.6" />
        <path d={`M${C - 150} ${TH - 4} H${C + 150}`} stroke="#f0cd86" strokeWidth="1.6" />
        {Array.from({ length: 15 }, (_, k) => (
          <path key={k} d={`M${C - 140 + k * 20} ${TH - 4} q10 8 20 0`} fill="none" stroke="#f0cd86" strokeOpacity=".55" strokeWidth="1" />
        ))}
        <text x={C} y={40} textAnchor="middle" className="ab-t-throne">
          The Throne
        </text>
        <text x={C} y={58} textAnchor="middle" className="ab-t-sub">
          {say('which God created')}
        </text>
      </g>

      {/* the two sides, named in the empty corners */}
      <text x={14} y={PT + 22} className="ab-t-side ab-g">
        Paradise
      </text>
      <text x={14} y={PT + 40} className="ab-t-hint">
        seven gardens
      </text>
      <text x={14} y={FB - 22} className="ab-t-side ab-f">
        The Fire
      </text>
      <text x={14} y={FB - 4} className="ab-t-hint">
        seven levels
      </text>
      <text x={W - 14} y={PT + 22} textAnchor="end" className="ab-t-hint">
        the highest
      </text>
      <text x={W - 14} y={FB - 4} textAnchor="end" className="ab-t-hint">
        the lowest depth
      </text>

      {LEVELS.map((l, n) => {
        const paradise = l.side === 'paradise';
        const name = stopName(stopById[l.id], mode);
        const width = 2 * Math.min(halfAt(l.y0), halfAt(l.y1));
        const mid = (l.y0 + l.y1) / 2;
        const label = `${name}, ${paradise ? 'garden' : 'level'} ${l.i + 1} of 7`;
        return (
          <g key={l.id} className={`ab-hit ab-dlv ${paradise ? 'ab-dlv-g' : 'ab-dlv-f'}`} style={{ '--d': `${n * 45}ms` }} data-level={l.id} role="button" tabIndex={0} aria-label={label} {...act(() => onPick(l.id))}>
            <polygon points={quad(l.y0, l.y1)} fill={paradise ? GARDEN[l.i] : STONE[l.i]} className="ab-course" />
            {paradise ? (
              <polygon points={quad(l.y0, l.y0 + 9)} fill="url(#ab-sheen)" opacity=".8" />
            ) : (
              <path d={`M${r1(C - halfAt(l.y0) + 8)} ${l.y0 + 1} H${r1(C + halfAt(l.y0) - 8)}`} stroke="#c2532c" strokeOpacity={0.5 - l.i * 0.05} strokeWidth="1" />
            )}
            <text x={C - width / 2 + 16} y={mid + 5} className={paradise ? 'ab-t-num' : 'ab-t-num ab-t-num-f'}>
              {l.i + 1}
            </text>
            <text x={C} y={mid + 6} textAnchor="middle" className={paradise ? 'ab-t-g' : 'ab-t-f'} style={{ fontSize: `${fit(name, width - 40)}px` }}>
              {name}
            </text>
          </g>
        );
      })}

      {/* the ground between: the bridge laid over the Fire, as one bright line, and the three things the Quran names there */}
      <g className="ab-hit ab-between" data-level="between" role="button" tabIndex={0} aria-label="Between the two: the bridge, the wall with a door and the heights" {...act(() => onPick('between'))}>
        <rect x={C - WIDE} y={PB + 2} width={2 * WIDE} height={BH - 4} fill="#000" fillOpacity="0" />
        <path d={`M${C - WIDE} ${PB + BH / 2} H${C + WIDE}`} stroke="#f6e7c2" strokeWidth="1.4" className="ab-bridge" />
        {[C - 130, C + 130].map((x) => (
          <circle key={x} cx={x} cy={PB + BH / 2} r="3" fill="#d9c7ff" />
        ))}
        <rect x={C - 78} y={PB + BH / 2 - 13} width="156" height="26" rx="13" fill="#15131f" stroke="#d9c7ff" strokeOpacity=".55" />
        <text x={C} y={PB + BH / 2 + 5} textAnchor="middle" className="ab-t-between">
          Between the two
        </text>
      </g>
    </svg>
  );
}
