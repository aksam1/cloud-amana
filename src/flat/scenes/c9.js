// Chapter 9: Yaqub and Yusuf. A dream, a well, a shirt, seven ears of grain.
import { band, clamp, cloud, cmix, disc, dk, E, glow, group, hill, LEAF, leaf, lg, line, lmix, lt, mix, motes, oval, poly, rgba, ridgeY, ring, rnd, rr, sky, sparkle, stars, TAU, tiles, tree, V, vg, water } from '../kit.js';
import { arch, archPath, balance, basket, boat, colonnade, column, cup, field, house, jar, lamp, MAT, moon, P, pmany, pmix, road, rock, room, sack, scroll, shade, shaft, shirt, steps, sunDisc, tent, well, wheat } from '../things.js';
import { back, bloom, cracks, curve, front, nile, stall, tuft } from '../lands.js';

const hillsOf = (c, t, p, { seed = 91, sun = [690, 290, 54], y = 660, moonAt = null } = {}) => {
  back(c, t, p, { seed, y, peaks: 0.6, sun, moonAt, cl: 2, cy: [160, 300] });
  for (let i = 0; i < 2; i++) hill(c, { y: y + 60 + i * 60, amp: 24, seed: seed + i * 2, top: cmix(p.mid[0], p.near[0], i / 2), bot: cmix(p.mid[1], p.near[1], i / 2), rim: p.rim });
  tiles().forEach((o) => [[60, 0.3], [180, 0.26], [420, 0.28], [600, 0.26], [850, 0.32]].forEach(([x, s], i) => tree(c, 'round', o + x, ridgeY(o + x, y + 60 + (i % 2) * 60, 24, seed + (i % 2) * 2) + 10, s, lmix(LEAF.olive, p.leaf, 0.4), t)));
};

// Twelve lamps before one tent
function household(c, { t, k }) {
  const on = k(0, 0.6, 7, E.lin);
  const two = k(1, 0.4, 5, E.io);
  const deep = k(2, 0, 9);
  const p = pmix('dusk', 'night', deep * 0.8);
  hillsOf(c, t, p, { sun: [680, 560, 58, 1 - deep] });
  front(c, t, p, { y: 840, amp: 10, seed: 5 });
  tent(c, 450, 930, 1.7, { col: ['#a8486a', '#5a2458', '#ffb0a0'], lit: 0.9 });
  tent(c, 110, 900, 0.8, { col: ['#3f8a9a', '#1f4a78', '#9fe0d8'], lit: 0.7 });
  tent(c, 800, 900, 0.8, { col: ['#c8804a', '#7a3a4a', '#ffd6a0'], lit: 0.7 });
  for (let i = 0; i < 12; i++) {
    const q = E.back(clamp(on * 13 - i));
    if (q <= 0) continue;
    const young = i > 9;
    const a = Math.PI * (0.08 + (0.84 * i) / 9);
    const x = young ? 390 + (i - 10) * 110 : 450 + Math.cos(a) * 390;
    const y = young ? 1010 : 980 + Math.sin(a) * 90;
    lamp(c, x, y, (young ? 0.62 + 0.3 * two : 0.56) * q, t + i, young ? 1 : 1 - two * 0.35);
    if (young) glow(c, x + 20, y - 50, 190, '#ffe6a0', 0.6 * two);
  }
}

// Eleven stars, the sun and the moon
function stars11(c, { t, k }) {
  const dream = k(1, 0, 3, E.io);
  const bow = k(2, 0.6, 5, E.io);
  const hush = k(3, 0, 6);
  sky(c, ['#0b0736', cmix('#1c1460', '#3a1a8a', dream), cmix('#33308f', '#8a3fb8', dream), cmix('#5a5ab8', '#ff9ac0', dream)], V.top, 900);
  stars(c, t, { n: 120, a: 0.8, y1: 800, big: 0 });
  const cy = 420;
  for (let i = 0; i < 6; i++) cloud(c, V.l + ((i * 210 + t * 9) % (V.r - V.l + 300)) - 150, 700 + (i % 2) * 50, 1.1, '#b8a4f0', '#6a4fc0', '#ffe6ff', i, dream * 0.8);
  // they stand in an arc, and all lean down together
  for (let i = 0; i < 11; i++) {
    const q = E.back(clamp(k(1, 0.4, 6, E.lin) * 12 - i));
    if (q <= 0) continue;
    const a = Math.PI * (1.06 + (0.88 * i) / 10);
    const R = 400;
    const x = 450 + Math.cos(a) * R;
    const y = cy + 170 + Math.sin(a) * R * 0.95 + bow * 170;
    glow(c, x, y, 90, '#dfe8ff', 0.8 * q);
    group(c, { x, y, r: bow * (450 - x) * 0.0012 }, (g) => sparkle(g, 0, 0, (34 + 4 * Math.sin(t * 2 + i)) * q, '#ffffff'));
    if (bow > 0) line(c, [[x, y - 30 - bow * 90], [x, y - 40]], 3, '#dfe8ff', 0.35 * bow * (1 - hush * 0.6));
  }
  const s = E.back(k(1, 6, 1.6));
  if (s > 0) { sunDisc(c, 320, cy + 40 + bow * 210, 60 * s, '#ffe9a0'); moon(c, 580, cy + 40 + bow * 210, 52 * s, 0.45); }
  hill(c, { y: 850, amp: 22, seed: 4, top: '#2c3184', bot: '#141450', rim: '#8fa0f0' });
  tent(c, 450, 900, 0.9, { col: ['#5a4ab0', '#2a2068', '#b8a8ff'], lit: 1 });
  front(c, t, P.night, { y: 960, amp: 12, seed: 8 });
  // keep it quiet: the light in the tent is lowered
  c.fillStyle = rgba('#0b0736', 0.25 * hush);
  c.fillRect(V.l - 10, V.top - 10, V.r - V.l + 20, V.bot - V.top + 20);
}

