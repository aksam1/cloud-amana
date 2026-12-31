import { FIRE, PARADISE, stopById, stopName } from '../lib/abodes.js';
import ThroneCrown from './AbodesThrone.jsx';

/*
 * The first screen of the two abodes (#/abodes): one flat drawing of the whole, sized to fit a phone's screen.
 *
 * At the top, a plain golden arch labelled "The Throne, which God created": a created thing, never a point, a sun or a
 * figure, because God is not pictured. Under it, the seven gardens as solid terraces with trees along their brows, the
 * highest (al-Firdaus) nearest the Throne and brightest; the rivers of Paradise run down from it (Bukhari 7423: "from
 * it the rivers of Paradise gush forth"). At the waist, the bridge over the dark between the two. Below, the Fire's
 * seven levels as solid rock with molten light in the cracks, narrowing to the lowest depth (4:145). No one is drawn
 * anywhere, and no flame is shaped. Each level is a button that takes the reader down the scroll to it (onPick).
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
const THRONE_HALF = 44; // the Throne: narrower than the top of al-Firdaus (G_HALF(0) - 14)
const G_HALF = (i) => 80 + (i * (188 - 80)) / 6; // a garden's half width at its foot: the higher, the smaller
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

// one step of colour for each level: the gardens from ivory gold down to deep green, the Fire from coral to dark wine
const GARDEN = ['#ffe9a0', '#ffd257', '#c9e265', '#8fd668', '#58c26a', '#2fae7c', '#1c9488'];
const BROW = ['#fff6d4', '#ffe9a0', '#e6f59a', '#bdf08c', '#8ee38c', '#63d3a0', '#4fc3b6'];
const ROCK = ['#ff6a4d', '#ec4b52', '#d13657', '#b0285a', '#8c1f58', '#6a1850', '#4b1244'];
const SEAM = ['#ffd08a', '#ffb870', '#ffa35f', '#ff9155', '#ff7f4d', '#ff6f48', '#ff6244'];

// ── the gardens ─────────────────────────────────────────

function Garden({ l, name, onPick }) {
  const { i, y0, y1 } = l;
  // one smooth body widening downward, the mirror of the Fire: each garden starts where the one above it ends
  const top = i === 0 ? G_HALF(0) - 14 : G_HALF(i - 1);
  const foot = G_HALF(i);
  const face = `${r1(C - top)},${y0} ${r1(C + top)},${y0} ${r1(C + foot)},${y1 + 0.6} ${r1(C - foot)},${y1 + 0.6}`;
  const w = 2 * top * 0.74 - 12; // the room between the two rivers
  return (
    <g className="ab-hit ab-dlv" style={{ '--d': `${i * 55}ms` }} data-level={l.id} role="button" tabIndex={0} aria-label={`${name}, garden ${i + 1} of 7`} {...act(() => onPick(l.id))}>
      <polygon points={face} fill={GARDEN[i]} className="ab-course" />
      <polygon points={`${r1(C + top * 0.86)},${y0} ${r1(C + top)},${y0} ${r1(C + foot)},${y1 + 0.6} ${r1(C + foot * 0.86)},${y1 + 0.6}`} fill="#0f6a6a" opacity=".22" />
      <path d={`M${r1(C - top)} ${y0 + 2} H${r1(C + top)}`} stroke={BROW[i]} strokeWidth="4" />
      {/* the rivers running down from al-Firdaus */}
      {[-1, 1].map((s) => (
        <path key={s} d={`M${r1(C + s * top * 0.74)} ${y0} Q${r1(C + s * ((top + foot) / 2) * 0.74 + s * 4)} ${r1((y0 + y1) / 2)} ${r1(C + s * foot * 0.74)} ${y1 + 0.6}`} stroke="#3fc0e8" strokeWidth={r1(4 + i * 0.7)} fill="none" />
      ))}
      <text x={C} y={y1 - 10} textAnchor="middle" className="ab-t-g" style={{ fontSize: `${fit(name, w)}px` }}>
        {name}
      </text>
      <text x={r1(C - foot + 15)} y={y1 - 10} className="ab-t-num">
        {i + 1}
      </text>
    </g>
  );
}

