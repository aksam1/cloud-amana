// Chapter 2: from Adam's children to the first idols.
// A high summit above the clouds at daybreak
import { band, clamp, cloudSea, cmix, disc, E, FIRE, flame, flower, glow, group, line, mix, motes, oval, peak, poly, rgba, ring, rnd, rr, sky, stars, TAU, V } from '../kit.js';
import { basket, book, jar, K, lantern, pmany } from '../things.js';
import { curve } from '../lands.js';
import { domes, HEAVENS } from '../worlds.js';
import { above, drop, fill, inside, leafShape, pArch, pattern, rays, ripples, shapeOf, upTo } from '../views.js';

function raised(c, { t, k }) {
  const day = k(0, 0, 6) * 0.3 + k(1, 0, 5) * 0.25 + k(2, 0, 5) * 0.25 + k(3, 0, 6) * 0.2;
  const climb = k(4, 0, 7, E.io);
  const p = pmany([['night', 0], ['dawn', 0.5], ['heaven', 1]], day);
  sky(c, p.sky, V.top, 1100);
  stars(c, t, { n: 130, seed: 24, a: 1 - day * 0.6, y1: 900, dy: climb * 160 });
  domes(c, 450, 1180, 560, 120, 6, (i) => k(3, i * 0.2, 2, E.out) * 0.6 + 0.4 * k(4, i * 0.1, 2), HEAVENS.slice(1), t, { a: 0.3 });
  cloudSea(c, t, 860 + climb * 190, [p.cloud[0], p.cloud[1], p.cloud[2], p.mid[1]], 2);
  const q = K(p);
  peak(c, 120, 1010 + climb * 260, 420, 300, q);
  peak(c, 800, 1010 + climb * 280, 380, 260, q);
  peak(c, 450, 1130 + climb * 330, 760, 640, q);
  cloudSea(c, t * 1.4, 1010 + climb * 240, [p.cloud[0], p.cloud[1], p.cloud[2], p.near[1]], 3);
  motes(c, t, { n: 34, a: 0.4 + day * 0.6, y0: 200, y1: 1000, up: 40 });
}
// One people in one round town, seen from straight above: every door turned to the same middle.
function guidance(c, { t, k }) {
  fill(c, '#4b1d52');
  pattern.dots(c, '#572560', 80, 12);
  const g = k(0, 0, 3);
  disc(c, 450, 540, 470, '#6b2f6a');
  [[420, 26, 74], [300, 18, 68], [185, 11, 60]].forEach(([r, n, s], q) => {
    ring(c, 450, 540, r + 60, 8, '#8a4478');
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + q * 0.2;
      const e = E.back(clamp(g * 3 - (2 - q) - rnd(i) * 0.3));
      if (e > 0.02) above.house(c, 450 + Math.cos(a) * r, 540 + Math.sin(a) * r, s * e, s * 0.8 * e, a + Math.PI / 2, ['#ffb08a', '#e0705f', '#7a2f58'], (i + q) % 4 === 0 ? 1 : 0);
    }
  });
  disc(c, 450, 540, 96, '#ffe3b0');
  ring(c, 450, 540, 70, 6, '#f0b070');
  // glad news and a warning: two scrolls, one bright, one dark
  const e = k(4, 0, 1.2, E.back);
  if (e > 0.02) [[392, '#fff8e0', '#4fc48a'], [508, '#fff8e0', '#d8433f']].forEach(([x, a, b], i) => group(c, { x, y: 540, s: e, r: i ? 0.14 : -0.14 }, () => {
    rr(c, -52, -84, 104, 168, 10, a);
    rr(c, -62, -98, 124, 26, 13, b);
    rr(c, -62, 72, 124, 26, 13, b);
    for (let j = 0; j < 4; j++) rr(c, -34, -46 + j * 28, 68 - (j % 2) * 20, 9, 4, rgba(b, 0.7));
  }));
}
// One stream of people, generation after generation; in time it parts into many colors.
function spreading(c, { t, k }) {
  const d = k(2, 0, 3);
  fill(c, ['#122a63', '#0d1c48']);
  pattern.dots(c, 'rgba(255,255,255,.05)', 60, 5);
  const C = ['#f7b733', '#e2574c', '#2fb5a8', '#fbe9c8', '#f08a5d', '#4f7be0', '#8f5a78'];
  C.forEach((col, i) => {
    const x = mix(450 + (i - 3) * 14, 450 + (i - 3) * 150, d);
    const w = mix(26, 92, d);
    line(c, curve([[450 + (i - 3) * 14, V.top - 40], [450 + (i - 3) * 14, 120], [450 + (i - 3) * 16, 330], [x * 0.7 + 135, 640], [x, 900], [x, V.bot + 40]], 14), w, cmix('#fff0cf', col, 0.15 + 0.85 * d));
  });
  // small marks for one generation after another
  for (let g = 0; g < 7; g++) {
    const e = k(0, g * 0.35, 0.8, E.back);
    for (let i = 0; i < 3 + g; i++) disc(c, 450 + (i - (2 + g) / 2) * (26 + g * 2), 60 + g * 62 + ((t * 18) % 62), 9 * e, g % 2 ? '#122a63' : '#d0563f');
  }
}
// Many posts lean this way and that; one stands exactly upright.
function idris(c, { t, k }) {
  fill(c, '#ffd23f');
  rays(c, 450, 420, 18, ['#ffdb5c', '#ffd23f']);
  band(c, 900, V.bot + 20, '#0f8a8a');
  band(c, 900, 916, '#46c4b4');
  const L = [[-160, -0.2], [-20, 0.13], [120, -0.12], [270, 0.2], [640, -0.17], [770, 0.12], [900, -0.2], [1050, 0.14]];
  L.forEach(([x, a], i) => {
    const e = k(0, i * 0.12, 1, E.back);
    group(c, { x, y: 930, r: a * e }, () => {
      rr(c, -34, -520 - (i % 3) * 60, 68, 560 + (i % 3) * 60, 10, '#f08a3c');
      rr(c, 6, -520 - (i % 3) * 60, 28, 560 + (i % 3) * 60, 10, '#d0642f');
      rr(c, -46, -540 - (i % 3) * 60, 92, 34, 10, '#c9502f');
    });
  });
  const u = k(1, 0, 1.8, E.back);
  const h = 640 * (0.35 + 0.65 * u);
  oval(c, 450, 934, 150, 30, '#0a6a72');
  rr(c, 396, 930 - h, 108, h, 8, '#ffffff');
  rr(c, 460, 930 - h, 44, h, 8, '#cfe2f4');
  rr(c, 372, 912 - h, 156, 44, 12, '#ffffff');
  rr(c, 366, 900, 168, 44, 10, '#e4eefa');
  const s = k(3, 0, 1.4, E.back);
  if (s > 0) for (const q of [-1, 1]) leafShape(c, 450 + q * 70, 880, 170 * s, 44 * s, q > 0 ? -0.9 : Math.PI + 0.9, '#2fbf7a', '#0f7a5a');
}
// Drop by drop, year on year, water wears a bowl into the rock; then the rock itself comes into flower.
function call(c, { t, k }) {
  const m = k(4, 0, 3);
  fill(c, ['#0f5a6e', '#0b3f5c']);
  for (const [x, h, w] of [[40, 330, 150], [200, 200, 110], [330, 260, 90], [450, 400, 120], [590, 220, 110], [720, 330, 140], [870, 250, 150]]) {
    poly(c, [[x - w, V.top - 20], [x + w, V.top - 20], [x + 12, h], [x - 12, h]], '#2b8a94');
    poly(c, [[x, V.top - 20], [x + w, V.top - 20], [x + 12, h]], '#1d6f80');
  }
  const q = (t * 0.55) % 1;
  drop(c, 450, mix(420, 800, q * q), 24, '#c8fbff');
  const r = 150 + 90 * k(0, 0, 3);
  shapeOf(c, (g) => { g.moveTo(V.l - 20, 900); g.bezierCurveTo(200, 790, 250, 830, 450 - r, 840); g.lineTo(450 + r, 840); g.bezierCurveTo(650, 830, 740, 780, V.r + 20, 880); g.lineTo(V.r + 20, V.bot + 20); g.lineTo(V.l - 20, V.bot + 20); }, '#f0a27a');
  shapeOf(c, (g) => { g.moveTo(V.l - 20, 1030); g.bezierCurveTo(250, 940, 640, 1080, V.r + 20, 980); g.lineTo(V.r + 20, V.bot + 20); g.lineTo(V.l - 20, V.bot + 20); }, '#d2735f');
  oval(c, 450, 842, r, 46, '#8a3f58');
  oval(c, 450, 856, r - 16, 36, '#5fe0e8');
  ripples(c, 450, 856, t * 1.2, '#ffffff', { n: 2, r: r - 24, sq: 0.24, w: 5, sp: 0.5 });
  for (let i = 0; i < 16; i++) {
    const s = i % 2 ? 1 : -1;
    const x = 450 + s * (r + 30 + (i >> 1) * 38);
    const y = 850 + rnd(i) * 90 - Math.abs(x - 450) * 0.02;
    const e = E.back(clamp(m * 1.8 - i * 0.05));
    if (e > 0) { leafShape(c, x, y, 50 * e, 16 * e, -1.2, '#59d88a'); leafShape(c, x, y, 50 * e, 16 * e, -2, '#2fae74'); flower(c, x, y - 50 * e, 0.9 * e, ['#ffffff', '#ffd257', '#ff8fb4'][i % 3], t); }
  }
}
// The front of one house at night, filling the picture: five windows, five lights.
function righteous(c, { t, k }) {
  fill(c, '#1c2a7a');
  pattern.bricks(c, '#223390', { w: 130, h: 62, gap: 6, cols: ['#223390', '#263a9c', '#1f2e86'], seed: 5 });
  const W = [[230, 330], [670, 330], [450, 560], [230, 800], [670, 800]];
  W.forEach(([x, y], i) => {
    const on = k(0, 0.3 + i * 0.35, 0.9) * (1 - 0.85 * k(4, i * 0.6, 1.2));
    if (on > 0.05) glow(c, x, y - 90, 240, '#ffd873', 0.5 * on);
    shapeOf(c, pArch(x, y + 16, 208, 300), '#f3e2ff');
    shapeOf(c, pArch(x, y, 172, 264), cmix('#131b57', '#ffc94a', on));
    inside(c, pArch(x, y, 172, 264), () => {
      band(c, y - 70, y, cmix('#101648', '#ff9f43', on));
      [() => flame(c, x, y - 40, 90, t, FIRE, { a: on, seed: i }), () => book(c, x, y - 30, 0.42), () => jar(c, x, y - 6, 0.8), () => basket(c, x, y - 10, 0.6), () => lantern(c, x, y - 90, 0.8, t, on, 120)][i]();
      line(c, [[x, y - 270], [x, y]], 9, '#f3e2ff');
      line(c, [[x - 90, y - 110], [x + 90, y - 110]], 9, '#f3e2ff');
    });
  });
}
// The five statues from their own feet, looking up: stone leaning in on every side.
function statues(c, { t, k }) {
  const w = k(3, 0, 2.6);
  const X = 450;
  const Y = 420;
  fill(c, cmix('#ff9ec0', '#7a1f6a', w));
  rays(c, X, Y, 30, [cmix('#ffb4cf', '#8f2a78', w), 'rgba(0,0,0,0)'], 0.1);
  disc(c, X, Y, 90, cmix('#fff0c0', '#ffb0a0', w));
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU + Math.PI / 2;
    const e = k(0, 0.3 + i * 0.3, 1.2);
    if (e <= 0.02) continue;
    const r1 = mix(900, 175, e);
    upTo(c, X, Y, a, 1500, r1, 330, 62, [cmix('#b7a6d8', '#c97a9a', w), cmix('#7a68a8', '#8a3a72', w)], { bands: 4, bandCol: cmix('#8f7fbc', '#ffc94a', w) });
    const x = X + Math.cos(a) * r1;
    const y = Y + Math.sin(a) * r1;
    disc(c, x, y, 64, cmix('#d8ccf0', '#ffd27a', w));
    disc(c, x + Math.cos(a) * 10, y + Math.sin(a) * 10, 46, cmix('#b7a6d8', '#f0a24a', w));
  }
  if (w > 0) motes(c, t, { n: 40, col: '#ffd27a', a: w, y0: V.top, y1: V.bot, up: 60 });
}
export default {
  'shith-guidance': guidance,
  spreading,
  idris,
  call,
  raised,
  righteous,
  statues,
};
