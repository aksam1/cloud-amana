// Chapter 4: ʿAd and Hud. Sand, lofty pillars, and the wind.
import { band, clamp, cloud, clouds, cmix, disc, dune, dust, E, glow, group, hill, LEAF, lg, line, lmix, mesa, mix, motes, oval, poly, rain, rgba, ring, rnd, rr, sky, stars, TAU, tiles, tree, V, vg, wind } from '../kit.js';
import { arch, banner, brazier, cliff, colonnade, column, jar, lantern, log, MAT, moon, P, pmany, pmix, shade, steps, sunDisc, tent, tower, town, ziggurat } from '../things.js';
import { back, bloom, cracks, curve, front, grove, reeds, tuft } from '../lands.js';
import { falls } from '../worlds.js';

/** Iram: rows of columns above its walls. */
const iram = (c, t, y, { s = 1, k = 1, p = P.sand, seed = 3, lit = 0, wind: w = 0, hang = 1 } = {}) => {
  const M = shade('lime', p, 0.4);
  tiles(1100).forEach((o) => {
    for (let i = 0; i < 11; i++) {
      const h = (300 + 210 * rnd(seed + i)) * s;
      column(c, o + 450 + (i - 5) * 94 * s, y - 30 * s, (30 + 8 * (i % 3)) * s, h, M, { top: clamp(k * 1.8 - Math.abs(i - 5) * 0.13) });
    }
    if (hang) for (let i = 0; i < 5; i++) {
      const x = o + 450 + (i * 2 - 4.4) * 94 * s;
      const l = 120 * s;
      poly(c, [[x, y - 250 * s], [x + 50 * s, y - 250 * s], [x + (46 + w * 90) * s, y - 250 * s + l * (1 - w * 0.5) + 6 * Math.sin(t * (2 + w * 9) + i)], [x + (24 + w * 90) * s, y - 250 * s + l * (1.2 - w * 0.6)], [x + (4 + w * 90) * s, y - 250 * s + l * (1 - w * 0.5)]], ['#e8506a', '#7a4fc8', '#2f9fb0'][i % 3]);
    }
  });
  town(c, { y, style: 'stone', seed: seed + 57, s: 0.95 * s, p, lit });
};
const dunesAt = (c, t, p, { move = 0, y = 760, sun = [230, 300, 62], seed = 2, sky2 = 1 } = {}) => {
  if (sky2) { sky(c, p.sky, V.top, y); if (p.star > 0.05) stars(c, t, { a: p.star, y1: y - 100 }); if (sun) sunDisc(c, sun[0], sun[1], sun[2], p.sun, sun[3] ?? 1); clouds(c, t, p.cloud, { n: 2, y0: 200, y1: 330, s: 0.7 }); }
  dune(c, { y, amp: 44, seed, lit: p.far[0], dark: p.far[1], rim: p.rim, dx: move * 60, step: 380 });
};

function dunes(c, { t, k }) {
  const near = k(1, 0, 7, E.io) * 0.55 + k(2, 0, 7, E.io) * 0.45;
  const p = pmix('dawn', 'sand', k(0, 0, 6) * 0.5 + k(1, 0, 6) * 0.5);
  dunesAt(c, t, p, { move: t * 0.3 });
  const rise = k(1, 1, 6, E.io);
  group(c, { x: 450, y: 800, s: mix(0.42, 0.98, near), oy: 0 }, (g) => { g.translate(-450, -800); g.translate(0, (1 - rise) * 420); iram(g, t, 830, { p }); });
  dune(c, { y: 860 + near * 30, amp: 62, seed: 5, lit: p.mid[0], dark: p.mid[1], rim: p.rim, dx: t * 6 + near * 160, step: 460 });
  dune(c, { y: 990 + near * 60, amp: 86, seed: 8, lit: p.near[0], dark: p.near[1], rim: p.rim, dx: t * 11 + near * 380, step: 640 });
  dust(c, t, { a: 0.6, y0: 740, y1: 1050 });
}

