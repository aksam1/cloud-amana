// Chapter 4: ʿAd and Hud. Sand, lofty pillars, and the wind.
// A long avenue; every track runs one way but one
import { band, clamp, clouds, cmix, disc, dk, dune, E, glow, group, lg, line, mix, oval, poly, rgba, ring, rnd, rr, sky, stars, TAU, V, vg } from '../kit.js';
import { arch, brazier, colonnade, column, house, idol, jar, MAT, P, pmix, shade, sunDisc } from '../things.js';
import { curve, front } from '../lands.js';
import { above, bars, cracked, drop, fill, inside, iso, isoBox, isoHouse, isoLand, leafShape, pattern } from '../views.js';

function brother(c, { t, k }) {
  const go = k(1, 0, 8, E.io);
  const top = k(2, 0, 5, E.io);
  const p = pmix('sand', 'gold', top * 0.6);
  const hy = 640;
  sky(c, p.sky, V.top, hy);
  sunDisc(c, 640, 250, 56, p.sun);
  clouds(c, t, p.cloud, { n: 3, y0: 190, y1: 360, s: 0.7 });
  band(c, hy, V.bot + 20, vg(c, hy, 1250, [p.far[0], p.near[1]]));
  const Z = 1 + go * 0.5 + top * 0.7;
  const M = shade('lime', p, 0.25);
  // the great platform at the far end
  group(c, { x: 450, y: hy, s: 0.62 * Z }, (g) => {
    for (let i = 0; i < 6; i++) rr(g, -230 + i * 26, 40 - i * 26, 460 - i * 52, 28, 3, cmix(M.r, M.b, 0.12 + i * 0.05));
    colonnade(g, [-150, -75, 75, 150], -112, 24, 190, M, { beam: 1 });
    arch(g, 0, -112, 70, 120, rgba('#5a2048', 0.8));
  });
  // paving in perspective
  poly(c, [[450 - 90 * Z, hy + 24 * Z], [450 + 90 * Z, hy + 24 * Z], [1260, V.bot], [-360, V.bot]], vg(c, hy, 1250, ['#fff0cc', '#f0b088', '#8a4a80']));
  const U = (z) => ({ y: hy + 420 / z, s: 1 / z });
  for (let i = 0; i < 16; i++) { const z = 0.5 + ((i * 0.42 - t * 0 - go * 3) % 6.7 + 6.7) % 6.7; const q = U(z); line(c, [[450 - 300 * q.s * 1.35, q.y], [450 + 300 * q.s * 1.35, q.y]], 3 * q.s + 1, rgba('#8a3f68', 0.3)); }
  const Cs = [];
  for (let i = 0; i < 9; i++) Cs.push(0.62 + ((i * 0.75 - go * 3.2) % 6.75 + 6.75) % 6.75);
  Cs.sort((a, b) => b - a).forEach((z) => { const q = U(z); for (const d of [-1, 1]) for (const dd of V.l < -100 ? [1, 2, 3] : [1]) column(c, 450 + d * 430 * dd * q.s, q.y, 74 * q.s, 620 * q.s, M); });
  // many steps come down the avenue; one line of steps goes up it
  for (let i = 0; i < 46; i++) { const z = 0.8 + rnd(i) * 3; const q = U(z); const x = 450 + (rnd(i + 0.4) - 0.5) * 460 * q.s; if (Math.abs(x - 450) > 40 * q.s) for (const d of [-1, 1]) oval(c, x + d * 9 * q.s, q.y + d * 7 * q.s, 6 * q.s, 13 * q.s, rgba('#8a3f68', 0.4)); }
  for (let i = 0; i < 15 * Math.max(go, top); i++) { const z = 0.85 * 1.13 ** i; const q = U(z); oval(c, 450 + (i % 2 ? 12 : -12) * q.s, q.y, 8 * q.s, 16 * q.s, '#ffffff'); glow(c, 450, q.y, 50 * q.s, '#fff0b0', 0.7); }
}
// The terrace at sunset, then how small it is under what was made above it
function strength(c, { t, k }) {
  const out = k(2, 0, 7, E.io);
  const deep = k(3, 0, 9, E.io);
  const p = P.dusk;
  sky(c, [cmix(p.sky[0], '#060420', out), cmix(p.sky[1], '#1a1460', out), cmix(p.sky[2], '#5a3aa8', out), cmix(p.sky[3], '#c06ab0', out)], V.top, 1000);
  stars(c, t, { n: 220, a: 0.4 + out * 0.6, y1: 1200, big: 14, seed: 42 });
  if (out > 0) {
    // the river of stars
    c.save();
    c.globalAlpha = out * 0.85;
    c.translate(450, 420);
    c.rotate(-0.5);
    for (let i = 0; i < 90; i++) { const x = (rnd(i) - 0.5) * (V.r - V.l + 700); const y = (rnd(i + 0.4) - 0.5) * 190 * (0.4 + rnd(i + 0.8)); glow(c, x, y, 70 + 80 * rnd(i + 2), ['#7a5ae0', '#d06ac0', '#5a9af0'][i % 3], 0.32); disc(c, x * 0.98, y * 1.2, 1.5 + 2 * rnd(i + 5), '#ffffff'); }
    c.restore();
    for (const [x, y, r, C] of [[720, 250, 46, ['#ffd9a0', '#d9668a']], [170, 560, 30, ['#9ff0e0', '#3a8ac0']]]) { const q = E.back(clamp(out * 1.4 - 0.2)); disc(c, x, y, r * q, lg(c, x - r, y - r, x + r, y + r, C)); if (r > 40) ring(c, x, y, r * 1.6 * q, 7, '#ffe6c0', 0.8, 0.28); }
  }
  const s = mix(1, 0.2, out);
  sunDisc(c, 450, mix(700, 1010, out), mix(110, 40, out), p.sun, 1 - out);
  if (out < 1 || true) group(c, { x: 450, y: mix(960, 950 + deep * 30, out), s }, (g) => {
    g.translate(-450, -960);
    const M = shade('lime', p, 0.35);
    if (s < 0.9) { g.beginPath(); g.ellipse(450, 1300, 2600, 420, 0, Math.PI, TAU); g.fillStyle = '#4f2270'; g.fill(); }
    const pride = k(1, 0.4, 5, E.back);
    colonnade(g, [60, 190, 320, 580, 710, 840], 900, 60, 560 + 60 * pride, M, { beam: 1 });
    for (let i = 0; i < 7; i++) rr(g, 40 + i * 24, 1010 - i * 22, 820 - i * 48, 24, 3, cmix(M.r, M.b, 0.1 + i * 0.09));
    // an empty seat, tall and golden
    rr(g, 390, 640 - 60 * pride, 120, 230 + 60 * pride, [60, 60, 6, 6], lg(g, 390, 0, 510, 0, ['#ffe08a', '#c8743a']));
    rr(g, 404, 660 - 60 * pride, 92, 180 + 60 * pride, [46, 46, 4, 4], '#8a2a5a');
    rr(g, 376, 820, 148, 40, 8, lg(g, 376, 0, 524, 0, ['#ffe9a8', '#b8643a']));
    for (const x of [250, 650]) brazier(g, x, 870, 1.1, t + x, 1);
  });
  if (s >= 0.4) front(c, t, p, { y: 1010 + out * 300, amp: 6, seed: 3, kind: 'flat' });
}
/** One pillar, as tall as the picture or taller. */
const shaftOf = (c, x, w, top, y, [a, b, d]) => {
  rr(c, x - w / 2, top, w, y - top, 6, a);
  rr(c, x + w * 0.12, top, w * 0.38, y - top, 6, b);
  for (const q of [-0.3, -0.12, 0.06]) rr(c, x + w * q, top, w * 0.05, y - top, 4, d);
  rr(c, x - w * 0.68, top - 6, w * 1.36, w * 0.24, 8, a);
  rr(c, x - w * 0.6, top + w * 0.18, w * 1.2, w * 0.12, 6, b);
  rr(c, x - w * 0.7, y - w * 0.22, w * 1.4, w * 0.26, 8, a);
};
// Pillars so tall that no picture holds them, on dunes the color of apricots.
function dunes(c, { t, k }) {
  fill(c, ['#1748c8', '#3f86f0']);
  disc(c, 640, 210, 90, '#ffe27a');
  const r = k(1, 0, 3);
  dune(c, { y: 760, amp: 60, seed: 2, lit: '#ffd9a0', dark: '#f5a968', rim: '#fff0cc', h: 500, dx: t * 4 });
  [[330, 60, 260], [560, 60, 330], [780, 60, 200], [-160, 60, 240], [1060, 60, 260]].forEach(([x, w, y], i) => shaftOf(c, x, w, mix(800, y, r), 850, ['#fff3da', '#e8c9b0', '#dcb8a0']));
  dune(c, { y: 900, amp: 56, seed: 5, lit: '#ffb868', dark: '#e07f4a', rim: '#ffe2a8', h: 500, dx: t * 8 });
  [[120, 150], [690, 170], [-480, 150], [1330, 160]].forEach(([x, w]) => shaftOf(c, x, w, mix(1200, V.top - 80, r), 1130, ['#fffaf0', '#f0cdb4', '#e4bca4']));
  dune(c, { y: 1110, amp: 60, seed: 9, lit: '#f08a4a', dark: '#b84f42', rim: '#ffc888', h: 500, dx: t * 12 });
}
// The whole city from one corner, stacked on its square of rock.
function might(c, { t, k }) {
  fill(c, '#26b8b0');
  pattern.dots(c, '#3cc6bc', 100, 26);
  const P = iso(450, 330 + Math.sin(t * 0.7) * 6, 62);
  isoLand(c, P, 7.2, ['#ffd98a', '#e8884e', '#b85a4a', '#7a3448'], { seed: 7, root: 0.8 });
  const W = ['#fff6e4', '#f0cbb0', '#c98a8a'];
  const R = ['#ff7a5c', '#d64a4a', '#a02f4c'];
  const B = [];
  for (let x = 0; x < 5; x++) for (let y = 0; y < 5; y++) B.push([0.4 + x * 1.35, 0.4 + y * 1.35, 0.6 + 2.2 * rnd(x * 5 + y + 2), (x + y) % 3 === 0 ? R : W, x * 5 + y]);
  B.sort((a, b) => a[0] + a[1] - b[0] - b[1]).forEach(([x, y, h, C, i]) => {
    const pal = i === 12;
    const e = pal ? k(2, 0, 2) * 0.7 + 0.3 : k(0, 0.1 + rnd(i) * 1.4, 1.4, E.back);
    const m = i % 4 === 1 ? k(1, rnd(i) * 1.2, 1.2, E.back) : 0;
    isoHouse(c, P, x, y, 1, 1, (pal ? 3.6 : h) * e, pal ? ['#ffe08a', '#f0a24a', '#c9683f'] : C, { roof: pal ? 'dome' : 'flat', win: 1, lit: k(3) > 0.5 ? '#ff4a3c' : '#ffd873' });
    if (m > 0.02) isoBox(c, P, x + 0.35, y + 0.35, h * e, 0.3, 0.3, 1.6 * m, ['#ffe9a0', '#ffc94a', '#e08a3a']);
  });
  const s = k(3, 0, 1.2);
  if (s > 0) for (let i = 0; i < 9; i++) { const [x, y] = P(7.4, 0.4 + i * 0.8, 0); line(c, [[x, y + 30], [x, y - 90 * s]], 7, '#7a1f3a'); poly(c, [[x - 12, y - 90 * s], [x, y - 128 * s], [x + 12, y - 90 * s]], '#ffffff'); }
}
// Ground cracked like old pottery, from straight above. A few drops, a few shoots; then the drops stop.
function drought(c, { t, k }) {
  const g = k(2, 0, 2.4);
  const dry = k(3, 0, 2.4);
  fill(c, '#3a2a5e');
  cracked(c, 190, ['#d9cfe4', '#cabfd8', '#e6deee', '#bfb2ce'], { gap: 9, seed: 4 });
  for (let i = 0; i < 26; i++) {
    const x = V.l + rnd(i * 3 + 1) * (V.r - V.l);
    const y = rnd(i * 5 + 2) * 1100;
    const w = k(1, rnd(i) * 1.6, 0.9, E.back);
    const q = (t * 0.7 + rnd(i)) % 1;
    disc(c, x, y, 34 * w * (1 - dry * 0.9), 'rgba(70,60,130,.35)');
    ring(c, x, y, 60 * q * w, 6, '#7fe2f8', (1 - q) * w * (1 - dry));
    disc(c, x, y, 13 * w * (1 - dry), '#3fc4ee');
    if (i % 3 === 0) for (const a of [-2.2, -1.57, -0.9]) leafShape(c, x + 40, y + 20, 56 * g * (1 - dry * 0.55), 15 * g, a, cmix('#4fc46a', '#c98a4a', dry), cmix('#1f8a4a', '#8a4a34', dry));
  }
}
// A hundred tangled ways, and one straight line through all of them.
function warning(c, { t, k }) {
  fill(c, '#e83e6f');
  const C = ['#c92e66', '#ff6d8f', '#a01f5a'];
  for (let i = 0; i < 9; i++) {
    const x = V.l + ((i + 0.5) / 9) * (V.r - V.l);
    const L = [];
    for (let j = 0; j <= 9; j++) L.push([x + Math.sin(j * 1.9 + i * 2.4) * (150 + 60 * (i % 3)), V.top - 40 + j * 240]);
    line(c, curve(L, 14), 46, C[i % 3]);
  }
  for (const [x, y] of [[170, 260], [740, 330], [230, 800], [700, 900]]) idol(c, x, y + 90, 90, 170, MAT.dark);
  const s = k(2, 0, 2.6);
  if (s > 0) {
    const e = [mix(V.l - 60, V.r + 60, s), mix(1240, -80, s)];
    line(c, [[V.l - 60, 1240], e], 96, 'rgba(90,10,60,.35)');
    line(c, [[V.l - 60, 1230], [e[0], e[1] - 10]], 82, '#fffaf0');
    line(c, [[V.l - 60, 1230], [e[0], e[1] - 10]], 8, '#ffd23f');
  }
}
// A cloud like a wall of slate scales sinks over the last strip of yellow sky.
function cloudScene(c, { t, k }) {
  const d = k(0, 0, 3) * 0.7 + 0.3 * k(4, 0, 3);
  fill(c, '#ffc83a');
  const y = mix(120, 770, d);
  for (let i = 0; i < 9; i++) {
    const x = V.l + ((i + 0.5) / 9) * (V.r - V.l);
    const h = [130, 190, 150, 210, 120, 180, 140, 200, 150][i];
    house(c, x, 960, 92, h, MAT.red, { roof: i % 3 ? 'flat' : 'cren', win: 2, seed: i });
  }
  band(c, 950, V.bot + 20, '#c2502f');
  for (let i = 0; i < 6; i++) jar(c, 90 + i * 145, 1090 + (i % 2) * 40, 1.25 * k(1, 0.2 + i * 0.15, 0.7, E.back), i % 2 ? ['#ffe08a', '#d98a3a'] : ['#7fe0e0', '#2f8aa8']);
  inside(c, (g) => { g.rect(V.l - 20, V.top - 20, V.r - V.l + 40, y - V.top); for (let x = V.l - 60; x < V.r + 90; x += 90) { g.moveTo(x + 45, y); g.arc(x, y + 14, 45, 0, TAU); } }, () => pattern.scales(c, ['#2c3654', '#3b4870', '#4d5c8a', '#61719f'], 128, V.top - 40 + ((t * 5) % 54), y + 80, t * 14));
}
// Seven nights and eight days as stripes, and one wind that blows through them all.
function windScene(c, { t, k }) {
  const n = 15;
  const w = (V.r - V.l) / n;
  for (let i = 0; i < n; i++) {
    const on = k(2, i * 0.22, 0.6) * 0.75 + 0.25;
    c.fillStyle = cmix('#7b8fa8', i % 2 ? '#1d2a6b' : '#ffd257', on);
    c.fillRect(V.l + i * w, V.top - 20, w + 1, V.bot - V.top + 40);
    if (i % 2) disc(c, V.l + (i + 0.5) * w, 90, w * 0.26 * on, '#dfe6ff');
    else disc(c, V.l + (i + 0.5) * w, 90, w * 0.32 * on, '#ff8f3a');
  }
  const b = k(1, 0, 2);
  for (let i = 0; i < 9; i++) {
    const x = ((i * 157 + t * 260) % (V.r - V.l + 400)) + V.l - 200;
    const y = 250 + ((i * 211) % 720);
    group(c, { x, y, r: t * (0.8 + rnd(i)) + i, a: b }, () => { rr(c, -80, -24, 160, 48, 8, '#fff4e0'); rr(c, -80, 4, 160, 20, 8, '#e0b8a8'); rr(c, -92, -32, 22, 64, 6, '#fff4e0'); });
  }
  for (let j = 0; j < 10; j++) {
    const y = 190 + j * 92;
    const P = [];
    for (let i = 0; i <= 26; i++) { const x = V.l - 60 + ((V.r - V.l + 120) * i) / 26; P.push([x, y + Math.sin(x / 130 + j * 1.3 - t * 3) * 36 + Math.sin(x / 57 - t * 4) * 9]); }
    line(c, P, 34 - (j % 3) * 9, ['#ffffff', '#bfe9ef', '#e3f6f4'][j % 3], 0.35 + 0.55 * k(0, j * 0.1));
  }
}
// Hollow trunks from straight above, thrown down every way like spilled reeds.
function trunks(c, { t, k }) {
  fill(c, '#f7b8a6');
  pattern.waves(c, ['#f7b8a6', '#f4ab99'], { h: 50, amp: 12, len: 110 });
  // the dwellings are there; that is all
  const e0 = 1 - k(1, 0, 1.6);
  if (e0 > 0) { c.save(); c.globalAlpha *= e0; for (let i = 0; i < 14; i++) above.house(c, 90 + (i % 4) * 240, 120 + Math.floor(i / 4) * 280 + (i % 2) * 70, 150, 130, (rnd(i) - 0.5) * 0.5, ['#e08a7a', '#b8584f', '#5a1f34']); c.restore(); }
  const L = [[150, 180, 0.4], [520, 120, -0.5], [790, 330, 1.2], [330, 420, -0.15], [90, 640, 1.3], [600, 600, 0.35], [820, 760, -0.4], [330, 820, 0.7], [620, 980, -0.2], [120, 1040, -0.6], [860, 1130, 0.9], [420, 1210, 0.2], [-260, 300, 0.5], [-420, 760, -0.3], [-200, 1000, 0.9], [1160, 240, -0.4], [1240, 700, 0.6], [1090, 1000, 0.1]];
  L.forEach(([x, y, r], i) => {
    const e = k(1, rnd(i) * 1.6, 1, E.back);
    if (e <= 0.01) { oval(c, x, y, 90, 26, 'rgba(120,40,60,.12)', r); return; }
    group(c, { x, y, r: r + (1 - e) * 1.2, a: e }, () => {
      rr(c, -170 + 14, -44 + 20, 340, 88, 40, 'rgba(120,30,60,.25)');
      rr(c, -170, -44, 330, 88, 14, ['#8a4a3c', '#a05a42', '#7a3f3a'][i % 3]);
      for (let j = 0; j < 7; j++) { rr(c, -150 + j * 44, -44, 12, 88, 6, 'rgba(255,210,160,.28)'); rr(c, -138 + j * 44, -44, 7, 88, 4, 'rgba(50,10,40,.25)'); }
      oval(c, 160, 0, 26, 44, '#e8b07a');
      oval(c, 162, 0, 18, 34, '#2c1430');
    });
  });
}
// Lying under the palms, looking up: green all round, and in the middle clean sky and a little soft rain.
function saved(c, { t, k }) {
  const g = k(0, 0, 2.6);
  fill(c, '#8fe8ff');
  disc(c, 450, 520, 330, '#b8f2ff');
  bars(c, 450 + Math.sin(t * 0.2) * 40, 500, 0.8, '#ffffff');
  for (let i = 0; i < 16; i++) { const q = (t * 0.25 + rnd(i)) % 1; const a = rnd(i * 3) * TAU; drop(c, 450 + Math.cos(a) * 480 * q, 520 + Math.sin(a) * 480 * q, 4 + 14 * q, rgba('#3fa8f0', 0.9 * k(1))); }
  [['#0e7a55', 1200, 13, 0.1, 560], ['#17a066', 1140, 13, 0.34, 500], ['#4cc76a', 1080, 11, 0.02, 430]].forEach(([col, R, n, o, r0], j) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + o + Math.sin(t * 0.5 + i + j) * 0.02;
      const l = (R - r0) * mix(0.7, 1.25, g);
      const x = 450 + Math.cos(a) * R;
      const y = 520 + Math.sin(a) * R;
      leafShape(c, x, y, l, 86, a + Math.PI, col, j === 2 ? '#b8f07a' : dk(col, 0.3));
    }
  });
}
export default {
  dunes,
  might,
  brother,
  strength,
  drought,
  warning,
  cloud: cloudScene,
  wind: windScene,
  trunks,
  saved,
};
