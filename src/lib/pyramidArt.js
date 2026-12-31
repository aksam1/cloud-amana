// The pyramid, drawn flat: the pyramid page (Pyramid.jsx) and the pyramid picture elsewhere (PyramidArt.jsx).
/*
 * Three solid tiers, smaller toward the top: Islam (what you do) in coral with five pillars, Iman (what you believe) in
 * blue with six, Ihsan (how you worship) in gold with one. The same pillar stands on every level, as many as the level
 * has parts. The colours are an artist's choice; no source names them. Never a figure, and nothing stands for God.
 */
const CX = 200;
const APEX = 30;
const K = 0.62;
const half = (y) => (y - APEX) * K;
const f = (n) => (Math.round(n * 10) / 10).toString();

export const TIERS = {
  ihsan: { t: APEX, b: 132, face: '#ffc53d', side: '#ee9a22', edge: '#ffe9a6', ink: '#4a2408', sub: '#6a3a10', n: 1 },
  iman: { t: 142, b: 238, face: '#3f7bff', side: '#2a52cf', edge: '#a9d0ff', ink: '#ffffff', sub: '#dcebff', n: 6 },
  islam: { t: 248, b: 348, face: '#ff6d6a', side: '#d9406a', edge: '#ffc2a8', ink: '#ffffff', sub: '#ffe9e2', n: 5 },
};
const NAME = { ihsan: ['Ihsan', 'How you worship', 92, 108, 21, 10.5], iman: ['Iman', 'What you believe', 171, 188, 25, 14], islam: ['Islam', 'What you do', 279, 297, 27, 15] };

const corners = (t, b) => (t === APEX ? [[CX, t], [CX + half(b), b], [CX - half(b), b]] : [[CX - half(t), t], [CX + half(t), t], [CX + half(b), b], [CX - half(b), b]]);
const pts = (l) => l.map(([x, y]) => `${f(x)},${f(y)}`).join(' ');

function pillars({ n, edge, side }, top, bot, gap, w) {
  let out = '';
  for (let k = 0; k < n; k++) {
    const x = CX + (k - (n - 1) / 2) * gap;
    out += `<rect x="${f(x - w)}" y="${top}" width="${f(w * 2)}" height="5" rx="2.2" fill="${edge}"/><rect x="${f(x - w * 0.62)}" y="${top + 5}" width="${f(w * 1.24)}" height="${bot - top - 9}" fill="${edge}"/><rect x="${f(x + w * 0.1)}" y="${top + 5}" width="${f(w * 0.52)}" height="${bot - top - 9}" fill="${side}" opacity=".35"/><rect x="${f(x - w)}" y="${bot - 5}" width="${f(w * 2)}" height="5" rx="2.2" fill="${edge}"/>`;
  }
  return out;
}

function tier(id, label) {
  const T = TIERS[id];
  const [name, sub, yn, ys, ns, ss] = NAME[id];
  const c = corners(T.t, T.b);
  const face = pts(c);
  // the darker side: the right of the tier, from its top to its foot
  const x0 = T.t === APEX ? CX : CX + half(T.t) * 0.62;
  const side = pts([[x0, T.t], ...(T.t === APEX ? [] : [[CX + half(T.t), T.t]]), [CX + half(T.b), T.b], [CX + half(T.b) * 0.62, T.b]]);
  const p = id === 'islam' ? pillars(T, 306, 344, 46, 9) : id === 'iman' ? pillars(T, 197, 234, 31, 7.4) : pillars(T, 112, 130, 0, 6);
  return `<g class="tier" data-id="${id}" role="button" tabindex="0" aria-label="${label}">
<polygon points="${face}" fill="${T.face}" stroke="${T.face}" stroke-width="8" stroke-linejoin="round"/>
<polygon points="${side}" fill="${T.side}" stroke="${T.side}" stroke-width="8" stroke-linejoin="round"/>
${p}
<text x="${CX}" y="${yn}" text-anchor="middle" class="py-name" style="font-size:${ns}px" fill="${T.ink}">${name}</text>
<text x="${CX}" y="${ys}" text-anchor="middle" class="py-sub" style="font-size:${ss}px" fill="${T.sub}">${sub}</text>
<polygon class="rim" points="${face}" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>
</g>`;
}

const STARS = [[40, 60, 3], [82, 118, 2], [338, 52, 2.4], [366, 130, 3.2], [300, 96, 2], [118, 40, 2.2], [26, 190, 2.2], [380, 214, 2]];

/** The whole pyramid. `labels`: what each level's button is called. */
function diagram(labels) {
  const stars = STARS.map(([x, y, r], i) => `<circle class="py-star" style="--d:${(i * 0.37).toFixed(2)}s" cx="${x}" cy="${y}" r="${r}" fill="${['#ffd968', '#fff', '#b9a2ff'][i % 3]}"/>`).join('');
  return `<svg class="mono" viewBox="0 0 400 384" role="group" aria-label="The pyramid: Islam at the base, Iman in the middle, Ihsan at the peak">
${stars}
<path d="M-6 352 C 80 334 150 346 214 340 C 290 334 340 350 406 338 V384 H-6Z" fill="#3b29a8"/>
<path d="M-6 366 C 90 352 170 366 250 358 C 320 352 360 364 406 356 V384 H-6Z" fill="#2a1b80"/>
${tier('islam', labels.islam)}${tier('iman', labels.iman)}${tier('ihsan', labels.ihsan)}
</svg>`;
}

/** The top of the pyramid alone, for the end of the climb. */
function peak() {
  const T = TIERS.ihsan;
  return `<svg class="peak-art" viewBox="120 18 160 130" aria-hidden="true"><polygon points="${pts(corners(T.t, T.b))}" fill="${T.face}" stroke="${T.face}" stroke-width="8" stroke-linejoin="round"/><polygon points="${pts([[CX, T.t], [CX + half(T.b), T.b], [CX + half(T.b) * 0.62, T.b]])}" fill="${T.side}" stroke="${T.side}" stroke-width="8" stroke-linejoin="round"/>${pillars(T, 78, 130, 0, 9)}</svg>`;
}

export default { diagram, peak };
