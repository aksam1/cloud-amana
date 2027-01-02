import { FIRE, GATES, DEPTHS, PARADISE, stopById, stopName } from '../lib/abodes.js';
import ThroneCrown from './AbodesThrone.jsx';

/*
 * The first screen of the two abodes (#/abodes): one painted diagram of the whole, sized to fit a phone's screen.
 *
 * Only what the Quran and a sahih hadith place is placed. At the top, a gilded crown labelled "The Throne, which God
 * created": a created thing, never a point, a sun or a figure, because God is not pictured. Under it al-Firdaus, the
 * highest and brightest (Bukhari 7423), with the rivers of Paradise running down from it through the hundred levels of
 * the same hadith, drawn as fine lines that nobody is asked to count. At the waist, the bridge over the dark between
 * the two. Below, the Fire: its seven gates in one row (15:44), rock with ember light in its cracks, narrowing to the
 * lowest depths (4:145). The other names of both sides stand on their side in no order, without a number. No one is
 * drawn anywhere, and no flame is shaped. Each part is a button that takes the reader down the scroll (onPick).
 */

export const W = 400;
const C = W / 2;
const TT = 14; // the canopy's top
const TB = 80; // the canopy's base
const PT = TB + 18; // the top of al-Firdaus
const PF = PT + 40; // its foot, where the hundred levels begin
const PB = PT + 238; // the foot of Paradise
const BH = 44; // the ground between the two
const FT = PB + BH; // the gates' top
const FG = FT + 40; // their foot
const FD = FT + 196; // where the lowest depths begin
const FB = FT + 238; // the Fire's foot
export const H = FB + 36;

const r1 = (n) => Math.round(n * 10) / 10;
const rnd = (n) => Math.abs(Math.sin(n * 127.1 + 311.7) * 43758.5453) % 1;
const THRONE_HALF = 44; // the Throne: narrower than the top of al-Firdaus
// half the width at a height: Paradise narrows upward, the Fire narrows downward
const G_HALF = (y) => 66 + ((y - PT) * (188 - 66)) / (PB - PT);
const F_HALF = (y) => 190 - ((y - FT) * (190 - 86)) / (FB - FT);
const trap = (y0, y1, half) => `${r1(C - half(y0))},${y0} ${r1(C + half(y0))},${y0} ${r1(C + half(y1))},${y1} ${r1(C - half(y1))},${y1}`;

// where the other names stand: [middle x, middle y]. In no order: the rows only follow the room there is.
const ROOM = {
  paradise: [
    [C - 52, PF + 36],
    [C + 52, PF + 36],
    [C - 70, PF + 98],
    [C + 70, PF + 98],
    [C - 88, PF + 160],
    [C + 88, PF + 160],
  ],
  fire: [
    [C - 112, FG + 30],
    [C, FG + 30],
    [C + 112, FG + 30],
    [C - 64, FG + 80],
    [C + 64, FG + 80],
    [C - 54, FG + 128],
    [C + 54, FG + 128],
  ],
};
const OTHERS = PARADISE.filter((l) => l.id !== 'firdaus');

const WIDTH = { paradise: [100, 100, 130, 130, 160, 160], fire: [104, 104, 104, 124, 124, 104, 104] };
const NAME_SIZE = 14.5;

/** Every part of the picture that opens a stop: where its name stands and how wide its room is. */
export const PLACES = [
  { id: 'firdaus', side: 'paradise', x: C, y: (PT + PF) / 2, w: r1(2 * G_HALF(PT)) },
  ...OTHERS.map((l, k) => ({ id: l.id, side: 'paradise', x: ROOM.paradise[k][0], y: ROOM.paradise[k][1], w: WIDTH.paradise[k] })),
  { id: GATES.id, side: 'fire', x: C, y: (FT + FG) / 2, w: r1(2 * F_HALF((FT + FG) / 2) - 24) },
  ...FIRE.map((l, k) => ({ id: l.id, side: 'fire', x: ROOM.fire[k][0], y: ROOM.fire[k][1], w: WIDTH.fire[k] })),
  { id: DEPTHS.id, side: 'fire', x: C, y: (FD + FB) / 2, w: r1(2 * F_HALF(FD)) },
];
const placeOf = Object.fromEntries(PLACES.map((p) => [p.id, p]));

