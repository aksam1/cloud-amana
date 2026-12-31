// Chapter 1: the beginning. No one is pictured: a story is told by its light, its land and its things.
// the first ten were drawn in moments of their own: this lines those up with the scene's moments
import { band, clamp, cloud, cmix, disc, dk, E, FIRE, flame, flower, glow, group, hill, LEAF, lg, line, mix, motes, oval, peak, poly, rgba, ridgeY, ring, rnd, rr, sky, sparkle, stars, TAU, tree, V, vg } from '../kit.js';
import { altar, house, jar, MAT, mound, P, pmix } from '../things.js';
import { back, curve, front, globe, trail } from '../lands.js';
import { domes, eden, HEAVENS, planet, smoke } from '../worlds.js';
import { above, contours, drop, fill, frame, inside, iso, isoFace, isoLand, isoTree, leafShape, onRim, panels, pattern, pDisc, pRough, rays, ribbon, ripples, shapeOf, specks, strata, swirl } from '../views.js';

const on = (map, fn) => (c, u) => fn(c, { ...u, k: (j, ...r) => u.k(map[j], ...r) });
// 1. the heavens and the earth
function heavens(c, u) {
  const { t, k } = u;
  const split = k(1, 0.3, 1.8, E.io), smk = k(2, 0, 2.2, E.soft), seven = (i) => k(3, 0.25 + i * 0.42, 1.5, E.back), land = k(4, 0, 2.4, E.io), rest = k(5, 0, 2.6, E.io);
  const warm = Math.max(k(3, 0, 3, E.soft) * 0.8, 0);
  sky(c, [cmix('#0b0630', '#241163', smk), cmix('#1c0c52', cmix('#5a2191', '#7a2f9e', warm), smk), cmix('#35127a', cmix('#b03a94', '#ff8f6b', land), smk)]);
  stars(c, t, { n: 110, seed: 3, a: 1 - land * 0.45, y1: 1200, dy: split * 60 });
  const cy = 560;
  // the joined body, two colours folded together in one round
  const one = 1 - k(1, 0.9, 1.0, E.soft);
  if (one > 0.01) {
    const g = k(0, 0, 2.4, E.back), r = 210 * g * (1 + 0.018 * Math.sin(t * 1.8));
    c.save(); c.globalAlpha = one;
    glow(c, 450, cy, r * 2.5, '#b36bff', 0.75); glow(c, 450, cy, r * 1.6, '#ffb36b', 0.5);
    for (const s of [0, 1]) {
      const dy = (s ? 1 : -1) * split * 330;
      c.save(); c.translate(450, cy + dy); c.rotate(-0.35 + 0.06 * Math.sin(t * 0.7)); c.beginPath();
      // an S-shaped seam: the sky's half and the earth's half fit exactly
      if (s) { c.arc(0, 0, r, 0, Math.PI); c.bezierCurveTo(-r * 0.4, -r * 0.62, r * 0.4, r * 0.62, r, 0); } else { c.arc(0, 0, r, Math.PI, TAU); c.bezierCurveTo(r * 0.4, r * 0.62, -r * 0.4, -r * 0.62, -r, 0); }
      c.closePath();
      c.fillStyle = s ? lg(c, -r, -r, r, r, ['#ffcf70', '#ff7d5c', '#c0397f']) : lg(c, -r, -r, r, r, ['#7ff0ff', '#4c8cf5', '#5b35c4']); c.fill(); c.save(); c.clip();
      for (let i = 1; i < 5; i++) { c.globalAlpha = 0.13; c.beginPath(); c.arc(-r * 0.2, -r * 0.25, r * (1.25 - i * 0.24), 0, TAU); c.fillStyle = '#ffffff'; c.fill(); }
      c.globalAlpha = 0.28; c.beginPath(); c.arc(0, 0, r * 1.02, 0, TAU); c.arc(-r * 0.24, -r * 0.24, r * 1.08, 0, TAU, true); c.fillStyle = '#2a0c5e'; c.fill('evenodd'); c.restore(); c.restore();
    }
    ring(c, 450, cy, r * 1.32 + 6 * Math.sin(t * 1.4), 3, '#d7b8ff', 0.35 * (1 - split)); ring(c, 450, cy, r * 1.62 + 8 * Math.sin(t * 1.1 + 1), 2, '#d7b8ff', 0.2 * (1 - split));
    c.restore();
  }
  // the parting: rings and sparks run outward
  const burst = k(1, 0.75, 2.2, E.out);
  if (burst > 0 && burst < 1) {
    for (let i = 0; i < 3; i++) ring(c, 450, cy, burst * (900 - i * 190), 26 * (1 - burst) + 2, ['#fff3cf', '#ff9db0', '#9d7bff'][i], (1 - burst) * 0.9);
    glow(c, 450, cy, 700, '#ffe2a8', (1 - burst) * 0.9);
    for (let i = 0; i < 46; i++) { const a = rnd(i) * TAU, q = burst * (240 + 560 * rnd(i + 0.4)); disc(c, 450 + Math.cos(a) * q, cy + Math.sin(a) * q, (3 + 9 * rnd(i + 0.8)) * (1 - burst), ['#fff3cf', '#ffb36b', '#8fe9ff', '#ff86a6'][i % 4]); }
  }
  // the heaven while it was smoke
  const sm = k(1, 1.0, 2.2, E.out) * (1 - k(3, 0, 1.4, E.soft));
  smoke(c, 450, 470 - split * 30, 190 + 300 * k(1, 1, 3, E.out) + 40 * smk, t, sm, [['#4a2f9e', '#2c1a74', '#7355cf'], ['#7a3fc4', '#4a2596', '#a877ee'], ['#a95fdc', '#6d37b0', '#cf9bf5'], ['#e59be8', '#a05ccb', '#fbd9f7']], 2);
  // seven heavens, one above another
  const lift = land * 250;
  domes(c, 450, 960 + lift, 250, 92, 7, seven, HEAVENS, t, { lamps: 1 });
  // the earth, spread out; its mountains go down like stakes
  const e = k(1, 1.2, 2.6, E.out), ey = 1180 - land * 330 + rest * 110;
  if (e > 0) {
    const y0 = mix(1900, ey, e), R = mix(900, 2600, land);
    glow(c, 450, y0 + 40, 700, '#ffb36b', 0.35 * e, 0.5);
    // far peaks
    const P = [[110, 300, 300], [300, 240, 230], [640, 330, 390], [820, 260, 270], [470, 250, 260]];
    const horizon = (x) => y0 + R - Math.sqrt(R * R - (x - 450) ** 2);
    P.forEach(([x, w, h], i) => { const m = k(4, 0.5 + i * 0.22, 1.3, E.back); if (m > 0) peak(c, x, horizon(x) + 30, w, h * m, { lit: '#ff9f7a', dark: '#8a2f86', cap: '#fff3e0', capD: '#d9b3e6', foot: '#c23c7a' }); });
    c.save(); c.beginPath(); c.arc(450, y0 + R, R, 0, TAU); c.clip();
    c.fillStyle = lg(c, 0, y0, 0, y0 + 620, [cmix('#e8735e', '#4fc98a', rest), cmix('#a63c74', '#1f8a86', rest), '#4a1f6e', '#2a1452']); c.fillRect(V.l - 60, y0 - 10, V.r - V.l + 120, 1400);
    // the stakes below ground
    P.forEach(([x, w, h], i) => { const m = k(4, 0.9 + i * 0.22, 1.5, E.out) * (1 - rest); if (m > 0) { const yy = horizon(x) + 26, d = h * 0.95 * m; c.globalAlpha = 0.95 * clamp(m * 2); c.beginPath(); c.moveTo(x - w * 0.36, yy); c.quadraticCurveTo(x - w * 0.1, yy + d * 0.7, x, yy + d); c.quadraticCurveTo(x + w * 0.1, yy + d * 0.7, x + w * 0.36, yy); c.closePath(); c.fillStyle = lg(c, 0, yy, 0, yy + d, ['#f08a72', '#7a2f86']); c.fill(); c.globalAlpha = 1; } });
    // the seas fill the low places
    const w8 = k(4, 2.0, 2.4, E.io);
    if (w8 > 0 && rest < 0.98) for (const [x, w, d] of [[215, 210, 90], [560, 170, 70]]) { const yy = horizon(x) - 4; c.save(); c.globalAlpha = clamp(w8 * 1.6) * (1 - rest); c.beginPath(); c.ellipse(x, yy + 8, (w / 1.5) * w8, d * w8, 0, 0, Math.PI); c.fillStyle = lg(c, 0, yy, 0, yy + d, ['#6df0e6', '#1f7fc2']); c.fill(); c.fillStyle = 'rgba(255,255,255,.65)'; for (let q = 0; q < 3; q++) { c.beginPath(); c.roundRect(x - w * 0.32 + q * w * 0.2 + Math.sin(t + q) * 10, yy + 16 + q * 13, w * 0.24, 4, 2); c.fill(); } c.restore(); }
    // layers of ground
    for (let i = 0; i < 4; i++) { c.globalAlpha = 0.18; c.beginPath(); c.arc(450, y0 + R + 150 + i * 90, R, 0, TAU); c.fillStyle = '#1c0d45'; c.fill(); }
    c.globalAlpha = 1; c.restore();
    c.save(); c.lineWidth = 7; c.strokeStyle = rgba(cmix('#ffd9a0', '#c8ffd0', rest), 0.85); c.beginPath(); c.arc(450, y0 + R, R - 3, Math.PI * 1.3, Math.PI * 1.7); c.stroke(); c.restore();
    if (rest > 0) {
      const G = ['#c4f58a', '#4fc07a', '#1d8074', '#7a3b5e', null], G2 = ['#8fe6a0', '#35a583', '#176a76', '#6b2f63', null];
      [['cyp', 70, 0.3], ['round', 130, 0.34], ['wide', 520, 0.36], ['cyp', 575, 0.3], ['round', 800, 0.36]].forEach(([kd, x, s], i) => { const g = k(5, 0.4 + i * 0.12, 1, E.back); if (g > 0) tree(c, kd, x, horizon(x) + 10, s * g, G2, t); });
      const sy = y0 + 66 + (1 - rest) * 500; // the sea
      c.save(); c.globalAlpha = rest; c.beginPath(); c.moveTo(V.l - 60, sy + 8); c.quadraticCurveTo(450, sy - 34, V.r + 60, sy + 8); c.lineTo(V.r + 60, V.bot + 20); c.lineTo(V.l - 60, V.bot + 20); c.closePath(); c.fillStyle = lg(c, 0, sy - 20, 0, sy + 260, ['#8ff7e2', '#37bfd0', '#1b6fb8']); c.fill();
      for (let i = 0; i < 16; i++) { const yy = sy + 14 + (i % 6) * 21, x = ((i * 173 + t * (12 + i % 4 * 5)) % 1040) - 70; c.fillStyle = `rgba(255,255,255,${0.5 - (i % 6) * 0.05})`; c.beginPath(); c.roundRect(x, yy, 44 + 70 * rnd(i), 5, 3); c.fill(); }
      c.restore();
      const hy = sy + 150; hill(c, { y: hy, amp: 46, seed: 2.2, top: '#5fd08a', bot: '#12635f', rim: '#d8ff9c', h: 380 });
      [['round', 60, 0.86], ['cyp', 176, 0.78], ['wide', 740, 0.94], ['palm', 860, 0.86], ['cyp', 640, 0.62]].forEach(([kd, x, s], i) => { const g = k(5, 0.9 + i * 0.16, 1.2, E.back); if (g > 0) tree(c, kd, x, ridgeY(x, hy, 46, 2.2) + 12, s * g, G, t); });
      for (let i = 0; i < 14; i++) { const g = k(5, 1.6 + i * 0.08, 0.8, E.back), x = 250 + ((i * 97) % 380); if (g > 0) { const yy = ridgeY(x, hy, 46, 2.2) + 14 + (i % 3) * 16; disc(c, x, yy, 7 * g, ['#ffd36b', '#ff8fa6', '#ffffff'][i % 3]); disc(c, x, yy, 2.6 * g, '#c23c7a'); } }
    }
  }
  const cl = k(4, 1.2, 3, E.soft);
  cloud(c, 160 + Math.sin(t * 0.2) * 30, 700, 0.8 * (0.6 + 0.4 * cl), '#ffe3cf', '#ff9fa0', '#fff8ee', 4, cl * 0.95); cloud(c, 760 - Math.sin(t * 0.17) * 34, 610, 0.95 * (0.6 + 0.4 * cl), '#ffd8cf', '#f5819c', '#fff8ee', 7, cl * 0.9, -1);
  motes(c, t, { a: 0.6, col: '#ffe6b8', n: 18, y0: 300, y1: 1100 });
}
// 3. a khalifah upon the earth
function khalifah(c, u) {
  const { t, k } = u; const near = k(1, 0, 3.2, E.io), dark = k(2, 0.4, 3.2, E.soft) * (1 - k(3, 0, 1.8, E.soft)), life = k(3, 0.5, 3.4, E.io);
  sky(c, [cmix('#2b1a86', '#130a45', dark), cmix('#7d3fd1', '#3a1a78', dark), cmix('#ff9bb0', '#84407f', dark), cmix('#ffd9a0', '#b3607a', dark)], V.top, 1300);
  stars(c, t, { n: 80, seed: 12, y1: 700 });
  // the heavens as wide arcs overhead; a slow ripple of light runs through them
  for (let i = 6; i >= 0; i--) {
    const r = 470 + i * 96 + near * 30, p = k(0, i * 0.14, 1.6, E.out), run = Math.sin(t * 1.5 - i * 0.85) * 0.5 + 0.5;
    c.save(); c.globalAlpha = p * 0.34; disc(c, 450, 640, r, lg(c, 0, 640 - r, 0, 640, [rgba(HEAVENS[i][0], 0.95), rgba(HEAVENS[i][1], 0.0)])); c.restore();
    ring(c, 450, 640, r, 4 + 5 * run, '#fff2cf', p * (0.18 + 0.4 * run));
  }
  for (let row = 0; row < 3; row++) {
    const y = 930 + row * 86, base = cmix(['#ffb7a8', '#f58ba5', '#c76bc0'][row], '#5a2f86', dark), sc = 0.95 + row * 0.24;
    for (let j = 0; j < 5; j++) { const x = ((j * 262 + row * 97 + t * (7 + row * 5)) % 1310) - 200; cloud(c, x, y - 60, sc, cmix('#fff1dc', '#a87bc0', dark), base, cmix('#ffffff', '#d3b6e8', dark), 10 + j + row * 3, 1, j % 2 ? 1 : -1); }
    c.fillStyle = base; c.fillRect(V.l - 20, y - 60 + 48 * sc, V.r - V.l + 40, V.bot);
  }
  const r = mix(150, 262, near) * k(0, 0.3, 1.8, E.back), py = mix(650, 600, near) + Math.sin(t * 0.8) * 8;
  glow(c, 450, py, r * 2.2, dark > 0.5 ? '#ff5a6b' : '#8ff3ff', 0.35);
  planet(c, 450, py, r, t + 6, { dark: dark * 0.55, lamps: life, spin: 0.03, strife: dark });
  if (life > 0) { ring(c, 450, py, r * (1 + life * 1.1), 8 * (1 - life) + 1, '#ffe6a0', (1 - life) * 0.9); glow(c, 450, py, r * 1.9, '#ffd873', life * 0.4); }
  c.fillStyle = lg(c, 0, 1060, 0, 1400, [rgba(cmix('#e58aa8', '#4a2780', dark), 0), cmix('#c9648f', '#371b68', dark), cmix('#a0457f', '#241050', dark)]); c.fillRect(V.l - 20, 1060, V.r - V.l + 40, V.bot - 1040);
  for (let i = 0; i < 6; i++) { const x = ((i * 233 - t * (16 + i * 2)) % 1300 + 1300) % 1300 - 190; cloud(c, x, 1100 + (i % 2) * 90, 1.35, cmix('#ffe0d0', '#7b4a9e', dark), cmix('#e0709f', '#3c1f6e', dark), cmix('#fff7ee', '#b795d6', dark), 30 + i, 1); }
  motes(c, t, { n: 30, a: 0.8 * (1 - dark * 0.6), y0: 200, y1: 1150 });
}
// 7. the Garden
function garden(c, u) {
  const { t, k } = u; eden(c, t, { apart: k(1, 0, 2.8, E.io), grow: (d) => k(0, d, 1.3, E.back) });
  motes(c, t, { n: 34, a: 0.9, col: '#fffbd0', y0: 260, y1: 1100 });
}
// 11. The covenant: every soul to come, as countless small equal lights
function covenant(c, { t, k }) {
  const out = k(0, 0.3, 7, E.soft);
  const say = k(1, 0.5, 2, E.io);
  const rest = k(2, 0, 4, E.io);
  const p = pmix('night', 'dusk', 0.35);
  back(c, t, p, { seed: 11, y: 930, peaks: 0.7, cl: 2, cy: [160, 300] });
  band(c, 880, V.bot, vg(c, 880, 1200, [rgba('#ffcf8a', 0), rgba('#ffcf8a', 0.25 * out)]));
  const n = Math.round((420 * (V.r - V.l)) / 900);
  for (let i = 0; i < n; i++) {
    const q = clamp(out * 1.7 - rnd(i) * 0.7);
    if (q <= 0) continue;
    const row = i % 14;
    const x1 = V.l - 20 + rnd(i + 0.2) * (V.r - V.l + 40);
    const y1 = 190 + row * 52 + Math.sin(x1 * 0.008 + row * 0.5 + t * 0.35) * 26 * (1 - rest * 0.4);
    const x = mix(450 + (x1 - 450) * 0.5, x1, E.out(q));
    const y = mix(1010, y1, E.out(q));
    // each one answers, a wave passing over them all
    const w = say * (0.5 + 0.5 * Math.sin(t * 2.2 - row * 0.45 - x * 0.004));
    const r = 2.2 + row * 0.22 + w * 2.4;
    glow(c, x, y, r * 7, ['#ffe3a0', '#ffd0b8', '#cfe0ff'][i % 3], (0.35 + 0.5 * w) * q);
    disc(c, x, y, r, '#fffaf0');
  }
  front(c, t, P.night, { y: 1040, seed: 6 });
}
// 18. The worth of one life
function lesson(c, { t, k }) {
  const up = k(1, 0, 6, E.io);
  const on2 = k(2, 0.3, 7, E.soft);
  const off = k(3, 0.6, 3.6, E.io);
  const save = k(4, 0.4, 5, E.io);
  sky(c, ['#0b0736', '#1c1460', '#3f2f96', '#8a5ac0'], V.top, 1000);
  stars(c, t, { n: 150, seed: 18, y1: 1300, dy: up * 260 });
  if (up < 1) group(c, { x: 450, y: 960, s: mix(1, 0.24, up), a: 1 - clamp(up * 1.6 - 0.6) }, (g) => {
    g.translate(-450, -960);
    const gy = front(g, t, P.night, { y: 900, amp: 26, seed: 5, h: 500 });
    tree(g, 'round', 690, gy(690) + 14, 0.95, LEAF.night, t);
    mound(g, 400, 940, 330, 76, ['#5a58b8', '#2a2874'], '#aab4ff');
  });
  if (up > 0) {
    const a = clamp(up * 1.8 - 0.8);
    group(c, { a }, () => { globe(c, t, { y: mix(1100, 560, E.out(up)), lights: on2, dark: Math.max(0, off - save), seed: 5, n: 210 }); });
    if (up < 1) for (let i = 0; i < 9; i++) cloud(c, V.l + ((i * 263) % (V.r - V.l + 200)) - 60, mix(-300, 1500, clamp(up * 1.5 - 0.1 * (i % 4))), 1.5, '#8f9aea', '#4448a4', '#c4ccff', i, Math.sin(up * Math.PI));
    // one lamp, close to us: it goes out, and one like it is kept alight
    const h = clamp(on2 * 2) * (1 - off) + save;
    if (h > 0) { glow(c, 450, 720, 190 * h + 40 * save, '#ffd873', 0.9 * Math.min(1, h)); disc(c, 450, 720, 15 * Math.min(1, h), '#fffbe6'); }
    if (off > 0 && off < 1) ring(c, 450, 720, off * 1100, 60 * (1 - off) + 2, '#0b0736', 1 - off, 0.5);
    if (save > 0) for (let i = 0; i < 3; i++) { const q = clamp(save * 1.4 - i * 0.15); if (q < 1) ring(c, 450, 720, q * 1100, 12 * (1 - q) + 2, '#ffe6a0', 1 - q, 0.5); }
  }
}
/** Tongues of flame in one row, close enough to fill the picture. */
const tongues = (c, t, y, h, w, col, seed) => {
  c.beginPath();
  c.moveTo(V.l - w, V.bot + 20);
  c.lineTo(V.l - w, y);
  let i = Math.floor(V.l / w) - 1;
  for (let x = i * w; x < V.r + w; x += w, i++) {
    const H = h * (0.55 + 0.6 * rnd(seed + i * 7)) * (1 + 0.1 * Math.sin(t * 2.4 + i * 2 + seed));
    const s = Math.sin(t * 1.7 + i * 1.3 + seed) * w * 0.14;
    c.bezierCurveTo(x + w * 0.12, y - H * 0.5, x + w * 0.62 + s, y - H * 0.55, x + w * 0.5 + s, y - H);
    c.bezierCurveTo(x + w * 0.92 + s, y - H * 0.62, x + w * 0.78, y - H * 0.12, x + w, y);
  }
  c.lineTo(V.r + w * 2, V.bot + 20);
  c.closePath();
  c.fillStyle = col;
  c.fill();
};
// Fire seen so close there is nothing else: no smoke, only flame behind flame.
function jinn(c, { t, k }) {
  fill(c, ['#3a0720', '#7a0f2e']);
  const g = 0.55 + 0.45 * k(0, 0.1, 2.4);
  const up = k(1, 0, 2.4) * 90;
  [['#a3163a', 420, 520, 300, 3], ['#d42a3c', 620, 560, 260, 11], ['#f4552f', 800, 540, 230, 23], ['#ff8a2b', 960, 500, 260, 37], ['#ffbf3f', 1130, 460, 220, 41], ['#ffe98a', 1300, 400, 250, 59]].forEach(([col, y, h, w, s], i) => tongues(c, t * (1 + i * 0.1), y - up + (1 - g) * 700, h * g, w, col, s));
  motes(c, t, { n: 40 + 30 * k(2), col: '#ffe9a0', y0: V.top + 40, y1: 1000, up: 90, r: 6 });
}
// Clay from straight above: soils of every shade drawn into one turning lump; then breath, and the names of things.
function adam(c, { t, k }) {
  const d = k(1, 0, 3);
  const br = k(2, 0, 2.4);
  const nm = k(3, 0, 1);
  fill(c, cmix('#d9774f', '#f0a45e', br));
  rays(c, 450, 520, 16, [rgba('#ffffff', 0.07 + 0.08 * br), 'rgba(255,255,255,0)'], t * 0.02);
  const S = ['#f7dcb0', '#b8543c', '#5b3040', '#e8955a', '#8a4a3e', '#ffc98a'];
  S.forEach((col, i) => {
    const a = (i / 6) * TAU + 0.4;
    const r = mix(430, 30, d);
    const w = mix(210, 250 - i * 26, d);
    shapeOf(c, pRough(450 + Math.cos(a + d * 2) * r, 520 + Math.sin(a + d * 2) * r * 1.05, w, w * 0.92, i + 1, 0.12, 12, a + t * 0.02), col);
  });
  if (d > 0.4) swirl(c, 450, 520, 170 * d, 6, S, 1.1, t * 0.05);
  ripples(c, 450, 520, t, '#fff4d8', { n: 3, r: 520 * br, sq: 1, w: 9, a: 0.8 * br, sp: 0.12 });
  // a small flame keeps circling
  const q = t * 0.5;
  if (d < 0.99 || !k(2)) flame(c, 450 + Math.cos(q) * 370, 560 + Math.sin(q) * 400, 120, t, FIRE, { a: k(1, 0.4) * (1 - br), seed: 2 });
  const N = [['#3fc8b0', (x) => leafShape(c, -46, 0, 92, 26, 0, x, '#fff')], ['#ffd45a', (x) => disc(c, 0, 0, 34, x)], ['#4aa8f0', (x) => drop(c, 0, 14, 30, x)], ['#8a5ae0', (x) => poly(c, [[-44, 34], [-4, -40], [44, 34]], x)], ['#ff6f91', (x) => flower(c, 0, 0, 1.6, x, t)], ['#ffffff', (x) => sparkle(c, 0, 0, 44, x)], ['#e2502f', (x) => jar(c, 0, 40, 0.9, [x, dk(x, 0.4)])], ['#2f6fd0', (x) => [0, 1, 2].forEach((i) => line(c, [[-40, -20 + i * 20], [-14, -30 + i * 20], [14, -14 + i * 20], [40, -24 + i * 20]], 9, x))]];
  N.forEach(([col, fn], i) => {
    const a = (i / N.length) * TAU - Math.PI / 2;
    const e = k(3, 0.2 + i * 0.22, 0.7, E.back);
    group(c, { x: 450 + Math.cos(a) * 345, y: 520 + Math.sin(a) * 400, s: e, a: nm ? 1 : 0 }, () => {
      disc(c, 0, 0, 82, i === 5 ? '#4a2f9a' : '#fff6e2');
      fn(col);
    });
  });
}
// Fire above, clay below, one sharp line between them.
function refusal(c, { t, k }) {
  const up = k(2, 0, 2.2);
  const Y = (x) => 760 - (x - 450) * 0.42;
  fill(c, ['#ff5a3c', '#ff8a3c']);
  rays(c, 610, 560, 26, ['rgba(255,226,120,.24)', 'rgba(255,226,120,0)'], t * 0.03);
  poly(c, [[V.l - 10, Y(V.l - 10)], [V.r + 10, Y(V.r + 10)], [V.r + 10, V.bot + 20], [V.l - 10, V.bot + 20]], '#6d3b32');
  for (let i = 1; i < 6; i++) poly(c, [[V.l - 10, Y(V.l) + i * i * 26], [V.r + 10, Y(V.r) + i * i * 30], [V.r + 10, V.bot + 20], [V.l - 10, V.bot + 20]], ['', '#7d4636', '#8f5440', '#a4644a', '#7a4036', '#5c3030'][i]);
  flame(c, 610, Y(610) + 24, 380 + 230 * up, t, FIRE, { seed: 4, halo: '#ffe08a' });
  specks(c, 900, V.bot, ['#b87a5c', '#54282c', '#d09a74'], { n: 34, seed: 4, r: 18 });
}
// The straight path from high above; flames come at it from the front, from behind, from the right and from the left.
function banished(c, { t, k }) {
  fill(c, '#2b1a5c');
  contours(c, 450, 520, 900, 1100, ['#33206e', '#3d2880', '#482f92', '#5539a6'], 5, 0.1);
  const g = k(0, 0, 2);
  line(c, [[450, V.top - 20], [450, V.bot + 20]], 190, '#1d1046');
  line(c, [[450, V.top - 20], [450, mix(V.top, V.bot, g)]], 150, '#fff3d2');
  for (let y = V.top - 80 + ((t * 40) % 110); y < V.bot; y += 110) if (y < mix(V.top, V.bot, g)) line(c, [[450, y], [450, y + 48]], 10, '#e8c98a');
  const v = k(3, 0, 2);
  const lone = 1 - v;
  flame(c, 720, 420 + 60 * k(1), 170, t, FIRE, { a: lone, seed: 1, halo: '#ff7a4a' });
  [[450, 130, 0], [450, 1010, 0], [150, 600, 1], [750, 600, -1]].forEach(([x, y, s], i) => {
    const e = k(3, 0.4 + i * 0.5, 1.2, E.back);
    if (e <= 0.01) return;
    disc(c, x, y - 40, 128 * e, '#a3163a');
    disc(c, x, y - 40, 104 * e, '#d42a3c');
    flame(c, x, y + 34, 170 * e, t, FIRE, { seed: i + 3 });
    if (k(4) > 0) [0, 1, 2].forEach((j) => s && disc(c, x + s * (150 + j * 34), y - 40, 9, rgba('#ffb48a', k(4))));
  });
}
// Among the leaves of the one tree, close up; a dark ribbon winds between them.
function whisper(c, { t, k }) {
  const f = k(3, 0, 2.6);
  fill(c, ['#0d5c63', '#0a3a52']);
  rays(c, 450, 460, 14, ['rgba(120,255,210,.07)', 'rgba(0,0,0,0)'], 0.2);
  const L = [[-20, 60, 520, 0.5], [920, 40, 540, 2.5], [-40, 430, 470, 0.05], [940, 470, 480, 3.2], [40, 880, 520, -0.5], [880, 900, 520, 3.7], [300, -120, 430, 1.5], [640, -130, 460, 1.75]];
  L.forEach(([x, y, l, a], i) => leafShape(c, x, y, l, l * 0.24, a + Math.sin(t * 0.6 + i) * 0.03, ['#128a6e', '#17a57c', '#0f7466'][i % 3], '#7af0b8'));
  line(c, curve([[470, V.top - 20], [430, 160], [520, 330], [450, 470]], 14), 34, '#5a3350');
  line(c, curve([[474, 300], [330, 400], [250, 470]], 10), 22, '#5a3350');
  [[250, 540, 86, 0], [470, 560, 104, 1]].forEach(([x, y, r, i]) => {
    const e = 1 - k(2, 0.6 + i * 0.8, 0.9);
    group(c, { x, y: y - r, r: Math.sin(t + i) * 0.05, s: e }, () => {
      disc(c, 0, r, r, '#ff5b7f');
      disc(c, -r * 0.18, r * 0.86, r * 0.74, '#ff86a0');
      oval(c, -r * 0.4, r * 0.55, r * 0.14, r * 0.24, '#fff', 0.5, 0.8);
      leafShape(c, 0, 4, 90, 24, -0.5, '#3fd0a0', '#0f7466');
    });
  });
  const w = k(1, 0, 3, E.lin);
  if (w > 0.01) ribbon(c, [[V.l - 40, 780], [160, 700], [330, 760 + Math.sin(t) * 14], [560, 690], [700, 520 + Math.sin(t * 1.2) * 14], [640, 340], [520, 380]], 70, 10, rgba('#1c0b3a', 0.85 * (1 - k(3) * 0.8)), w);
  for (let i = 0; i < 12; i++) {
    const q = (t * 0.12 + rnd(i)) % 1;
    if (f > 0) leafShape(c, V.l + rnd(i * 3) * (V.r - V.l), mix(200, 1050, q), 110, 30, i + t * 0.6, rgba(i % 2 ? '#7af0b8' : '#d8f58a', f), '#0f7466');
  }
  disc(c, 0, 0, 0, '#fff');
}
// A dark pool from straight above. Rain rings, then rings of gold, then one flower wide open.
function repentance(c, { t, k }) {
  const w = k(2, 0, 2.4);
  const o = k(3, 0, 2.4, E.back);
  fill(c, '#e8a7c8');
  pattern.dots(c, '#d98cb6', 90, 14);
  shapeOf(c, pRough(450, 540, 520, 560, 3, 0.07), '#f7d9e6');
  shapeOf(c, pRough(450, 540, 470, 505, 3, 0.07), '#241a6b');
  shapeOf(c, pRough(450, 540, 400, 430, 4, 0.07), '#2f2486');
  for (let i = 0; i < 7; i++) ripples(c, 230 + rnd(i) * 440, 250 + rnd(i + 9) * 560, t + i * 1.7, '#9fb0ff', { n: 1, r: 90, sq: 1, w: 5, a: 0.9 * (1 - w), sp: 0.3 });
  ripples(c, 450, 540, t, '#ffd98a', { n: 5, r: 400, sq: 1, w: 8, a: w });
  const n = 8;
  for (const [m, r, col] of [[0, 250, '#ff8fb4'], [0.5, 200, '#ffc0d4'], [0, 130, '#fff0f4']]) for (let i = 0; i < n; i++) leafShape(c, 450, 540, r * mix(0.42, 1, o), r * mix(0.12, 0.3, o), ((i + m) / n) * TAU, col, '#e0608f');
  disc(c, 450, 540, 40 + 10 * o, '#ffd257');
  for (let i = 0; i < 8; i++) disc(c, 450 + Math.cos(i) * 24, 540 + Math.sin(i * 1.3) * 24, 5, '#e08a2a');
}
// Looking down through a gap in the clouds at the land below.
function descent(c, { t, k }) {
  const n = k(0, 0, 3);
  fill(c, '#1fa7c9');
  pattern.waves(c, ['rgba(255,255,255,0)', 'rgba(255,255,255,.08)'], { h: 60, amp: 10, t });
  group(c, { x: 450, y: 560, s: mix(0.7, 1, n) }, () => {
    contours(c, 0, 0, 430, 470, ['#ffe2a0', '#8fd66a', '#5cbf62', '#3fa565'], 7, 0.16);
    line(c, curve([[-60, -190], [40, -60], [-40, 80], [60, 250], [20, 460]], 12), 30, '#2bb6d6');
    [[-190, -40], [-130, 60], [160, -90], [210, 40], [120, 160], [-170, 190], [-60, -250]].forEach(([x, y], i) => above.tree(c, x, y, 40, ['#2c8a5a', '#48b26a', '#a5e07a'], t));
    [[80, -200], [150, -230]].forEach(([x, y]) => (poly(c, [[x - 60, y + 40], [x, y - 60], [x, y + 40]], '#ffd0a0'), poly(c, [[x + 60, y + 40], [x, y - 60], [x, y + 40]], '#b8687a')));
  });
  trail(c, curve([[640, V.top], [700, 180], [560, 340], [450, 560]], 12), k(0, 0.8, 3), { col: '#ffffff', w: 14, gap: 40 });
  const f = k(1, 0, 2.4);
  if (f > 0.02) flame(c, mix(200, 300, f), mix(60, 760, f), 90, t, FIRE, { seed: 6, a: 1 - k(2) * 0.5 });
  const C = ['#ffffff', '#ffe3ee', '#ffc6da', '#f79fc0'];
  C.forEach((col, i) => frame(c, pRough(450, 540, 330 + 90 * n + i * 62, 430 + 90 * n + i * 74, 21 + i, 0.17, 15, t * 0.01), col, { shade: 0.3 }));
}
// The first home: a small green land set in plain mint, with its stream, its trees and its turning sun and moon.
function firstHome(c, { t, k }) {
  fill(c, ['#c9f7e2', '#8fe6cf']);
  ring(c, 450, 560, 430, 4, 'rgba(20,110,110,.25)');
  const q = t * 0.12;
  disc(c, 450 + Math.cos(q - 1) * 430, 560 + Math.sin(q - 1) * 430, 56, '#ffc94a');
  disc(c, 450 - Math.cos(q - 1) * 430, 560 - Math.sin(q - 1) * 430, 40, '#5a6bd8');
  const P = iso(450, 380 + Math.sin(t * 0.8) * 8, 104);
  isoLand(c, P, 4.4, ['#7fd86a', '#d98a5a', '#a85a52', '#6e3a4c'], { seed: 3 });
  const s = k(0, 0, 2);
  isoFace(c, P, [[1.7, 0], [2.3, 0], [2.6, 1.5], [2.1, 2.6], [2.8, 4.4], [2.1, 4.4], [1.5, 2.7], [2, 1.5]], '#3fc0e8');
  poly(c, [P(2.8, 4.4), P(2.1, 4.4), P(2.1, 4.4, -0.5), P(2.8, 4.4, -0.5)], '#6fd8f4');
  isoFace(c, P, [[2.9, 2.6], [4.2, 2.6], [4.2, 4.1], [2.9, 4.1]], '#c98a52');
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const [x, y] = P(3.05 + i * 0.32, 2.8 + j * 0.34); const e = k(4, 0.2 + (i + j) * 0.12, 0.8, E.back) * 0.9 + 0.1; line(c, [[x, y], [x, y - 34 * e]], 7, '#3a9a4a'); disc(c, x, y - 36 * e, 9 * e, '#ffd24a'); }
  [[0.4, 0.4, 1.5, 'cone'], [1.1, 0.5, 1.2, 'cone'], [3.4, 0.5, 1.5, 'round'], [4, 1.2, 1.2, 'round'], [0.5, 1.6, 1.3, 'round'], [3.1, 1.6, 1, 'round'], [0.6, 3, 1.5, 'palm'], [1.2, 3.8, 1.2, 'palm']].forEach(([x, y, z, m], i) => isoTree(c, P, x, y, z * k(0, 0.2 + i * 0.15, 0.9, E.back), ['#4cbf6a', '#1f8a66', '#8a4a3e'], m, t));
}
// The valley as a bird would have it: one river, and paths that keep on branching from it.
function children(c, { t, k }) {
  fill(c, '#f5c451');
  contours(c, 450, 540, 640, 900, ['#eab13d', '#b9c94a', '#8fc24d', '#6bb552'], 11, 0.12);
  above.road(c, [[520, V.top - 30], [430, 160], [500, 420], [400, 700], [480, 960], [420, V.bot + 30]], 86, '#38b4dc', '#a8ecf0');
  const Q = [[450, 520]];
  const T = [];
  for (let g = 0; g < 4; g++) for (let i = 0; i < 2 ** (g + 1); i++) {
    const a = (i / 2 ** (g + 1)) * TAU + 0.5 + g * 0.3;
    const r = 130 + g * 105;
    const fa = g ? T.filter((x) => x[3] === g - 1)[Math.floor(i / 2)] : [450, 520];
    T.push([450 + Math.cos(a) * r, 520 + Math.sin(a) * r * 1.12, fa, g]);
  }
  T.forEach(([x, y, fa, g], i) => {
    const e = k(1, g * 1.1, 1.4);
    line(c, [[fa[0], fa[1]], [mix(fa[0], x, e), mix(fa[1], y, e)]], 13, e > 0.02 ? '#fff1c8' : 'rgba(0,0,0,0)');
  });
  T.forEach(([x, y, fa, g], i) => {
    const e = k(1, g * 1.1 + 1, 0.7, E.back);
    above.house(c, x, y, 62 * e, 54 * e, i, ['#ff8f6a', '#c2505a', null]);
  });
  disc(c, Q[0][0], Q[0][1], 46, '#fff1c8');
  above.tree(c, 450, 520, 38, ['#2c8a5a', '#48b26a', '#a5e07a']);
  // two fields side by side
  const e = k(6, 0, 1.4, E.back);
  if (e > 0.02) [[220, '#d8f07a', '#a8cc48'], [680, '#ff9f5a', '#e0703f']].forEach(([x, a, b]) => {
    group(c, { x, y: 860, s: e }, () => {
      rr(c, -130, -110, 270, 240, 24, 'rgba(18,8,60,.2)');
      rr(c, -140, -120, 270, 240, 24, a);
      for (let i = 0; i < 6; i++) rr(c, -118 + i * 40, -98, 20, 196, 10, b);
    });
  });
}
// Two hills, two colors, one picture cut down the middle.
function offerings(c, { t, k }) {
  const ok = k(3, 0, 2);
  const half = (s, A) => () => {
    fill(c, A[0]);
    disc(c, s < 0 ? 140 : 760, 300, 210, A[1]);
    disc(c, s < 0 ? 140 : 760, 300, 140, A[2]);
    shapeOf(c, pRough(s < 0 ? 180 : 720, 1080, 430, 420, s + 5, 0.05), A[3]);
    shapeOf(c, pRough(s < 0 ? 120 : 780, 1240, 460, 360, s + 8, 0.05), A[4]);
  };
  panels(c, [[[[V.l - 30, V.top - 30], [450, V.top - 30], [450, V.bot + 30], [V.l - 30, V.bot + 30]], half(-1, ['#1fb6a6', '#3fcfb8', '#7fe6c8', '#0e8f8c', '#0a6f7a'])], [[[450, V.top - 30], [V.r + 30, V.top - 30], [V.r + 30, V.bot + 30], [450, V.bot + 30]], half(1, ['#f0803c', '#f79a52', '#ffbf74', '#c9502f', '#9a3436'])]], '#fff1d4', 14);
  glow(c, 215, 560, 260, '#fff6c0', ok);
  altar(c, 215, 690, 1.25, MAT.lime);
  altar(c, 685, 690, 1.25, MAT.grey);
  if (ok > 0.02) for (let i = 0; i < 9; i++) line(c, [[125 + i * 22, 540], [110 + i * 26, 540 - 260 * ok * (0.6 + 0.4 * rnd(i))]], 9, rgba('#fff6c0', 0.8 * ok));
  for (let i = 0; i < 5; i++) disc(c, 650 + i * 20 + Math.sin(t + i) * 10, 560 - i * 34 * ok, 20 + i * 8, rgba('#5a2434', 0.32 * ok));
}
// A green tree, and beneath it, like a dark reflection, a red one without a leaf.
function threat(c, { t, k }) {
  const r = 0.35 + 0.65 * k(0, 0, 2.4);
  const g = 0.55 + 0.45 * k(2, 0, 2.2);
  fill(c, '#fbe9b0');
  band(c, 600, V.bot + 20, '#4a0f35');
  disc(c, 450, 330, 270, '#ffd36a');
  inside(c, (q) => q.rect(V.l - 20, 600, V.r - V.l + 40, 1400), () => disc(c, 450, 880, 290, '#7a1a44'));
  const limb = (x, y, a, l, w, d, col, s) => {
    const X = x + Math.cos(a) * l;
    const Y = y + Math.sin(a) * l * s;
    line(c, [[x, y], [X, Y]], w, col);
    if (d) for (const q of [-0.52, 0.12, 0.62]) limb(X, Y, a + q + Math.sin(t * 0.7 + d) * 0.02, l * 0.7, w * 0.62, d - 1, col, s);
  };
  limb(450, 604, -Math.PI / 2, 130 * g, 34, 3, '#7a4230', 1);
  [[450, 250, 130], [330, 330, 96], [570, 330, 100], [390, 200, 90], [520, 190, 84], [260, 270, 60], [640, 270, 62]].forEach(([x, y, q], i) => (disc(c, x, mix(604, y, g), q * g, i % 2 ? '#2fa866' : '#43c274'), disc(c, x - q * 0.25, mix(604, y, g) - q * 0.28, q * 0.42 * g, '#8fe08a')));
  limb(450, 596, -Math.PI / 2, 135 * r, 34, 4, '#ff4a4a', -1);
  band(c, 594, 608, '#fff6e0');
}
// Rain on dark stone, seen from above: a white flower lies broken.
function firstMurder(c, { t, k }) {
  const f = k(3, 0, 2);
  fill(c, '#4d6480');
  pattern.bricks(c, '#556e8c', { w: 260, h: 190, gap: 14, r: 40, cols: ['#556e8c', '#5d7794', '#4f6785'], seed: 3 });
  for (let i = 0; i < 12; i++) ripples(c, V.l + rnd(i) * (V.r - V.l), rnd(i + 20) * 1100, t + i * 2.3, '#dcecff', { n: 1, r: 74, sq: 1, w: 5, a: 0.8, sp: 0.42 });
  line(c, curve([[760, 1010], [640, 830], [520, 700], [440, 560]], 10), 24, '#2f7a5a');
  leafShape(c, 640, 830, 170, 44, 0.2, '#3f9a6c', '#2a5f4a');
  leafShape(c, 560, 740, 150, 40, 2.6, '#2f7a5a', '#1f4f42');
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * TAU;
    const off = [2, 5, 7].includes(i) ? f : 0;
    leafShape(c, 440 + Math.cos(a) * off * 210, 500 + Math.sin(a) * off * 230, 190, 60, a + off * 0.9, '#ffffff', '#b8c4dc');
  }
  disc(c, 440, 500, 56, '#c7433f');
  disc(c, 430, 490, 38, '#e8685a');
}
// One black feather, taller than the picture is wide, over ground that has been scratched open.
function crow(c, { t, k }) {
  const s = k(2, 0, 2.4);
  fill(c, '#ff9d3c');
  pattern.dots(c, '#f58a2c', 70, 9);
  disc(c, 640, 250, 150, '#ffd05a');
  strata(c, [[800, '#c4562e', 16, 2], [930, '#9a3a34', 14, 4], [1060, '#6d2838', 16, 7], [1220, '#451b34', 14, 9]]);
  specks(c, 860, 1300, ['#e8875a', '#6d2838', '#f0b070'], { n: 30, seed: 2 });
  // the scratch
  c.save();
  shapeOf(c, pRough(270, 900, 190 * s, 110 * s, 5, 0.12), '#451b34');
  c.restore();
  for (let i = 0; i < 3; i++) line(c, [[200 + i * 60, 850 + i * 8], [175 + i * 60, mix(850, 990, k(2, i * 0.5, 1.2))]], 15, '#ffc48a', k(2, i * 0.5, 0.4));
  // the feather
  group(c, { x: 560, y: 720 + 8 * Math.sin(t), r: 0.42 + Math.sin(t * 0.8) * 0.02, s: 0.7 + 0.3 * k(1, 0, 1.8, E.back), a: 0.25 + 0.75 * k(1, 0, 1) }, () => {
    c.beginPath();
    c.moveTo(0, 120);
    c.bezierCurveTo(-190, -60, -150, -480, 10, -640);
    c.bezierCurveTo(150, -470, 170, -60, 0, 120);
    c.fillStyle = '#221a3a';
    c.fill();
    c.beginPath();
    c.moveTo(0, 120);
    c.bezierCurveTo(60, -120, 60, -430, 10, -640);
    c.bezierCurveTo(150, -470, 170, -60, 0, 120);
    c.fillStyle = '#3a2f66';
    c.fill();
    for (let i = 0; i < 9; i++) line(c, [[4, 40 - i * 66], [i % 2 ? 120 - i * 4 : -118 + i * 4, -70 - i * 62]], 5, i % 2 ? '#5a4c94' : '#3a2f66');
    line(c, [[0, 220], [8, -600]], 11, '#efe6ff');
  });
}
// A round little world: from one tree homes spread all the way round it, and at the end a leaf comes down.
function shith(c, { t, k }) {
  const d = k(5, 0, 3);
  fill(c, cmix('#ff7f7a', '#7a4aa8', d));
  rays(c, 450, 700, 20, ['rgba(255,240,200,.16)', 'rgba(255,255,255,0)'], t * 0.02);
  const X = 450;
  const Y = 700;
  const R = 250;
  const n = 22;
  for (let i = 1; i < n; i++) {
    const side = i % 2 ? 1 : -1;
    const a = side * (0.42 + Math.floor(i / 2) * 0.27);
    const e = k(0, 0.3 + i * 0.14, 0.7, E.back);
    onRim(c, X, Y, R - 6, a, () => (i % 5 === 3 ? tree(c, 'round', 0, 0, 0.42 * e, LEAF.gold || LEAF.olive, t) : house(c, 0, 0, 62 * e, (52 + 30 * rnd(i)) * e, [MAT.lime, MAT.mud, MAT.red][i % 3], { roof: i % 3 ? 'flat' : 'dome', win: 1, lit: d, seed: i })));
  }
  disc(c, X, Y, R, '#ffb648');
  inside(c, pDisc(X, Y, R), () => {
    contours(c, X - 60, Y + 60, 330, 300, ['#f79a3a', '#e8793c', '#d15c42'], 3);
    line(c, curve([[X - 40, Y - R], [X + 40, Y - 120], [X - 60, Y + 20], [X + 20, Y + R]], 10), 26, '#ffe2a0');
  });
  onRim(c, X, Y, R - 8, 0, () => tree(c, 'wide', 0, 0, 1.15, d > 0.5 ? LEAF.dry : LEAF.olive, t));
  if (d > 0.01) leafShape(c, 560 + Math.sin(d * 9) * 60, mix(240, 900, d), 90, 28, d * 5, '#fff0c0', '#c97a3a');
}
export default {
  heavens: on([0, 2, 3, 4, 6, 7], heavens),
  jinn,
  khalifah,
  adam,
  refusal,
  banished,
  garden: on([0, 2], garden),
  whisper,
  repentance,
  descent,
  covenant,
  'first-home': firstHome,
  children,
  offerings,
  threat,
  'first-murder': firstMurder,
  crow,
  lesson,
  shith,
};
