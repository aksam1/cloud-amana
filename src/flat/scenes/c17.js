// Chapter 17: Isa. The signs are told by what they leave behind.
// Below, lumps of wet clay in a row; above, the air full of feathers.
import { band, clamp, disc, dk, E, FIRE, flame, flower, LEAF, line, mix, oval, poly, ring, rnd, rr, stars, TAU, tree, V } from '../kit.js';
import { P, steps } from '../things.js';
import { curve } from '../lands.js';
import { bars, fill, frame, leafShape, mount, pattern, pRough, shapeOf } from '../views.js';

function claybirds(c, { t, k }) {
  const f = k(1, 0, 3.4);
  fill(c, '#7fd8f8');
  disc(c, 180, 200, 120, '#a4e6fc'); disc(c, 700, 360, 170, '#a4e6fc');
  band(c, 700, V.bot + 20, '#b8522f');
  band(c, 700, 730, '#e07a4a');
  for (let j = 0; j < 5; j++) for (let i = -7; i < 14; i++) { const x = 60 + i * 156 + (j % 2) * 78; if (x < V.l - 90 || x > V.r + 90) continue; const y = 800 + j * 120; oval(c, x + 8, y + 34, 62, 18, 'rgba(70,20,20,.35)'); shapeOf(c, pRough(x, y, 58, 40, i * 3 + j, 0.12, 9), ['#d9693f', '#c95a34', '#e27a4c'][Math.abs(i + j) % 3]); shapeOf(c, pRough(x - 14, y - 12, 28, 15, i + j, 0.14, 8), 'rgba(255,225,190,.35)'); if ((i + j) % 2) line(c, curve([[x - 20, y + 10], [x + 4, y + 18], [x + 28, y + 8]], 6), 5, '#8a3420'); }
  const C = ['#ff6f5a', '#ffd23f', '#ffffff', '#2f6fd8', '#ff9fc4', '#2fb58a'];
  for (let i = 0; i < 40; i++) { const e = E.out(clamp(f * 2 - rnd(i) * 1)); if (e <= 0) continue; const x = 40 + rnd(i * 3) * 820 + Math.sin(t * 0.8 + i) * 26; const y = mix(740, V.top + 60 + rnd(i * 7) * 780, e) + Math.cos(t * 0.7 + i) * 14; const l = 120 + 70 * rnd(i * 5); leafShape(c, x, y, l * e, l * 0.2 * e, -1.57 + (rnd(i * 11) - 0.5) * 2 + Math.sin(t + i) * 0.1, C[i % 6], dk(C[i % 6], 0.25)); }
  if (f <= 0) for (let i = 0; i < 5; i++) { const q = (t * 0.2 + i / 5) % 1; ring(c, 180 + i * 140, 690 - q * 120, 20 + 26 * q, 6, '#ffffff', (1 - q) * 0.7); }
}
// Darkness torn open on a garden in full color.
function healing(c, { t, k }) {
  const o = 0.08 + 0.92 * k(1, 0, 3.4, E.io);
  const b = k(2, 0, 3);
  fill(c, '#8fe6ff');
  disc(c, 620, 380, 90, '#ffe27a'); bars(c, 300, 400, 0.7, '#ffffff');
  mount(c, 260, 720, 520, 240, 'loaf', ['#5fcf8a', '#3fb07a', '#a0eab0']); mount(c, 680, 720, 560, 190, 'loaf', ['#4fbf9a', '#2f9f86', '#90e4c4']);
  band(c, 700, V.bot, '#a8e05a');
  for (let i = 0; i < 44; i++) { const x = 40 + rnd(i) * 820; const y = 720 + rnd(i * 3) * 200; const g = i % 2 ? 1 : E.back(clamp(b * 2 - rnd(i * 5))); line(c, [[x, y + 40], [x, y]], 6, '#3f9a4a'); flower(c, x, y, 1.1 * g, ['#ff6f8f', '#ffffff', '#ffc23f', '#a86ae0'][i % 4], t); }
  tree(c, 'round', 450, 760, 1.5 * mix(0.4, 1, b), LEAF.blossom || LEAF.green, t);
  // the dark is torn back, sheet by sheet
  [['#1a1238', 1], ['#2c2058', 0.9], ['#43337c', 0.8]].reverse().forEach(([col, q], i) => frame(c, pRough(450, 540, 470 * o * q + 8, 520 * o * q + 8, 40 + i, 0.09, 17), col, { shade: 0.35 }));
}
// One tent, and twelve ropes holding it up.
function helpers(c, { t, k }) {
  const g = k(1, 0, 4, E.lin);
  fill(c, '#f0dba8');
  pattern.checks(c, '#f0dba8', '#ebd49a', 160);
  const r = mix(150, 236, g);
  const X = 450; const Y = 540;
  const C = ['#e2474c', '#ffb52e', '#2fa38a', '#2f6fd8', '#8a4ac0', '#ff8a5c'];
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + 0.13; const e = i === 0 ? 1 : E.out(clamp(g * 12 - i + 1)); if (e <= 0) continue; const p = [X + Math.cos(a) * mix(r, 440, e), Y + Math.sin(a) * mix(r, 500, e)]; line(c, [[X + Math.cos(a) * r + 8, Y + Math.sin(a) * r + 14], [p[0] + 8, p[1] + 14]], 9, 'rgba(120,80,20,.25)'); line(c, [[X + Math.cos(a) * r, Y + Math.sin(a) * r], p], 11, C[i % 6]); if (e > 0.9) { disc(c, p[0] + 5, p[1] + 8, 25, 'rgba(120,80,20,.3)'); disc(c, p[0], p[1], 25, C[i % 6]); disc(c, p[0] - 5, p[1] - 6, 9, '#ffffff'); } }
  const P = (R) => Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * TAU + 0.13; return [X + Math.cos(a) * R, Y + Math.sin(a) * R]; });
  poly(c, P(r).map(([x, y]) => [x + 18, y + 28]), 'rgba(120,80,20,.3)');
  const Q = P(r);
  for (let i = 0; i < 12; i++) { poly(c, [[X, Y], Q[i], Q[(i + 1) % 12]], i % 2 ? '#ffffff' : '#1f8f9a'); poly(c, [[mix(X, Q[i][0], 0.8), mix(Y, Q[i][1], 0.8)], Q[i], Q[(i + 1) % 12], [mix(X, Q[(i + 1) % 12][0], 0.8), mix(Y, Q[(i + 1) % 12][1], 0.8)]], i % 2 ? '#ffd257' : '#e2474c'); }
  disc(c, X, Y, 30, '#ffd257'); disc(c, X, Y, 15, '#7a3a2a');
}
// A table with no end, dressed for a festival, coming down out of the clouds.
function table(c, { t, k }) {
  const d = k(1, 0, 3.4);
  fill(c, ['#ff7eb0', '#ffb4a0', '#ffe2b0']);
  // bunting
  for (let j = 0; j < 3; j++) { const y = 40 + j * 80; const P = curve([[V.l - 40, y], [V.l + (V.r - V.l) * 0.25, y + 90], [450, y + 10], [V.r - (V.r - V.l) * 0.25, y + 90], [V.r + 40, y]], 12); line(c, P, 5, '#ffffff'); for (let i = 2; i < P.length - 1; i += 3) poly(c, [[P[i][0] - 24, P[i][1]], [P[i][0] + 24, P[i][1]], [P[i][0] + Math.sin(t * 2 + i) * 6, P[i][1] + 56]], ['#ffffff', '#2f8fe0', '#ffd23f', '#1fae8a'][(i + j) % 4]); }
  const y0 = mix(-900, 0, d);
  c.save(); c.translate(0, y0);
  const X = (u, v) => [450 + u * mix(96, 470, v), mix(420, 1500, v ** 1.35)];
  poly(c, [X(-1, 0), X(1, 0), X(1, 1), X(-1, 1)], '#ffffff');
  poly(c, [X(-0.24, 0), X(0.24, 0), X(0.24, 1), X(-0.24, 1)], '#1f9fb8');
  for (let i = 0; i < 9; i++) poly(c, [X(0, i / 9), X(0.2, (i + 0.5) / 9), X(0, (i + 1) / 9), X(-0.2, (i + 0.5) / 9)], '#ffd23f');
  for (let i = 0; i < 6; i++) { const v = 0.06 + i * 0.15; const s = mix(0.3, 1.35, v); for (const q of [-0.62, 0.62]) { const [x, y] = X(q, v); oval(c, x + 6, y + 10 * s, 104 * s, 34 * s, 'rgba(120,40,80,.22)'); oval(c, x, y, 100 * s, 32 * s, '#e8a83a'); shapeOf(c, (g) => { g.moveTo(x - 82 * s, y - 4 * s); g.bezierCurveTo(x - 80 * s, y - 104 * s, x + 80 * s, y - 104 * s, x + 82 * s, y - 4 * s); g.closePath(); }, '#ffcf5a'); shapeOf(c, (g) => { g.moveTo(x + 8 * s, y - 4 * s); g.bezierCurveTo(x + 30 * s, y - 60 * s, x + 20 * s, y - 80 * s, x + 6 * s, y - 80 * s); g.bezierCurveTo(x + 60 * s, y - 76 * s, x + 82 * s, y - 40 * s, x + 82 * s, y - 4 * s); g.closePath(); }, '#e8a83a'); disc(c, x, y - 90 * s, 13 * s, '#e2474c'); } }
  c.restore();
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) disc(c, 450 + s * (190 + i * 60) , 430 + (i % 3) * 40 + y0 * 0.4, 88 + 10 * (i % 4), i % 2 ? '#ffffff' : '#fff0f4');
}
// Three great arches of one bridge: what came before, himself, and the one still to come.
function ahmad(c, { t, k }) {
  const g = k(1, 0, 3.4);
  fill(c, ['#2f7fe0', '#7fb8f5', '#dff0ff']);
  bars(c, 160, 100, 0.9, '#ffffff'); bars(c, 650, 40, 0.8, '#a8d0fa');
  pattern.waves(c, ['#0f5a9a', '#1468aa', '#0c4c88'], { h: 80, amp: 14, y0: 1000, t });
  const w = 300;
  for (let i = -5; i < 9; i++) {
    const x = i * w; if (x > V.r + 60) break;
    const e = i < 1 ? 1 : i === 1 ? 0.2 + 0.8 * k(0, 0, 2) : clamp(g * 1.2 - (i - 2) * 0.05);
    if (e <= 0) { shapeOf(c, (q) => { q.rect(x, 520, w, 60); }, 'rgba(255,255,255,.28)'); continue; }
    const C = [['#ff9a6a', '#d9653f'], ['#ffd98a', '#e0a04a'], ['#ffffff', '#c4d6f0']][((i % 3) + 3) % 3];
    c.save(); c.beginPath(); c.rect(x - 2, V.top, (w + 4) * e, V.bot + 400); c.clip();
    c.beginPath(); c.rect(x, 480, w + 1, V.bot - 480 + 40); c.moveTo(x + 50, V.bot + 40); c.lineTo(x + 50, 760); c.arc(x + w / 2, 760, w / 2 - 50, Math.PI, 0); c.lineTo(x + w - 50, V.bot + 40); c.closePath(); c.fillStyle = C[0]; c.fill('evenodd');
    for (let j = 0; j < 13; j++) { const a = Math.PI + (j / 12) * Math.PI; line(c, [[x + w / 2 + Math.cos(a) * (w / 2 - 44), 760 + Math.sin(a) * (w / 2 - 44)], [x + w / 2 + Math.cos(a) * (w / 2 - 6), 760 + Math.sin(a) * (w / 2 - 6)]], 7, C[1]); }
    rr(c, x, 460, w + 1, 40, 0, C[1]); rr(c, x, 420, w + 1, 14, 0, C[1]); for (let j = 0; j < 9; j++) rr(c, x + 10 + j * 48, 420, 13, 50, 3, C[1]);
    c.restore();
  }
  pattern.waves(c, ['rgba(15,90,154,.0)', 'rgba(20,104,170,.9)', '#0c4c88'], { h: 70, amp: 14, y0: 1060, t });
  steps(c, [[V.l - 20, 452], [450, 452], [V.r + 40, 452]], 0.35 + 0.65 * g, { n: 34, s0: 0.8, s1: 0.8, col: '#7a2f3a', a: 0.9 });
}
// Torches hunting along the ground; and over them, cloud above cloud above cloud, none of it theirs to reach.
function ascension(c, { t, k }) {
  const g = k(1, 0, 3.6);
  const C = ['#3a1a5c', '#6a2f7a', '#a84a86', '#e2747f', '#ffa98a', '#ffd2a4', '#ffecc8', '#ffffff'];
  fill(c, '#dff4ff');
  stars(c, t, { n: 40, y1: 200, a: 0.5 * g, col: '#8fb8e8' });
  for (let j = 7; j >= 0; j--) { const y = mix(420, 60, g) + (7 - j) * mix(74, 118, g); const col = C[j]; for (let i = -7; i < 14; i++) { const x = i * 156 + (j % 2) * 78 + Math.sin(t * 0.25 + j) * 24; disc(c, x, y + 60, 104 + 26 * rnd(i * 3 + j), col); } band(c, y + 80, V.bot + 20, col); }
  band(c, 1010, V.bot + 20, '#1c0c34');
  for (let i = -6; i < 16; i++) { const h = 40 + 80 * rnd(i * 3 + 2); rr(c, i * 88, 1016 - h, 90, h + 10, 3, '#1c0c34'); }
  const f = k(0, 0, 2);
  for (let i = 0; i < 9; i++) { const x = 60 + i * 98 + Math.sin(t * 0.9 + i * 2) * 40; const y = 1110 + (i % 3) * 34; line(c, [[x, y + 70], [x, y]], 10, '#5a2f4a'); flame(c, x, y + 8, 78 * f, t, FIRE, { seed: i }); }
}
export default {
  claybirds,
  healing,
  helpers,
  table,
  ahmad,
  ascension,
};