/** A name on one line, or on two when it would overrun its room: split where the longer line is shortest. */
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

/** A name's lines, centred on a point. */
function Lines({ text, x, y, width, className }) {
  const lines = wrap(text, width, NAME_SIZE);
  return (
    <text x={x} y={y + 5 - (lines.length - 1) * 8} textAnchor="middle" className={className} style={{ fontSize: `${NAME_SIZE}px` }}>
      {lines.map((l, k) => (
        <tspan key={k} x={x} dy={k ? 16 : 0}>
          {l}
        </tspan>
      ))}
    </text>
  );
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

/** One name standing on its side, as a button: a soft plate of light behind it so it reads on the painting. */
function Name({ id, name, fire, onPick, d }) {
  const { x, y, w } = placeOf[id];
  const lines = wrap(name, w, NAME_SIZE);
  const h = lines.length > 1 ? 40 : 26;
  const pw = Math.min(w, Math.max(...lines.map((l) => l.length)) * NAME_SIZE * 0.52 + 20);
  return (
    <g className={`ab-hit ab-dlv ${fire ? 'ab-dlv-f' : ''}`} style={{ '--d': `${d}ms` }} data-level={id} role="button" tabIndex={0} aria-label={name} {...act(() => onPick(id))}>
      <rect x={r1(x - pw / 2)} y={r1(y - h / 2)} width={r1(pw)} height={h} rx="13" className="ab-course" fill={fire ? '#1a0b08' : '#fff6d6'} opacity={fire ? 0.55 : 0.42} stroke={fire ? '#ff8a45' : '#fff2c4'} strokeOpacity=".35" />
      <Lines text={name} x={x} y={y} width={w} className={fire ? 'ab-t-f' : 'ab-t-g'} />
    </g>
  );
}

// ── Paradise ────────────────────────────────────────────

function Paradise({ mode, onPick }) {
  const top = trap(PT, PF, G_HALF);
  const body = trap(PF, PB, G_HALF);
  // the rivers of light running down from al-Firdaus
  const rivers = [-1, 1].map((sd) => {
    const xt = C + sd * G_HALF(PF) * 0.7;
    const xb = C + sd * G_HALF(PB) * 0.74;
    const d = `M${r1(xt)} ${PF} Q${r1((xt + xb) / 2 + sd * 10)} ${r1((PF + PB) / 2)} ${r1(xb)} ${PB}`;
    return (
      <g key={sd}>
        <path d={d} stroke="#eafcff" strokeWidth="1.6" fill="none" opacity=".85" filter="url(#ab-ember)" />
        <ellipse cx={r1(xb)} cy={PB - 0.5} rx="6" ry="1.8" fill="#f4fdff" opacity=".6" filter="url(#ab-soft)" />
      </g>
    );
  });
  // the hundred levels: fine lines, too many and too faint to be counted
  const lines = Array.from({ length: 48 }, (_, k) => {
    const y = r1(PF + 4 + (k * (PB - PF - 6)) / 47);
    const h = G_HALF(y) - 3;
    return <path key={k} d={`M${r1(C - h)} ${y} H${r1(C + h)}`} stroke="#fff6d6" strokeWidth=".5" opacity={r1(0.22 - k * 0.003)} />;
  });
  const fname = stopName(stopById.firdaus, mode);
  return (
    <>
      <polygon points={trap(PT, PB, G_HALF)} fill="#fff3c8" opacity=".35" filter="url(#ab-bloom)" pointerEvents="none" />
      <g filter="url(#ab-shadow)" pointerEvents="none">
        <polygon points={body} fill="url(#ab-paradise)" />
        <polygon points={body} fill="url(#ab-gglow0)" />
        <polygon points={body} fill="url(#ab-pat-leaf)" opacity=".5" />
        <polygon points={body} fill="url(#ab-plight)" />
        <polygon points={body} fill="url(#ab-gold-side)" opacity=".45" />
        {lines}
        {rivers}
      </g>
      {/* al-Firdaus, the highest and brightest, under the Throne */}
      <g className="ab-hit ab-dlv" style={{ '--d': '0ms' }} data-level="firdaus" role="button" tabIndex={0} aria-label={`${fname}, the highest`} {...act(() => onPick('firdaus'))}>
        <polygon points={top} fill="#fff3c8" opacity=".7" filter="url(#ab-bloom)" />
        <polygon points={top} fill="url(#ab-paradise)" className="ab-course" />
        <polygon points={top} fill="#fffdf2" opacity=".45" />
        <polygon points={top} fill="url(#ab-gold-side)" opacity=".4" />
        <path d={`M${r1(C - G_HALF(PT) + 3)} ${PT + 0.6} H${r1(C + G_HALF(PT) - 3)}`} stroke="#fff2c4" strokeWidth="2" opacity=".8" filter="url(#ab-ember)" />
        <Lines text={fname} x={C} y={placeOf.firdaus.y} width={placeOf.firdaus.w} className="ab-t-g" />
      </g>
      <ellipse cx={C} cy={PF + 1} rx={G_HALF(PF) * 0.85} ry="2" fill="#fffaf0" opacity=".3" filter="url(#ab-mist)" pointerEvents="none" />
      {OTHERS.map((l, k) => (
        <Name key={l.id} id={l.id} name={stopName(stopById[l.id], mode)} onPick={onPick} d={(k + 1) * 55} />
      ))}
    </>
  );
}

// ── the Fire ────────────────────────────────────────────

function Fire({ mode, onPick }) {
  const body = trap(FG, FD, F_HALF);
  // a few cracks with ember light in them, never shaped as flames
  const cracks = Array.from({ length: 7 }, (_, k) => {
    const side = k % 2 ? 1 : -1;
    const y0 = FG + 6 + rnd(k * 3) * 60;
    const x = C + side * F_HALF(y0) * (0.55 + rnd(k * 7) * 0.35);
    let d = `M${r1(x)} ${r1(y0)}`;
    let cx = x;
    let cy = y0;
    for (let j = 0; j < 5; j++) {
      cx += (rnd(k * 11 + j) - 0.5) * 8;
      cy += 8 + rnd(k * 13 + j * 3) * 8;
      d += ` L${r1(cx)} ${r1(Math.min(cy, FD - 2))}`;
    }
    return <path key={k} d={d} stroke="#ff8a45" strokeWidth="1" strokeLinejoin="round" fill="none" opacity=".7" filter="url(#ab-ember)" />;
  });
  // the seven gates in one row (15:44): arched openings with ember light behind them
  const gw = ((F_HALF(FT + 20) * 2 - 24) / 7) * 0.7;
  const gates = Array.from({ length: 7 }, (_, k) => {
    const span = F_HALF(FT + 20) * 2 - 24;
    const x = C - span / 2 + (k + 0.5) * (span / 7);
    const y1 = FG - 7;
    const y0 = FT + 9;
    return (
      <path
        key={k}
        d={`M${r1(x - gw / 2)} ${y1} V${r1(y0 + gw / 2)} A${r1(gw / 2)} ${r1(gw / 2)} 0 0 1 ${r1(x + gw / 2)} ${r1(y0 + gw / 2)} V${y1} Z`}
        fill="#ff7a3a"
        opacity=".55"
        stroke="#ffd2a0"
        strokeOpacity=".5"
        strokeWidth=".8"
        filter="url(#ab-ember)"
      />
    );
  });
  return (
    <>
      {/* the glow of the lowest depths, under the Fire */}
      <ellipse cx={C} cy={FB - 6} rx="92" ry="22" fill="#ff6a2a" opacity=".38" filter="url(#ab-bloom)" pointerEvents="none" />
      <g className="ab-hit ab-dlv ab-dlv-f" style={{ '--d': '420ms' }} data-level={GATES.id} role="button" tabIndex={0} aria-label={GATES.title} {...act(() => onPick(GATES.id))}>
        <polygon points={trap(FT, FG, F_HALF)} fill="url(#ab-fs0)" className="ab-course" filter="url(#ab-shadow)" />
        <polygon points={trap(FT, FG, F_HALF)} fill="url(#ab-pat-rock)" opacity=".5" />
        <path d={`M${r1(C - F_HALF(FT) + 3)} ${FT + 0.8} H${r1(C + F_HALF(FT) - 3)}`} stroke="#ff8a45" strokeWidth="2.2" opacity=".55" filter="url(#ab-ember)" />
        {gates}
      </g>
      <g filter="url(#ab-shadow)" pointerEvents="none">
        <polygon points={body} fill="url(#ab-fs3)" />
        <polygon points={body} fill="url(#ab-pat-rock)" opacity=".5" />
        {cracks}
      </g>
      {FIRE.map((l, k) => (
        <Name key={l.id} id={l.id} name={stopName(stopById[l.id], mode)} fire onPick={onPick} d={(9 + k) * 55} />
      ))}
      <g className="ab-hit ab-dlv ab-dlv-f" style={{ '--d': '880ms' }} data-level={DEPTHS.id} role="button" tabIndex={0} aria-label={DEPTHS.title} {...act(() => onPick(DEPTHS.id))}>
        <polygon points={trap(FD, FB, F_HALF)} fill="url(#ab-fs6)" className="ab-course" filter="url(#ab-shadow)" />
        <polygon points={trap(FD, FB, F_HALF)} fill="url(#ab-pat-rock)" opacity=".5" />
        <path d={`M${r1(C - F_HALF(FD) + 3)} ${FD + 0.8} H${r1(C + F_HALF(FD) - 3)}`} stroke="#ff8a45" strokeWidth="2.2" opacity=".8" filter="url(#ab-ember)" />
        <Lines text={DEPTHS.title} x={C} y={placeOf.depths.y} width={placeOf.depths.w} className="ab-t-f" />
      </g>
    </>
  );
}

export default function AbodesDiagram({ mode, say, onPick, className = '' }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`ab-diagram ${className}`} role="group" aria-label="The two abodes: the Throne, al-Firdaus and the names of Paradise, the ground between, and the gates, the names and the lowest depths of the Fire">
      <defs>
        <linearGradient id="ab-gold-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity=".35" />
          <stop offset=".25" stopColor="#000" stopOpacity="0" />
          <stop offset=".75" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".35" />
        </linearGradient>
        <linearGradient id="ab-chasm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d0c18" stopOpacity="0" />
          <stop offset=".5" stopColor="#0a0910" stopOpacity=".85" />
          <stop offset="1" stopColor="#3a1209" stopOpacity=".9" />
        </linearGradient>
        {GARDEN_GRADIENTS}
        {FIRE_GRADIENTS}
        {/* painted texture: leaves in the gardens, rough rock in the Fire */}
        <filter id="ab-leaf-f" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".09 .16" numOctaves="3" seed="21" />
          <feColorMatrix values="0 0 0 0 .3  0 0 0 0 .45  0 0 0 0 .18  0 0 0 1.3 -.55" />
        </filter>
        <pattern id="ab-pat-leaf" width="400" height="760" patternUnits="userSpaceOnUse">
          <rect width="400" height="760" filter="url(#ab-leaf-f)" />
        </pattern>
        <filter id="ab-soft" x="-10%" y="-100%" width="120%" height="300%">
          <feGaussianBlur stdDeviation="1.2" />
        </filter>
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

      {/* the Throne: a vast canopy of layered arches, a created thing, with its label inside it */}
      <g className="ab-hit ab-throne" data-level="throne" role="button" tabIndex={0} aria-label={say('The Throne, which God created')} {...act(() => onPick('throne'))}>
        {/* the smallest and brightest piece, a crown at the tip: narrower than the top of al-Firdaus, so the outline
            keeps narrowing upward; its label stands in the corner, where it can be read on a phone */}
        <ThroneCrown p="abt" cx={C} base={TB} half={THRONE_HALF} height={48} joinTo={G_HALF(PT)} joinY={PT} />
        <text x={12} y={TT + 30} className="ab-t-throne ab-t-throne-out">
          The Throne
        </text>
        <text x={12} y={TT + 46} className="ab-t-sub ab-t-sub-out">
          {say('which God created')}
        </text>
      </g>

      {/* a quiet aside opposite the Throne's label: the shape shows what is higher and lower, not how big anything is
          (the Quran calls it "the Great Throne", 9:129) */}
      <text x={W - 12} y={TT + 30} textAnchor="end" className="ab-t-hint ab-t-scale">
        drawn to show height,
      </text>
      <text x={W - 12} y={TT + 46} textAnchor="end" className="ab-t-hint ab-t-scale">
        not real size
      </text>


      {/* the two sides, named in the empty corners */}
      <text x={12} y={PT + 20} className="ab-t-side ab-g">
        Paradise
      </text>
      <text x={12} y={PT + 37} className="ab-t-hint">
        a hundred levels
      </text>
      <text x={W - 12} y={PT + 20} textAnchor="end" className="ab-t-hint">
        the highest
      </text>
      <text x={12} y={FB - 18} className="ab-t-side ab-f">
        The Fire
      </text>
      <text x={12} y={FB - 1} className="ab-t-hint">
        seven gates at the top
      </text>
      <text x={W - 12} y={FB - 1} textAnchor="end" className="ab-t-hint">
        names in no order
      </text>

      <Paradise mode={mode} onPick={onPick} />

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

      <Fire mode={mode} onPick={onPick} />
      {/* embers drifting up from below, only round sparks */}
      {Array.from({ length: 14 }, (_, k) => (
        <circle key={k} className="ab-spark" style={{ '--d': `${(k * 0.43) % 4}s` }} cx={r1(C - 110 + rnd(k * 9) * 220)} cy={r1(FT + 40 + rnd(k * 5) * (FB - FT))} r={r1(0.7 + rnd(k) * 1.1)} fill="#ffb070" opacity=".75" pointerEvents="none" />
      ))}
    </svg>
  );
}