// Down in the well, and the lie at nightfall
function wellScene(c, { t, k }) {
  const down = k(0, 3, 5, E.io);
  const word = k(1, 1, 6, E.io);
  const home = k(2, 0, 3, E.io);
  const patience = k(3, 0, 8, E.io);
  if (down < 1) group(c, { x: 450, y: 900, s: 1 + down * 3.4, a: 1 - clamp(down * 2 - 1) }, (g) => {
    g.translate(-450, -900);
    const p = P.day;
    hillsOf(g, t, p, {});
    front(g, t, p, { y: 860, amp: 8, seed: 4 });
    well(g, 450, 980, 1.5, MAT.grey, { frame: 0 });
    for (const [x, s] of [[120, 0.8], [780, 0.86]]) tree(g, 'wide', x, 940, s, p.leaf, t);
    bloom(g, t, () => 960, { n: 12, d: 70, s: 0.42 });
  });
  if (down > 0 && home < 1) group(c, { a: clamp(down * 2 - 1) * (1 - home) }, (g) => {
    // looking up from the bottom: rings of stone, and one round of sky
    band(g, V.top - 20, V.bot + 20, '#140a38');
    for (let i = 9; i >= 0; i--) { const r = 130 + i * i * 9 + i * 30; for (let j = 0; j < 14; j++) { const a = (j / 14) * TAU + (i % 2) * 0.22; g.beginPath(); g.arc(450, 440, r + 46 + i * 4, a, a + TAU / 14 - 0.03); g.arc(450, 440, r, a + TAU / 14 - 0.03, a, true); g.closePath(); g.fillStyle = cmix(cmix('#6a5aa8', '#1a1048', i / 9), '#ffd98a', 0.16 * word * (1 - i / 10) * (0.5 + rnd(i * 14 + j))); g.fill(); } }
    g.save(); g.beginPath(); g.arc(450, 440, 126, 0, TAU); g.clip();
    sky(g, pmix('day', 'night', k(1, 0, 8)).sky, 300, 580); stars(g, t, { n: 160, a: k(1, 2, 6), y0: 300, y1: 580 }); g.restore();
    ring(g, 450, 440, 128, 7, '#cfd8ff', 0.8);
    water(g, t, 940, ['#4a5ac0', '#1c2070', '#0c0a38'], { wave: 3, h: 200, lines: 10 });
    oval(g, 450, 990, 120, 20, rgba('#9fb8ff', 0.4 + 0.2 * Math.sin(t)));
    motes(g, t, { n: 34, a: word, y0: 460, y1: 1000, up: 26, x0: 200, x1: 700, col: '#ffe6a0' });
  });
  if (home > 0) group(c, { a: home }, (g) => {
    room(g, t, { M: shade('mud', P.night, 0.55), y: 910, floor: ['#4a3f8a', '#141040'], dark: 0.4, win: [180, 540, 130, 200, null, (q) => { q.save(); q.beginPath(); archPath(q, 180, 540, 130, 200); q.clip(); sky(q, P.night.sky, 300, 560); stars(q, t, { n: 70, y0: 300, y1: 520 }); q.restore(); }] });
    line(g, [[330, 470], [810, 470]], 9, '#8a5a6a');
    shirt(g, 570, 630, 1.35, { stain: 1 - patience * 0.0, sway: 3 * Math.sin(t) });
    // not one tear in it: that is how he knew
    const L = 0.4 + 0.6 * patience;
    lamp(g, 220, 914, 1.3, t, L);
    glow(g, 570, 640, 380, '#ffd98a', 0.4 * patience);
  });
}

// Drawn up, hidden, sold
function caravan(c, { t, k }) {
  const up = k(0, 3, 7, E.io);
  const hide = k(1, 3, 5, E.io);
  const eg = k(2, 0, 3, E.io);
  const pay = k(2, 3, 5, E.lin);
  const p = pmix('sand', 'gold', k(1, 0, 9));
  if (eg < 1) group(c, { a: 1 - eg }, (g) => {
    back(g, t, p, { seed: 94, y: 720, peaks: 0.5, kind: 'dune', amp: 24, sun: [230, 290, 56] });
    [[120, 790, 0.62], [270, 770, 0.5], [800, 790, 0.6]].forEach(([x, y, s], i) => tent(g, x, y, s, { col: [['#c2386a', '#7a2454', '#ffb0a0'], ['#3f8a9a', '#1f4a78', '#9fe0d8'], ['#c8804a', '#7a3a4a', '#ffd6a0']][i], lit: 0.2 }));
    front(g, t, p, { y: 860, amp: 14, seed: 7, kind: 'dune' });
    well(g, 520, 1010, 1.75, MAT.grey, { bucket: 1 - up * 0.92 });
    if (up > 0.4) glow(g, 520, 760, 230 * up, '#ffe6a0', 0.7 * (up - 0.4) * 1.6 * (1 - hide));
    [[160, 1020, 1], [250, 1040, 0.8], [820, 1020, 1.1]].forEach(([x, y, s]) => sack(g, x, y, s));
    // a cloth drawn over what they found
    if (hide > 0) { g.beginPath(); g.moveTo(300, 1060); g.bezierCurveTo(320, 1060 - 120 * hide, 440, 1060 - 140 * hide, 480, 1060); g.closePath(); g.fillStyle = vg(g, 930, 1060, ['#c2386a', '#6a2050']); g.fill(); for (let i = 0; i < 4; i++) line(g, [[330 + i * 38, 1056], [350 + i * 30, 1060 - 90 * hide]], 5, '#ff9ab0', 0.4 * hide); }
    steps(g, curve([[980, 860], [860, 900], [700, 960], [600, 1010]]), k(0, 0.3, 4, E.lin), { n: 14, s0: 0.4, s1: 1 });
  });
  if (eg > 0) group(c, { a: eg }, (g) => {
    const q = P.gold;
    nile(g, t, q, { y: 640, near: 0 });
    // a market cloth, and a few thin coins
    band(g, 860, V.bot + 20, vg(g, 860, 1240, [q.near[0], q.near[1]]));
    [[110, 880, 1, '#ff7a6b'], [790, 880, 1, '#4fb8c8']].forEach(([x, y, s, col]) => stall(g, x, y, s, [col, '#fff0d8'], t));
    poly(g, [[250, 940], [650, 940], [730, 1070], [170, 1070]], '#2f8fa0');
    poly(g, [[272, 950], [630, 950], [700, 1060], [202, 1060]], '#1f6a80');
    for (let i = 0; i < 9; i++) { const e = clamp(pay * 11 - i); if (e <= 0) continue; const x = 330 + (i % 5) * 60 + Math.floor(i / 5) * 30; const y = mix(700, 990 + Math.floor(i / 5) * 32, E.in(e)); oval(g, x, y + 5, 25, 10, '#7a4a3a'); oval(g, x, y, 25, 10, '#e8e4f0'); oval(g, x, y, 15, 6, '#b8b0cc'); }
  });
}

