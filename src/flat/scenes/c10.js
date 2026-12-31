// Chapter 10: Ayyub's patience, and Shuʿayb's even balance.
// A cut through the ground: the spring that was waiting under his feet
import { band, blob, clamp, clouds, cmix, disc, dk, dust, E, group, LEAF, line, mix, oval, peak, poly, put, rgba, ring, rnd, rr, sky, sprite, TAU, tiles, tree, V, vg } from '../kit.js';
import { coins, K, pmix, steps, sunDisc } from '../things.js';
import { curve, tuft } from '../lands.js';
import { above, fill, inside, leafShape, pattern, pRect, pRough, rays, ripples, shapeOf, strata } from '../views.js';

function strike2(c, { t, k }) {
  const hit = k(0, 5, 0.8, E.out);
  const rise = k(0, 5.6, 4, E.io) * 0.6 + k(1, 0, 3, E.io) * 0.4;
  const flow = k(1, 0.6, 7, E.io);
  const p = pmix('ash', 'green', flow);
  sky(c, p.sky, V.top, 600);
  sunDisc(c, 220, 290, 54, p.sun);
  clouds(c, t, p.cloud, { n: 3, y0: 150, y1: 290, s: 0.8 });
  tiles().forEach((o) => [[120, 300, 180], [420, 320, 140], [780, 340, 210]].forEach(([x, w, h]) => peak(c, o + x, 610, w, h, K(p))));
  const L = [[p.near[0], 590], [cmix('#b8785a', p.near[0], 0.25), 630], ['#94586a', 710], ['#6a3f68', 800], ['#452a5a', 900], ['#241448', 1020]];
  L.forEach(([col, y], i) => { c.beginPath(); c.moveTo(V.l - 20, V.bot + 20); for (let x = V.l - 20; x <= V.r + 20; x += 30) c.lineTo(x, y + Math.sin(x * 0.011 + i * 1.9) * (i ? 12 : 3)); c.lineTo(V.r + 20, V.bot + 20); c.fillStyle = col; c.fill(); for (let j = 0; j < 14; j++) oval(c, V.l + rnd(i * 20 + j) * (V.r - V.l), y + 24 + rnd(i * 30 + j) * 60, 9 + 14 * rnd(j), 5 + 8 * rnd(j + 2), i % 2 ? 'rgba(255,230,190,.2)' : 'rgba(30,8,50,.25)'); });
  // the deep water
  c.beginPath(); blob(c, [[180, 940], [330, 900], [560, 896], [740, 930], [720, 1010], [520, 1040], [300, 1030], [170, 990]]); c.fillStyle = vg(c, 900, 1040, ['#8ff2f2', '#3fb0dc', '#1f5fae']); c.fill();
  for (let i = 0; i < 6; i++) rr(c, 260 + ((i * 97 + t * 14) % 380), 930 + (i % 3) * 26, 60, 5, 3, 'rgba(255,255,255,.6)');
  // the way up
  const W = curve([[450, 920], [420, 860], [482, 800], [430, 730], [470, 670], [450, 590]], 10);
  const n = Math.floor(rise * (W.length - 1));
  if (hit > 0) for (let i = W.length - 1; i > 0; i--) line(c, [W[i], W[i - 1]], 16, '#2a1040', hit * clamp((i / W.length) * 2));
  for (let i = 1; i <= n; i++) line(c, [W[i - 1], W[i]], 30, '#d6fffa');
  for (let i = 1; i <= n; i++) line(c, [W[i - 1], W[i]], 20, '#4fc6e6');
  for (let i = 0; i < 9; i++) { const q = Math.floor(((t * 0.4 + i / 9) % 1) * n); if (n > 3) disc(c, W[q][0], W[q][1], 5, '#ffffff'); }
  if (hit > 0 && hit < 1) for (let i = 0; i < 2; i++) ring(c, 450, 592, hit * (260 + i * 120), 12 * (1 - hit) + 1, '#ffffff', 1 - hit, 0.3);
  // a single footprint, pressed deep
  oval(c, 450, 588, 17, 8, rgba('#2a1040', 0.6 * k(0, 4.6, 0.5) * (1 - flow)));
  if (flow > 0) {
    oval(c, 450, 594, 250 * flow, 26 * flow, '#eafffa'); oval(c, 450, 595, 238 * flow, 21 * flow, '#5fd0ea');
    for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.2; const h = (130 + 18 * Math.sin(t * 5 + i)) * flow; c.beginPath(); c.moveTo(450, 590); c.quadraticCurveTo(450 + Math.cos(a) * h * 1.2, 590 + Math.sin(a) * h * 1.5, 450 + (i - 3) * 60 * flow, 590); c.lineWidth = 9 - Math.abs(i - 3); c.strokeStyle = i % 2 ? '#a8f2f6' : '#e6ffff'; c.stroke(); }
    for (let i = 0; i < 26; i++) tuft(c, t, V.l + ((i + 0.5) * (V.r - V.l)) / 26, 592, 0.7 * E.back(clamp(flow * 2 - Math.abs(i / 13 - 1))), i % 2 ? '#8fe07a' : '#3fae78', 5);
    tree(c, 'palm', 760, 604, 0.62 * E.back(k(1, 3, 4)), LEAF.green, t);
  }
}
/** The inside of a pomegranate: chambers full of seeds. */
const seeds = (c, x, y, R, n, g, t) => { for (let i = 0; i < n; i++) { const a = i * 2.399; const r = Math.sqrt((i + 0.6) / n) * R; const e = E.back(clamp(g * 2.2 - (i / n) * 1.2)); if (e <= 0) continue; const px = x + Math.cos(a) * r; const py = y + Math.sin(a) * r; group(c, { x: px, y: py, r: a + Math.PI / 2, s: e }, () => { shapeOf(c, pRough(0, 0, 22, 29, i % 5, 0.08, 8), i % 3 ? '#d81f45' : '#f0385a'); oval(c, -6, -9, 5, 9, '#ffb0bc', 0.3); }); } };
// A fruit cut open and full to the skin: a house with a family in it.
function blessed(c, { t, k }) {
  fill(c, '#bff0dc');
  rays(c, 450, 540, 14, ['#c9f5e4', '#bff0dc'], t * 0.01);
  shapeOf(c, pRough(464, 570, 400, 400, 2, 0.04, 20), 'rgba(20,90,80,.2)');
  poly(c, [[390, 190], [360, 40], [430, 110], [450, 20], [475, 110], [545, 40], [512, 190]], '#c42a44');
  shapeOf(c, pRough(450, 546, 392, 392, 2, 0.04, 20), '#c42a44');
  shapeOf(c, pRough(450, 546, 360, 360, 2, 0.04, 20), '#fff0d2');
  const g = 0.15 + 0.85 * k(0, 0, 3.4);
  for (let q = 0; q < 6; q++) { const a = (q / 6) * TAU + 0.3; const X = 450 + Math.cos(a) * 205; const Y = 546 + Math.sin(a) * 205; shapeOf(c, pRough(X, Y, 118, 118, q + 3, 0.1, 9), '#ffd3c4'); seeds(c, X, Y, 92, 20, g, t); }
  shapeOf(c, pRough(450, 546, 80, 80, 9, 0.1, 9), '#ffd3c4'); seeds(c, 450, 546, 60, 10, g, t);
  const h = k(1, 0, 2, E.back);
  if (h > 0) for (const [x, y, a] of [[330, 90, 2.7], [570, 90, 0.45]]) leafShape(c, x, y, 210 * h, 56 * h, a, '#2f9f62', '#1c7a4c');
}
// A stone with all its weight on one green shoot; the shoot bends, and goes on growing.
function trial(c, { t, k }) {
  const p = k(0, 0, 2.6);
  const g = k(1, 0.4, 4);
  fill(c, ['#e9b9b0', '#f3d2c2']);
  const y = mix(480, 640, p);
  strata(c, [[930, '#7a5a5a', 8, 2], [1080, '#5f4450', 10, 4], [1250, '#483444', 8, 6]]);
  line(c, curve([[500, 950], [560, 900], [690, 880], [790, mix(840, 720, g)], [800, mix(800, 470, g)]], 12), 20, '#4fae5a');
  if (g > 0.05) { leafShape(c, 798, mix(800, 560, g), 120 * g, 36 * g, -0.4, '#8fdc6a', '#3f9a4a'); leafShape(c, 798, mix(810, 640, g), 120 * g, 36 * g, 3.6, '#6bc95e', '#3f9a4a'); leafShape(c, 800, mix(800, 480, g), 110 * g, 34 * g, -1.7, '#a8ec7a', '#3f9a4a'); }
  shapeOf(c, pRough(390, y - 230, 400, 420, 14, 0.09, 13), '#6f7488');
  inside(c, pRough(390, y - 230, 400, 420, 14, 0.09, 13), () => { shapeOf(c, pRough(290, y - 370, 330, 330, 5, 0.1, 11), '#8d93a8'); shapeOf(c, pRough(230, y - 450, 230, 210, 8, 0.1, 11), '#a9afc2'); for (let i = 0; i < 14; i++) disc(c, 100 + rnd(i) * 600, y - 560 + rnd(i * 3) * 660, 6 + 10 * rnd(i * 5), 'rgba(60,60,90,.28)'); });
  oval(c, 420, 945, 330, 26, 'rgba(50,20,40,.4)');
  for (let i = 0; i < 7; i++) line(c, [[90 + i * 80, 960 + (i % 3) * 16], [80 + i * 80 - 24 * p, 1000 + (i % 3) * 20]], 7, 'rgba(50,20,40,.45)');
}
// One soft bundle of grass, tied, and laid down on yellow cloth.
function oath(c, { t, k }) {
  const g = k(1, 0, 2.4, E.back);
  fill(c, '#ffd23c');
  for (let i = -12; i < 26; i++) { rr(c, V.l - 20, i * 66, V.r - V.l + 40, 8, 0, '#f7c52a'); rr(c, i * 66, V.top - 20, 8, V.bot - V.top + 40, 0, '#f7c52a'); }
  group(c, { x: 450, y: 560, r: 0.6, s: 0.75 + 0.25 * g }, () => {
    for (const [dx, dy, col] of [[22, 26, 'rgba(120,80,0,.25)'], [0, 0, null]]) for (let i = 0; i < 46; i++) {
      const u = (i - 22.5) / 22.5;
      const l = 430 + 120 * rnd(i * 3);
      line(c, curve([[dx + u * mix(330, 64, g) * 0.8, dy + 420], [dx + u * mix(200, 50, g), dy + 90], [dx + u * mix(260, 150, g), dy - 200], [dx + u * mix(360, 280, g) + Math.sin(t + i) * 5, dy - l]], 8), 13, col || ['#3f9e4c', '#5fbf55', '#2f8646', '#8bd65f'][i % 4]);
    }
    if (g > 0.05) { rr(c, -72, 60, 144, 26, 12, '#d8334a'); rr(c, -72, 92, 144, 26, 12, '#f0506a'); line(c, curve([[60, 90], [150, 130], [130, 220]], 8), 16, '#d8334a'); line(c, curve([[60, 90], [170, 70], [220, 130]], 8), 16, '#f0506a'); }
  });
}
// His household, and as many again: one bed of flowers, then the bed beside it.
function restored(c, { t, k }) {
  fill(c, '#1f3fa8');
  pattern.dots(c, '#2447b8', 52, 7);
  const C = [['#ff6f8f', '#ffd257'], ['#ffffff', '#ff9a2e'], ['#ffc23f', '#d8433a'], ['#c89aff', '#fff0b0']];
  let n = 0;
  for (let j = 0; j < 12; j++) for (let i = -5; i < 12; i++) {
    const x = 60 + i * 130 + (j % 2) * 65;
    const y = 20 + j * 112;
    if (x < V.l - 70 || x > V.r + 70) continue;
    n++;
    const second = (i + j) % 2 !== 0;
    const e = second ? k(0, 1.2 + rnd(n) * 1.6, 0.9, E.back) : k(0, rnd(n) * 1, 0.9, E.back);
    if (e <= 0.01) continue;
    const [a, b] = C[(i * 3 + j + 30) % 4];
    const F = sprite(`bed${a}${b}`, 170, 170, (g) => { g.translate(85, 85); for (const s of [0.4, 3.4]) leafShape(g, 0, 0, 78, 20, s, '#2fbf8a', '#0f7f6a'); for (let q = 0; q < 8; q++) leafShape(g, 0, 0, 54, 17, (q / 8) * TAU, a, dk(a, 0.2)); disc(g, 0, 0, 16, b); disc(g, -4, -5, 5, '#ffffff'); });
    put(c, F, x, y, e * (0.8 + 0.3 * rnd(n)), n + Math.sin(t * 0.6 + n) * 0.06);
  }
  const m = k(2, 0, 2);
  if (m > 0) ripples(c, 450, 540, t, '#ffffff', { n: 3, r: 620, sq: 1, w: 7, a: 0.7 * m });
}
// The merchant's weight, cut open: stamped full, and hollow inside.
function madyan(c, { t, k }) {
  const o = k(1, 0, 2.4);
  fill(c, '#ff8a3c');
  pattern.checks(c, '#ff8a3c', '#ff944c', 150);
  band(c, 960, V.bot + 20, '#b8432f'); band(c, 960, 984, '#e06a44');
  oval(c, 450, 968, 330, 34, 'rgba(90,20,30,.4)');
  const W = (g) => { g.moveTo(170, 960); g.lineTo(230, 420); g.bezierCurveTo(236, 370, 270, 350, 310, 350); g.lineTo(590, 350); g.bezierCurveTo(630, 350, 664, 370, 670, 420); g.lineTo(730, 960); g.closePath(); };
  ring(c, 450, 268, 92, 44, '#2a3358'); ring(c, 446, 262, 92, 14, '#5a6898');
  shapeOf(c, W, '#2a3358');
  inside(c, W, () => { poly(c, [[170, 960], [250, 340], [330, 340], [280, 960]], '#46548a'); rr(c, 170, 350, 560, 22, 0, '#6a7ab0'); });
  for (let i = 0; i < 3; i++) disc(c, 360 + i * 90, 470, 24, '#ffd257');
  if (o > 0) {
    const H = pRough(480, 750, 190 * o, 170 * o, 3, 0.07, 14);
    shapeOf(c, H, '#6a7ab0');
    const H2 = pRough(480, 756, 164 * o, 146 * o, 3, 0.07, 14);
    shapeOf(c, H2, '#0f1430');
    for (let i = 0; i < 6; i++) { const q = (t * 0.5 + i / 6) % 1; oval(c, 420 + rnd(i) * 120, mix(790, 930, q), 7 * o, 11 * o, rgba('#ffd86a', 1 - q)); }
    coins(c, 760, 960, 1.2 * o, 7); coins(c, 120, 960, 1 * o, 5);
  }
}
// The true balance: as wide as the picture, perfectly level.
function measure(c, { t, k }) {
  const l = k(1, 0, 3, E.back);
  const tilt = (1 - l) * 0.2 + Math.sin(t * 1.1) * 0.006;
  fill(c, '#0f7f7a');
  disc(c, 450, 330, 520, '#128d86'); disc(c, 450, 330, 380, '#179c93'); disc(c, 450, 330, 240, '#1faea3');
  rr(c, 424, 200, 52, 900, 10, '#ffd257'); rr(c, 452, 200, 24, 900, 10, '#e09a2e');
  shapeOf(c, (g) => { g.moveTo(290, 1140); g.bezierCurveTo(300, 1060, 420, 1060, 424, 980); g.lineTo(476, 980); g.bezierCurveTo(480, 1060, 600, 1060, 610, 1140); g.closePath(); }, '#ffd257');
  const pan = (s) => {
    const x = 450 + s * 316 * Math.cos(tilt);
    const y = 250 + s * 316 * Math.sin(tilt);
    for (const q of [-1, 0, 1]) line(c, [[x, y], [x + q * 122, y + 400]], 6, '#fff0b8');
    for (let i = 0; i < 9; i++) { const a = i < 4 ? i : i < 7 ? i - 4 : i - 7; const r = i < 4 ? 0 : i < 7 ? 1 : 2; const px = x + (a - (3 - r) / 2) * 56; const py = y + 380 - r * 48; disc(c, px, py, 29, s < 0 ? '#ff6f5a' : '#ffb52e'); disc(c, px - 9, py - 10, 9, '#fff0d8'); }
    shapeOf(c, (g) => { g.moveTo(x - 146, y + 400); g.lineTo(x + 146, y + 400); g.bezierCurveTo(x + 120, y + 500, x - 120, y + 500, x - 146, y + 400); g.closePath(); }, '#ffd257');
    shapeOf(c, (g) => { g.moveTo(x, y + 400); g.lineTo(x + 146, y + 400); g.bezierCurveTo(x + 130, y + 460, x + 60, y + 476, x, y + 476); g.closePath(); }, '#e09a2e');
    rr(c, x - 154, y + 388, 308, 20, 10, '#fff0b8');
  };
  group(c, { x: 450, y: 250, r: tilt }, () => { rr(c, -340, -20, 680, 40, 20, '#ffd257'); rr(c, -340, 2, 680, 18, 9, '#e09a2e'); poly(c, [[-22, -20], [0, -130], [22, -20]], '#fff0b8'); disc(c, 0, 0, 40, '#fff0b8'); disc(c, 0, 0, 20, '#ff6f5a'); });
  pan(-1); pan(1);
}
// The market street from right overhead: awning after awning after awning.
function reform(c, { t, k }) {
  fill(c, '#e7d2b0');
  const C = [['#e2474c', '#fff4e4'], ['#1f8fb8', '#fff4e4'], ['#ffb52e', '#d8622e'], ['#2fa36a', '#e8f5c8'], ['#8a4ac0', '#f0d8ff']];
  const shut = k(1, 0, 3);
  for (let s = -4; s < 6; s++) for (let j = 0; j < 9; j++) {
    const x = 60 + s * 400 + (s % 2 ? 0 : 0);
    const y = V.top + 10 + j * 220;
    if (x > V.r + 40 || x + 300 < V.l - 40) continue;
    const [a, b] = C[(j * 2 + s + 10) % 5];
    const e = 1 - 0.42 * E.io(clamp(shut * 2.4 - rnd(j * 3 + s) * 1.2));
    const w = 290 * e;
    const x0 = s % 2 ? x + 290 - w : x;
    rr(c, x0 + 14, y + 20, w, 180, 6, 'rgba(90,50,40,.28)');
    for (let i = 0; i < 6; i++) rr(c, x0, y + i * 30, w, 30.5, 0, i % 2 ? a : b);
    const ex = s % 2 ? x0 : x0 + w;
    for (let i = 0; i < 6; i++) disc(c, ex, y + 15 + i * 30, 15, i % 2 ? a : b);
  }
  for (let i = 0; i < 26; i++) { const y = V.top + i * 78; for (const x of [382, 782, -18]) oval(c, x + (i % 2) * 34 - 6, y, 10, 17, 'rgba(120,70,50,.35)'); }
  const g = k(2, 0, 2);
  if (g > 0) line(c, [[406, V.bot], [406, mix(V.bot, V.top, g)]], 18, '#ffffff', 0.85);
}
// The town seen from the cloud's own height, and the shadow of the cloud closing over it.
function canopy(c, { t, k }) {
  const d = k(1, 0, 4);
  const b = k(2, 0, 1);
  fill(c, '#f3c06b');
  for (let j = -2; j < 13; j++) for (let i = -8; i < 16; i++) {
    const x = 70 + i * 128 + (j % 2) * 44;
    const y = 40 + j * 122;
    if (x < V.l - 80 || x > V.r + 80) continue;
    const q = rnd(i * 5 + j * 11);
    above.house(c, x + (q - 0.5) * 24, y, 84 + 20 * q, 72 + 22 * rnd(i + j * 3), (q - 0.5) * 0.3, [['#fff0d4', '#d99a6a'], ['#ff9f7a', '#c9583f'], ['#ffe08a', '#d98a3a']][(i + j + 30) % 3].concat(cmix('#ffb52e', '#1a1430', b)), q > 0.72 ? 1 : 0);
  }
  const r = mix(0, 900, d);
  const s = Math.sin(t * 34) * 5 * b * (1 - k(2, 1, 1.4));
  if (r > 2) for (const [m, col] of [[1.14, 'rgba(24,16,50,.35)'], [1, 'rgba(22,14,46,.55)'], [0.72, 'rgba(12,8,30,.6)']]) shapeOf(c, pRough(620 - d * 170 + s, 300 + d * 230, r * m, r * m * 0.95, 8, 0.13, 15, t * 0.03), col);
  // one mighty blast
  const z = k(2, 0, 1.8, E.out); if (z > 0 && z < 1) for (let i = 0; i < 4; i++) ring(c, 450, 530, 1100 * z * (1 - i * 0.16), 26 * (1 - z) + 2, '#cbb8ff', (1 - z) * 0.8);
}
// A blue room that sand has come into, up to the latch of the door.
function lament(c, { t, k }) {
  const s = 0.6 + 0.4 * k(0, 0, 3);
  fill(c, '#5fb0c9');
  band(c, 560, V.bot, '#4a97b4');
  band(c, 548, 562, '#e8f4f0');
  poly(c, [[V.l - 20, V.top - 20], [120, V.top - 20], [180, 60], [180, 1100], [V.l - 20, 1300]], '#3d86a4');
  poly(c, [[V.r + 20, V.top - 20], [780, V.top - 20], [720, 60], [720, 1100], [V.r + 20, 1300]], '#7cc6da');
  shapeOf(c, pRect(330, 210, 240, 900), '#e8f4f0');
  poly(c, [[352, 232], [548, 232], [548, 1100], [352, 1100]], '#ffe9a8');
  poly(c, [[352, 232], [250, 180], [250, 1180], [352, 1100]], '#b8553f'); for (let i = 0; i < 4; i++) line(c, [[262, 260 + i * 210], [342, 296 + i * 190]], 9, '#d9704f');
  poly(c, [[352, 900], [548, 860], [800, V.bot], [100, V.bot]], 'rgba(255,240,180,.4)');
  const D = (y, a, col, ph) => { c.beginPath(); c.moveTo(V.l - 20, V.bot + 20); for (let x = V.l - 20; x <= V.r + 30; x += 25) c.lineTo(x, y - a * Math.exp(-(((x - 470 + ph) / 260) ** 2)) + 40 * Math.sin((x + ph) / 230)); c.lineTo(V.r + 30, V.bot + 20); c.closePath(); c.fillStyle = col; c.fill(); };
  D(mix(1150, 960, s), 230 * s, '#f0b04a', 0); D(mix(1200, 1040, s), 170 * s, '#ffc865', 170); D(mix(1260, 1150, s), 90 * s, '#ffd98a', -130);
  for (let i = 0; i < 9; i++) line(c, curve([[190 + i * 70, 1100 + (i % 3) * 30], [240 + i * 70, 1086 + (i % 3) * 30], [290 + i * 70, 1104 + (i % 3) * 30]], 6), 5, 'rgba(190,120,40,.4)');
  steps(c, curve([[640, 1200], [520, 1040], [470, 860], [460, 700]], 10), k(1, 0, 3), { n: 18, s0: 1.5, s1: 0.6, col: '#a8622a', a: 0.7 });
  dust(c, t, { a: 0.7, n: 20, y0: 500, y1: 1000, col: '#ffe9a8' });
}
export default {
  blessed,
  trial,
  strike: strike2,
  oath,
  restored,
  madyan,
  measure,
  reform,
  canopy,
  lament,
};
