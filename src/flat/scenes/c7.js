// Chapter 7: Lut and the cities of the plain. Nothing shameful and no one is pictured.
// The highway through their land, and what the robbers left on it.
import { band, clamp, cmix, disc, E, FIRE, flame, glow, group, line, mix, poly, rgba, ring, rnd, rr, TAU, V } from '../kit.js';
import { coins, house, MAT, P, rock, sack, steps } from '../things.js';
import { curve } from '../lands.js';
import { above, bars, contours, fill, inside, iso, isoFace, isoHouse, pArch, pDome, rays, ripples, shapeOf } from '../views.js';

function plain(c, { t, k }) {
  fill(c, '#d9a03f');
  const P = iso(450, 170, 168);
  for (let i = -4; i < 10; i++) for (let j = -4; j < 10; j++) if ((i + j) % 2 === 0) isoFace(c, P, [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], '#e2ab4b');
  isoFace(c, P, [[-5, 2.1], [11, 2.1], [11, 3.3], [-5, 3.3]], '#b3246b');
  for (let i = -5; i < 11; i++) isoFace(c, P, [[i + 0.3, 2.66], [i + 0.8, 2.66], [i + 0.8, 2.76], [i + 0.3, 2.76]], '#ffb0cc');
  [[0.3, 0.3, 1.1], [1.6, 0.4, 1.7], [2.9, 0.3, 1.3], [4.1, 0.5, 0.9], [3.6, 1.2, 0.7], [0.6, 1.2, 0.8], [-1.2, 0.8, 1.2], [5.4, 0.9, 1.1]].sort((a, b) => a[0] + a[1] - b[0] - b[1]).forEach(([x, y, h], i) => isoHouse(c, P, x, y, 0.85, 0.7, h * k(0, i * 0.15, 1, E.back), ['#fff0d8', '#e8b8a0', '#c07a80'], { roof: i % 2 ? 'dome' : 'flat', lit: '#b3246b' }));
  const s = k(1, 0, 1.4, E.back);
  if (s > 0) [[1.2, 2.8, 0.6], [2.5, 2.5, 0.52], [3.7, 3, 0.62]].forEach(([x, y, z], i) => { const [a, b] = P(x, y); group(c, { x: a, y: b, r: [1.2, -0.9, 1.4][i] * s, s: z * 1.7 }, () => sack(c, 0, 30, 1, { open: 1 })); coins(c, a + 90, b + 46, 0.9 * s, 5); });
  [[0.7, 4.4], [2, 4.7], [4.6, 4]].forEach(([x, y], i) => { const [a, b] = P(x, y); rock(c, a, b + 14, 220, 170, MAT.red, i + 2); });
  const m = k(2, 0, 2);
  if (m > 0) { const [a, b] = P(2.6, 2.7, 0); ripples(c, a, b, t, '#fff6e0', { n: 3, r: 420, sq: 0.55, w: 8, a: m }); }
}
// The gate comes down: black iron against an orange sky.
function expel(c, { t, k }) {
  const d = k(1, 0, 2.2, E.in || E.io);
  fill(c, ['#ff7a1f', '#ffb52e']);
  disc(c, 450, 640, 260, '#ffd84a');
  for (let i = 0; i < 9; i++) { const x = V.l + ((i + 0.5) / 9) * (V.r - V.l); house(c, x, 940, 100, 90 + 110 * rnd(i * 3), MAT.red, { roof: i % 2 ? 'cren' : 'flat', seed: i }); }
  const l = k(0, 0, 2);
  house(c, 450, 950, 130, 130, MAT.white, { roof: 'dome', lit: l });
  glow(c, 450, 890, 190, '#fff6c0', 0.8 * l);
  band(c, 940, V.bot + 20, '#c2402f');
  const y = mix(-560, 0, d);
  c.save();
  c.translate(0, y);
  for (let i = -8; i < 9; i++) { const x = 450 + i * 112; rr(c, x - 21, V.top - 700, 42, 1730 - V.top, 6, '#1b1026'); rr(c, x + 5, V.top - 700, 14, 1730 - V.top, 6, '#33203f'); poly(c, [[x - 21, 1028], [x, 1100], [x + 21, 1028]], '#1b1026'); }
  for (let j = -4; j < 7; j++) { rr(c, V.l - 20, 90 + j * 150, V.r - V.l + 40, 34, 6, '#1b1026'); rr(c, V.l - 20, 90 + j * 150, V.r - V.l + 40, 9, 4, '#43305a'); for (let i = -8; i < 9; i++) disc(c, 450 + i * 112, 107 + j * 150, 13, '#7a6890'); }
  c.restore();
}
// The street at evening through the lattice of Lut's window.
function visitors(c, { t, k }) {
  fill(c, ['#ff9fc4', '#ffd2a8']);
  disc(c, 610, 420, 130, '#fff0b8');
  for (let i = 0; i < 8; i++) house(c, 40 + i * 122, 860, 122, 150 + 150 * rnd(i * 5), MAT.lime, { roof: i % 3 ? 'flat' : 'dome', seed: i, lit: 0.6 });
  band(c, 850, V.bot, '#d97a8a');
  poly(c, [[430, 850], [500, 850], [780, V.bot], [200, V.bot]], '#ffe0b0');
  steps(c, [[700, 1300], [520, 1000], [465, 860]], k(0, 0, 3.6), { n: 22, s0: 1.8, s1: 0.5, col: '#a8486a', a: 0.8 });
  // carved screen
  const T = '#0b5f66';
  const s = 118;
  c.save();
  c.beginPath();
  c.rect(V.l - 20, V.top - 20, V.r - V.l + 40, V.bot - V.top + 40);
  for (let j = 0; j < 9; j++) for (let i = -8; i < 9; i++) {
    const x = 450 + i * s + ((j % 2) * s) / 2;
    const y = 40 + j * s * 0.86;
    for (let q = 0; q < 16; q++) { const a = (q / 16) * TAU; const r = q % 2 ? 33 : 48; c[q ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r); }
    c.closePath();
  }
  c.fillStyle = T;
  c.fill('evenodd');
  c.restore();
  for (let j = 0; j < 9; j++) for (let i = -8; i < 9; i++) { const x = 450 + i * s + ((j % 2) * s) / 2; const y = 40 + j * s * 0.86; ring(c, x, y, 50, 5, '#1c8a8a'); disc(c, x + s / 2, y + 2, 7, '#3fb8ac'); }
  // the shutter swings out
  const o = k(1, 0, 2.2);
  if (o > 0) inside(c, pArch(450, 960, 420 * o + 1, 640, 0.7), () => { fill(c, ['#ff9fc4', '#ffd2a8']); disc(c, 610, 420, 130, '#fff0b8'); for (let i = 0; i < 8; i++) house(c, 40 + i * 122, 860, 122, 150 + 150 * rnd(i * 5), MAT.lime, { roof: i % 3 ? 'flat' : 'dome', seed: i, lit: 0.8 }); band(c, 850, V.bot, '#d97a8a'); poly(c, [[430, 850], [500, 850], [780, V.bot], [200, V.bot]], '#ffe0b0'); steps(c, [[700, 1300], [520, 1000], [465, 860]], 1, { n: 22, s0: 1.8, s1: 0.5, col: '#a8486a', a: 0.8 }); });
  rr(c, V.l - 20, 1050, V.r - V.l + 40, 46, 8, '#1c8a8a');
  band(c, 1090, V.bot + 20, '#084a52');
}
// Torches everywhere; then white, and nothing can be made out at all.
function door(c, { t, k }) {
  const f = k(2, 0, 3.6);
  fill(c, cmix('#5f6f88', '#eef2f6', f));
  const g = k(0, 0, 2.6);
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * TAU;
    const r = mix(900, 330 + (i % 3) * 120, g);
    const x = 450 + Math.cos(a) * r * 1.05;
    const y = 560 + Math.sin(a) * r * 1.2;
    const A = 1 - f;
    for (let j = 3; j > 0; j--) disc(c, x, y, 26 + j * 26, rgba('#ff8a2e', 0.16 * (0.35 + 0.65 * A)));
    if (A > 0.05) flame(c, x, y + 40, 84, t, FIRE, { a: A, seed: i });
  }
  rr(c, 330, 420, 240, 290, 10, cmix('#cdb8a8', '#ffffff', f * 0.5));
  shapeOf(c, pDome(450, 424, 180, 120), cmix('#e0cdb8', '#ffffff', f * 0.5));
  shapeOf(c, pArch(450, 710, 110, 190), cmix('#7a3a34', '#c98a5a', f));
  rr(c, 446, 560, 8, 150, 3, '#4a1f28');
  for (let i = 0; i < 26; i++) { const q = f * 0.94; if (q > 0.01) { const a = i * 2.4; const r = 250 + (i % 5) * 110; bars(c, 450 + Math.cos(a + t * 0.03) * r, 560 + Math.sin(a + t * 0.03) * r * 1.2, 1.3, i % 2 ? '#ffffff' : '#dfe6ee', q); } }
}
// The last of the night from above: a pool of lantern light and the steps inside it, going one way.
function night(c, { t, k }) {
  fill(c, '#06262c');
  contours(c, 300, 300, 900, 900, ['#083038', '#0a3b42', '#0c464c', '#0f5257'], 9, 0.12);
  const g = k(0, 0, 5, E.lin);
  const Q = curve([[120, 60], [330, 200], [270, 420], [520, 560], [640, 760], [560, 960], [760, 1180]], 14);
  line(c, Q, 74, '#12666a');
  for (let i = 0; i < 7; i++) above.house(c, 60 + (i % 3) * 120, V.top + 70 + Math.floor(i / 3) * 110, 90, 80, 0, ['#0a1c22', '#04141a', '#ff9f43']);
  const m = Math.floor(2 + (Q.length - 3) * (0.2 + 0.72 * g));
  const [x, y] = Q[m];
  for (const [r, a] of [[290, 0.16], [210, 0.22], [130, 0.4]]) disc(c, x, y, r, rgba('#ffd257', a));
  steps(c, Q.slice(0, m + 1), 1, { n: Math.round(m * 0.55), s0: 0.95, s1: 0.95, col: '#ffe9a8', a: 0.95 });
  group(c, { x, y, r: 0.5 + Math.sin(t * 1.6) * 0.12 }, () => { rr(c, -40, -40, 80, 80, 12, '#5a2e1c'); rr(c, -29, -29, 58, 58, 6, '#ffb52e'); rr(c, -29, -5, 58, 10, 0, '#5a2e1c'); rr(c, -5, -29, 10, 58, 0, '#5a2e1c'); ring(c, 0, 0, 17, 7, '#5a2e1c'); });
  const s = k(1, 0, 2);
  if (s > 0) { steps(c, [Q[24], Q[14], Q[4]], s, { n: 11, s0: 0.95, s1: 0.95, col: '#ff7a5c', a: 0.95 }); }
}
// The city, hanging head down from the top of the picture, and stones coming out of the sunrise.
function morning(c, { t, k }) {
  const f = k(1, 0, 2.4);
  fill(c, ['#ff3d2e', '#ff7a2e', '#ffc83a']);
  rays(c, 450, 1180, 24, ['rgba(255,236,150,.26)', 'rgba(255,236,150,0)'], t * 0.02);
  disc(c, 450, 1180, 250, '#fff0b0');
  c.save();
  c.translate(450, 400);
  c.rotate(Math.PI * f);
  c.translate(-450, -400);
  band(c, 640, 2400, '#5a0f2a');
  for (let i = -8; i < 18; i++) house(c, 20 + i * 96, 650, 98, 110 + 190 * rnd(i * 7 + 40), i % 2 ? MAT.dark : MAT.red, { roof: ['cren', 'flat', 'dome', 'step'][Math.abs(i) % 4], win: 2, seed: i + 20 });
  c.restore();
  const s = k(2, 0, 1.4);
  if (s > 0) for (let i = 0; i < 34; i++) { const q = (t * (0.5 + 0.3 * rnd(i)) + rnd(i * 3)) % 1; const x = V.l + rnd(i * 5) * (V.r - V.l) + (1 - q) * 80; const y = mix(V.top, 1150, q); const r = 13 + 17 * rnd(i * 7); line(c, [[x + 26, y - 120], [x, y]], r * 0.9, rgba('#fff0b0', 0.4 * s)); disc(c, x, y, r, '#6a1a2a'); disc(c, x - r * 0.25, y - r * 0.25, r * 0.55, '#a8382f'); }
}
// What is left, as a surveyor would draw it: the lines of walls, and the road that still goes by.
function sign(c, { t, k }) {
  fill(c, '#e9dcc4');
  contours(c, 380, 450, 520, 560, ['#e0cfb0', '#d6c09a', '#cbb086'], 6, 0.12);
  const g = k(0, 0, 3);
  const W = [[120, 150, 210, 160], [350, 130, 160, 200], [530, 190, 170, 130], [150, 340, 150, 190], [330, 360, 230, 150], [580, 350, 130, 210], [170, 560, 190, 140], [390, 540, 150, 190], [560, 590, 170, 130]];
  W.forEach(([x, y, w, h], i) => {
    const e = clamp(g * 2 - i * 0.1);
    const P = [[x + w * 0.35, y], [x, y], [x, y + h], [x + w, y + h], [x + w, y + h * (0.2 + 0.3 * rnd(i))]];
    const n = Math.max(1, Math.ceil((P.length - 1) * e));
    if (e > 0) { line(c, P.slice(0, n + 1).map(([a, b]) => [a + 7, b + 9]), 20, 'rgba(90,60,50,.25)'); line(c, P.slice(0, n + 1), 20, i % 2 ? '#a8836a' : '#937060'); }
    for (let j = 0; j < 4; j++) disc(c, x + w * rnd(i * 5 + j), y + h * rnd(i * 9 + j), 9, '#b89878');
  });
  above.road(c, [[V.l - 60, 1130], [180, 960], [430, 900], [660, 930], [830, 790], [V.r + 60, 640]], 100, '#fffaf0', '#c9a982');
  const Q = curve([[V.l - 60, 1130], [180, 960], [430, 900], [660, 930], [830, 790], [V.r + 60, 640]], 14);
  const r = k(1, 0, 3);
  steps(c, Q, r, { n: 34, s0: 0.9, s1: 0.9, col: '#8a5a4a', a: 0.7 });
  for (const s of [-22, 22]) line(c, Q.slice(0, Math.max(2, Math.floor(Q.length * r))).map(([x, y]) => [x, y + s]), 4, 'rgba(138,90,74,.4)');
  const m = k(2, 0, 1.6, E.back);
  if (m > 0) [[790, 1010], [850, 940], [720, 1060]].forEach(([x, y]) => above.palm(c, x, y, 66 * m, ['#1f9a7a', '#3fbf8f'], t));
}
export default {
  plain,
  expel,
  visitors,
  door,
  night,
  morning,
  sign,
};