const lotusHall = (c, t, p, { y = 900, m = 'sand', frieze = ['#2f9fb0', '#ffd06a'] } = {}) => {
  const M = shade(m, p, 0.3);
  for (const o of tiles()) colonnade(c, [o + 70, o + 830], y, 78, 640, M, { cap: 'lotus' });
  for (const o of tiles()) for (const x of [70, 830]) for (let i = 0; i < 4; i++) rr(c, o + x - 36, y - 560 + i * 26, 72, 13, 0, frieze[i % 2]);
  band(c, 160, 226, vg(c, 160, 226, [M.r, M.a]));
  for (let x = Math.floor(V.l / 60) * 60; x < V.r; x += 60) rr(c, x, 176, 30, 34, [15, 15, 0, 0], frieze[(x / 60) % 2 ? 0 : 1]);
  return M;
};
// The house of the Aziz: a garden court by the river, year on year
function aziz(c, { t, k }) {
  const yr = k(1, 0.3, 9, E.lin);
  const p = yr > 0 ? pmany([['sand', 0], ['gold', 0.3], ['green', 0.6], ['dawn', 0.8], ['sand', 1]], yr) : P.sand;
  nile(c, t, p, { y: 600, near: 0, sun: [mix(300, 660, yr), 330, 54] });
  boat(c, 330 + 40 * Math.sin(t * 0.15), 760, 0.5, { t });
  band(c, 840, V.bot + 20, vg(c, 840, 1240, ['#ffe6c0', '#c88a8a', '#4a2258']));
  for (let i = -8; i < 9; i++) poly(c, [[450 + i * 90, 846], [450 + i * 90 + 6, 846], [450 + i * 280 + 20, V.bot], [450 + i * 280, V.bot]], 'rgba(120,50,90,.16)');
  // the pool with its lotus
  poly(c, [[270, 890], [630, 890], [720, 1010], [180, 1010]], '#fff2d8');
  poly(c, [[288, 900], [612, 900], [690, 1000], [210, 1000]], lg(c, 0, 900, 0, 1000, p.water));
  for (let i = 0; i < 6; i++) { const x = 300 + ((i * 67) % 300); const y = 924 + ((i * 29) % 60); oval(c, x, y, 26, 8, '#3fae78'); for (let j = -2; j < 3; j++) oval(c, x + j * 5, y - 12, 4.5, 12, j % 2 ? '#ffb0d0' : '#ffffff', j * 0.35); }
  lotusHall(c, t, p, { y: 870 });
  // a young palm that grows with him
  tree(c, 'palm', 700, 1010, mix(0.24, 1.1, E.io(yr)), [...p.leaf.slice(0, 4), '#ffb03a'], t);
  jar(c, 175, 1040, 1);
  if (yr > 0) for (let i = 0; i < 5; i++) { const q = E.back(clamp(yr * 6 - i)); if (q > 0) scroll(c, 250 + i * 44, 1052 + (i % 2) * 6, 26, 40, 1, { ink: 0, a: q }); }
}

// Doors closing one after another; the shirt torn from behind
function torn(c, { t, k }) {
  const shut = k(0, 0.8, 6, E.lin);
  const run = k(1, 0, 3, E.io);
  const rip = k(1, 2.6, 0.8, E.out);
  const truth = k(2, 0.6, 5, E.io);
  const calm = k(3, 0, 8);
  const p = pmix('ember', 'gold', truth);
  if (rip < 1) group(c, { x: 450, y: 600, s: 1 + run * 0.8, a: 1 - rip }, (g) => {
    g.translate(-450, -600);
    // a corridor of doors, each inside the last
    for (let i = 0; i < 6; i++) {
      const s = 1 / (1 + i * 0.52);
      const w = 640 * s;
      const h = 900 * s;
      const y = 620 + 420 * s;
      const M = shade('lime', P.ember, 0.55 - i * 0.05);
      if (!i) band(g, V.top - 20, V.bot + 20, vg(g, V.top, V.bot, ['#4a1448', '#7a2454', '#24083a']));
      arch(g, 450, y, w + 44 * s, h + 30 * s, M.r);
      arch(g, 450, y, w, h, cmix('#7a2454', '#2a0c3a', i / 6));
      const c2 = clamp(shut * 6 - (5 - i));
      if (c2 > 0) { g.save(); g.beginPath(); archPath(g, 450, y, w, h); g.clip(); for (const d of [-1, 1]) { const dw = (w / 2) * E.out(c2); rr(g, d < 0 ? 450 - w / 2 : 450 + w / 2 - dw, y - h * 1.1, dw - 1, h * 1.12, 0, lg(g, 450 - w / 2, 0, 450 + w / 2, 0, ['#d98a5a', '#8a3a50', '#d98a5a'])); disc(g, d < 0 ? 450 - w / 2 + dw - 18 * s : 450 + w / 2 - dw + 18 * s, y - h * 0.44, 11 * s, '#ffd98a'); } g.restore(); }
    }
  });
  if (rip > 0) group(c, { a: rip }, (g) => {
    const M = shade('lime', p, 0.4);
    band(g, V.top - 20, V.bot + 20, vg(g, V.top, 1100, [M.b, M.a, cmix(M.a, '#8a3a60', 0.4)]));
    arch(g, 450, 980, 560, 840, rgba('#ffffff', 0.12 + 0.2 * truth));
    // the open doorway behind, full of day
    glow(g, 450, 560, 560, '#ffe6a0', 0.5 * truth);
    shirt(g, 450, 640, 2.3, { torn: 1, sway: 5 * Math.sin(t * (1.6 - calm * 0.8)), r: Math.sin(t * 0.9) * 0.03 });
    for (let i = 0; i < 7; i++) { const a = k(1, 2.7, 2.6, E.out); line(g, [[470 + i * 6, 420 + i * 52], [500 + i * 14 + a * 60, 440 + i * 60 + a * a * 160]], 3, '#ffffff', 1 - a); }
    // the tear is at the back: a line of light runs down it
    if (truth > 0) { const L = [[474, 330], [500, 430], [474, 520], [504, 630], [478, 690]]; const n = truth * 4; for (let i = 0; i < n && i < 4; i++) { const f = Math.min(1, n - i); line(g, [L[i], [mix(L[i][0], L[i + 1][0], f), mix(L[i][1], L[i + 1][1], f)]], 9, '#ffe08a'); } glow(g, 486, 520, 210 * truth, '#ffe6a0', 0.6 * truth); }
    motes(g, t, { n: 24, a: truth, y0: 300, y1: 980 });
  });
}

