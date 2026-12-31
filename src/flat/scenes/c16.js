// Chapter 16: Maryam, Zakariya and Yahya. Told by rooms, light and growing things.
// One closed bud on one tall stem; then it opens.
import { band, clamp, cmix, disc, E, group, lg, line, mix, oval, poly, rgba, ring, rnd, rr, sparkle, TAU, V } from '../kit.js';
import { P } from '../things.js';
import { curve } from '../lands.js';
import { above, fill, inside, leafShape, onRim, pArch, pattern, shapeOf } from '../views.js';

function vow(c, { t, k }) {
  const o = k(1, 0, 3.4);
  fill(c, '#f9f2e4');
  disc(c, 450, 390, 340, '#fde3d6'); disc(c, 450, 390, 240, '#fbd0c2');
  line(c, curve([[450, V.bot], [460, 1000], [436, 760], [450, 520]], 12), 26, '#2f8a5a');
  leafShape(c, 446, 930, 300, 84, -0.5, '#3fae6a', '#1f7a4a'); leafShape(c, 442, 1060, 300, 84, Math.PI + 0.45, '#2f9a5c', '#1f7a4a');
  const P = (a, l, w, col, v) => leafShape(c, 450, 540, l, w, -Math.PI / 2 + a, col, v);
  for (const q of [-1, 1]) { P(q * mix(0.12, 1.42, o), 300, 104, '#c2183f', '#8f0f30'); P(q * mix(0.09, 1.05, o), 330, 110, '#d8284f', '#a01638'); P(q * mix(0.06, 0.66, o), 350, 114, '#e83f62', '#b81e44'); P(q * mix(0.03, 0.3, o), 362, 112, '#f55a78', '#c92e54'); }
  P(0, 366, 104, '#ff7a92', '#d83e62');
  if (o > 0.4) for (let i = 0; i < 9; i++) { const a = (i - 4) * 0.13; line(c, [[450, 520], [450 + Math.sin(a) * 190 * o, 520 - Math.cos(a) * 190 * o]], 5, '#ffe08a'); disc(c, 450 + Math.sin(a) * 194 * o, 520 - Math.cos(a) * 194 * o, 9 * o, '#ffc23f'); }
  for (const q of [-1, 1]) P(q * 0.62, 130, 34, '#2f8a5a', '#1f6a44');
}
// A niche in a wall of tiles, and in it more fruit than the bowl can hold.
function mihrab(c, { t, k }) {
  fill(c, '#0f8f9a');
  pattern.zellige(c, ['#ffffff', '#1f5fb8', '#ffb52e'], 132);
  shapeOf(c, pArch(450, 1060, 600, 960), '#fff6e2'); shapeOf(c, pArch(450, 1060, 540, 900), '#c94f2f'); shapeOf(c, pArch(450, 1060, 490, 850), '#7a2438');
  inside(c, pArch(450, 1060, 490, 850), () => { for (let i = 0; i < 9; i++) poly(c, [[450, 210], [450 + (i - 4.5) * 120, 1060], [450 + (i - 4) * 120, 1060]], 'rgba(255,180,120,.09)'); });
  // provision, under a cloth: what it was is not told
  const g = 0.45 + 0.55 * k(0, 0.4, 2.4, E.back);
  const T = (q) => { const h = 330 * g; const b = Math.sin(t * 0.8) * 4; q.moveTo(222, 1040); q.bezierCurveTo(240, 1040 - h * 0.7, 300, 1040 - h * 0.86, 372, 1040 - h * 0.92 + b); q.bezierCurveTo(430, 1040 - h * 1.12 + b, 500, 1040 - h * 1.1 + b, 548, 1040 - h * 0.9 + b); q.bezierCurveTo(620, 1040 - h * 0.84, 664, 1040 - h * 0.6, 678, 1040); for (let i = 0; i < 8; i++) q.quadraticCurveTo(678 - i * 57 - 28, 1074, 678 - (i + 1) * 57, 1040); q.closePath(); };
  shapeOf(c, T, '#ffb52e');
  inside(c, T, () => { for (let j = 0; j < 7; j++) line(c, curve([[200, 1010 - j * 62], [330, 974 - j * 62], [450, 1000 - j * 62], [570, 974 - j * 62], [700, 1010 - j * 62]], 8), 20, j % 2 ? '#e2474c' : '#fff0c8'); for (const x of [312, 408, 520, 604]) line(c, curve([[450 + (x - 450) * 0.4, 700], [x, 860], [x + (x - 450) * 0.16, 1070]], 8), 9, 'rgba(120,40,20,.28)'); });
  const d = k(1, 0, 2);
  if (d > 0) for (let i = 0; i < 9; i++) sparkle(c, 250 + rnd(i * 3) * 400, 380 + rnd(i * 7) * 270, (16 + 16 * rnd(i)) * d, '#ffd98a', 0.5 + 0.5 * Math.sin(t * 2 + i), 0);
  rr(c, 150, 1050, 600, 60, 8, '#fff6e2'); band(c, 1110, V.bot + 20, '#0b6a78');
}
// The whole city asleep in the dark, and one window that is not.
function nightprayer(c, { t, k }) {
  // by daylight: a pale wall with leaf shade moving on it, a shutter closed, and a word too quiet to be heard outside
  const g = k(1, 0, 3);
  fill(c, ['#f4ead8', '#ead9c4']);
  for (let i = 0; i < 90; i++) { const x = V.l - 40 + rnd(i) * (V.r - V.l + 80); const y = V.top + rnd(i * 3) * 1500; const a = 0.6 + rnd(i * 5) * 1.1; if (Math.abs(x - 450) < 250 && y > 330 && y < 860 && i % 3) continue; leafShape(c, x + Math.sin(t * 0.7 + i) * 9, y, 100 + 90 * rnd(i * 7), 20 + 16 * rnd(i * 9), a, i % 3 ? 'rgba(120,140,110,.26)' : 'rgba(120,140,110,.16)'); }
  for (const [a, b] of [[[V.l - 20, -60], [380, 210]], [[V.r + 20, 120], [560, 250]], [[V.l - 20, 940], [200, 1010]]]) line(c, curve([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 40], b], 10), 16, 'rgba(120,140,110,.24)');
  rr(c, 282 + 16, 380 + 22, 336, 420, 14, 'rgba(90,70,50,.22)');
  rr(c, 282, 380, 336, 420, 14, '#ffffff');
  for (const d of [0, 1]) { const x = 306 + d * 146; rr(c, x, 404, 142, 372, 6, '#3f7f7a'); for (let j = 0; j < 10; j++) { rr(c, x + 16, 424 + j * 34, 110, 24, 4, '#2c625f'); rr(c, x + 16, 424 + j * 34, 110, 9, 4, '#69aaa2'); } }
  rr(c, 442, 566, 16, 60, 6, '#ffd257');
  rr(c, 262, 796, 376, 34, 8, '#d8c4a8');
  if (g > 0) for (let j = 0; j < 3; j++) { const y = 470 + j * 102; const P = Array.from({ length: 22 }, (_, i) => [600 + i * 9 * g, y - i * 5 + Math.sin(i * 0.7 - t * 2 + j) * (3 + i * 0.5)]); line(c, P, 9, '#c9654a', g * (0.9 - j * 0.2)); disc(c, ...P[21], 9 * g, '#c9654a'); }
  band(c, 1090, V.bot + 20, '#c9a27c'); band(c, 1090, 1110, '#b48a64');
}
// Three nights without a word: three moons, and nothing else moves.
function tidings(c, { t, k }) {
  const n = k(1, 0, 4, E.lin);
  const o = k(2, 0, 2.4);
  fill(c, '#0f4f52');
  const Y = [230, 560, 890];
  Y.forEach((y, i) => { const x = [270, 630, 270][i]; const e = i === 0 ? Math.max(0.25, k(0, 0, 2)) : E.back(clamp(n * 3 - i + 0.4)); if (e <= 0) return; disc(c, x, y, 190 * e, '#0b3f44'); disc(c, x, y, 136 * e, '#e9f6d8'); for (const [a, b, r] of [[-50, -36, 26], [36, -62, 16], [44, 30, 32], [-30, 54, 18], [-4, -4, 12]]) disc(c, x + a * e, y + b * e, r * e, '#b9d8bc'); disc(c, x + [150, 96, 52][i] * e, y - 8 * e, 138 * e, '#0b3f44'); });
  if (o > 0) for (let i = 0; i < 2; i++) { const x = [690, 720][i]; const y = [250, 960][i]; group(c, { x, y, s: o }, () => { if (i === 0) { disc(c, 0, 0, 74, '#ffb84a'); for (let j = 0; j < 12; j++) onRim(c, 0, 0, 84, (j / 12) * TAU + t * 0.05, () => rr(c, -6, -30, 12, 28, 6, '#ffb84a')); } else { disc(c, 0, 0, 84, '#ff7a5c'); disc(c, 0, 0, 58, '#ff9a7a'); for (let j = 0; j < 3; j++) rr(c, -90 - j * 6, 30 + j * 26, 180 + j * 12, 14, 7, '#0f4f52'); } }); }
  for (let i = 0; i < 40; i++) disc(c, V.l + rnd(i) * (V.r - V.l), V.top + rnd(i * 3) * 1300, 3 + 2 * rnd(i * 5), 'rgba(233,246,216,.6)');
}
// A book open flat, and a garden coming up out of its pages.
function yahya(c, { t, k }) {
  const g = k(1, 0, 4);
  fill(c, '#1f6f4f');
  pattern.dots(c, '#24785a', 64, 8);
  group(c, { x: 450, y: 640, r: -0.05 }, () => {
    rr(c, -372 + 14, -262 + 22, 744, 560, 22, 'rgba(0,40,30,.4)'); rr(c, -372, -272, 744, 560, 22, '#8a2f3a');
    for (const s of [-1, 1]) { shapeOf(c, (q) => { q.moveTo(0, -236); q.bezierCurveTo(s * 110, -276, s * 250, -262, s * 346, -240); q.lineTo(s * 346, 252); q.bezierCurveTo(s * 250, 232, s * 110, 224, 0, 262); q.closePath(); }, s < 0 ? '#fffaf0' : '#f6ecd8'); for (let i = 0; i < 11; i++) { const w = i % 4 === 3 ? 150 : 250; rr(c, s < 0 ? -310 + (250 - w) : 60 + (250 - w), -190 + i * 36 + (s < 0 ? 0 : 0), w, 10, 5, rgba('#8a7a6a', 0.55 * (1 - g * 0.7))); } }
    line(c, [[0, -236], [0, 262]], 8, '#d8c8a8');
  });
  const V1 = [[[450, 640], [380, 480], [260, 400], [230, 230], [330, 110]], [[450, 640], [520, 470], [650, 420], [690, 240], [590, 90]], [[450, 620], [460, 430], [440, 260], [470, 60]], [[450, 680], [300, 720], [170, 640], [100, 480]], [[450, 680], [610, 730], [740, 650], [810, 500]]];
  V1.forEach((P, b) => { const Q = curve(P, 12); const m = Math.floor(Q.length * clamp(g * 1.4 - b * 0.08)); if (m < 2) return; line(c, Q.slice(0, m), 13, '#3f9a4a'); for (let i = 4; i < m; i += 4) { const s = i % 8 ? 1 : -1; const e = E.back(clamp((m - i) / 8)); const a = Math.atan2(Q[i][1] - Q[i - 1][1], Q[i][0] - Q[i - 1][0]) + s * 0.8 + Math.sin(t + i) * 0.04; leafShape(c, Q[i][0], Q[i][1], 84 * e, 24 * e, a, i % 3 ? '#8fdc5a' : '#5fbf4f', '#2f8a3f'); } if (m >= Q.length - 1) { const [x, y] = Q[Q.length - 1]; const e = E.back(clamp(g * 3 - 2 - b * 0.1)); for (let j = 0; j < 7; j++) leafShape(c, x, y, 62 * e, 20 * e, (j / 7) * TAU, ['#ffffff', '#ffd257', '#ff9fc0'][b % 3], '#e8a0b0'); disc(c, x, y, 14 * e, '#ff8a3c'); } });
}
// A curtain from side to side and top to bottom, and morning pressing through it from the east.
function jibril(c, { t, k }) {
  const g = k(1, 0, 3);
  fill(c, '#e88fb0');
  const n = 13;
  const W = (V.r - V.l + 80) / n;
  for (let i = 0; i < n; i++) {
    const x = V.l - 40 + i * W;
    const u = i / (n - 1);
    const lit = clamp(g * 1.6 - (1 - u) * 1.1);
    const b = Math.sin(t * 0.7 + i * 0.8) * 8;
    c.beginPath(); c.moveTo(x, V.top - 20); c.bezierCurveTo(x + 10, 300, x - 12 + b, 800, x + b, V.bot + 20); c.lineTo(x + W + 2 + b, V.bot + 20); c.bezierCurveTo(x + W - 12 + b, 800, x + W + 10, 300, x + W + 2, V.top - 20); c.closePath();
    c.fillStyle = lg(c, x, 0, x + W, 0, [cmix('#b84a80', '#ff9a7a', lit), cmix('#f09ac0', '#fff0c0', lit), cmix('#d86a9c', '#ffc49a', lit)]); c.fill();
  }
  rr(c, V.l - 20, 40, V.r - V.l + 40, 28, 12, '#7a3a5a'); for (let i = 0; i <= n; i++) ring(c, V.l - 40 + i * W, 72, 24, 9, '#ffd257');
  for (let i = 0; i < n; i++) for (let j = 0; j < 7; j++) { const x = V.l - 40 + (i + 0.5) * W; group(c, { x: x + Math.sin(t * 0.7 + i * 0.8) * 5 * (j / 7), y: 190 + j * 190 + (i % 2) * 95, r: Math.PI / 4, a: 0.5 }, () => rr(c, -13, -13, 26, 26, 3, '#ffffff')); }
  const e = k(2, 0, 2); if (e > 0) { rr(c, V.r - 34 * e, V.top - 20, 60, V.bot + 300, 0, '#fffbe6'); }
  band(c, 1240, V.bot + 20, '#5a2448');
}
// Dates, close enough to pick, and clear water running underneath.
function palmScene(c, { t, k }) {
  const w = k(1, 0, 2.6);
  const f = k(1, 2, 3);
  fill(c, '#cdeef6');
  for (let i = 0; i < 9; i++) leafShape(c, 450, V.top - 20, 760, 74, 0.12 + (i / 8) * 2.9 + Math.sin(t * 0.6 + i) * 0.015, ['#1f8a5a', '#2fa56a', '#49bd74'][i % 3], '#0f6a48');
  const B = (x, y, s, sd) => { line(c, curve([[450, V.top], [450 + (x - 450) * 0.7, y - 190 * s], [x, y - 70 * s]], 10), 15, '#e08a2a'); for (let i = 0; i < 46; i++) { const a = i * 2.4; const r = 112 * s * Math.sqrt(i / 46); const X = x + Math.cos(a) * r * 0.86; const Y = y + Math.sin(a) * r * 1.25 + 40; const col = ['#c2571f', '#d9742a', '#a8431c'][(i + sd) % 3]; oval(c, X, Y, 19 * s, 29 * s, col); oval(c, X - 5 * s, Y - 9 * s, 5 * s, 9 * s, '#ffc88a'); } };
  B(210, 330, 1.15, 0); B(690, 360, 1.2, 1); B(450, 480, 1.35, 2);
  if (w > 0) { shapeOf(c, (q) => { q.moveTo(V.l - 20, 1010); q.bezierCurveTo(250, 930, 620, 1080, V.r + 20, 960); q.lineTo(V.r + 20, V.bot + 20); q.lineTo(V.l - 20, V.bot + 20); q.closePath(); }, '#e8c98a'); c.save(); c.globalAlpha *= w; const Q = [[V.l - 60, 1090], [230, 1040], [520, 1130], [V.r + 60, 1050]]; above.road(c, Q, 150, '#2fa8e0', '#ffffff'); for (let i = 0; i < 9; i++) { const q = (t * 0.12 + i / 9) % 1; const C = curve(Q, 12); const [x, y] = C[Math.floor(q * (C.length - 1))]; line(c, [[x, y - 30 + (i % 3) * 28], [x + 60, y - 32 + (i % 3) * 28]], 7, '#c4f0ff'); } c.restore(); } else shapeOf(c, (q) => { q.moveTo(V.l - 20, 1010); q.bezierCurveTo(250, 930, 620, 1080, V.r + 20, 960); q.lineTo(V.r + 20, V.bot + 20); q.lineTo(V.l - 20, V.bot + 20); q.closePath(); }, '#d8b478');
  for (let i = 0; i < 12; i++) { const s = clamp(f * 2.2 - rnd(i) * 1.1); if (s <= 0) continue; const x = 180 + i * 48; const y = mix(520, 960 + (i % 3) * 26, s * s); group(c, { x, y, r: i + s * 4 }, () => { oval(c, 0, 0, 20, 30, '#c2571f'); oval(c, -5, -9, 5, 9, '#ffc88a'); }); }
}
// The cradle from above; and out of it, words, in rings, to the edges of the world.
function cradle(c, { t, k }) {
  const s = k(1, 0.6, 3);
  fill(c, '#3b1f8a');
  for (let i = 9; i > 0; i--) { const R = i * 120 + ((t * 26) % 120); const a = clamp(s * 9 - i + 1); if (a <= 0) continue; disc(c, 450, 600, R * mix(0.8, 1, a), i % 2 ? rgba('#5a3ac0', a) : rgba('#7450e0', a)); }
  if (s > 0) for (let i = 0; i < 30; i++) { const a = i * 2.4 + t * 0.02; const r = 390 + (i % 5) * 90; group(c, { x: 450 + Math.cos(a) * r, y: 600 + Math.sin(a) * r, r: a, a: clamp(s * 2 - (i % 5) * 0.3) }, () => { rr(c, -30, -6, 60, 12, 6, '#ffe27a'); if (i % 3 === 0) disc(c, 0, -20, 6, '#ffe27a'); }); }
  const w = Math.sin(t * 1.3) * 0.08 * (1 - s * 0.6);
  oval(c, 450, 836, 300, 30, 'rgba(20,0,60,.4)', 0);
  group(c, { x: 450, y: 820, r: w }, () => {
    for (const x of [-150, 150]) rr(c, x - 14, -110, 28, 90, 8, '#a8543a');
    line(c, curve([[-262, -52], [-150, -8], [0, 6], [150, -8], [262, -52]], 12), 26, '#e08a4a');
    shapeOf(c, (q) => { q.moveTo(70, -330); q.bezierCurveTo(90, -520, 300, -520, 262, -330); q.closePath(); }, '#ffd257');
    shapeOf(c, (q) => { q.moveTo(70, -330); q.bezierCurveTo(90, -470, 190, -500, 196, -330); q.closePath(); }, '#ffe9a0');
    shapeOf(c, (q) => { q.moveTo(-236, -330); q.bezierCurveTo(-200, -400, -90, -396, 70, -352); q.lineTo(70, -300); q.lineTo(-236, -300); q.closePath(); }, '#ff8fb0');
    poly(c, [[-262, -330], [272, -330], [206, -96], [-196, -96]], '#e08a4a');
    poly(c, [[-262, -330], [272, -330], [264, -300], [-254, -300]], '#ffb06a');
    for (let i = 0; i < 8; i++) rr(c, -200 + i * 54 - (i - 3.5) * 2, -282, 16, 168, 8, '#b8602f');
    for (let i = 0; i < 5; i++) shapeOf(c, (q) => { const x = -236 + i * 62; q.moveTo(x, -330); q.quadraticCurveTo(x + 31, -270, x + 62, -330); q.closePath(); }, '#fff4e4');
  });
}
export default {
  vow,
  mihrab,
  nightprayer,
  tidings,
  yahya,
  jibril,
  palm: palmScene,
  cradle,
};