// A tower on every height, a palace, and spears beyond the crest
function might(c, { t, k }) {
  const T2 = k(1, 0.2, 5, E.lin);
  const pal = k(2, 0.2, 5, E.io);
  const army = k(3, 0, 5, E.io);
  const p = pmix('sand', 'gold', k(3, 0, 5));
  dunesAt(c, t, p, { y: 640, sun: [680, 300, 60], seed: 4 });
  const L = [[90, 640, 0.6], [260, 610, 0.5], [440, 630, 0.56], [620, 606, 0.5], [800, 640, 0.62], [170, 720, 0.8], [720, 724, 0.85]];
  hill(c, { y: 690, amp: 36, seed: 3, top: p.mid[0], bot: p.mid[1], rim: p.rim });
  L.forEach(([x, y, s], i) => tower(c, x, y + 60, 74 * s, 300 * s, shade('red', p, 0.3), E.back(clamp(T2 * 4 - i * 0.42))) || oval(c, x, y + 64, 74 * s, 16 * s, p.mid[0]));
  // the palace
  group(c, { y: (1 - pal) * 260, a: clamp(pal * 2) }, (g) => {
    rr(g, 200, 640, 500, 260, 6, vg(g, 640, 900, ['#ffe6c0', '#d98a7a']));
    ziggurat(g, 450, 660, 420, 170, shade('lime', p, 0.2), { n: 3 });
    colonnade(g, [230, 310, 390, 510, 590, 670], 892, 38, 200, shade('lime', p, 0.15), { beam: 1 });
    arch(g, 450, 892, 86, 150, '#5a2048');
  });
  const y = 900;
  dune(c, { y, amp: 40, seed: 12, lit: p.near[0], dark: p.near[1], rim: p.rim, step: 700 });
  if (army > 0) {
    c.save();
    c.beginPath();
    c.rect(V.l - 20, 0, V.r - V.l + 40, 1010);
    c.clip();
    for (let r = 0; r < 3; r++) for (let i = -3; i < 34; i++) {
      const x = V.l + ((((i * 46 + r * 17 + t * 34) % (V.r - V.l + 160)) + V.r - V.l + 160) % (V.r - V.l + 160)) - 80;
      banner(c, x, 1030 + r * 12 + (1 - army) * 200 + 5 * Math.abs(Math.sin(t * 5 + i)), 130 + 34 * rnd(i + r), i % 5 === 0 ? ['#e8506a', '#7a4fc8', '#ffb03a'][r] : null, t);
    }
    c.restore();
    dust(c, t, { a: army, n: 70, y0: 900, y1: 1040, v: 240, r: 9 });
  }
  dune(c, { y: 1020, amp: 30, seed: 15, lit: cmix(p.near[0], p.near[1], 0.4), dark: '#3a1448', rim: p.rim, step: 800 });
}

// A long avenue; every track runs one way but one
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