// Fruit and knives; then the choice of a cell
function banquet(c, { t, k }) {
  const set = k(0, 0.6, 7, E.lin);
  const drop = k(1, 1.4, 1.6, E.in);
  const cell = k(2, 0.6, 4, E.io);
  const p = pmix('gold', 'dusk', k(1, 0, 8));
  if (cell < 1) group(c, { a: 1 - cell }, (g) => {
    nile(g, t, p, { y: 600, near: 0, sun: [450, 400, 58] });
    band(g, 800, V.bot + 20, vg(g, 800, 1240, ['#ffd0a0', '#b85a78', '#3a1a50']));
    lotusHall(g, t, p, { y: 860, frieze: ['#c2386a', '#ffd06a'] });
    for (let i = 0; i < 5; i++) { const x = 190 + i * 130; const y = 920 + (i % 2) * 90; const q = E.back(clamp(set * 7 - i)); if (q <= 0) continue; const col = ['#c2386a', '#2f8fa8', '#7a3fb0', '#e08a3a', '#2f9a78'][i]; rr(g, x - 74 * q, y - 8, 148 * q, 46, 22, lg(g, x - 74, 0, x + 74, 0, [lt(col, 0.3), dk(col, 0.2)])); oval(g, x, y - 12, 48 * q, 13 * q, '#ffe6b0'); oval(g, x, y - 15, 38 * q, 9 * q, '#e8b06a'); for (let j = 0; j < 3; j++) { const f = drop; const ox = (j - 1) * 24 + f * (j - 1) * 30; const oy = -30 + f * 70 * (0.5 + rnd(i + j)); disc(g, x + ox, y + oy, 14 * q, ['#ff8a4a', '#ffb03a', '#f0604a'][(i + j) % 3]); disc(g, x + ox - 4, y + oy - 5, 5 * q, '#ffe6c0'); leaf(g, x + ox + 6, y + oy - 14, 0.24 * q, '#5fc07a', 0.8); }
      group(g, { x: x + 56 + drop * 24, y: y - 18 + drop * 62, r: -0.7 + drop * 2.2, s: 0.9 * q }, (h) => { rr(h, -5, 0, 10, 34, 4, '#8a4058'); poly(h, [[-6, 0], [6, 0], [3, -50], [-3, -56]], '#e8ecfa'); }); }
    // astonishment: the whole room rings once
    for (let i = 0; i < 3; i++) { const q = clamp(k(1, 0.8 + i * 0.3, 2.6, E.out)); if (q > 0 && q < 1) ring(g, 450, 620, q * 900, 12 * (1 - q) + 2, '#fff2c4', 1 - q); }
  });
  if (cell > 0) prisonCell(c, t, { a: cell, light: 0.4 + 0.6 * k(3, 0, 7), open: 0 });
}

