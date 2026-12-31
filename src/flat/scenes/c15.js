// Chapter 15: Ilyas, Al-Yasa' and Yunus.
// One half a grey stone that makes nothing; the other half, everything that was made.
import { band, clamp, cmix, disc, E, flower, glow, group, line, mix, oval, poly, rgba, ring, rnd, rr, sparkle, TAU, V } from '../kit.js';
import { steps } from '../things.js';
import { curve } from '../lands.js';
import { above, bars, drop, fill, leafShape, pattern, pDome, pRough, ribbon, ripples, shapeOf, strata } from '../views.js';

function baal(c, { t, k }) {
  const g = k(1, 0, 3.4);
  fill(c, '#7d8496');
  const C = ['#ff7a5c', '#ffc23f', '#2fb58a', '#2f8fe0', '#a86ae0', '#ff9fc0'];
  c.save(); c.beginPath(); c.moveTo(450, V.top - 20); c.lineTo(V.r + 20, V.top - 20); c.lineTo(V.r + 20, V.bot + 20); c.lineTo(450, V.bot + 20); c.closePath(); c.clip();
  fill(c, '#8a90a2');
  for (let j = 0; j < 9; j++) for (let i = 0; i < 12; i++) { const x = 525 + i * 150; const y = 20 + j * 150; if (x > V.r + 90) break; const e = E.back(clamp(g * 2.4 - j * 0.12 - i * 0.06)); if (e <= 0) continue; const m = (i * 5 + j * 3) % 7; group(c, { x, y, s: e }, () => { rr(c, -75.5, -75.5, 151, 151, 0, C[(i + j * 2) % 6]); const w = '#fff6e2'; if (m === 0) for (let q = 0; q < 3; q++) line(c, [[-46, -24 + q * 26], [-16, -38 + q * 26], [14, -18 + q * 26], [46, -32 + q * 26]], 10, w); else if (m === 1) leafShape(c, -46, 34, 116, 36, -0.7, w, '#2fb58a'); else if (m === 2) disc(c, 0, 0, 40, w); else if (m === 3) sparkle(c, 0, 0, 56, w); else if (m === 4) flower(c, 0, 0, 2, w, t); else if (m === 5) drop(c, 0, 18, 32, w, null); else poly(c, [[-52, 40], [-10, -44], [12, -6], [26, -26], [54, 40]], w); }); }
  c.restore();
  // the stone
  const n = 6;
  shapeOf(c, (q) => { q.moveTo(450, 150); q.bezierCurveTo(330, 150, 250, 230, 246, 360); q.lineTo(206, 1010); q.lineTo(450, 1010); q.closePath(); }, '#565c70');
  shapeOf(c, (q) => { q.moveTo(450, 150); q.bezierCurveTo(330, 150, 250, 230, 246, 360); q.lineTo(230, 620); q.bezierCurveTo(320, 420, 380, 300, 450, 260); q.closePath(); }, '#6a7086');
  for (let i = 0; i < 3; i++) rr(c, 236 - i * 10, 390 + i * 200, 214 + i * 10, 34, 0, '#454a5c');
  rr(c, 130, 1010, 320, 70, 0, '#454a5c'); rr(c, 70, 1080, 380, 90, 0, '#3a3f50'); band(c, 1170, V.bot + 20, '#33374a');
  c.fillStyle = '#33374a'; if (n) c.fillRect(450, 1170, V.r, 900);
  line(c, [[450, V.top - 20], [450, V.bot]], 12, '#fff6e2');
}
// A streambed from above: grey stones past counting, and a few that were picked out.
function yasa(c, { t, k }) {
  const g = k(1, 0, 3);
  fill(c, '#3f6f78');
  const J = [['#e2334a', '#ff8f9a'], ['#2fb58a', '#a0f0d0'], ['#ffb52e', '#ffe9a0'], ['#3f7ae0', '#b0d0ff'], ['#a84ad0', '#e6b8ff'], ['#ff7a3c', '#ffd0a8']];
  let n = 0;
  for (let j = 0; j < 14; j++) for (let i = -7; i < 15; i++) {
    const x = 40 + i * 106 + (j % 2) * 53 + (rnd(i * 3 + j) - 0.5) * 24; const y = V.top + 40 + j * 96 + (rnd(i + j * 7) - 0.5) * 20;
    if (x < V.l - 70 || x > V.r + 70) continue; n++;
    const jewel = [[2, 5], [5, 7], [3, 9], [6, 4], [1, 8], [4, 11], [-3, 6], [10, 8]].findIndex(([a, b]) => a === i && b === j);
    const r = 50 + 12 * rnd(n); const e = jewel >= 0 ? g : 0;
    shapeOf(c, pRough(x + 6, y + 10, r, r * 0.82, n, 0.1, 9), 'rgba(10,40,50,.4)');
    shapeOf(c, pRough(x, y, r, r * 0.82, n, 0.1, 9), jewel >= 0 ? cmix('#9aa8ac', J[jewel % 6][0], e) : ['#9aa8ac', '#aab6b8', '#8a9a9f', '#b8c2c2'][n % 4]);
    shapeOf(c, pRough(x - 9, y - 10, r * 0.6, r * 0.44, n + 2, 0.1, 9), jewel >= 0 ? cmix('#c0cacb', J[jewel % 6][1], e) : 'rgba(255,255,255,.22)');
    if (e > 0.6) sparkle(c, x - 14, y - 16, 22 * (0.6 + 0.4 * Math.sin(t * 2 + n)), '#ffffff');
  }
  for (let i = 0; i < 7; i++) { const y = V.top + 100 + i * 210; line(c, curve([[V.l - 20, y], [V.l + (V.r - V.l) * 0.33, y + 40 + Math.sin(t + i) * 10], [V.l + (V.r - V.l) * 0.66, y - 20], [V.r + 20, y + 30]], 10), 11, 'rgba(190,240,245,.35)'); }
}
// The ship from above, already clear of the pier, with its long wake behind it.
function leaving(c, { t, k }) {
  const g = k(1, 0, 6, E.lin);
  fill(c, '#ff9a86');
  pattern.waves(c, ['#ff9a86', '#ff9080', '#ffa592'], { h: 66, amp: 12, len: 130, t });
  const y = mix(820, 260, g); const x = mix(470, 560, g);
  if (g > 0) { for (const s of [-1, 1]) for (let i = 0; i < 3; i++) line(c, curve([[x + s * 30, y + 60], [x - 20 + s * (90 + i * 30), y + 340], [x - 60 + s * (170 + i * 66), y + 760]], 10), 15 - i * 4, '#fff0e8', 0.9 - i * 0.2); ribbon(c, [[x, y + 130], [x - 30, y + 400], [470, 1100]], 90, 30, 'rgba(255,240,232,.5)', 1); }
  group(c, { x, y, r: 0.12 + Math.sin(t * 0.8) * 0.02 }, () => {
    c.translate(20, 26); above.boat(c, 0, 0, 480, 210, 0, ['rgba(130,40,50,.3)', 'rgba(130,40,50,0)', 'rgba(0,0,0,0)']); c.translate(-20, -26);
    above.boat(c, 0, 0, 480, 210, 0, ['#4a2348', '#c97a5a', '#a85f4a']);
    for (let i = 0; i < 6; i++) { const cx = i % 2 ? 40 : -40; const cy = -20 + Math.floor(i / 2) * 66; rr(c, cx - 30, cy - 24, 60, 48, 8, ['#ffd257', '#2f8f9a', '#e2574c'][i % 3]); line(c, [[cx - 30, cy], [cx + 30, cy]], 5, 'rgba(50,20,50,.4)'); }
    shapeOf(c, (q) => { q.moveTo(-190, -96); q.bezierCurveTo(-90, -190, 90, -190, 190, -96); q.bezierCurveTo(90, -128, -90, -128, -190, -96); q.closePath(); }, '#ffffff'); line(c, [[-196, -92], [196, -92]], 13, '#4a2348'); disc(c, 0, -92, 15, '#4a2348');
  });
  // pier
  rr(c, 380, 1070, 180, V.bot, 6, '#6a3350'); for (let i = 0; i < 11; i++) rr(c, 372, 1076 + i * 62, 196, 50, 6, i % 2 ? '#a85f5a' : '#b86e62');
  for (const px of [372, 548]) disc(c, px + 10, 1100, 22, '#4a2348');
  steps(c, [[470, V.bot - 160], [470, 1300], [474, 1110]], k(0, 0, 2.6), { n: 12, s0: 1.3, s1: 1.3, col: '#4a2348', a: 0.8 });
}
// The lots in one fist-wide fan. One comes up marked.
function lots(c, { t, k }) {
  const p = k(0, 0.8, 2, E.back);
  const s = k(1, 0, 2.6);
  fill(c, cmix('#f2c230', '#0f3f6a', s));
  const n = 11;
  const Y = 980 + 500 * s;
  for (let i = 0; i < n; i++) { const q = i - (n - 1) / 2; const me = i === 7; const a = q * 0.13 + Math.sin(t * 0.8 + i) * 0.008; const up = me ? 150 * p : 0; group(c, { x: 450, y: Y, r: a }, () => { rr(c, -26 + 9, -720 - up + 10, 52, 760, 24, 'rgba(90,50,0,.22)'); rr(c, -26, -720 - up, 52, 760, 24, me ? cmix('#c98a4a', '#e2283f', p) : ['#c98a4a', '#b8763a', '#d99c5a'][i % 3]); rr(c, 4, -720 - up, 22, 760, 11, 'rgba(70,20,10,.2)'); for (let j = 0; j < 3; j++) rr(c, -26, -650 - up + j * 34, 52, 13, 0, me ? '#ffffff' : '#7a4424'); }); }
  if (s > 0) { const y = mix(1300, 330, s); pattern.waves(c, ['#e8fbff', '#2f9fd8', '#1f80bc', '#15629c', '#0f4a80', '#0b3868'], { h: 104, amp: 24, y0: y, t: t * 2, len: 170 }); band(c, y + 560, V.bot + 20, '#0b3868'); group(c, { x: 450 + Math.sin(t * 0.6) * 20, y: y + 200 + 260 * k(1, 1.6, 4), r: 0.5 + Math.sin(t * 0.5) * 0.12 }, () => { rr(c, -22, -190, 44, 380, 20, '#e2283f'); rr(c, 4, -190, 18, 380, 9, '#b01a34'); for (let j = 0; j < 3; j++) rr(c, -22, -130 + j * 30, 44, 11, 0, '#ffffff'); }); for (let i = 0; i < 9; i++) { const u = (i / 8 - 0.5) * 2; const j = (t * 0.7) % 1; line(c, curve([[450, y + 20], [450 + u * 90, y - 190 * (1 - u * u) - 60], [450 + u * 220, y + 20]], 8), 15, '#e8fbff', clamp(1.4 - k(1, 1, 3) * 1.4) * (0.6 + 0.4 * j)); } ripples(c, 450, y + 30, t, '#ffffff', { n: 4, r: 460, sq: 0.2, w: 8 }); }
  else group(c, { x: 450, y: 1000 }, () => { shapeOf(c, (q) => { q.moveTo(-190, -40); q.lineTo(190, -40); q.lineTo(150, 420); q.lineTo(-150, 420); q.closePath(); }, '#a8322f'); rr(c, -206, -66, 412, 52, 18, '#d8483f'); for (let i = 0; i < 6; i++) poly(c, [[-170 + i * 58, 90], [-141 + i * 58, 50], [-112 + i * 58, 90], [-141 + i * 58, 130]], '#ffd257'); });
}
// Almost nothing: night, and sea, and deeper than both. A thread of small breath goes up.
function darkness(c, { t, k }) {
  const g = k(1, 0, 4);
  fill(c, ['#0b1c30', '#081424', '#050c18', '#02050c']);
  strata(c, [[190, '#091626', 22, 2], [430, '#070f1c', 26, 5], [700, '#040a14', 24, 7], [960, '#02060d', 20, 9]]);
  // ribs of dark on dark
  for (let i = 0; i < 5; i++) { c.lineWidth = 34; c.strokeStyle = '#0a1526'; c.beginPath(); c.arc(450, 880, 170 + i * 84, Math.PI * 1.08, Math.PI * 1.92); c.stroke(); }
  for (let i = 0; i < 24; i++) { const q = (t * 0.045 + i / 24) % 1; const y = mix(860, V.top + 60, q); const x = 450 + Math.sin(q * 11 + t * 0.4) * (14 + 60 * q); const a = g * Math.sin(q * Math.PI); disc(c, x, y, 5 + 7 * rnd(i), rgba('#9fe8f5', a)); ring(c, x, y, 13 + 7 * rnd(i), 2.5, rgba('#9fe8f5', a * 0.6)); }
  glow(c, 450, V.top + 40, 420, '#7fd4f0', 0.4 * k(1, 2, 4));
  disc(c, 450, 880, 8, '#9fe8f5');
}
// Under the leaves: green on green on green, and pale gourds between them.
function gourd(c, { t, k }) {
  const g = k(1, 0, 4);
  fill(c, '#ffdf8a');
  pattern.waves(c, ['#ffdf8a', '#fbd67a'], { h: 60, amp: 12 });
  const w = 1 - k(1, 0, 2);
  if (w > 0) { band(c, V.top - 20, 260 * w + V.top * (1 - w), '#2fb0b8'); band(c, 260 * w + V.top * (1 - w), 286 * w + V.top * (1 - w), '#ffffff'); }
  const Q = curve([[V.r + 60, 90], [720, 60], [600, 260], [300, 210], [160, 420], [380, 590], [640, 540], [780, 740], [520, 860], [230, 810], [110, 1000]], 12);
  const m = Math.floor(Q.length * g);
  if (m > 2) { line(c, Q.slice(0, m), 24, '#4f7f2a'); line(c, Q.slice(0, m).map(([x, y]) => [x - 3, y - 5]), 9, '#8fbf4a'); }
  const lf = (x, y, r, rot, C) => { shapeOf(c, (q) => { for (let i = 0; i < 5; i++) { const a = rot + (i / 5) * TAU; q.moveTo(x + Math.cos(a) * r * 0.56 + r * 0.56, y + Math.sin(a) * r * 0.56); q.arc(x + Math.cos(a) * r * 0.56, y + Math.sin(a) * r * 0.56, r * 0.56, 0, TAU); } }, C[0]); for (let i = 0; i < 5; i++) line(c, [[x, y], [x + Math.cos(rot + (i / 5) * TAU) * r * 0.94, y + Math.sin(rot + (i / 5) * TAU) * r * 0.94]], r * 0.05, C[1]); };
  for (let i = 0; i < 24; i++) { const q = Math.floor(((i + 0.5) / 24) * Q.length); if (q > m) break; const e = E.back(clamp((m - q) / 14)); const [x, y] = Q[q]; const s = i % 2 ? 1 : -1; lf(x + s * 64 + 10, y + 34 * -s + 16, 116 * e, i, ['rgba(130,90,0,.18)', 'rgba(0,0,0,0)']); lf(x + s * 64, y + 34 * -s, (92 + 30 * rnd(i)) * e, i + Math.sin(t * 0.7 + i) * 0.03, [['#3fa03a', '#8fd45a'], ['#5fbf45', '#b8ec7a'], ['#2f8536', '#7fc04f']][i % 3]); }
  [[300, 300], [560, 660], [190, 640], [700, 330], [430, 960]].forEach(([x, y], i) => { const e = k(1, 2.4 + i * 0.3, 1, E.back); if (e > 0) group(c, { x, y, s: e * 1.1, r: Math.sin(t + i) * 0.05 }, () => { oval(c, 8, 70, 50, 60, 'rgba(130,90,0,.25)'); shapeOf(c, (q) => { q.moveTo(-14, -40); q.bezierCurveTo(-34, 0, -54, 20, -52, 62); q.bezierCurveTo(-48, 124, 48, 124, 52, 62); q.bezierCurveTo(54, 20, 34, 0, 14, -40); q.closePath(); }, '#f5a83a'); oval(c, -18, 52, 11, 28, '#ffdc9a', 0.2); line(c, [[0, -40], [6, -72]], 13, '#4f7f2a'); }); });
}
// A hundred thousand doors, or more. One after another, every one turns bright.
function believed(c, { t, k }) {
  const g = k(1, 0, 4.4, E.lin);
  fill(c, '#5f6478');
  const C = ['#ff8a5c', '#ffd257', '#3fc4a8', '#5fa8f0', '#ff9fc0', '#fff0d0'];
  const w = 74, h = 92;
  for (let j = 0; j < 21; j++) for (let i = -9; i < 21; i++) {
    const x = i * w + 5; const y = V.top + j * h; if (x < V.l - w || x > V.r + w) continue;
    const q = rnd(i * 7 + j * 13); const d = Math.hypot(x - 450, y - 540) / 1100;
    const e = clamp(g * 3 - d * 1.6 - q * 0.6);
    const col = cmix('#7a8096', C[Math.floor(q * 6)], e);
    rr(c, x + 3, y + 3, w - 6, h - 6, 5, col); rr(c, x + 3, y + 3, w - 6, 13, 5, cmix('#8f95aa', '#ffffff', e * 0.6));
    shapeOf(c, pDome(x + w / 2, y + h - 3, 27, 52), cmix('#3f4356', '#7a2f4a', e));
    if (e > 0.6) shapeOf(c, pDome(x + w / 2, y + h - 3, 27 * clamp((e - 0.6) * 2.5), 52), '#fff6c8');
  }
  if (g < 1) for (let i = 0; i < 7; i++) bars(c, V.l + (i / 6) * (V.r - V.l), mix(120 + (i % 3) * 90, V.top - 200, g), 1.6, '#3a3e52', 1);
}
export default {
  baal,
  yasa,
  leaving,
  lots,
  darkness,
  gourd,
  believed,
};