// The rain stops; the sky stays empty
function drought(c, { t, k }) {
  const dry = 0.86 * (1 - k(4, 1, 9, E.io) * 0.7);
  const offer = k(4, 0.6, 7, E.io);
  const p = pmix('green', 'sand', clamp(dry * 1.3));
  back(c, t, p, { seed: 43, y: 700, peaks: 0.5, pk: 'mesa', cl: dry < 0.9 ? 2 : 0, sun: [450, 290 - dry * 30, 54 + dry * 26] });
  glow(c, 450, 270, 620, '#ffe0a0', dry * 0.6);
  iram(c, t, 760, { s: 0.5, p, hang: 0 });
  hill(c, { y: 790, amp: 18, seed: 6, top: p.near[0], bot: p.near[1], rim: p.rim });
  // a low river, and what they were promised if they turned back
  const w = 1 - dry * 0.97;
  poly(c, [[430, 795], [500, 795], [1130, V.bot + 20], [-280, V.bot + 20]], vg(c, 795, 1230, ['#c98a6a', '#6a2f5a']));
  if (w > 0.04) poly(c, [[465 - 30 * w, 797], [465 + 32 * w, 797], [430 + 640 * w, V.bot + 20], [430 - 640 * w, V.bot + 20]], vg(c, 797, 1230, ['#d6fff6', '#4fc0d8', '#2a7ab8']));
  cracks(c, 440, 1010, 420, dry, '#5a1f48', 5, 0.4);
  cracks(c, 470, 880, 200, clamp(dry * 1.4 - 0.2), '#5a1f48', 9, 0.3);
  const C = lmix(LEAF.green, LEAF.dry, dry);
  [['palm', 120, 860, 0.7], ['palm', 230, 950, 0.95], ['palm', 800, 880, 0.75], ['wide', 700, 950, 0.6]].forEach(([kd, x, y, s]) => tree(c, dry > 0.9 && kd === 'wide' ? 'bare' : kd, x, y, s, C, t));
  for (const [x, y, r] of [[330, 1000, 1.3], [610, 1024, 0.1]]) if (r) jar(c, x, y, 0.7);
  // what they are offered, if they turn back: showers on the far hills
  if (offer > 0) { for (const [x, y] of [[180, 420], [330, 380], [700, 400], [840, 440]]) cloud(c, x, y - 40 * (1 - offer), 0.9, '#ffffff', '#9fc0e8', '#ffffff', x, offer); rain(c, t, { a: offer * 0.75, n: 70, y0: 430, y1: 760, slant: 0.1, v: 700 }); for (let i = 0; i < 16; i++) tuft(c, t, V.l + ((i + 0.5) * (V.r - V.l)) / 16, 806 + (i % 3) * 10, 0.6 * E.back(clamp(offer * 2 - rnd(i))), i % 2 ? '#8fe07a' : '#3fae78', 4); }
}

// Scorn goes round like a storm of sand; the ground in the middle stays still
function warning(c, { t, k }) {
  const spin = k(0, 0, 6) * 0.4 + k(1, 0, 4) * 0.6;
  const calm = k(2, 0, 4, E.io);
  const leave = k(3, 0, 3, E.io);
  const p = pmix('gold', 'dusk', k(0, 0, 8) * 0.4 + calm * 0.4);
  if (leave < 1) {
    back(c, t, p, { seed: 44, y: 700, peaks: 0, cl: 2, sun: [200, 330, 54] });
    iram(c, t, 770, { s: 0.72, p, wind: spin * 0.4 });
    band(c, 764, V.bot + 20, vg(c, 764, 1250, [p.near[0], p.near[1]]));
    oval(c, 450, 930, 240, 58, rgba('#ffe6b8', 0.3 + 0.4 * calm));
    oval(c, 450, 930, 180, 42, rgba('#fff2d0', 0.4 + 0.4 * calm));
    glow(c, 450, 920, 280, '#fff0c0', 0.25 + 0.45 * calm, 0.4);
    for (let i = 0; i < 90; i++) {
      const a = t * (1.1 + 0.6 * rnd(i)) + rnd(i + 0.3) * TAU;
      const lift = rnd(i + 0.6);
      const R = 290 + lift * 170;
      const x = 450 + Math.cos(a) * R;
      const y = 930 - lift * 420 + Math.sin(a) * R * 0.24;
      c.save();
      c.globalAlpha = spin * (0.35 + 0.5 * rnd(i + 0.9)) * (1 - leave);
      c.lineWidth = 5 + 12 * rnd(i + 2);
      c.lineCap = 'round';
      c.strokeStyle = ['#ff9a6a', '#d8486a', '#ffcf8a'][i % 3];
      c.beginPath();
      c.ellipse(450, 930 - lift * 420, R, R * 0.24, 0, a - 0.34, a);
      c.stroke();
      c.restore();
      if (!i) disc(c, x, y, 1, '#ffffff');
    }
  }
  if (leave > 0) group(c, { a: E.soft(leave) }, (g) => {
    const q = P.night;
    dunesAt(g, t, q, { y: 700, sun: null, seed: 9 });
    moon(g, 230, 260, 52, 0.6);
    iram(g, t, 730, { s: 0.34, p: q, lit: 1, hang: 0 });
    dune(g, { y: 780, amp: 40, seed: 4, lit: q.mid[0], dark: q.mid[1], rim: q.rim });
    dune(g, { y: 930, amp: 60, seed: 7, lit: q.near[0], dark: q.near[1], rim: q.rim, step: 620 });
    const W = curve([[470, 760], [560, 820], [430, 880], [560, 960], [820, 1080], [980, 1160]]);
    const go = k(3, 1.6, 11, E.lin);
    for (const d of [0, 1, 2]) steps(g, W.map(([x, y], i) => [x + d * 26 * (0.4 + i / W.length), y + d * 8]), clamp(go * 1.2 - d * 0.1), { n: 34, s0: 0.35, s1: 1.2, col: '#c9d4ff', a: 0.8 });
    const i = Math.min(W.length - 1, Math.floor(go * (W.length - 1)));
    lantern(g, W[i][0], W[i][1] - 30, mix(0.35, 1.1, go), t, 1, 0);
  });
}