function prisonCell(c, t, { a = 1, light = 0.6, open = 0, p = P.night, beds = 1 } = {}) {
  group(c, { a }, (g) => {
    const M = shade('grey', P.night, 0.55);
    band(g, V.top - 20, 920, vg(g, V.top, 920, [cmix(M.b, '#100a30', 0.4), M.b]));
    for (let r = 0; r < 15; r++) for (let i = Math.floor(V.l / 120) - 1; i < V.r / 120 + 1; i++) rr(g, i * 120 + (r % 2) * 60, V.top + 20 + r * 74, 108, 62, 9, rgba(cmix(M.a, '#1a1048', 0.3 + 0.3 * rnd(r * 9 + i)), 0.4));
    band(g, 916, V.bot + 20, vg(g, 916, 1240, ['#4a4490', '#120e40']));
    // one high window
    glow(g, 640, 380, 340, '#cfdcff', 0.6 * light);
    g.save(); g.beginPath(); g.roundRect(570, 300, 140, 160, 12); g.clip(); sky(g, p.sky, 280, 470); stars(g, t, { n: 90, a: p.star, y0: 300, y1: 460 }); g.restore();
    for (let i = 0; i < 4; i++) rr(g, 590 + i * 32, 292, 9, 176, 4, '#1c1448');
    shaft(g, 640, 450, 130, 330, 1010, 330, '#cfdcff', 0.42 * light);
    if (beds) [[130, 960], [330, 990], [760, 970]].forEach(([x, y], i) => { poly(g, [[x - 80, y], [x + 80, y], [x + 104, y + 46], [x - 104, y + 46]], ['#7a5ab0', '#5a7ac0', '#a85a90'][i]); poly(g, [[x - 62, y + 7], [x + 62, y + 7], [x + 80, y + 39], [x - 80, y + 39]], ['#5a3f90', '#3f5a9f', '#86407a'][i]); });
    if (open > 0) { arch(g, 200, 920, 190, 330, '#ffe6a8'); glow(g, 200, 780, 420 * open, '#ffe6a0', 0.8 * open); poly(g, [[105, 920], [295, 920], [520, 1180], [60, 1180]], rgba('#ffe6a8', 0.35 * open)); }
    const o = 1 - open;
    if (o > 0) { g.save(); g.beginPath(); archPath(g, 200, 920, 190, 330); g.clip(); rr(g, 105, 560, 190 * o, 370, 0, lg(g, 105, 0, 295, 0, ['#8a5a6a', '#4a2a50'])); for (let i = 0; i < 5; i++) rr(g, 114 + i * 38 * o, 560, 5, 370, 0, '#2a1440'); g.restore(); }
  });
}
// A bubble of a dream
const dreamAt = (c, x, y, r, q, fn) => { if (q <= 0) return; group(c, { x, y, s: E.back(q) }, (g) => { glow(g, 0, 0, r * 1.7, '#d8b8ff', 0.5); disc(g, 0, 0, r, lg(g, 0, -r, 0, r, ['#8a6ae0', '#e08ac0'])); g.save(); g.beginPath(); g.arc(0, 0, r, 0, TAU); g.clip(); fn(g); g.restore(); ring(g, 0, 0, r - 3, 6, '#ffffff', 0.8); }); };
function prison(c, { t, k }) {
  const a = k(1, 0.4, 2.4);
  const b = k(1, 2.6, 2.4);
  const word = k(1, 6, 4) * 0.4 + k(2, 0, 6) * 0.6;
  prisonCell(c, t, { light: 0.5 + 0.5 * k(0, 0, 6) });
  for (const [x, y, s] of [[200, 870, 9], [215, 800, 14], [500, 900, 9], [470, 830, 14]]) disc(c, x, y, s * (x < 300 ? a : b), 'rgba(255,255,255,.6)');
  dreamAt(c, 230, 640, 150, a, (g) => { for (let r = 0; r < 4; r++) for (let i = 0; i < 4 - r; i++) { disc(g, -45 + i * 30 + r * 15, -40 + r * 27, 17, '#7a2a9a'); disc(g, -50 + i * 30 + r * 15, -46 + r * 27, 6, '#d8a0f0'); } leaf(g, 0, -80, 1.1, '#6fd07a', 1.2); poly(g, [[-46, 74], [46, 74], [30, 130], [-30, 130]], '#ffd98a'); const q = (t * 0.8) % 1; disc(g, 0, 50 + q * 26, 6 * (1 - q), '#7a2a9a'); });
  dreamAt(c, 560, 600, 150, b, (g) => { basket(g, 0, 90, 1.05, {}); [[-44, 26], [0, 14], [44, 26]].forEach(([x, y]) => { oval(g, x, y, 34, 22, '#c87a4a'); oval(g, x - 4, y - 5, 27, 14, '#ffc98a'); }); for (let i = 0; i < 3; i++) { const q = (t * 0.4 + i / 3) % 1; group(g, { x: -80 + i * 80 + 20 * Math.sin(t + i), y: -120 + q * 110, r: Math.sin(t * 2 + i) * 0.5, s: 0.3, a: Math.sin(q * Math.PI) }, (h) => { h.beginPath(); h.moveTo(0, 74); h.bezierCurveTo(-34, 30, -30, -50, 4, -92); h.bezierCurveTo(32, -50, 28, 30, 0, 74); h.fillStyle = '#2a1a5a'; h.fill(); }); } });
  // many lamps scattered, or one that lights the whole cell
  lamp(c, 430, 1010, 1.1, t, 0.4 + 0.6 * word);
  glow(c, 480, 940, 700 * word, '#ffd98a', 0.55 * word);
}

// Seven and seven
function cows(c, { t, k }) {
  const q0 = k(0, 0, 4);
  const fat = k(1, 0.4, 4, E.lin);
  const eat = k(1, 5, 4.4, E.lin);
  const ears = k(2, 0, 2.6, E.io);
  const grow = k(2, 0.8, 4.4, E.lin);
  const dry = k(2, 4, 4, E.lin);
  sky(c, ['#1c0f5a', '#5a2fa8', '#c86ac0', '#ffb8a8'], V.top, 900);
  stars(c, t, { n: 80, a: 0.8 * q0, y1: 520 });
  for (let i = 0; i < 6; i++) cloud(c, V.l + ((i * 220 + t * 8) % (V.r - V.l + 320)) - 160, 240 + (i % 3) * 60, 1, '#ffd0e8', '#a868d0', '#ffffff', i, 0.8 * q0);
  nileDream(c, t);
  if (ears < 1) group(c, { a: 1 - ears }, (g) => {
    // seven deep, broad tracks out of the river; seven thin ones after them, and the first are gone
    for (let i = 0; i < 7; i++) {
      const x = 90 + i * 120;
      const f = E.back(clamp(fat * 8 - i));
      const e = clamp(eat * 8 - i);
      const hoof = (X, Y, s, w, col, a) => a > 0 && group(g, { x: X, y: Y, s, a }, (h) => { for (const d of [-1, 1]) { h.beginPath(); h.moveTo(d * 4, 30); h.bezierCurveTo(d * w, 30, d * w, -20, d * 7, -36); h.bezierCurveTo(d * 3, -10, d * 3, 10, d * 4, 30); h.fillStyle = col; h.fill(); } });
      if (f > 0) { oval(g, x, 850, 50 * f * (1 - e), 20 * f * (1 - e), '#8fe07a'); for (let j = 0; j < 4; j++) tuft(g, t, x - 30 + j * 20, 846, 0.7 * f * (1 - e), j % 2 ? '#c4f58a' : '#4fc07a', 4); hoof(x, 940, 1.25 * f, 44, '#7a2f6a', 1 - e); }
      if (e > 0) hoof(x, 950, 1.1 * E.back(e), 13, '#ffe6c8', 1);
      if (e > 0) cracks(g, x, 860, 66, e, '#8a3f78', i, 0.4);
    }
  });
  if (ears > 0) group(c, { a: ears }, (g) => {
    for (let i = 0; i < 7; i++) { const q = E.back(clamp(grow * 8 - i)); if (q > 0) { wheat(g, 100 + i * 56, 960 + (i % 2) * 16, 320 * q, t, { dry: 0 }); } const d = E.back(clamp(dry * 8 - i)); if (d > 0) wheat(g, 500 + i * 56, 960 + (i % 2) * 16, 290 * d, t, { dry: 1 }); }
    glow(g, 270, 760, 260, '#c8ff9a', 0.4 * grow);
  });
  // no one in his court can read it
  const ask = k(3, 0.6, 6);
  for (let i = 0; i < 4; i++) { const q = (t * 0.18 + i / 4) % 1; ring(c, 450, 330, 50 + q * 330, 6 * (1 - q) + 1, '#ffffff', ask * (1 - q) * 0.7, 0.5); }
}
const nileDream = (c, t) => { band(c, 700, 830, vg(c, 700, 830, ['#ff9ac0', '#a05ac8'])); water(c, t, 720, ['#ffd8f0', '#b08af0', '#6a4ac8'], { wave: 4, h: 100, bot: 830 }); hill(c, { y: 826, amp: 8, seed: 4, top: '#c86ab0', bot: '#3a1a68', rim: '#ffe0f0', h: 320 }); };

