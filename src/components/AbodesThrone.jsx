/*
 * The Throne for the two abodes: a vast canopy of layered arches, a created thing, drawn as abstract majesty and
 * never as a figure, a point, a sun or anything that implies a form for God. Its vault carries a faint eight-pointed
 * star lattice; a fringe of small pointed arches hangs from its base; its light falls softly onto the highest garden,
 * blending into the ivory of al-Firdaus. Used by the diagram (AbodesDiagram.jsx) and the top of the descent
 * (Abodes.jsx). `p` prefixes every id, so the two drawings never share one.
 */

const r1 = (n) => Math.round(n * 10) / 10;
const rnd = (n) => Math.abs(Math.sin(n * 127.1 + 311.7) * 43758.5453) % 1;

const arch = (cx, base, top, h) => `M${r1(cx - h)} ${r1(base)} C${r1(cx - h * 0.8)} ${r1(top - 24)}, ${r1(cx + h * 0.8)} ${r1(top - 24)}, ${r1(cx + h)} ${r1(base)} Z`;

/**
 * cx: the centre; top and base: the crown's height and the base line; half: half the width at the base;
 * fall: how far its light falls below the base (0 for none); fallTo: half the width of what the light falls on.
 */
export default function ThroneArt({ p, cx, top, base, half, fall = 0, fallTo = half * 0.5, bright = false }) {
  const outer = arch(cx, base, top, half);
  const fringe = [];
  for (let x = cx - half + 8; x < cx + half - 12; x += 14) {
    fringe.push(<path key={x} d={`M${r1(x)} ${base} q3.5 1 7 6 q3.5 -5 7 -6`} fill="#f0cd86" fillOpacity=".35" stroke="#fff3c8" strokeOpacity=".4" strokeWidth=".5" />);
  }
  const motes = Array.from({ length: 16 }, (_, k) => {
    const a = Math.PI * (0.06 + rnd(k * 7) * 0.88);
    const rr = 1.06 + rnd(k * 3) * 0.12;
    return <circle key={k} cx={r1(cx - Math.cos(a) * half * rr)} cy={r1(base - Math.sin(a) * (base - top) * rr * 1.05)} r={r1(0.6 + rnd(k) * 1)} fill="#fff6d6" opacity={r1(0.35 + rnd(k * 5) * 0.5)} />;
  });
  return (
    <g>
      <defs>
        <linearGradient id={`${p}-body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e9c06a" />
          <stop offset=".45" stopColor="#f3dca0" />
          <stop offset="1" stopColor="#fff6d6" />
        </linearGradient>
        <linearGradient id={`${p}-side`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6b4a1c" stopOpacity=".45" />
          <stop offset=".3" stopColor="#6b4a1c" stopOpacity="0" />
          <stop offset=".7" stopColor="#6b4a1c" stopOpacity="0" />
          <stop offset="1" stopColor="#6b4a1c" stopOpacity=".45" />
        </linearGradient>
        <linearGradient id={`${p}-fall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff6d6" stopOpacity=".85" />
          <stop offset="1" stopColor="#fff6d6" stopOpacity="0" />
        </linearGradient>
        {/* an eight-pointed star lattice: two squares, one turned a quarter */}
        <pattern id={`${p}-star`} width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M4 4h8v8h-8z M8 2.3l5.7 5.7-5.7 5.7-5.7-5.7z" fill="none" stroke="#a87634" strokeWidth=".5" />
          <path d="M0 8h2.3 M13.7 8H16 M8 0v2.3 M8 13.7V16" stroke="#a87634" strokeWidth=".5" />
        </pattern>
        <clipPath id={`${p}-clip`}>
          <path d={outer} />
        </clipPath>
        <filter id={`${p}-bloom`} x="-40%" y="-80%" width="180%" height="260%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
        <filter id={`${p}-soft`} x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <filter id={`${p}-glow`} x="-10%" y="-20%" width="120%" height="140%">
          <feGaussianBlur stdDeviation="1.6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* its halo: wide, like the canopy itself, never a point of light */}
      <ellipse cx={cx} cy={base - (base - top) * 0.3} rx={half + 30} ry={(base - top) * 1.05} fill="#ffe6a8" opacity={bright ? 0.6 : 0.32} filter={`url(#${p}-bloom)`} />
      {bright && <ellipse cx={cx} cy={base - (base - top) * 0.25} rx={half + 8} ry={(base - top) * 0.7} fill="#fff6dc" opacity=".55" filter={`url(#${p}-soft)`} />}
      {/* the light falling from it onto the highest garden */}
      {fall > 0 && (
        <polygon points={`${r1(cx - half * 0.9)},${base} ${r1(cx + half * 0.9)},${base} ${r1(cx + fallTo)},${r1(base + fall)} ${r1(cx - fallTo)},${r1(base + fall)}`} fill={`url(#${p}-fall)`} filter={`url(#${p}-soft)`} />
      )}

      <path d={outer} fill={`url(#${p}-body)`} />
      <g clipPath={`url(#${p}-clip)`}>
        <rect x={cx - half} y={top - 30} width={half * 2} height={base - top + 30} fill={`url(#${p}-star)`} opacity=".45" />
        {/* the vaults within it, each a little lighter, and a broad soft light at its heart */}
        {[1, 2, 3].map((k) => (
          <path key={k} d={arch(cx, base, top + k * 10, half * (1 - k * 0.17))} fill="#fffaf0" fillOpacity={0.12 + k * 0.05} stroke="#c9974a" strokeOpacity={0.55 - k * 0.1} strokeWidth=".9" />
        ))}
        <ellipse cx={cx} cy={base - 4} rx={half * 0.62} ry={(base - top) * 0.45} fill="#fffdf4" opacity=".55" filter={`url(#${p}-soft)`} />
        <rect x={cx - half} y={top - 30} width={half * 2} height={base - top + 30} fill={`url(#${p}-side)`} />
      </g>
      <path d={outer} fill="none" stroke="#fff3c8" strokeWidth={bright ? 2 : 1.3} filter={`url(#${p}-glow)`} />
      <path d={`M${r1(cx - half)} ${base} H${r1(cx + half)}`} stroke="#c9974a" strokeWidth="1.4" />
      <path d={`M${r1(cx - half)} ${base - 0.8} H${r1(cx + half)}`} stroke="#fff6d6" strokeWidth=".7" />
      {fringe}
      {motes}
    </g>
  );
}