// A dark cloud over the valleys
function cloudScene(c, { t, k }) {
  const come = k(0, 0.4, 7, E.io) * 0.35 + k(1, 0, 7, E.io) * 0.25 + k(2, 0, 6) * 0.15 + k(3, 0, 6) * 0.1 + k(4, 0, 9) * 0.15;
  const gust = k(3, 0, 2, E.io);
  const p = pmix('sand', 'storm', clamp(come * 1.05 - 0.1));
  sky(c, p.sky, V.top, 760);
  sunDisc(c, 210, 270, 52, p.sun, 1 - come * 1.2);
  // the bank of cloud, row on row
  for (let r = 4; r >= 0; r--) for (let i = 0; i < 8; i++) {
    const q = clamp(come * 1.7 - r * 0.16);
    const x = V.r + 260 - q * (V.r - V.l + 420) * (1 - i / 9) + Math.sin(t * 0.5 + i) * 14;
    if (q > 0) cloud(c, x, 640 - r * 116 + (i % 2) * 40 - q * 20, 1.5 + r * 0.16, '#5f5a8c', '#231f4a', '#9a94c4', r * 5 + i, clamp(q * 3), i % 2 ? 1 : -1);
  }
  iram(c, t, 860, { s: 0.86, p, wind: gust * 0.8 });
  band(c, 854, V.bot + 20, vg(c, 854, 1250, [p.near[0], p.near[1]]));
  // bowls and jars set out for a rain that is not in it
  const out = k(1, 0.6, 3, E.back);
  [[90, 960, 0.9], [230, 990, 1], [380, 970, 0.8], [560, 990, 1], [700, 966, 0.8], [830, 990, 1]].forEach(([x, y, s], i) => { const q = clamp(out * 1.5 - i * 0.08); if (q > 0) group(c, { x, y, s: q, r: gust * (i % 2 ? 0.5 : -0.3) }, (g) => jar(g, 0, 0, s, [['#5fb8c8', '#2a5a94'], ['#ff9a7a', '#a8406a']][i % 2])); });
  wind(c, t, { a: gust, n: 20, y0: 460, y1: 1020, col: '#d8d0f0', v: -900 });
  dust(c, t, { a: gust, n: 60, y0: 800, y1: 1040, v: -420, col: '#d8c0d0' });
}

