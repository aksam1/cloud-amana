import { FIRE, PARADISE, stopById, stopName } from '../lib/abodes.js';
import ThroneCrown from './AbodesThrone.jsx';

/*
 * The first screen of the two abodes (#/abodes): one flat drawing of the whole, sized to fit a phone's screen.
 *
 * Only what the Quran and a sahih hadith place is placed. At the top, a plain golden arch labelled "The Throne, which
 * God created": a created thing, never a point, a sun or a figure, because God is not pictured. Under it al-Firdaus,
 * the highest (Bukhari 7423), with the rivers of Paradise running down from it through the hundred levels of the same
 * hadith, drawn as fine lines that nobody is asked to count. At the waist, the bridge over the dark between the two.
 * Below, the Fire: its seven gates in one row (15:44), and rock with molten light in the cracks, narrowing to the
 * lowest depths (4:145). The other names of both sides float on their side in no order, without a number. No one is
 * drawn anywhere, and no flame is shaped. Each part is a button that takes the reader down the scroll (onPick).
 */

export const W = 400;
const C = W / 2;
const TT = 14; // the canopy's top
const TB = 80; // the canopy's base
const PT = TB + 18; // the top of al-Firdaus
const PF = PT + 40; // its foot, where the hundred levels begin
const PB = PF + 200; // the foot of Paradise
const BH = 42; // the ground between the two
const FT = PB + BH; // the gates' top
const FG = FT + 58; // their foot
const FD = FG + 156; // where the lowest depths begin
const FB = FD + 42; // the Fire's foot
export const H = FB + 14;

const r1 = (n) => Math.round(n * 10) / 10;
const rnd = (n) => Math.abs(Math.sin(n * 127.1 + 311.7) * 43758.5453) % 1;
const THRONE_HALF = 44; // the Throne: narrower than the top of al-Firdaus
// half the width at a height: Paradise narrows upward, the Fire narrows downward
const G_HALF = (y) => 66 + ((y - PT) * (188 - 66)) / (PB - PT);
const F_HALF = (y) => 190 - ((y - FT) * (190 - 78)) / (FB - FT);

// where the names stand: [middle x, middle y, width]. In no order: the rows only follow the room there is.
const ROOM = {
  paradise: [
    [C - 50, PF + 34, 84],
    [C + 50, PF + 34, 84],
    [C - 66, PF + 98, 112],
    [C + 66, PF + 98, 112],
    [C - 84, PF + 164, 142],
    [C + 84, PF + 164, 142],
  ],
  fire: [
    [C - 106, FG + 27, 98],
    [C, FG + 27, 98],
    [C + 106, FG + 27, 98],
    [C - 62, FG + 77, 114],
    [C + 62, FG + 77, 114],
    [C - 52, FG + 127, 96],
    [C + 52, FG + 127, 96],
  ],
};

export const PLACES = [
  { id: 'firdaus', side: 'paradise', x: C, y: (PT + PF) / 2, w: 2 * G_HALF(PT) },
  ...PARADISE.filter((l) => l.id !== 'firdaus').map((l, i) => ({ id: l.id, side: 'paradise', x: ROOM.paradise[i][0], y: ROOM.paradise[i][1], w: ROOM.paradise[i][2] })),
  { id: 'gates', side: 'fire', x: C, y: (FT + FG) / 2, w: 2 * F_HALF(FT) },
  ...FIRE.map((l, i) => ({ id: l.id, side: 'fire', x: ROOM.fire[i][0], y: ROOM.fire[i][1], w: ROOM.fire[i][2] })),
  { id: 'depths', side: 'fire', x: C, y: (FD + FB) / 2, w: 2 * F_HALF(FD) },
];
const place = Object.fromEntries(PLACES.map((p) => [p.id, p]));