// small round trees standing on a garden's brow, drawn after the gardens so none is cut by the one above it
function Trees({ i, y0 }) {
  const top = i === 0 ? G_HALF(0) - 14 : G_HALF(i - 1);
  const edge = G_HALF(i);
  const out = [];
  for (const s of [-1, 1]) {
    const x = C + s * ((top + edge) / 2 - 1);
    const y = y0 + LH * 0.52;
    const h = 1 + rnd(i * 3 + s) * 0.25;
    const col = [['#ff9fc0', '#ff7aa8'], ['#58c26a', '#2f9a6a'], ['#ffb45a', '#f08a3a']][(i + (s > 0 ? 1 : 0)) % 3];
    out.push(
      <g key={s} transform={`translate(${r1(x + s * 3)} ${r1(y)}) scale(${r1(h)})`}>
        <rect x="-1.1" y="-6" width="2.2" height="8" rx="1" fill="#7a3b5e" />
        <circle cy="-10" r="6" fill={col[1]} />
        <circle cx="-1.4" cy="-11.2" r="4.2" fill={col[0]} />
      </g>,
    );
  }
  return <g pointerEvents="none">{out}</g>;
}

// ── the Fire ────────────────────────────────────────────

function Stratum({ l, name, onPick }) {
  const { i, y0, y1 } = l;
  const top = F_HALF(i);
  const foot = F_HALF(i + 1) + 4;
  const ledge = `${r1(C - top)},${y0} ${r1(C + top)},${y0} ${r1(C + foot)},${y1 + 0.6} ${r1(C - foot)},${y1 + 0.6}`;
  // a few cracks with molten light in them, never shaped as flames
  const cracks = [-1, 1].map((side) => {
    let x = C + side * (foot - (side < 0 ? 40 : 24));
    let y = y0 + 3;
    let d = `M${r1(x)} ${y}`;
    for (let j = 0; j < 3; j++) {
      x += (j % 2 ? 1 : -1) * (3 + rnd(i * 11 + j + side) * 4);
      y += LH * (0.16 + rnd(i * 13 + j * 3) * 0.1);
      d += ` L${r1(x)} ${r1(y)}`;
    }
    return <path key={side} d={d} stroke={SEAM[i]} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" fill="none" />;
  });
  const w = 2 * foot - 40;
  return (
    <g className="ab-hit ab-dlv ab-dlv-f" style={{ '--d': `${(7 + i) * 55}ms` }} data-level={l.id} role="button" tabIndex={0} aria-label={`${name}, level ${i + 1} of 7`} {...act(() => onPick(l.id))}>
      <polygon points={ledge} fill={ROCK[i]} className="ab-course" />
      <polygon points={`${r1(C + top * 0.86)},${y0} ${r1(C + top)},${y0} ${r1(C + foot)},${y1 + 0.6} ${r1(C + foot * 0.86)},${y1 + 0.6}`} fill="#2a0838" opacity=".3" />
      <path d={`M${r1(C - top)} ${y0 + 1.5} H${r1(C + top)}`} stroke={SEAM[i]} strokeWidth="3" />
      {cracks}
      <text x={C} y={y1 - 11} textAnchor="middle" className="ab-t-f" style={{ fontSize: `${fit(name, w, 17)}px` }}>
        {name}
      </text>
      <text x={r1(C - foot + 13)} y={y1 - 11} className="ab-t-num ab-t-num-f">
        {i + 1}
      </text>
    </g>
  );
}