// Seven nights and eight days
function windScene(c, { t, k }) {
  const blow = k(0, 0, 3, E.io);
  const dark = k(1, 0.5, 6, E.lin);
  const run = k(2, 0.4, 13, E.lin) * 0.94 + k(3, 0, 3) * 0.06;
  const fall = k(2, 1, 13, E.lin);
  const ph = run * 15;
  const p = pmix('ash', 'storm', run > 0 && run < 1 ? 0.35 + 0.5 * (0.5 - 0.5 * Math.cos(ph * Math.PI)) : 0.45);
  sky(c, p.sky, V.top, 900);
  clouds(c, t * 30, p.cloud, { n: 7, y0: 120, y1: 420, s: 1.4, seed: 6 });
  group(c, { x: 450, y: 900, r: 0 }, (g) => {
    g.translate(-450, -900);
    const M = shade('lime', p, 0.4);
    tiles(1000).forEach((o) => { for (let i = 0; i < 9; i++) { const f = E.in(clamp(fall * 3.2 - rnd(i + 2) * 2.2)); group(g, { x: o + 60 + i * 98, y: 880, r: f * 1.5 }, (q) => column(q, 0, 0, 40, 360 + 160 * rnd(i), M, { broken: f > 0 })); } });
    town(g, { y: 900 + fall * 90, style: 'stone', seed: 60, s: 0.9, p, lit: 1 - dark });
  });
  // walls of sand
  for (let r = 0; r < 4; r++) {
    const y = mix(1250, [560, 690, 820, 940][r], blow) + 14 * Math.sin(t * 2 + r);
    hill(c, { y: y + fall * -20, amp: 60, seed: r * 3 + 1, f: 1.6, top: rgba(['#e8c0a0', '#d9a088', '#b87a78', '#7a4a68'][r], 0.62 + r * 0.1), bot: rgba(['#b88a88', '#9a6878', '#6a3f66', '#3a1f4a'][r], 0.7 + r * 0.08), rim: null, dx: -t * (260 + r * 120), h: 500 });
  }
  wind(c, t, { a: blow, n: 34, y0: 180, y1: 1020, col: '#fff0e0', v: 1300, w: 6 });
  dust(c, t, { a: blow, n: 90, y0: 300, y1: 1040, v: 1100, col: '#ffe6cc', r: 6 });
  // the count: eight days and seven nights
  const show = k(2, 0, 1.4);
  for (let i = 0; i < 15; i++) {
    const a = Math.PI * (1.08 + (0.84 * i) / 14);
    const x = 450 + Math.cos(a) * 400;
    const y = 560 + Math.sin(a) * 400;
    const on = clamp(ph - i + 0.4);
    c.save();
    c.globalAlpha = show * mix(0.35, 1, on);
    if (i % 2) moon(c, x, y, 21, 0.6, 1); else { if (on > 0) glow(c, x, y, 70, '#ffd98a', on); disc(c, x, y, 22, on > 0.5 ? '#ffe38f' : '#d8c8d8'); disc(c, x, y, 14, on > 0.5 ? '#fff6d0' : '#eadfe8'); }
    c.restore();
  }
}

// What was left
function trunks(c, { t, k }) {
  const day = k(0, 0, 8);
  const pan = k(1, 0, 8, E.io) * 0.5 + k(2, 0, 10, E.io) * 0.5;
  const p = pmix('ash', 'dawn', day * 0.8);
  sky(c, p.sky, V.top, 700);
  sunDisc(c, 660, 560 - day * 90, 60, p.sun);
  clouds(c, t, p.cloud, { n: 2, y0: 220, y1: 380, s: 0.7 });
  dune(c, { y: 700, amp: 34, seed: 5, lit: p.far[0], dark: p.far[1], rim: p.rim, dx: pan * 40 });
  const M = shade('lime', p, 0.3);
  tiles().forEach((o) => [[140, 760, 26, 60], [330, 744, 22, 44], [560, 750, 26, 86], [800, 766, 30, 50]].forEach(([x, y, w, h]) => column(c, o + x - pan * 40, y, w, h, M, { broken: 1 })));
  dune(c, { y: 790, amp: 40, seed: 8, lit: p.mid[0], dark: p.mid[1], rim: p.rim, dx: pan * 90, step: 520 });
  [[250, 850, 40, 130], [660, 862, 46, 100]].forEach(([x, y, w, h]) => column(c, x - pan * 60, y, w, h, M, { broken: 1 }));
  dune(c, { y: 880, amp: 22, seed: 3, lit: p.near[0], dark: p.near[1], rim: p.rim, dx: pan * 140, step: 700 });
  const C = [cmix('#e0a06a', p.near[0], 0.2), cmix('#6a3050', p.near[1], 0.2)];
  tiles().forEach((o) => [[170, 930, 270, 27, -0.05], [520, 960, 320, 31, 0.07], [800, 925, 230, 24, -0.1], [330, 1024, 300, 33, 0.03], [700, 1050, 280, 34, -0.04]].forEach(([x, y, L, r, a]) => { oval(c, o + x - pan * 70, y + r, L * 0.56, 14, rgba(p.near[1], 0.5)); log(c, o + x - pan * 70, y, L, r, a, C); }));
  wind(c, t, { a: 0.25, n: 6, y0: 760, y1: 980, col: p.rim, v: 160 });
}

