/*
 * The Throne for the two abodes, a created thing drawn as abstract majesty: never a figure, a point of light, a sun or
 * anything that implies a form for God. Used by the diagram (AbodesDiagram.jsx) and the top of the descent
 * (Abodes.jsx). `p` prefixes every id, so the two drawings never share one.
 */

const r1 = (n) => Math.round(n * 10) / 10;

/**
 * The Throne as the small crown of the diagram: a pointed arch of gold, narrower than the highest garden, with a
 * star lattice in it, nested arches of light around it (never rays, never a point of light), and a band of light
 * below it that joins its base to the top of al-Firdaus, so the outline narrows cleanly all the way up.
 * cx, base: centre and base line; half, height: the arch's size; joinTo, joinY: half width and line of the garden top.
 */
export default function ThroneCrown({ p, cx, base, half, height, joinTo, joinY }) {
  const pointed = (h, H) => {
    const t = base - H;
    return `M${r1(cx - h)} ${base} V${r1(base - H * 0.42)} C${r1(cx - h)} ${r1(t + H * 0.22)} ${r1(cx - h * 0.3)} ${r1(t + H * 0.08)} ${cx} ${r1(t)} C${r1(cx + h * 0.3)} ${r1(t + H * 0.08)} ${r1(cx + h)} ${r1(t + H * 0.22)} ${r1(cx + h)} ${r1(base - H * 0.42)} V${base} Z`;
  };
  const body = pointed(half, height);
  return (
    <g>
      <defs>
        <linearGradient id={`${p}-body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2cf7c" />
          <stop offset=".5" stopColor="#f8e6b4" />
          <stop offset="1" stopColor="#fffaf0" />
        </linearGradient>
        <linearGradient id={`${p}-join`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffbea" />
          <stop offset="1" stopColor="#fff6d6" />
        </linearGradient>
        <pattern id={`${p}-star`} width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M3 3h6v6h-6z M6 1.7l4.3 4.3-4.3 4.3-4.3-4.3z" fill="none" stroke="#a87634" strokeWidth=".45" />
        </pattern>
        <clipPath id={`${p}-clip`}>
          <path d={body} />
        </clipPath>
        <filter id={`${p}-bloom`} x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <filter id={`${p}-soft`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <filter id={`${p}-glow`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="1.4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* the brightest light of the whole picture, wide and soft around the crown */}
      <ellipse cx={cx} cy={base - height * 0.45} rx={half * 1.9} ry={height * 1.05} fill="#ffe9b0" opacity=".6" filter={`url(#${p}-bloom)`} />
      {/* nested arches of light around it, fading outward */}
      {[1.2, 1.42].map((s, k) => (
        <path key={s} d={pointed(half * s, height * (1 + (s - 1) * 0.62))} fill="none" stroke="#f6dea0" strokeWidth={1.1 - k * 0.3} opacity={0.5 - k * 0.2} filter={`url(#${p}-glow)`} />
      ))}
      {/* the band of light joining it to the highest garden */}
      <polygon points={`${r1(cx - half)},${base} ${r1(cx + half)},${base} ${r1(cx + joinTo)},${joinY} ${r1(cx - joinTo)},${joinY}`} fill={`url(#${p}-join)`} opacity=".92" />
      <polygon points={`${r1(cx - half)},${base} ${r1(cx + half)},${base} ${r1(cx + joinTo)},${joinY} ${r1(cx - joinTo)},${joinY}`} fill="#fffdf4" opacity=".6" filter={`url(#${p}-soft)`} />
      <path d={body} fill={`url(#${p}-body)`} />
      <g clipPath={`url(#${p}-clip)`}>
        <rect x={cx - half} y={base - height} width={half * 2} height={height} fill={`url(#${p}-star)`} opacity=".5" />
        <path d={pointed(half * 0.62, height * 0.7)} fill="#fffdf4" fillOpacity=".5" stroke="#c9974a" strokeOpacity=".45" strokeWidth=".7" />
        <ellipse cx={cx} cy={base - 2} rx={half * 0.7} ry={height * 0.35} fill="#fffdf4" opacity=".7" filter={`url(#${p}-soft)`} />
      </g>
      <path d={body} fill="none" stroke="#fff3c8" strokeWidth="1.6" filter={`url(#${p}-glow)`} />
      <path d={`M${r1(cx - half - 4)} ${base} H${r1(cx + half + 4)}`} stroke="#d9a54e" strokeWidth="1.6" />
      <path d={`M${r1(cx - half - 4)} ${base - 0.9} H${r1(cx + half + 4)}`} stroke="#fff6d6" strokeWidth=".7" />
    </g>
  );
}