// The truth is out
function innocence(c, { t, k }) {
  const wait = k(0, 0, 9);
  const say = k(1, 0.6, 9, E.lin);
  const free = k(2, 0.4, 7, E.io);
  prisonCell(c, t, { light: 0.4 + 0.4 * wait, open: free, p: pmix('night', 'dawn', k(1, 0, 10) * 0.6 + free * 0.4), beds: 0 });
  // a balance: the shirt in one pan outweighs all that was said
  const tilt = mix(0.9, -0.9, E.io(clamp(say * 1.3)));
  balance(c, 520, 1010, 1.05, tilt * (0.94 + 0.06 * Math.sin(t)), { left: (x, y) => shirt(c, x, y - 34, 0.52, { torn: 1 }), right: (x, y) => { for (let i = 0; i < 6; i++) rock(c, x - 36 + (i % 3) * 36, y - 2 - Math.floor(i / 3) * 22, 36, 30, MAT.dark, i); } });
  glow(c, 340, 760, 300, '#ffe6a0', 0.6 * clamp(say * 1.3));
  lamp(c, 750, 1040, 0.8, t, 1);
  motes(c, t, { n: 26, a: free, y0: 360, y1: 1000 });
}

const granary = (c, x, y, w, h, p, fill, seed = 1) => {
  const M = shade('mud', p, 0.3);
  rr(c, x - w / 2, y - h * 0.72, w, h * 0.72, 6, lg(c, x - w / 2, 0, x + w / 2, 0, [M.r, M.a, M.b]));
  c.beginPath(); c.moveTo(x - w / 2, y - h * 0.7); c.bezierCurveTo(x - w * 0.44, y - h * 1.02, x + w * 0.44, y - h * 1.02, x + w / 2, y - h * 0.7); c.closePath(); c.fillStyle = lg(c, x - w / 2, 0, x + w / 2, 0, [lt(M.r, 0.3), M.a, M.b]); c.fill();
  rr(c, x - w * 0.09, y - h - 4, w * 0.18, 20, 4, M.d);
  // a window onto the grain inside
  const W = w * 0.42;
  const H = h * 0.56;
  rr(c, x - W / 2 - 5, y - H - 21, W + 10, H + 10, 10, M.r);
  rr(c, x - W / 2, y - H - 16, W, H, 7, M.d);
  if (fill > 0.01) { c.save(); c.beginPath(); c.roundRect(x - W / 2, y - H - 16, W, H, 7); c.clip(); const yy = y - 16 - H * fill * 0.96; c.beginPath(); c.moveTo(x - W, y); c.lineTo(x - W, yy + 14); c.quadraticCurveTo(x, yy - 18, x + W, yy + 14); c.lineTo(x + W, y); c.fillStyle = vg(c, yy, y, ['#ffe08a', '#f0a83a']); c.fill(); for (let i = 0; i < 22; i++) oval(c, x + (rnd(seed + i) - 0.5) * W, mix(yy + 16, y - 16, rnd(seed + i + 0.4)), 5, 3.4, i % 2 ? '#fff2b0' : '#c8782a', i); c.restore(); }
};
// Seven years of plenty, seven of hunger
function storehouses(c, { t, k }) {
  const good = k(1, 0.2, 9, E.lin);
  const bad = k(2, 0.2, 9, E.lin);
  const out = k(3, 0, 10, E.lin);
  const yr = good * 7 + bad * 7;
  const p = pmix('green', 'sand', clamp(bad * 3));
  nile(c, t, p, { y: 600, near: 0, s: 0.5, sun: [mix(200, 720, yr % 1), 320, 50] });
  const low = clamp(bad * 2.2);
  if (low > 0) { band(c, 640, 820, vg(c, 640, 820, [rgba('#d8a07a', low), rgba('#a8607a', low)])); water(c, t, 726 + 10 * low, p.water, { h: 60, bot: 770, a: 1 }); cracks(c, 330, 800, 300, low, '#6a2f5a', 3, 0.16); }
  band(c, 812, V.bot + 20, vg(c, 812, 1240, [p.near[0], p.near[1]]));
  field(c, t, 850, { n: 74, h: 96, dry: 0.4 + bad * 0.6, grow: (0.3 + 0.7 * clamp(good * 3)) * (1 - clamp(bad * 3)), rows: 2 });
  tiles(860).forEach((o) => [130, 345, 560, 775].forEach((x, i) => granary(c, o + x, 1020, 190, 270, p, clamp(good * 5.4 - i * 1.1 + (good >= 1 ? 1 : 0)) * (1 - 0.55 * bad), i * 9)));
  // the years, counted: seven full, seven bare
  for (let i = 0; i < 14; i++) { const on = yr >= i + 0.5; const x = 118 + (i % 7) * 111; const y = 150 + Math.floor(i / 7) * 82; const a = i < 7 ? k(0, 1 + i * 0.3, 1) : clamp(k(0, 3.6 + (i - 7) * 0.3, 1)); if (a > 0) group(c, { a: a * (on ? 1 : 0.4) }, (g) => wheat(g, x, y + 34, 70, t, { dry: i < 7 ? 0 : 1 })); }
  // sacks go out to every land
  if (bad > 0.2) for (let i = 0; i < 9; i++) { const q = (t * 0.07 + i / 9) % 1; sack(c, mix(-80, 980, q), 1070 + (i % 2) * 16, 0.5, {}); }
  motes(c, t, { n: 16, a: out * 0.8, y0: 500, y1: 1000 });
}