// A green valley the storm never touched
function saved(c, { t, k }) {
  const near = k(1, 0, 8, E.io);
  const pass = k(3, 0, 7, E.lin);
  const red = k(4, 0, 5, E.io);
  if (red < 1) {
    const p = pass > 0 ? pmany([['green', 0], ['gold', 0.3], ['night', 0.55], ['dawn', 0.8], ['green', 1]], pass) : P.green;
    sky(c, p.sky, V.top, 700);
    stars(c, t, { a: p.star, y1: 600 });
    sunDisc(c, 450, 300, 52, p.sun, 1 - p.star);
    clouds(c, t + pass * 60, p.cloud, { n: 3, y0: 160, y1: 280, s: 0.7 });
    const M = shade('red', p, 0.35);
    cliff(c, 270, 640, 520, 900, { ...M, a: cmix(M.a, p.far[0], 0.5), b: cmix(M.b, p.far[1], 0.5) }, 4);
    falls(c, 455, 560, 34, 310, t);
    cliff(c, V.l - 40, 290, 330, 1000, M, 2);
    cliff(c, 620, V.r + 40, 380, 1000, M, 8);
    const g = front(c, t, p, { y: 870, amp: 20, seed: 5 });
    grove(c, t, g, p.leaf, [['palm', 80, 0.9], ['round', 190, 0.6], ['palm', 700, 0.76], ['wide', 830, 0.8]]);
    // the spring
    const s = 1 + near * 0.12;
    oval(c, 450, 990, 290 * s, 74 * s, p.rim);
    oval(c, 450, 992, 276 * s, 66 * s, lg(c, 0, 930, 0, 1060, p.water));
    for (let i = 0; i < 4; i++) { const q = (t * 0.2 + i / 4) % 1; ring(c, 450, 988, 40 + 200 * q, 5 * (1 - q) + 1, '#ffffff', 1 - q, 0.24); }
    for (const x of [170, 730]) reeds(c, t, x, 1010, 0.6);
    tent(c, 175, 905, 0.7 * near, { lit: 0.4 });
    tent(c, 735, 915, 0.78 * near, { col: ['#3f8a9a', '#1f4a78', '#9fe0d8'], lit: 0.4 });
    bloom(c, t, () => 1010, { n: 16, d: 70, s: 0.5, seed: 6 });
    motes(c, t, { n: 24, a: 0.8, y0: 400, y1: 1000 });
  }
  if (red > 0) group(c, { a: E.soft(red) }, (g) => {
    const p = P.dawn;
    sky(g, p.sky, V.top, 800);
    sunDisc(g, 450, 620 - 60 * k(4, 2, 8), 64, p.sun);
    clouds(g, t, p.cloud, { n: 3, y0: 200, y1: 340, s: 0.8 });
    mesa(g, 450, 850, 420, 190, { lit: '#e88a7a', dark: '#a04a7a', rim: '#ffd8b0' });
    cliff(g, V.l - 40, 300, 330, 1000, MAT.red, 3);
    cliff(g, 610, V.r + 40, 290, 1000, MAT.red, 6);
    front(g, t, P.sand, { y: 880, amp: 18, seed: 2, kind: 'dune' });
    steps(g, curve([[480, 1230], [380, 1100], [480, 980], [450, 890]]), k(4, 2, 8, E.lin), { n: 18, s0: 1.3, s1: 0.35 });
  });
}

export default { dunes, might, brother, strength, drought, warning, cloud: cloudScene, wind: windScene, trunks, saved };
