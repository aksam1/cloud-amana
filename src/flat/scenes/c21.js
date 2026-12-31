// Chapter 21: the Day of Judgment, in the pictures the Quran uses, and no further.
import { band, clamp, cmix, disc, E, FIRE, flame, glow, group, line, mix, oval, poly, rgba, ring, rnd, rr, V } from '../kit.js';
import { P } from '../things.js';
import { curve } from '../lands.js';
import { above, fill, leafShape, shapeOf } from '../views.js';

const lights = (c, t, n, fn) => { for (let i = 0; i < n; i++) { const v = fn(i); if (!v || v[2] <= 0) continue; const [x, y, a, s = 1] = v; glow(c, x, y, 46 * s, '#ffe0a0', 0.8 * a); disc(c, x, y, 5.5 * s, '#fff8e0', a); } };
// Everything that stood up from the earth, pressed down until each band of it is a straight line.
function earth(c, { t, k }) {
  const f = k(0, 0, 5);
  const o = k(1, 0, 2.4) * (1 - k(1, 4, 2.4));
  const C = ['#f2e4d4', '#e8c8a8', '#dba27a', '#c97a5a', '#a85a50', '#83434c', '#5f3346', '#3f253a'];
  fill(c, '#f9f1e6');
  const s = Math.sin(t * 36) * 5 * f * (1 - f) * 4;
  C.forEach((col, i) => { const y = 120 + i * 122; c.beginPath(); c.moveTo(V.l - 20, V.bot + 20); for (let x = V.l - 20; x <= V.r + 30; x += 15) { const h = 130 * Math.abs(Math.sin(x / (96 + i * 13) + i * 1.7)) + 60 * Math.abs(Math.sin(x / 41 + i)); c.lineTo(x, y - h * (1 - f) + s * (i % 2 ? 1 : -1)); } c.lineTo(V.r + 30, V.bot + 20); c.closePath(); c.fillStyle = col; c.fill(); });
  if (o > 0) for (let i = 1; i < 8; i++) { const y = 120 + i * 122; const P = []; for (let x = V.l - 20; x <= V.r + 30; x += 38) P.push([x, y + (rnd(x + i * 7) - 0.5) * 22 * o]); line(c, P, 9 * o, '#fff0c0'); for (let j = 0; j < 12; j++) { const q = (t * 0.25 + rnd(i * 13 + j)) % 1; disc(c, V.l + rnd(i * 5 + j * 3) * (V.r - V.l), y - q * 104, 9 * (1 - q * 0.6), rgba('#fff3cc', o * (1 - q * 0.7))); } }
}
/** A hill of combed wool. */
const wool = (c, x, y, s, C, t, seed) => { for (let j = 0; j < 7; j++) for (let i = 0; i < 9 - j; i++) { const X = x + (i - (8 - j) / 2) * 58 * s; const Y = y - j * 50 * s; const r = (40 + 16 * rnd(seed + i * 3 + j * 7)) * s; disc(c, X, Y + Math.sin(t * 0.8 + i + j + seed) * 3, r, C[(i + j) % 3]); } for (let i = 0; i < 16; i++) { const X = x + (rnd(seed + i) - 0.5) * 420 * s; const Y = y - rnd(seed + i * 3) * 300 * s * (1 - Math.abs(X - x) / (260 * s)); c.lineWidth = 4 * s; c.strokeStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.arc(X, Y, 19 * s, i, i + 4); c.stroke(); } };
// Mountains like carded wool, coming apart in tufts; and everywhere, small wings of light, going no way in particular.
function moths(c, { t, k }) {
  const d = k(0, 0, 4);
  const m = k(1, 0, 3);
  fill(c, '#5b6fc0');
  fill(c, ['#6f80cc', '#a8a4e0', '#f0c4d8']);
  const up = -60 * m;
  wool(c, 170, 760 + up, 1.05, ['#f7b8cc', '#ffd0dc', '#f0a0bc'], t, 3); wool(c, 720, 720 + up, 1.25, ['#fff0c8', '#ffe2a4', '#fff8e0'], t, 9); wool(c, 440, 930 + up, 1.35, ['#c4f0e4', '#a0e0d4', '#e0faf2'], t, 21); wool(c, 60, 1130 + up, 1.2, ['#d4c4f8', '#bca8f0', '#e8dcff'], t, 33); wool(c, 830, 1140 + up, 1.2, ['#f7b8cc', '#ffd0dc', '#f0a0bc'], t, 41);
  if (V.r > 1000) { wool(c, -330, 900, 1.4, ['#fff0c8', '#ffe2a4', '#fff8e0'], t, 51); wool(c, 1260, 900, 1.4, ['#d4c4f8', '#bca8f0', '#e8dcff'], t, 61); }
  for (let i = 0; i < 22 * m; i++) { const q = (t * 0.08 + rnd(i)) % 1; disc(c, 60 + rnd(i * 3) * 780 + Math.sin(t + i) * 30, mix(900, 40, q), 24 * (1 - q) + 8, rgba('#ffffff', 0.6 * m)); }
  for (let i = 0; i < 46; i++) { const a = t * (0.4 + rnd(i)) + i * 3; const x = V.l + rnd(i * 7) * (V.r - V.l) + Math.cos(a) * 70 + Math.sin(a * 2.3) * 30; const y = V.top + 60 + rnd(i * 11) * 1150 + Math.sin(a * 1.4) * 80; const e = clamp(d * 2 - rnd(i)); if (e <= 0) continue; const w = Math.abs(Math.sin(t * 9 + i)); for (const s of [-1, 1]) leafShape(c, x, y, 24 * e * (0.4 + 0.6 * w), 11 * e, s > 0 ? -0.6 : Math.PI + 0.6, '#fffbe0'); disc(c, x, y, 4 * e, '#ffb52e'); }
}
// White with one dark speck. Black with one bright one. Neither is too small.
function atom(c, { t, k }) {
  const g = k(1, 0, 2.6);
  const s = Math.sin(t * 30) * 7 * k(0, 0, 0.6) * (1 - k(0, 1.4, 1.4));
  c.translate(s, 0);
  fill(c, '#fbf7ee');
  poly(c, [[450, V.top - 40], [V.r + 40, V.top - 40], [V.r + 40, V.bot + 40], [450, V.bot + 40]], '#15131c');
  const D = (x, y, col, r) => { for (let i = 1; i < 6; i++) ring(c, x, y, i * 34 * g + 8 * Math.sin(t * 1.2 - i), 3, col, g * (1 - i / 6)); disc(c, x, y, r, col); };
  D(225, 540, '#15131c', 9 + 3 * g); D(675, 540, '#ffc23f', 9 + 3 * g);
}
// Every line of a very long page, being written, and nothing left off it.
function keepers(c, { t, k }) {
  const g = 0.3 + 0.7 * k(0, 0, 7, E.lin);
  const u = k(1, 0, 2.4);
  fill(c, '#0e4a52');
  for (let i = 0; i < 20; i++) rr(c, V.l - 20, V.top + 40 + i * 92, V.r - V.l + 40, 3, 0, 'rgba(255,240,200,.16)');
  let n = 0;
  for (let j = 0; j < 15; j++) { let x = V.r - 40; const y = V.top + 100 + j * 92; let i = 0; while (x > V.l + 40) { n++; const w = 14 + 44 * rnd(n * 3); const q = (j + (V.r - x) / (V.r - V.l)) / 15; const e = clamp((g - q) * 60); if (e > 0) { const col = j % 5 === 2 ? '#ffb86a' : '#ffe9b8'; const h = rnd(n * 7); if (h < 0.2) disc(c, x - w / 2, y - 14, 9 * e, col); else rr(c, x - w, y - 23, w * e, 17, 8, col); if (h > 0.8) rr(c, x - w * 0.6, y - 46, 17, 13, 6, rgba(col, e)); } else if (e <= 0 && (g - q) > -0.004) disc(c, x, y - 10, 13, '#ffffff'); x -= w + 13; i++; } }
  if (u > 0) { const y = V.top + 100 + 9 * 92 - 14; rr(c, V.l + 24, y - 54, V.r - V.l - 48, 92, 20, rgba('#ffe9b8', 0.13 * u)); }
}
// A road that wants to go back, and what stands across it.
function returnwish(c, { t, k }) {
  const b = k(0, 0.8, 1.6, E.out);
  const m = k(1, 0, 3);
  fill(c, '#cfd4dc');
  c.save(); c.beginPath(); c.rect(V.l - 20, V.top - 20, V.r - V.l + 40, 520 - V.top); c.clip(); fill(c, '#8fd86a'); for (let i = 0; i < 26; i++) { const x = V.l + rnd(i) * (V.r - V.l); if (Math.abs(x - 450) < 110) continue; above.tree(c, x, V.top + rnd(i * 3) * 640, 32 + 24 * rnd(i * 5), ['#2f8f4a', '#4fae5a', '#b8ec7a']); } above.house(c, 200, 170, 130, 110, 0.2, ['#ff8f6a', '#c9503f', '#7a2f3a']); above.house(c, 700, 90, 120, 120, -0.2, ['#ffd98a', '#d99a3a', '#7a4a2a'], 1); line(c, [[450, V.top - 20], [450, 560]], 130, '#fff0cc'); c.restore();
  line(c, [[450, 640], [450, V.bot + 20]], 130, '#e9ecf0');
  const n = 22; for (let i = 0; i < n; i++) { const q = i / n; const y = 1240 - q * 560; oval(c, 450 + (i % 2 ? 24 : -24), y, 12, 20, rgba('#6a7284', 0.85)); }
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) oval(c, 450 + s * (60 + i * 36), 716 + (i % 2) * 24, 12, 20, rgba('#6a7284', 0.6 * b), 1.4);
  const h = 200 * b;
  if (b > 0) { rr(c, V.l - 20, 470 + 24, V.r - V.l + 40, h, 0, 'rgba(40,46,66,.3)'); rr(c, V.l - 20, 470, V.r - V.l + 40, h, 0, '#2c3346'); for (let j = 0; j < 3; j++) for (let i = -5; i < 11; i++) rr(c, i * 180 + (j % 2) * 90 + 5, 470 + j * h / 3 + 5, 170, h / 3 - 10, 6, ['#3a4259', '#454e68', '#333b50'][Math.abs(i + j * 2) % 3]); }
  if (m > 0) for (let i = 0; i < 7; i++) { const x = V.l + ((i + 0.5) / 7) * (V.r - V.l); if (Math.abs(x - 450) < 90) continue; group(c, { x, y: 1000 + (i % 2) * 90, s: E.back(clamp(m * 2 - i * 0.12)) }, () => { rr(c, -42, -56, 84, 112, 6, '#fffaf0'); for (let j = 0; j < 4; j++) rr(c, -28, -36 + j * 21, 56 - (j % 2) * 16, 7, 3, i % 3 ? '#8a94a8' : '#d8433a'); }); }
}
// A wick, a thread of smoke, and less light than there was.
function soul(c, { t, k }) {
  const d = k(1, 0, 6);
  fill(c, cmix('#8a4f5f', '#2a2634', d));
  for (const [r, a] of [[430, 0.1], [310, 0.13], [200, 0.17], [110, 0.24]]) disc(c, 450, 500, r * (1 - d * 0.86), rgba('#ffc98a', a * (1 - d)));
  shapeOf(c, (q) => { q.moveTo(330, V.bot); q.lineTo(330, 760); q.bezierCurveTo(330, 700, 400, 690, 450, 706); q.bezierCurveTo(500, 690, 570, 700, 570, 750); q.lineTo(570, V.bot); q.closePath(); }, cmix('#ffe9d0', '#8f8494', d)); shapeOf(c, (q) => { q.moveTo(490, V.bot); q.lineTo(490, 702); q.bezierCurveTo(540, 696, 570, 710, 570, 750); q.lineTo(570, V.bot); q.closePath(); }, cmix('#e8c0a8', '#6f6478', d));
  for (const [x, l] of [[346, 190], [388, 110], [540, 240]]) { line(c, [[x, 740], [x, 740 + l]], 30, cmix('#fff6e8', '#a89cac', d)); disc(c, x, 742 + l, 19, cmix('#fff6e8', '#a89cac', d)); }
  line(c, curve([[450, 712], [446, 660], [458, 610]], 6), 13, '#2a1a24');
  if (d < 0.94) flame(c, 456, 640, 330 * (1 - d) ** 0.8, t, FIRE, { seed: 2 });
  if (d > 0.1) { const P = []; for (let i = 0; i <= 26; i++) { const q = i / 26; P.push([458 + Math.sin(q * 6 + t * 0.7) * 74 * q, 604 - q * 720 * d]); } for (let i = 0; i < P.length - 1; i++) line(c, [P[i], P[i + 1]], 5 + i * 0.9, rgba('#d8d0e0', 0.5 * d * (1 - i / 27))); }
}
// The edge of a perfectly still world: above it pale, below it deep, and a row of lights that wait.
function sovereign(c, { t, k }) {
  const g = k(1, 0, 4);
  fill(c, '#efe3cb');
  band(c, 620, V.bot + 20, '#0d2f3f');
  for (let i = 1; i < 6; i++) band(c, 620 + i * 104, V.bot + 20, ['', '#0c2a39', '#0b2533', '#09202c', '#081b26', '#071620'][i]);
  for (let i = 1; i < 5; i++) band(c, 620 - i * 96, 620 - i * 96 + 3, rgba('#c9b48a', 0.5 * g));
  const n = Math.round((V.r - V.l) / 60);
  for (let i = 0; i <= n; i++) { const x = V.l + (i / n) * (V.r - V.l); const s = mix(0.8 + 0.4 * Math.sin(t * 2 + i), 1, g); disc(c, x, 620, 21 * s, 'rgba(255,210,122,.3)'); disc(c, x, 620, 10, '#ffc95a'); line(c, [[x, 646], [x, 646 + 130 * s]], 6, 'rgba(255,201,90,.32)'); }
}
export default {
  earth,
  moths,
  atom,
  keepers,
  returnwish,
  soul,
  sovereign,
};