export default function AbodesDiagram({ mode, say, onPick, className = '' }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`ab-diagram ${className}`} role="group" aria-label="The two abodes: the Throne, the seven gardens, the ground between and the seven levels of the Fire">
      {[[24, 150], [372, 120], [46, 236], [350, 214], [20, 300], [384, 286], [150, 22], [262, 34]].map(([x, y], k) => (
        <circle key={k} cx={x} cy={y} r={1.6 + (k % 3) * 0.7} fill={['#ffd968', '#fff', '#b9a2ff'][k % 3]} opacity=".8" pointerEvents="none" />
      ))}

      {/* the Throne: a plain golden arch, a created thing, with its label beside it */}
      <g className="ab-hit ab-throne" data-level="throne" role="button" tabIndex={0} aria-label={say('The Throne, which God created')} {...act(() => onPick('throne'))}>
        {/* the smallest and brightest piece, a crown at the tip: narrower than the top of al-Firdaus, so the outline
            keeps narrowing upward; its label stands in the corner, where it can be read on a phone */}
        <ThroneCrown p="abt" cx={C} base={TB} half={THRONE_HALF} height={48} joinTo={G_HALF(0) - 14} joinY={PT} />
        <text x={12} y={TT + 30} className="ab-t-throne ab-t-throne-out">
          The Throne
        </text>
        <text x={12} y={TT + 47} className="ab-t-sub ab-t-sub-out">
          {say('which God')}
        </text>
        <text x={12} y={TT + 62} className="ab-t-sub ab-t-sub-out">
          created
        </text>
      </g>

      {/* a quiet aside opposite the Throne's label: the shape shows what is higher and lower, not how big anything is
          (the Quran calls it "the Great Throne", 9:129) */}
      <text x={W - 12} y={TT + 30} textAnchor="end" className="ab-t-hint ab-t-scale">
        drawn to
      </text>
      <text x={W - 12} y={TT + 45} textAnchor="end" className="ab-t-hint ab-t-scale">
        show height,
      </text>
      <text x={W - 12} y={TT + 60} textAnchor="end" className="ab-t-hint ab-t-scale">
        not real size
      </text>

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

      <g>
        {LEVELS.filter((l) => l.side === 'paradise').map((l) => (
          <Garden key={l.id} l={l} name={stopName(stopById[l.id], mode)} onPick={onPick} />
        ))}
      </g>
      {LEVELS.filter((l) => l.side === 'paradise').map((l) => (
        <Trees key={l.id} i={l.i} y0={l.y0} />
      ))}

      {/* the ground between: a dark gulf, and the bridge laid over it */}
      <g className="ab-hit ab-between" data-level="between" role="button" tabIndex={0} aria-label="Between the two: the bridge, the wall with a door and the heights" {...act(() => onPick('between'))}>
        <rect x={C - 194} y={PB + 3} width="388" height={BH - 5} rx="12" fill="#2a1b80" className="ab-course" />
        <path d={`M${C - 190} ${PB + BH / 2 + 6} Q${C} ${PB + BH / 2 - 8} ${C + 190} ${PB + BH / 2 + 6}`} stroke="#ffd968" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x={C - 78} y={PB + BH / 2 - 15} width="156" height="28" rx="14" fill="#8a5cff" />
        <text x={C} y={PB + BH / 2 + 4} textAnchor="middle" className="ab-t-between">
          Between the two
        </text>
      </g>

      {LEVELS.filter((l) => l.side === 'fire').map((l) => (
        <Stratum key={l.id} l={l} name={stopName(stopById[l.id], mode)} onPick={onPick} />
      ))}
      {/* sparks drifting up from below, only round */}
      {Array.from({ length: 12 }, (_, k) => (
        <circle key={k} className="ab-spark" style={{ '--d': `${(k * 0.43) % 4}s` }} cx={r1(C - 110 + rnd(k * 9) * 220)} cy={r1(FT + 40 + rnd(k * 5) * (FB - FT))} r={r1(1.2 + rnd(k) * 1.2)} fill="#ffb870" pointerEvents="none" />
      ))}
    </svg>
  );
}
