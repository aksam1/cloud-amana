// Chapter 8: Ismail, Ishaq and Yaqub. The House, a threshold, and the trees of one garden.
// A word that holds: two ropes drawn into one knot.
import { band, clamp, cmix, disc, E, group, lg, line, mix, oval, poly, rnd, rr, TAU, V } from '../kit.js';
import { jar, P } from '../things.js';
import { curve } from '../lands.js';
import { above, fill, pattern, pRough, ribbon, ripples, shapeOf } from '../views.js';

function promise(c, { t, k }) {
  const g = k(1, 0, 2.6, E.back);
  fill(c, '#1f8a5a');
  pattern.checks(c, '#1f8a5a', '#23935f', 120);
  const s = mix(1.5, 1, g);
  const rope = (P, a, b) => {
    const Q = curve(P.map(([x, y]) => [450 + (x - 450) * s, 540 + (y - 540) * s]), 16);
    line(c, Q.map(([x, y]) => [x + 10, y + 18]), 92, 'rgba(5,50,40,.35)');
    line(c, Q, 92, b);
    line(c, Q, 74, a);
    for (let i = 2; i < Q.length - 1; i += 2) { const [x0, y0] = Q[i - 1]; const [x1, y1] = Q[i]; const L = Math.hypot(x1 - x0, y1 - y0) || 1; const n = [-(y1 - y0) / L, (x1 - x0) / L]; const u = [(x1 - x0) / L, (y1 - y0) / L]; line(c, [[x1 + n[0] * 34 - u[0] * 16, y1 + n[1] * 34 - u[1] * 16], [x1 - n[0] * 34 + u[0] * 16, y1 - n[1] * 34 + u[1] * 16]], 9, b); }
  };
  const A = ['#ffd98a', '#d99a3a'];
  const B = ['#ff8f6a', '#c94a3f'];
  rope([[-1100, 470], [-200, 460], [120, 470], [330, 450], [560, 380], [690, 470], [640, 600], [470, 620]], ...A);
  rope([[2000, 610], [1100, 620], [780, 610], [570, 630], [340, 700], [210, 610], [260, 480], [430, 460]], ...B);
  rope([[470, 620], [330, 620], [120, 650], [-200, 660], [-1100, 655]], ...A);
  rope([[430, 460], [570, 470], [780, 430], [1100, 420], [2000, 430]], ...B);
  rope([[560, 380], [620, 395], [672, 430]], ...A);
}
// The sill of one door from close by: first the cracked stone, then the sound one.
function threshold(c, { t, k }) {
  const out = k(1, 0, 2);
  const inn = k(2, 0, 2, E.back);
  fill(c, '#5b3a8a');
  pattern.bricks(c, '#64429a', { w: 180, h: 88, gap: 8, cols: ['#64429a', '#6d49a4', '#583684'], seed: 4 });
  shapeOf(c, (g) => { g.rect(170, V.top - 20, 560, 760 - V.top + 20); }, '#ffcfa0');
  shapeOf(c, (g) => { g.rect(206, V.top - 20, 488, 760 - V.top + 20); }, cmix('#3a1f5e', '#ffb35a', inn));
  if (inn > 0) { poly(c, [[206, 760], [694, 760], [600, 560], [300, 560]], '#ff8f5a'); rr(c, 380, 470, 140, 14, 6, '#8a4a34'); jar(c, 340, 640, 1.2 * inn, ['#7fe0e0', '#2f8aa8']); above.house; disc(c, 540, 610, 62 * inn, '#fff0d0'); disc(c, 540, 604, 48 * inn, '#d9613f'); }
  band(c, 850, V.bot + 20, '#3a1f5e');
  pattern.bricks(c, '#46286e', { w: 230, h: 120, gap: 9, y0: 860, cols: ['#46286e', '#4e2e78'], seed: 9, r: 16 });
  const slab = (dx, dy, C, crack) => {
    c.save();
    c.translate(dx, dy);
    poly(c, [[190, 760], [710, 760], [790, 860], [110, 860]], C[0]);
    poly(c, [[110, 860], [790, 860], [790, 940], [110, 940]], C[1]);
    if (crack) { line(c, [[430, 760], [470, 800], [420, 830], [455, 862], [430, 938]], 11, '#4a4660'); line(c, [[470, 800], [560, 840]], 8, '#4a4660'); line(c, [[250, 860], [280, 900], [262, 938]], 7, '#4a4660'); }
    else for (let i = 0; i < 7; i++) poly(c, [[160 + i * 92, 900], [186 + i * 92, 876], [212 + i * 92, 900], [186 + i * 92, 924]], '#fff6dc');
    c.restore();
  };
  if (out < 1) slab(-1100 * out, 60 * out, ['#a8a2b8', '#7f7894'], 1);
  if (inn > 0.01) slab(0, (1 - inn) * -500, ['#8fe6c4', '#3fb890'], 0);
}
// Age after age on one string, winding outward from the House to a book.
function lineage(c, { t, k }) {
  fill(c, '#0c5a63');
  pattern.zellige(c, ['#0e636c', '#0c5a63', '#0f6b73'], 190);
  const n = 64;
  const g = 0.25 + 0.75 * k(1, 0, 5, E.lin);
  const at = (i) => { const q = i / n; const a = q * TAU * 2.6 - 0.4; const r = 90 + 420 * q; return [450 + Math.cos(a) * r * 0.86, 500 + Math.sin(a) * r * 0.98]; };
  line(c, Array.from({ length: 120 }, (_, i) => at((i / 119) * n * g)), 7, '#e8c46a');
  for (let i = 0; i < n * g; i++) { const [x, y] = at(i); const r = i % 8 === 0 ? 24 : 14; disc(c, x + 3, y + 6, r, 'rgba(0,30,40,.4)'); disc(c, x, y, r, i % 8 === 0 ? '#ff7a5c' : ['#fff0cc', '#ffd257'][i % 2]); disc(c, x - r * 0.3, y - r * 0.3, r * 0.3, '#ffffff'); }
  rr(c, 402, 456, 104, 100, 5, 'rgba(0,30,40,.4)');
  rr(c, 394, 444, 104, 100, 5, '#9aa2b4');
  rr(c, 404, 454, 84, 80, 4, '#c2c8d6');
  const b = k(2, 0, 1.6, E.back);
  const [x, y] = at(n);
  if (b > 0) group(c, { x: clamp(x, 170, 730), y: Math.min(y, 960), s: b }, () => { rr(c, -112, -142, 236, 300, 16, 'rgba(0,30,40,.4)'); rr(c, -122, -154, 236, 300, 16, '#0f8a5a'); rr(c, -104, -136, 200, 264, 10, '#e8c46a'); rr(c, -96, -128, 184, 248, 8, '#0f8a5a'); for (let q = 0; q < 2; q++) group(c, { x: -4, y: -4, r: (q * Math.PI) / 4 }, () => rr(c, -46, -46, 92, 92, 4, '#e8c46a')); disc(c, -4, -4, 32, '#0f8a5a'); disc(c, -4, -4, 14, '#ffe9a8'); });
}
// An old bare branch, and blossom breaking out all along it.
function isaac(c, { t, k }) {
  const g = k(0, 0.3, 4);
  fill(c, '#a9e2f5');
  disc(c, 250, 330, 230, '#c6eefa');
  const L = [[[V.r + 40, 1040], [700, 860], [560, 800], [400, 610], [230, 560], [90, 420]], [[560, 800], [470, 860], [330, 860], [190, 940]], [[400, 610], [420, 440], [340, 280], [360, 120]], [[700, 860], [720, 640], [640, 460], [680, 270]], [[640, 460], [540, 360], [520, 220]]];
  L.forEach((P, i) => { ribbon(c, P, [96, 40, 46, 54, 30][i], 12, '#5a3a4a'); ribbon(c, P.map(([x, y]) => [x - 5, y - 9]), [44, 16, 18, 22, 12][i], 4, '#84586a'); });
  let n = 0;
  const T = L.map((P) => curve(P, 8));
  T.forEach((Q, b) => Q.forEach(([x, y], i) => {
    if (i < (b ? 3 : 10)) return;
    n++;
    const m = rnd(n * 3);
    const e = E.back(clamp(g * 2.2 - (1 - i / Q.length) * 0.5 - m * 0.7));
    if (e <= 0) return;
    const X = x + (rnd(n) - 0.5) * 74;
    const Y = y + (rnd(n + 50) - 0.5) * 74;
    group(c, { x: X, y: Y, s: e * (0.6 + 0.7 * m), r: n + Math.sin(t + n) * 0.05 }, () => { for (let j = 0; j < 5; j++) disc(c, Math.cos((j / 5) * TAU) * 21, Math.sin((j / 5) * TAU) * 21, 19, n % 3 ? '#ff9fbf' : '#ffd3e1'); disc(c, 0, 0, 11, '#e2476f'); disc(c, 0, 0, 5, '#ffe27a'); });
  }));
  const p = k(1, 0, 2);
  for (let i = 0; i < 16 * p; i++) { const q = (t * 0.08 + rnd(i)) % 1; oval(c, V.l + rnd(i * 3) * (V.r - V.l) + Math.sin(t + i) * 30, mix(200, 1250, q), 13, 8, '#ff9fbf', t + i); }
}
// A fountain of three bowls, each one filled by the one above it.
function grandson(c, { t, k }) {
  fill(c, '#ff6b5e');
  disc(c, 450, 520, 420, '#ff8072');
  disc(c, 450, 520, 300, '#ff9688');
  const B = [[300, 130], [560, 230], [860, 340]];
  const on = [1, k(0, 0.4, 2), k(1, 0.2, 2)];
  const bowl = ([y, w], i) => {
    if (i < 2) { const y1 = B[i + 1][0]; rr(c, 450 - 26, y, 52, y1 - y, 8, '#e4eef8'); rr(c, 456, y, 20, y1 - y, 8, '#b9cbe4'); }
    c.beginPath();
    c.moveTo(450 - w, y);
    c.bezierCurveTo(450 - w * 0.9, y + w * 0.46, 450 - w * 0.3, y + w * 0.5, 450, y + w * 0.5);
    c.bezierCurveTo(450 + w * 0.3, y + w * 0.5, 450 + w * 0.9, y + w * 0.46, 450 + w, y);
    c.closePath();
    c.fillStyle = lg(c, 450 - w, 0, 450 + w, 0, ['#ffffff', '#dfe9f6', '#aec2de']);
    c.fill();
    oval(c, 450, y, w, w * 0.17, '#ffffff');
    oval(c, 450, y, w * 0.9, w * 0.13, cmix('#c4d3e8', '#2fb4e8', on[i]));
  };
  for (let i = 2; i >= 0; i--) bowl(B[i], i);
  for (let i = 0; i < 2; i++) {
    const [y, w] = B[i];
    const [y1] = B[i + 1];
    const o = on[i + 1];
    if (o > 0) for (let j = 0; j < 9; j++) { const u = (j / 8 - 0.5) * 2; const x = 450 + u * w * 0.96; line(c, curve([[x, y], [x + u * 34, y + 40], [x + u * 48, mix(y, y1, o)]], 8), 15, j % 2 ? '#7fdcf5' : '#d6f7ff'); }
  }
  for (let j = 0; j < 7; j++) { const u = (j / 6 - 0.5) * 2; line(c, curve([[450, 300], [450 + u * 50, 150 - (1 - u * u) * 60], [450 + u * 104, 296]], 10), 12, j % 2 ? '#7fdcf5' : '#d6f7ff'); }
  ripples(c, 450, 862, t, '#ffffff', { n: 3, r: 300, sq: 0.13, w: 5, a: on[2] });
  rr(c, 390, 1030, 120, 130, 10, '#b9cbe4');
  rr(c, 180, 1140, 540, 60, 14, '#e4eef8');
  band(c, 1190, V.bot + 20, '#d8443f');
}
// From straight above: one spring, two rivers. One goes to the valley of the House, one to the green land.
function servants(c, { t, k }) {
  fill(c, '#f0b04a');
  poly(c, [[450, V.top - 20], [V.r + 20, V.top - 20], [V.r + 20, V.bot + 20], [450, V.bot + 20]], '#5cbf5f');
  for (let i = 0; i < 9; i++) shapeOf(c, pRough(60 + rnd(i) * 330 - (i % 3) * 160, 300 + i * 120, 90, 50, i, 0.15), '#e69c38');
  for (let i = 0; i < 12; i++) shapeOf(c, pRough(560 + rnd(i) * 500, 250 + i * 100, 100, 56, i, 0.15), '#4aae54');
  const g = k(0, 0, 3.4);
  for (const [w, col] of [[84, '#fff0c8'], [60, '#2f9fe0']]) {
    ribbon(c, [[450, 180], [440, 330], [330, 470], [360, 640], [200, 780], [210, 960], [100, 1240]], w * 1.2, w, col, g);
    ribbon(c, [[450, 180], [470, 330], [590, 460], [560, 640], [720, 760], [690, 960], [800, 1240]], w * 1.2, w, col, g);
  }
  disc(c, 450, 170, 104, '#fff0c8'); disc(c, 450, 170, 86, '#2f9fe0'); ripples(c, 450, 170, t, '#ffffff', { n: 3, r: 82, sq: 1, w: 5 });
  const a = k(0, 2, 1.4, E.back);
  group(c, { x: 210, y: 560, s: a, r: 0.4 }, () => { disc(c, 0, 0, 108, '#f7cf80'); rr(c, -52, -46, 122, 116, 4, 'rgba(90,50,20,.3)'); rr(c, -62, -58, 122, 116, 4, '#7f879c'); rr(c, -48, -44, 94, 88, 3, '#aab1c2'); });
  [[330, 890], [90, 700], [360, 1010], [70, 900]].forEach(([x, y]) => above.palm(c, x, y, 58 * a, ['#1f8a6a', '#3fae7a'], t));
  [[660, 330], [800, 470], [700, 600], [840, 680], [580, 860], [860, 900], [610, 1040], [760, 1080], [830, 240], [560, 720]].forEach(([x, y], i) => above.tree(c, x, y, (40 + (i % 3) * 14) * a, ['#1f7f4c', '#2f9f5c', '#a8e06a']));
  const m = k(1, 0, 2.6);
  if (m > 0) for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const q = (t * 0.1 + i / 5) % 1; const Q = s < 0 ? [[450, 180], [440, 330], [330, 470], [360, 640], [200, 780], [210, 960], [100, 1240]] : [[450, 180], [470, 330], [590, 460], [560, 640], [720, 760], [690, 960], [800, 1240]]; const C = curve(Q, 10); const [x, y] = C[Math.floor(q * (C.length - 1))]; disc(c, x, y, 13 * m, '#ffffff'); }
}
export default {
  promise,
  threshold,
  lineage,
  isaac,
  grandson,
  servants,
};
