// Chapter 20: the signs of the Hour. No one is pictured, and nothing past what was told.
// Higher, and then higher still
import { band, clamp, cloud, clouds, cmix, disc, dune, E, glow, group, lg, line, mix, oval, poly, rgba, ring, rnd, rr, sky, sparkle, stars, TAU, V } from '../kit.js';
import { coins, mound, pmix, sunDisc } from '../things.js';
import { curve } from '../lands.js';
import { fill, inside, leafShape, pArch, pDisc, pDome, rays, shapeOf } from '../views.js';

function towers(c, { t, k }) {
  const gold = k(0, 0.6, 5, E.lin); const up = k(0, 4, 7, E.lin) * 0.3 + k(1, 0, 11, E.lin) * 0.7; const cam = E.io(clamp(up * 1.2 - 0.25)); const last = k(2, 0, 10, E.io); const p = pmix('sand', 'dusk', up * 0.8 + last * 0.2);
  sky(c, p.sky, V.top, 1000); stars(c, t, { a: p.star, y1: 700 }); sunDisc(c, 210, 300 + cam * 120, 56, p.sun); clouds(c, t, p.cloud, { n: 5, y0: 260 + cam * 260, y1: 620 + cam * 260, s: 0.9 }); group(c, { y: cam * 330 }, (g) => { dune(g, { y: 860, amp: 24, seed: 4, lit: p.far[0], dark: p.far[1], rim: p.rim }); const T = [[90, 70, 0.75, 0], [190, 92, 1.12, 0.1], [300, 78, 0.9, 0.2], [410, 104, 1.4, 0.05], [530, 84, 1.06, 0.3], [635, 98, 1.26, 0.15], [745, 76, 0.86, 0.25], [840, 90, 1.02, 0.1], [-20, 90, 1, 0.2], [925, 80, 0.8, 0.2]]; T.forEach(([x, w, h, d], i) => { const e = clamp((up - d * 0.4) * 1.5); if (e <= 0) return; const H = 960 * h * (0.1 + 0.9 * e); const col = [['#ff9a7a', '#a8486a'], ['#5fb8d8', '#2f5a98'], ['#ffc86a', '#c8683a'], ['#b89af0', '#5a3aa8']][i % 4].map((q) => cmix(q, p.near[1], 0.18)); rr(g, x - w / 2, 890 - H, w, H, [8, 8, 0, 0], lg(g, x - w / 2, 0, x + w / 2, 0, col)); const n = Math.floor(H / 34); for (let r = 0; r < n; r++) for (let j = 0; j < 3; j++) rr(g, x - w / 2 + 11 + j * ((w - 14) / 3), 890 - H + 16 + r * 34, (w - 34) / 3, 18, 3, rgba(rnd(i * 50 + r * 3 + j) > 0.45 ? '#ffe6a0' : '#1a0c40', 0.65)); if (e < 1 || i % 2) { line(g, [[x, 890 - H], [x, 890 - H - 70]], 6, '#8a4a5a'); line(g, [[x - 24, 890 - H - 62], [x + 66, 890 - H - 62]], 6, '#8a4a5a'); line(g, [[x + 56, 890 - H - 60], [x + 56, 890 - H - 30 + 10 * Math.sin(t + i)]], 3, '#ffe0b0'); } }); dune(g, { y: 890, amp: 10, seed: 7, lit: p.near[0], dark: p.near[1], rim: p.rim }); });
  if (up < 0.35) for (let i = 0; i < 9; i++) cloud(c, 60 + i * 98, 900, 0.7, '#ffe0b8', '#c88a7a', '#fff0d8', i, (1 - up / 0.35) * clamp(up * 14));
  // gold held out, and no one to take it
  for (let i = 0; i < 5; i++) { const e = clamp(gold * 6 - i); if (e > 0) { const x = 120 + i * 165; const y = 1010 + (i % 2) * 34; mound(c, x, y, 130 * E.back(e), 70 * E.back(e), ['#ffd84d', '#c8702a'], '#fff4b0'); coins(c, x, y - 40, 0.5 * e, 5); sparkle(c, x + 20, y - 66, 20 * (0.5 + 0.5 * Math.sin(t * 2 + i)), '#ffffff', e); } }
}
// Row on row of hanging lanterns; the dark comes along them from one end.
function lamps(c, { t, k }) {
  const g = k(1, 0, 7, E.lin);
  fill(c, '#1f3a5f');
  for (let i = -6; i < 14; i++) rr(c, i * 150, V.top - 20, 75, V.bot + 300, 0, '#223f66');
  const C = [['#ffb52e', '#e8742e'], ['#ff7a6a', '#c93f4f'], ['#7fe0c0', '#2f9f94'], ['#ffd98a', '#d99a3a']];
  let n = 0;
  for (let j = 0; j < 6; j++) for (let i = -4; i < 9; i++) {
    const x = 90 + i * 180 + (j % 2) * 90; const y = 70 + j * 200; if (x < V.l - 90 || x > V.r + 90) continue; n++;
    const last = i === 0 && j === 5;
    const q = (x - V.l) / (V.r - V.l + 100) * 0.4 + j / 6 * 0.6; const on = last ? 1 - 0.45 * g : 1 - clamp((g * 1.25 - (1 - q)) * 9);
    const sw = Math.sin(t * 0.9 + n) * 0.05; const [a, b] = C[(i + j * 2 + 20) % 4];
    line(c, [[x, y - 210], [x, y - 60]], 4, '#4a6a94');
    if (on > 0.05) glow(c, x, y, 150, a, 0.5 * on);
    group(c, { x, y: y - 60, r: sw }, () => { rr(c, -20, -10, 40, 18, 6, '#4a5f84'); shapeOf(c, (h) => { h.moveTo(-22, 8); h.bezierCurveTo(-72, 30, -72, 96, -24, 122); h.lineTo(24, 122); h.bezierCurveTo(72, 96, 72, 30, 22, 8); h.closePath(); }, cmix('#33486a', a, on)); shapeOf(c, (h) => { h.moveTo(6, 8); h.lineTo(22, 8); h.bezierCurveTo(72, 30, 72, 96, 24, 122); h.lineTo(8, 122); h.bezierCurveTo(40, 90, 40, 40, 6, 8); h.closePath(); }, cmix('#2a3c5a', b, on)); if (on > 0.05) oval(c, 0, 70, 17 * on, 26 * on, '#fff6cc'); for (const u of [-30, 30]) line(c, curve([[u * 0.6, 10], [u, 64], [u * 0.6, 120]], 6), 4, cmix('#4a6a94', '#7a3a2a', on)); rr(c, -26, 118, 52, 15, 6, '#4a5f84'); });
  }
}
// The white minaret, straight up through the picture, at the hour before the sun.
function dawn(c, { t, k }) {
  const g = k(1, 0, 3.4);
  const S = ['#ffd9b8', '#ffc4b0', '#ffaeb0', '#f59ab8', '#d98ac4', '#ac7cc8', '#7f6ac0'];
  S.forEach((col, i) => band(c, i === 6 ? V.top - 20 : 1000 - (i + 1) * 172, i ? 1000 - i * 172 + 2 : V.bot + 20, col));
  band(c, 1000, V.bot + 20, '#ffeacc');
  const h = k(1, 0, 2);
  rr(c, 316, 1040, 268, V.bot, 4, '#ffffff'); rr(c, 470, 1040, 114, V.bot, 4, '#dcd8f0');
  poly(c, [[346, 1040], [366, 300], [534, 300], [554, 1040]], '#ffffff'); poly(c, [[466, 1040], [462, 300], [534, 300], [554, 1040]], '#dcd8f0');
  for (const y of [980, 780, 580]) { rr(c, 336 + (1000 - y) * 0.02, y, 228 - (1000 - y) * 0.04, 30, 6, '#b8b0dc'); for (let i = 0; i < 7; i++) shapeOf(c, pDome(372 + i * 26, y - 8, 15, 32), '#a89cd0'); }
  for (const y of [870, 670, 440]) shapeOf(c, pArch(438, y, 38, 92), '#6a5aa8');
  rr(c, 316, 272, 268, 38, 8, '#ffffff'); rr(c, 470, 272, 114, 38, 8, '#dcd8f0'); for (let i = 0; i < 12; i++) rr(c, 322 + i * 22, 226, 8, 48, 3, '#ffffff'); rr(c, 316, 218, 268, 13, 5, '#ffffff');
  rr(c, 392, 110, 116, 164, 4, '#ffffff'); rr(c, 456, 110, 52, 164, 4, '#dcd8f0'); shapeOf(c, pArch(436, 274, 42, 104), '#6a5aa8');
  shapeOf(c, (q) => { q.moveTo(380, 112); q.bezierCurveTo(376, 20, 430, -10, 450, -70); q.bezierCurveTo(470, -10, 524, 20, 520, 112); q.closePath(); }, '#5fc0b0'); shapeOf(c, (q) => { q.moveTo(456, 112); q.bezierCurveTo(480, 60, 470, 0, 450, -70); q.bezierCurveTo(470, -10, 524, 20, 520, 112); q.closePath(); }, '#3f9a94'); line(c, [[450, -66], [450, -110]], 7, '#ffd98a');
  if (h > 0) for (let i = 0; i < 26; i++) { const q = (t * 0.16 + rnd(i)) % 1; const x = 120 + rnd(i * 3) * 660; const y = mix(V.top + 40, 1040, q); disc(c, x, y, 13 * g, '#ffffff'); disc(c, x + 3, y + 3, 9 * g, '#f0e4f4'); disc(c, x - 4, y - 4, 4 * g, '#ffffff'); }
}
// The sun, and dark cloth being wound about it, turn after turn.
function sunfolded(c, { t, k }) {
  const w = k(0, 0, 4) * 0.62 + k(1, 0, 3) * 0.38;
  fill(c, cmix('#ff9a3c', '#0a0814', w));
  const n = 60;
  for (let i = 0; i < n; i++) { const s = clamp(k(1, 0.6 + rnd(i) * 2, 2.4)); const on = clamp(w * 2 - 0.9); const x = V.l + rnd(i * 3) * (V.r - V.l); const y = V.top + rnd(i * 5) * 1300 + s * s * 900; if (on > 0 && s < 1) { if (s > 0) line(c, [[x - 24, y - 150 * s], [x, y]], 5, rgba('#fff0c0', 0.6 * on)); sparkle(c, x, y, 12 + 12 * rnd(i * 7), '#fff6dc', on * (1 - s)); } }
  const X = 450; const Y = 520; const R = 300;
  if (w < 1) { rays(c, X, Y, 22, [rgba('#ffe27a', 0.34 * (1 - w)), 'rgba(0,0,0,0)'], t * 0.03); disc(c, X, Y, R + 44, rgba('#ffd257', 0.6 * (1 - w))); }
  disc(c, X, Y, R, cmix('#ffe27a', '#6a2a14', w)); disc(c, X, Y, R * 0.82, cmix('#fff3b8', '#a8441a', w));
  inside(c, pDisc(X, Y, R + 2), () => { for (let i = 0; i < 7; i++) { const e = clamp(w * 8 - i); if (e <= 0) continue; group(c, { x: X, y: Y, r: 0.5 + i * 0.93 }, () => { const x = R * 1.1 - e * (150 + i * 12); c.beginPath(); c.moveTo(R * 1.6, -R * 1.5); c.lineTo(x + 70, -R * 1.5); c.bezierCurveTo(x - 60, -R * 0.5, x + 90, R * 0.4, x - 10, R * 1.5); c.lineTo(R * 1.6, R * 1.5); c.closePath(); c.fillStyle = i % 2 ? '#2a1c4a' : '#1e1438'; c.fill(); c.lineWidth = 11; c.strokeStyle = i % 2 ? '#4a3678' : '#3a2a62'; c.stroke(); }); } });
  const m = k(1, 1.6, 3);
  for (let i = 0; i < 4; i++) { const h = 190 * (1 - m); const x = 100 + i * 240; poly(c, [[V.l - 60 + (x - V.l) * 0 + x - 200, 1130], [x, 1130 - h], [x + 200, 1130]], cmix('#7a2f3a', '#1a1230', w)); } band(c, 1126, V.bot + 20, cmix('#5a1f34', '#100a20', w));
}
// A sundial from straight above, and its shadow lying on the side where it has never lain.
function sunrise(c, { t, k }) {
  const g = k(0, 0, 4.4);
  const w = k(1, 0, 3);
  fill(c, cmix('#8fa4c4', '#ffb07a', g));
  c.save(); for (let i = 7; i > 0; i--) disc(c, V.l - 40, 470, i * 170 * g, rgba('#ffd98a', 0.17)); disc(c, V.l + 10, 470, 150 * g, '#fff0b0'); c.restore();
  const X = 480; const Y = 590;
  disc(c, X + 22, Y + 26, 360, 'rgba(60,40,80,.3)'); disc(c, X, Y, 360, '#e8e0d4'); disc(c, X, Y, 334, '#c9bcae'); disc(c, X, Y, 316, '#f6f0e4');
  for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU; const b = i % 6 === 0; line(c, [[X + Math.cos(a) * 300, Y + Math.sin(a) * 300], [X + Math.cos(a) * (b ? 226 : 264), Y + Math.sin(a) * (b ? 226 : 264)]], b ? 17 : 8, b ? '#7a4a5a' : '#a8908a'); }
  ring(c, X, Y, 200, 4, '#c9bcae'); ring(c, X, Y, 90, 4, '#c9bcae');
  const a = mix(Math.PI - 0.4, 0.14, g); const l = mix(130, 290, g);
  poly(c, [[X + Math.sin(a) * 26, Y - Math.cos(a) * 26], [X + Math.cos(a) * l, Y + Math.sin(a) * l], [X - Math.sin(a) * 26, Y + Math.cos(a) * 26]], 'rgba(70,44,90,.62)');
  poly(c, [[X, Y - 30], [X + 30, Y], [X, Y + 30], [X - 30, Y]], '#e09a3a'); poly(c, [[X, Y - 30], [X + 30, Y], [X, Y + 30]], '#a8622a'); disc(c, X, Y, 10, '#ffe9a8');
  if (w > 0) for (let i = 0; i < 12; i++) { const b = (i / 12) * TAU + 0.2; const x = X + Math.cos(b) * 450; const y = Y + Math.sin(b) * 470; for (const q of [-0.5, 0, 0.5]) leafShape(c, x, y, 84 * w, 20 * w, b + q, '#5fae7a', '#2f7a5a'); }
}
export default {
  lamps,
  towers,
  dawn,
  sunfolded,
  sunrise,
};
