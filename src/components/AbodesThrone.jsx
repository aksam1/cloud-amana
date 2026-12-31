/*
 * The Throne for the two abodes, a created thing drawn as a plain arch of gold: never a figure, a point of light, a sun
 * or anything that implies a form for God. Used by the diagram (AbodesDiagram.jsx) and the top of the descent
 * (Abodes.jsx). `p` prefixes every id, so the two drawings never share one.
 */

const r1 = (n) => Math.round(n * 10) / 10;

/**
 * A pointed arch of solid gold, narrower than the highest garden, with a star lattice in it, two plain arches standing
 * around it, and a step below that joins its base to the top of al-Firdaus, so the outline narrows all the way up.
 * cx, base: centre and base line; half, height: the arch's size; joinTo, joinY: half width and line of the garden top.
 */
export default function ThroneCrown({ p, cx, base, half, height, joinTo, joinY }) {
  const pointed = (h, H) => {
    const t = base - H;
    return `M${r1(cx - h)} ${base} V${r1(base - H * 0.42)} C${r1(cx - h)} ${r1(t + H * 0.22)} ${r1(cx - h * 0.3)} ${r1(t + H * 0.08)} ${cx} ${r1(t)} C${r1(cx + h * 0.3)} ${r1(t + H * 0.08)} ${r1(cx + h)} ${r1(t + H * 0.22)} ${r1(cx + h)} ${r1(base - H * 0.42)} V${base} Z`;
  };
  return (
    <g>
      <defs>
        <pattern id={`${p}-star`} width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M3 3h6v6h-6z M6 1.7l4.3 4.3-4.3 4.3-4.3-4.3z" fill="none" stroke="#fff3c4" strokeWidth=".9" />
        </pattern>
      </defs>
      {[
        [1.42, '#6a45d8'],
        [1.2, '#a070f0'],
      ].map(([s, col]) => (
        <path key={s} d={pointed(half * s, height * (1 + (s - 1) * 0.62))} fill={col} />
      ))}
      <polygon points={`${r1(cx - half)},${base} ${r1(cx + half)},${base} ${r1(cx + joinTo)},${joinY} ${r1(cx - joinTo)},${joinY}`} fill="#fff0c0" />
      <path d={pointed(half, height)} fill="#ffc53d" />
      <path d={pointed(half, height)} fill={`url(#${p}-star)`} opacity=".6" />
      <path d={pointed(half * 0.6, height * 0.68)} fill="#ffe9a6" />
      <rect x={r1(cx - half - 6)} y={base - 3} width={r1(half * 2 + 12)} height="6" rx="3" fill="#f59a2c" />
    </g>
  );
}