// A cup among the sacks
function cupScene(c, { t, k }) {
  const ten = k(0, 0.6, 7, E.lin);
  const eleven = k(1, 4, 3, E.back);
  const open = k(2, 3.4, 4, E.io);
  const lift = k(3, 0, 9, E.io);
  const p = pmix('gold', 'dusk', k(2, 0, 9));
  nile(c, t, p, { y: 560, near: 0, s: 0.5, sun: [230, 330, 54] });
  band(c, 780, V.bot + 20, vg(c, 780, 1240, ['#ffd8a8', '#c0688a', '#3a1a50']));
  lotusHall(c, t, p, { y: 830, frieze: ['#2f9fb0', '#ffd06a'] });
  for (let i = 0; i < 10; i++) { const q = E.back(clamp(ten * 11 - i)); if (q > 0) sack(c, 130 + (i % 5) * 160, 920 + Math.floor(i / 5) * 72, 0.86 * q, {}); }
  if (eleven > 0) {
    glow(c, 450, 1010, 260, '#ffe6a0', 0.6 * open);
    sack(c, 450, 1085, 1.3 * eleven, { open: 1, grain: 1 });
    const y = 990 - open * 40 - lift * 190;
    if (open > 0) { for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU + t * 0.1; line(c, [[450 + Math.cos(a) * 90, y - 50 + Math.sin(a) * 90], [450 + Math.cos(a) * 130, y - 50 + Math.sin(a) * 130]], 6, '#ffe6a0', open * 0.7); } c.save(); if (lift < 0.35) { c.beginPath(); c.rect(300, 600, 300, 361); c.clip(); } cup(c, 450, y, 1.05 * Math.min(1, open + 0.3)); c.restore(); }
  }
}

// Years of waiting in one room
function grief(c, { t, k }) {
  const d = k(0, 0, 9, E.lin) * 2 + k(1, 0, 9, E.lin) * 5;
  const white = k(1, 1, 8, E.io);
  const hope = k(2, 0, 9, E.io);
  const n = 0.5 - 0.5 * Math.cos(d * TAU);
  const p = pmix('dusk', 'night', n);
  room(c, t, { M: shade('mud', P.night, 0.4 + white * 0.2), y: 910, floor: ['#5a4a90', '#17103f'], dark: 0.25, win: [300, 640, 210, 330, null, (q) => { q.save(); q.beginPath(); archPath(q, 300, 640, 210, 330); q.clip(); sky(q, p.sky, 280, 650); stars(q, t, { n: 90, a: n, y0: 280, y1: 560 }); hill(q, { y: 590, amp: 12, seed: 4, top: p.mid[0], bot: p.mid[1], rim: p.rim }); road(q, 330, 660, 60, 280, 588, 6, ['#ffe6c0', '#c88a9a'], { bend: 20 }); q.restore(); }] });
  // two places at the wall, kept ready
  [[600, 0], [760, 1]].forEach(([x, i]) => { rr(c, x - 66, 850, 132, 66, 14, lg(c, x - 66, 0, x + 66, 0, i ? ['#5f8ac0', '#34508f'] : ['#c2688a', '#7a3560'])); rr(c, x - 50, 826, 100, 40, 16, i ? '#8fb8e8' : '#f0a0b8'); });
  shirt(c, 680, 560, 0.86, { sway: 2 * Math.sin(t * 0.8) });
  line(c, [[540, 436], [820, 436]], 8, '#8a5a6a');
  // his sight goes white
  if (white > 0) { c.fillStyle = rgba('#e8e6f8', 0.62 * white * (1 - hope * 0.5)); c.fillRect(V.l - 10, V.top - 10, V.r - V.l + 20, V.bot - V.top + 20); for (let i = 0; i < 6; i++) cloud(c, V.l + ((i * 240 + t * 10) % (V.r - V.l + 300)) - 150, 420 + (i % 3) * 180, 1.6, '#ffffff', '#dcd8f4', '#ffffff', i, 0.55 * white * (1 - hope * 0.5)); }
  // the one lamp never goes out
  lamp(c, 260, 1010, 1.4, t, 1);
  glow(c, 320, 930, 300 + 380 * hope, '#ffd98a', 0.4 + 0.4 * hope);
}