/** One line, or two of about the same length when one would be too long for its room. */
export function wrap(text, width, size) {
  const long = (t) => t.length * size * 0.52 > width - 14;
  if (!long(text) || !text.includes(' ')) return [text];
  const words = text.split(' ');
  let best = null;
  for (let i = 1; i < words.length; i++) {
    const two = [words.slice(0, i).join(' '), words.slice(i).join(' ')];
    const most = Math.max(two[0].length, two[1].length);
    if (!best || most < best.most) best = { two, most };
  }
  return best.two;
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

/** A slab of one side between two heights. */
const slab = (half, y0, y1) => `${r1(C - half(y0))},${y0} ${r1(C + half(y0))},${y0} ${r1(C + half(y1))},${y1} ${r1(C - half(y1))},${y1}`;
const shade = (half, y0, y1) => `${r1(C + half(y0) * 0.88)},${y0} ${r1(C + half(y0))},${y0} ${r1(C + half(y1))},${y1} ${r1(C + half(y1) * 0.88)},${y1}`;

/** A name of one side: a rounded seal, the same size in its row, with no number on it. */
function Seal({ id, name, d, onPick }) {
  const { side, x, y, w } = place[id];
  const lines = wrap(name, w, 14.5);
  const h = 40;
  return (
    <g className="ab-hit ab-dlv" style={{ '--d': `${d}ms` }} data-level={id} role="button" tabIndex={0} aria-label={name} {...act(() => onPick(id))}>
      <rect x={r1(x - w / 2)} y={r1(y - h / 2)} width={w} height={h} rx="15" className="ab-course" fill={side === 'paradise' ? '#fff6d4' : '#2a0838'} stroke={side === 'paradise' ? 'none' : '#ff9155'} strokeWidth="2" />
      <text textAnchor="middle" className={side === 'paradise' ? 'ab-t-g' : 'ab-t-f'} style={{ fontSize: '14.5px' }}>
        {lines.map((l, i) => (
          <tspan key={l} x={x} y={r1(y + 5 + (i - (lines.length - 1) / 2) * 15)}>
            {l}
          </tspan>
        ))}
      </text>
    </g>
  );
}

// small round trees standing along the two slopes of Paradise
function Trees() {
  const out = [];
  for (let i = 0; i < 6; i++)
    for (const s of [-1, 1]) {
      const y = PT + 24 + i * 40;
      const x = C + s * (G_HALF(y) + 2);
      const h = 1 + rnd(i * 3 + s) * 0.25;
      const col = [['#ff9fc0', '#ff7aa8'], ['#58c26a', '#2f9a6a'], ['#ffb45a', '#f08a3a']][(i + (s > 0 ? 1 : 0)) % 3];
      out.push(
        <g key={`${i}${s}`} transform={`translate(${r1(x)} ${r1(y)}) scale(${r1(h)})`}>
          <rect x="-1.1" y="-6" width="2.2" height="8" rx="1" fill="#7a3b5e" />
          <circle cy="-10" r="6" fill={col[1]} />
          <circle cx="-1.4" cy="-11.2" r="4.2" fill={col[0]} />
        </g>,
      );
    }
  return <g pointerEvents="none">{out}</g>;
}

export default function AbodesDiagram({ mode, say, onPick, className = '' }) {
  const nameOf = (id) => stopName(stopById[id], mode);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`ab-diagram ${className}`} role="group" aria-label="The two abodes: the Throne, al-Firdaus above the hundred levels of Paradise, the ground between, the seven gates of the Fire and its lowest depths, with the names of each side in no order">
      <defs>
        <linearGradient id="abg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e9dc58" />
          <stop offset=".35" stopColor="#8fd668" />
          <stop offset=".7" stopColor="#3fb478" />
          <stop offset="1" stopColor="#1c9488" />
        </linearGradient>
        <linearGradient id="abf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d13657" />
          <stop offset="1" stopColor="#6a1850" />
        </linearGradient>
      </defs>
      {[[24, 150], [372, 120], [46, 236], [350, 214], [20, 300], [384, 286], [150, 22], [262, 34]].map(([x, y], k) => (
        <circle key={k} cx={x} cy={y} r={1.6 + (k % 3) * 0.7} fill={['#ffd968', '#fff', '#b9a2ff'][k % 3]} opacity=".8" pointerEvents="none" />
      ))}

      {/* the Throne: a plain golden arch, a created thing, with its label beside it */}
      <g className="ab-hit ab-throne" data-level="throne" role="button" tabIndex={0} aria-label={say('The Throne, which God created')} {...act(() => onPick('throne'))}>
        {/* the smallest and brightest piece, a crown at the tip: narrower than the top of al-Firdaus, so the outline
            keeps narrowing upward; its label stands in the corner, where it can be read on a phone */}
        <ThroneCrown p="abt" cx={C} base={TB} half={THRONE_HALF} height={48} joinTo={G_HALF(PT)} joinY={PT} />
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
      <text x={12} y={PT + 22} className="ab-t-side ab-g">
        Paradise
      </text>
      <text x={12} y={PT + 40} className="ab-t-hint">
        a hundred
      </text>
      <text x={12} y={PT + 55} className="ab-t-hint">
        levels
      </text>
      <text x={W - 12} y={PT + 22} textAnchor="end" className="ab-t-hint">
        the highest
      </text>
      <text x={12} y={FB - 2} className="ab-t-side ab-f">
        The Fire
      </text>

      {/* al-Firdaus, the highest */}
      <g className="ab-hit ab-dlv" data-level="firdaus" role="button" tabIndex={0} aria-label={`${nameOf('firdaus')}, the highest`} {...act(() => onPick('firdaus'))}>
        <polygon points={slab(G_HALF, PT, PF)} fill="#ffe081" className="ab-course" />
        <polygon points={shade(G_HALF, PT, PF)} fill="#0f6a6a" opacity=".2" />
        <path d={`M${r1(C - G_HALF(PT))} ${PT + 2} H${r1(C + G_HALF(PT))}`} stroke="#fff6d4" strokeWidth="4" />
        <text textAnchor="middle" className="ab-t-g" style={{ fontSize: `${mode === 'curious' ? 14.5 : 18}px` }}>
          {wrap(nameOf('firdaus'), 124, mode === 'curious' ? 14.5 : 17).map((l, i, all) => (
            <tspan key={l} x={C} y={r1((PT + PF) / 2 + 7 + (i - (all.length - 1) / 2) * 15)}>
              {l}
            </tspan>
          ))}
        </text>
      </g>

      {/* the hundred levels: one slope, cut by fine lines, with the rivers running down from al-Firdaus */}
      <g pointerEvents="none">
        <polygon points={slab(G_HALF, PF, PB)} fill="url(#abg)" />
        {Array.from({ length: 98 }, (_, k) => {
          const y = PF + ((k + 1) * (PB - PF)) / 99;
          return <path key={k} d={`M${r1(C - G_HALF(y))} ${r1(y)} H${r1(C + G_HALF(y))}`} stroke="#0f6a6a" strokeWidth=".55" opacity=".42" />;
        })}
        <polygon points={shade(G_HALF, PF, PB)} fill="#0f6a6a" opacity=".22" />
        <path d={`M${C} ${PF} C${C - 12} ${PF + 50} ${C + 12} ${PF + 120} ${C} ${PB}`} stroke="#3fc0e8" strokeWidth="9" fill="none" />
        {[-1, 1].map((s) => (
          <path key={s} d={`M${C + s * 8} ${PF} C${C + s * 20} ${PF + 14} ${r1(C + s * G_HALF(PF + 66) * 0.9)} ${PF + 58} ${r1(C + s * G_HALF(PF + 66) * 0.6)} ${PF + 66} S${r1(C + s * G_HALF(PB) * 0.2)} ${PF + 132} ${r1(C + s * G_HALF(PF + 132) * 0.97)} ${PF + 134}`} stroke="#3fc0e8" strokeWidth="5" fill="none" opacity=".9" />
        ))}
      </g>
      <Trees />
      {PLACES.filter((p) => p.side === 'paradise' && p.id !== 'firdaus').map((p, i) => (
        <Seal key={p.id} id={p.id} name={nameOf(p.id)} d={120 + i * 40} onPick={onPick} />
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

      {/* the seven gates, one row, all alike */}
      <g className="ab-hit ab-dlv" style={{ '--d': '420ms' }} data-level="gates" role="button" tabIndex={0} aria-label="Seven gates" {...act(() => onPick('gates'))}>
        <polygon points={slab(F_HALF, FT, FG)} fill="#ec4b52" className="ab-course" />
        <polygon points={shade(F_HALF, FT, FG)} fill="#2a0838" opacity=".28" />
        <path d={`M${r1(C - F_HALF(FT))} ${FT + 1.5} H${r1(C + F_HALF(FT))}`} stroke="#ffd08a" strokeWidth="3" />
        {Array.from({ length: 7 }, (_, k) => {
          const x = C + (k - 3) * 47;
          const y = FT + 38;
          return <path key={k} d={`M${x - 13} ${y} V${FT + 22} Q${x - 13} ${FT + 12} ${x} ${FT + 7} Q${x + 13} ${FT + 12} ${x + 13} ${FT + 22} V${y} Z`} fill="#2a0838" stroke="#ffb870" strokeWidth="2.4" />;
        })}
        <text x={C} y={FG - 5} textAnchor="middle" className="ab-t-f" style={{ fontSize: '14px' }}>
          Seven gates
        </text>
      </g>

      {/* the rock under them, molten light in its cracks, never shaped as flames */}
      <g pointerEvents="none">
        <polygon points={slab(F_HALF, FG, FD)} fill="url(#abf)" />
        <polygon points={shade(F_HALF, FG, FD)} fill="#2a0838" opacity=".3" />
        {[[-1, FG + 46], [1, FG + 50], [-1, FG + 96], [1, FG + 100], [1, FG + 6], [-1, FG + 4]].map(([s, y0], k) => {
          let x = C + s * (F_HALF(y0 + 40) - 12);
          let y = y0;
          let d = `M${r1(x)} ${y}`;
          for (let j = 0; j < 4; j++) {
            x += (j % 2 ? 1 : -1) * (4 + rnd(k * 11 + j) * 7);
            y += 7 + rnd(k * 13 + j * 3) * 5;
            d += ` L${r1(x)} ${r1(y)}`;
          }
          return <path key={k} d={d} stroke="#ffa35f" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" fill="none" />;
        })}
      </g>
      {FIRE.map((l, i) => (
        <Seal key={l.id} id={l.id} name={nameOf(l.id)} d={480 + i * 40} onPick={onPick} />
      ))}

      {/* the lowest depths */}
      <g className="ab-hit ab-dlv" style={{ '--d': '800ms' }} data-level="depths" role="button" tabIndex={0} aria-label="The lowest depths" {...act(() => onPick('depths'))}>
        <polygon points={slab(F_HALF, FD, FB)} fill="#3a0c34" className="ab-course" />
        <path d={`M${r1(C - F_HALF(FD))} ${FD + 1.5} H${r1(C + F_HALF(FD))}`} stroke="#ff6244" strokeWidth="3" />
        <text x={C} y={(FD + FB) / 2 + 7} textAnchor="middle" className="ab-t-f" style={{ fontSize: '15.5px' }}>
          The lowest depths
        </text>
      </g>
      {/* sparks drifting up from below, only round */}
      {Array.from({ length: 12 }, (_, k) => (
        <circle key={k} className="ab-spark" style={{ '--d': `${(k * 0.43) % 4}s` }} cx={r1(C - 110 + rnd(k * 9) * 220)} cy={r1(FT + 40 + rnd(k * 5) * (FB - FT))} r={r1(1.2 + rnd(k) * 1.2)} fill="#ffb870" pointerEvents="none" />
      ))}
    </svg>
  );
}