// one light over all of Paradise, ivory under the Throne blending down into green, so nothing jumps in colour
const GARDEN_GRADIENTS = [
  <linearGradient key="all" id="ab-paradise" gradientUnits="userSpaceOnUse" x1="0" y1={PT} x2="0" y2={PB}>
    <stop offset="0" stopColor="#fff6d6" />
    <stop offset=".22" stopColor="#f3dc98" />
    <stop offset=".55" stopColor="#c3cd80" />
    <stop offset=".82" stopColor="#8fb265" />
    <stop offset="1" stopColor="#6c9550" />
  </linearGradient>,
  <radialGradient key="light" id="ab-plight" gradientUnits="userSpaceOnUse" cx={C} cy={PT - 10} r={PB - PT}>
    <stop offset="0" stopColor="#fffdf0" stopOpacity=".7" />
    <stop offset=".45" stopColor="#fff6d6" stopOpacity=".18" />
    <stop offset="1" stopColor="#fff6d6" stopOpacity="0" />
  </radialGradient>,
  ...Array.from({ length: 1 }, (_, i) => (
    <linearGradient key={i} id={`ab-gglow${i}`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#3f5f2c" stopOpacity=".22" />
      <stop offset=".5" stopColor="#ffffff" stopOpacity="0" />
      <stop offset="1" stopColor="#ffe9a8" stopOpacity=".42" />
    </linearGradient>
  )),
];
const FIRE_GRADIENTS = Array.from({ length: 7 }, (_, i) => (
  <linearGradient key={i} id={`ab-fs${i}`} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor={['#4a2a22', '#43251e', '#3b201b', '#341c18', '#2d1815', '#261412', '#20100f'][i]} />
    <stop offset=".7" stopColor={['#2c1714', '#271411', '#22110f', '#1d0f0d', '#190c0b', '#150a09', '#120808'][i]} />
    <stop offset="1" stopColor={['#5a2416', '#5e2416', '#632416', '#6a2516', '#722616', '#7c2816', '#8a2b16'][i]} />
  </linearGradient>
));