// The shirt goes home, and the colour comes back
function reunion(c, { t, k }) {
  const fly = k(1, 0.4, 5.4, E.io);
  const col = k(1, 5.6, 4, E.io);
  const eg = k(2, 0, 3, E.io);
  const thirteen = k(2, 3, 7, E.lin);
  const pray = k(3, 0, 9);
  if (eg < 1) group(c, { a: 1 - eg }, (g) => {
    const paint = (q, h) => { hillsOf(q, t, h, { sun: [200, 300, 56] }); front(q, t, h, { y: 860, amp: 10, seed: 4 }); tent(q, 690, 960, 1.05, { col: ['#a8486a', '#5a2458', '#ffb0a0'], lit: 0.6 }); tree(q, 'wide', 130, 950, 0.9, h.leaf, t); bloom(q, t, () => 960, { n: 16, d: 70, s: 0.44 }); };
    paint(g, col > 0 ? P.ash : P.ash);
    if (col < 1) { g.fillStyle = 'rgba(226,222,238,.45)'; g.fillRect(V.l - 10, V.top - 10, V.r - V.l + 20, V.bot - V.top + 20); }
    if (col > 0) { g.save(); g.beginPath(); g.arc(660, 860, col * 1500, 0, TAU); g.clip(); paint(g, P.green); g.restore(); if (col < 1) ring(g, 660, 860, col * 1500, 14, '#fff6d0', 1 - col); }
    const x = mix(-160, 640, fly);
    const y = mix(300, 760, E.in(fly)) - Math.sin(fly * Math.PI) * 120 + Math.sin(t * 2) * 10;
    if (fly > 0) { for (let i = 0; i < 5; i++) line(g, [[x - 330 - i * 40, y - 60 + i * 36], [x - 150, y - 50 + i * 30]], 6, '#ffffff', 0.5 * (1 - fly)); glow(g, x, y, 260, '#fff0b8', 0.6); shirt(g, x, y, 0.95, { r: Math.sin(t * 1.6) * 0.2 * (1 - fly) - 0.3 * (1 - fly), sway: 14 * Math.sin(t * 3) * (1 - fly) + 2 }); }
  });
  if (eg > 0) group(c, { a: eg }, (g) => {
    const p = pmix('dusk', 'night', 0.4 + pray * 0.4);
    nile(g, t, p, { y: 640, near: 0, lit: 1, sun: null });
    band(g, 850, V.bot + 20, vg(g, 850, 1240, ['#8a5a98', '#2a1650']));
    lotusHall(g, t, p, { y: 900 });
    for (let i = 0; i < 4; i++) rr(g, 250 + i * 30, 960 - i * 26, 400 - i * 60, 28, 4, cmix('#ffe6c0', '#c88a9a', 0.15 + i * 0.1));
    for (const x of [400, 500]) { rr(g, x - 40, 770, 80, 114, [40, 40, 4, 4], lg(g, x - 40, 0, x + 40, 0, ['#ffe08a', '#b8643a'])); rr(g, x - 28, 786, 56, 90, [28, 28, 3, 3], '#7a2454'); }
    for (let i = 0; i < 11; i++) { const q = E.back(clamp(thirteen * 14 - i)); const a = Math.PI * (1.08 + (0.84 * i) / 10); if (q > 0) { const x = 450 + Math.cos(a) * 330; const y = 640 + Math.sin(a) * 330; glow(g, x, y, 80, '#dfe8ff', 0.7 * q); sparkle(g, x, y, (28 + 3 * Math.sin(t * 2 + i)) * q, '#ffffff'); } }
    const s = E.back(clamp(thirteen * 14 - 11.5));
    if (s > 0) { sunDisc(g, 370, 470, 42 * s, '#ffe9a0'); moon(g, 530, 470, 38 * s, 0.45); }
    motes(g, t, { n: 24, a: pray, y0: 300, y1: 960 });
  });
}

// What will you worship after me?
function lastwords(c, { t, k }) {
  const gather = k(0, 0.6, 9, E.lin);
  const answer = k(1, 0.6, 8, E.io);
  const ages = k(2, 0, 3, E.io);
  const shadow = k(2, 3, 7, E.io) * (1 - k(3, 0, 6) * 0.6);
  if (ages < 1) group(c, { a: 1 - ages }, (g) => {
    const p = P.night;
    room(g, t, { M: shade('sand', P.night, 0.45), y: 880, floor: ['#6a4a90', '#1a1040'], dark: 0.3 - answer * 0.25, frieze: ['#2f6fa0', '#ffd06a'], win: [450, 560, 170, 260, null, (q) => { q.save(); q.beginPath(); archPath(q, 450, 560, 170, 260); q.clip(); sky(q, p.sky, 280, 580); stars(q, t, { n: 90, y0: 290, y1: 560 }); q.restore(); }] });
    // a low bed, and twelve lamps in a ring round it
    rr(g, 290, 880, 320, 60, 12, lg(g, 290, 0, 610, 0, ['#d98a5a', '#7a3558'])); rr(g, 300, 850, 300, 46, 18, '#fff0dc'); rr(g, 306, 836, 90, 40, 16, '#ffd0c0'); rr(g, 410, 858, 190, 40, 14, '#7a5ac0');
    for (let i = 0; i < 12; i++) { const q = E.back(clamp(gather * 13 - i)); if (q <= 0) continue; const a = Math.PI * (0.02 + (0.96 * i) / 11); lamp(g, 450 + Math.cos(a) * 380, 920 + Math.sin(a) * 130, 0.62 * q, t + i, 0.7 + 0.3 * answer); }
    glow(g, 450, 940, 820 * answer, '#ffe0a0', 0.6 * answer, 0.7);
  });
  if (ages > 0) group(c, { a: ages }, (g) => {
    const p = pmix('sand', 'ember', shadow * 0.8);
    nile(g, t, p, { y: 640, s: 0.72, sun: [700, 320 + shadow * 120, 56], lit: shadow * 0.7 });
    for (let i = 0; i < 12; i++) { const x = 60 + i * 70; house(g, x, 880 + (i % 2) * 26, 74, 54, shade('mud', p, 0.35), { roof: 'flat', lit: shadow, seed: i }); }
    // the shadow of a great house falls over theirs
    if (shadow > 0) { rr(g, 560, 640 - 420 * shadow, 400, 420 * shadow + 30, 0, lg(g, 560, 0, 900, 0, ['#8a3a50', '#3a1438'])); for (let i = 0; i < 4; i++) column(g, 610 + i * 84, 664, 44, 340 * shadow, shade('red', p, 0.5), { cap: 'lotus' }); poly(g, [[560, 670], [900, 670], [620, 1060], [V.l, 1060], [V.l, 860]], rgba('#24083a', 0.5 * shadow)); }
  });
}

export default { household, stars: stars11, well: wellScene, caravan, aziz, torn, banquet, prison, cows, innocence, storehouses, cup: cupScene, grief, reunion, lastwords };
