// Chapter 10: Ayyub's patience, and Shuʿayb's even balance.
import { band, blob, clamp, cloud, clouds, cmix, disc, dune, E, glow, group, hill, LEAF, leaf, lg, line, lmix, mix, motes, oval, peak, rgba, ring, rnd, rr, sky, stars, TAU, tiles, tree, V, vg, wind } from '../kit.js';
import { arch, archPath, balance, coins, field, house, jar, K, lamp, MAT, pmix, rock, sack, shade, steps, sunDisc, town, wall } from '../things.js';
import { back, bloom, chart, cracks, curve, front, stall, tuft } from '../lands.js';

const farm = (c, t, p, { seed = 106, sun = [690, 290, 56] } = {}) => { back(c, t, p, { seed, y: 640, peaks: 0.7, sun, cl: 3, cy: [160, 320] }); hill(c, { y: 700, amp: 20, seed: 3, top: p.mid[0], bot: p.mid[1], rim: p.rim }); };
const fold = (c, x, y, r, p, a = 1) => { for (let i = 0; i < 15; i++) { const th = -0.2 + (i / 15) * TAU * 0.93; rock(c, x + Math.cos(th) * r, y + Math.sin(th) * r * 0.28, 30 * a, 24 * a, shade('grey', p, 0.3), i); } };
/** The house and its yard. keep 0–1 is how much of all he was given is there. */
const yard = (c, t, p, { fields = 1, trees = 1, lamps = 8, dry = 0.75, folds = 1, two = 0 } = {}) => {
  fold(c, 660, 760, 90, p, folds); fold(c, 800, 730, 62, p, folds);
  if (folds > 0.5) for (const [x, y] of [[640, 764], [690, 758], [800, 734]]) for (let j = 0; j < 4; j++) tuft(c, t, x - 24 + j * 16, y, 0.5, '#8fe07a', 4);
  front(c, t, p, { y: 820, amp: 10, seed: 7 });
  const C = lmix(LEAF.dry, [...LEAF.green.slice(0, 4), '#ff8a5a'], trees);
  [['round', 70, 0.7], ['round', 170, 0.62], ['wide', 850, 0.66]].forEach(([kd, x, s]) => tree(c, trees < 0.15 ? 'bare' : kd, x, 860, s, C, t));
  field(c, t, 930, { x0: V.l, x1: 300, n: 64, h: 116, dry, grow: fields });
  house(c, 480, 960, 260, 170, shade('mud', p, 0.3), { roof: 'flat', win: 0, door: 0 });
  house(c, 650, 966, 150, 120, shade('sand', p, 0.3), { roof: 'dome', win: 1, door: 1, lit: clamp(lamps / 8) * 0.6 });
  arch(c, 440, 960, 66, 106, cmix('#3a1a48', '#ffdf9a', 0.35 + 0.65 * clamp(lamps / 4)));
  for (let i = 0; i < 8; i++) { const q = clamp(lamps - i); if (i === 0 || q > 0.02) lamp(c, 380 + (i % 4) * 90 + (i > 3 ? 44 : 0), 1020 + (i > 3 ? 44 : 0), 0.5, t + i, i === 0 ? 1 : q); }
  if (two > 0) for (let i = 0; i < 8; i++) { const q = E.back(clamp(two * 10 - i)); if (q > 0) lamp(c, 90 + (i % 4) * 70 + (i > 3 ? 34 : 0), 1026 + (i > 3 ? 44 : 0), 0.5, t + i + 3, q); }
};

function blessed(c, { t, k }) {
  const g = k(0, 0.4, 8, E.lin);
  const p = pmix('green', 'gold', k(1, 0, 9) * 0.5 + k(2, 0, 10) * 0.4);
  farm(c, t, p);
  yard(c, t, p, { fields: E.io(clamp(g * 2)), folds: E.back(clamp(g * 2.4 - 0.5)), lamps: clamp(g * 2 - 0.8) * 8, dry: 0.6 });
  // again and again turning back: rings of quiet light round the house
  for (let i = 0; i < 3; i++) { const q = (t * 0.12 + i / 3) % 1; ring(c, 470, 970, 120 + q * 420, 6 * (1 - q) + 1, '#fff2c4', k(1, 1, 4) * (1 - q) * 0.6, 0.3); }
  motes(c, t, { n: 24, a: 0.8, y0: 400, y1: 1000 });
}
function trial(c, { t, k }) {
  const loss = k(0, 1, 8.6, E.lin) * 0.85 + k(1, 0, 3) * 0.15;
  const still2 = k(1, 1, 8, E.io);
  const p = pmix(still2 > 0 ? 'dusk' : 'gold', loss > 0 ? 'ash' : 'gold', loss * (1 - still2 * 0.35));
  farm(c, t, p, { sun: [690, 300 + loss * 180, 56, 1 - loss * 0.6] });
  yard(c, t, p, { folds: 1 - clamp(loss * 3), fields: 1 - clamp(loss * 3 - 0.8) * 0.8, dry: 0.75 + loss * 0.25, trees: 1 - clamp(loss * 2.4 - 0.5), lamps: 8 - clamp(loss * 2 - 0.9) * 7.99 });
  for (let i = 0; i < 24; i++) { const q = (t * 0.12 + rnd(i)) % 1; leaf(c, V.l + rnd(i + 0.4) * (V.r - V.l) + q * 90, 560 + q * 440, 0.5, ['#c98a5a', '#a86a5a'][i % 2], t + i, loss * Math.sin(q * Math.PI) * (1 - still2 * 0.7)); }
  wind(c, t, { a: loss * 0.4 * (1 - still2), n: 8, y0: 600, y1: 980, v: 300 });
  // one lamp is left, and it does not go out
  glow(c, 405, 990, 330, '#ffd98a', 0.3 + 0.55 * still2);
  stars(c, t, { a: still2 * 0.7, y1: 560, n: 60 });
}

// A cut through the ground: the spring that was waiting under his feet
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

// A handful of soft grass, tied
function oath(c, { t, k }) {
  const cord = k(0, 0.6, 7, E.lin);
  const pick = k(1, 0.6, 5, E.io);
  const tie = k(1, 4.6, 3, E.back);
  const rest = k(2, 0, 9);
  const p = pmix('dawn', 'green', 0.4 + pick * 0.6);
  back(c, t, p, { seed: 109, y: 720, peaks: 0.6, sun: [230, 300, 54], cl: 3 });
  front(c, t, p, { y: 820, amp: 14, seed: 5 });
  for (let i = 0; i < 46; i++) { const x = V.l + rnd(i) * (V.r - V.l); tuft(c, t, x, 850 + rnd(i + 4) * 60, 1.3 + rnd(i + 8) * 0.7, ['#a8e88a', '#5fc07a', '#2f9a78'][i % 3], 6); }
  // the word he gave, as one knot in a cord
  const y0 = 330;
  const L = curve([[90, y0 + 30], [300, y0 - 10], [420, y0 + 20], [470, y0 - 40], [520, y0 + 20], [450, y0 + 40], [610, y0 + 6], [820, y0 + 26]], 12);
  for (let i = 1; i < L.length * cord; i++) line(c, [L[i - 1], L[i]], 15, '#c2685a');
  for (let i = 1; i < L.length * cord; i += 2) line(c, [L[i - 1], L[i]], 7, '#ffd6a8');
  // the bundle
  if (pick > 0) group(c, { x: 450, y: mix(1050, 900, pick), r: 0.06 * Math.sin(t * 0.8) }, (g) => {
    glow(g, 0, -170, 330, '#fff2c0', 0.5 * pick);
    for (let i = 0; i < 27; i++) { const a = (i - 13) * 0.052 + Math.sin(t * 1.2 + i) * 0.012; const h = 320 + 70 * rnd(i); const w = 0.5 + 0.5 * tie; g.beginPath(); g.moveTo((i - 13) * 5 * (1.6 - w * 0.6), 60); g.quadraticCurveTo((i - 13) * 3.4 * (1.8 - w), -60, Math.sin(a) * h, -Math.cos(a) * h); g.lineWidth = 9; g.lineCap = 'round'; g.strokeStyle = ['#c4f08a', '#7ed07a', '#3fae78', '#e0f0a0'][i % 4]; g.stroke(); }
    if (tie > 0) { rr(g, -54 * tie, -46, 108 * tie, 30, 10, '#c2685a'); for (let i = 0; i < 4; i++) line(g, [[-40 + i * 26, -44], [-30 + i * 26, -18]], 5, '#ffd6a8', tie); line(g, [[40, -30], [84, 6]], 9, '#c2685a', tie); line(g, [[40, -30], [76, -66]], 9, '#c2685a', tie); }
  });
  motes(c, t, { n: 22, a: rest, y0: 340, y1: 1000 });
}

function restored(c, { t, k }) {
  const home = k(0, 0.6, 8, E.lin);
  const dbl = k(1, 0.6, 9, E.lin);
  const all = k(2, 0, 8, E.io);
  const p = pmix('dawn', 'green', 0.3 + home * 0.3 + all * 0.4);
  farm(c, t, p, { sun: [210, 300, 58] });
  yard(c, t, p, { folds: E.back(clamp(all * 2)), fields: 0.2 + 0.8 * all, dry: 0.4, trees: 0.4 + 0.6 * all, lamps: 1 + home * 7, two: dbl });
  if (dbl > 0) { const q = E.back(clamp(dbl * 2)); house(c, 200, 960, 190 * q, 130 * q, shade('lime', p, 0.3), { roof: 'flat', lit: 0.8 }); }
  // water still runs beside the door
  for (let i = 0; i < 2; i++) { const w = curve([[V.r + 20, 900], [790, 950], [720, 1020], [780, 1140], [660, 1500]], 10); for (let j = 1; j < w.length; j++) line(c, [w[j - 1], w[j]], i ? 26 : 38, i ? p.water[1] : '#eafff6'); }
  bloom(c, t, () => 1000, { n: 20, d: 90, k: all, s: 0.46 });
  motes(c, t, { n: 26, a: 0.4 + 0.6 * k(3, 0, 8), y0: 340, y1: 1000 });
}

// Where the caravan roads meet
function madyan(c, { t, k }) {
  const go = k(0, 0.6, 9, E.lin);
  const near = k(1, 0, 2.8, E.io);
  const cheat = k(1, 3, 6, E.io);
  const red = k(2, 0, 9, E.io);
  if (near < 1) group(c, { x: 450, y: 620, s: 1 + near * 1.4, a: 1 - clamp(near * 1.8 - 0.7) }, (g) => {
    g.translate(-450, -620);
    chart(g, t, { sea: ['#2a94c8', '#174f9a'], land: ['#ffdf9f', '#e8a070'], dunes: 1, seed: 21, shapes: [[[230, 180], [520, 150], [1000, 130], [1200, 500], [1080, 1000], [700, 1090], [430, 1040], [330, 820], [250, 560]]], hills: [[330, 330, 0.9], [410, 360, 0.8], [350, 780, 0.9], [780, 300, 0.8]] });
    [[[960, 240], [760, 420], [560, 600]], [[980, 700], [780, 680], [560, 620]], [[620, 1060], [600, 860], [540, 650]], [[330, 200], [430, 400], [510, 590]], [[300, 700], [400, 660], [500, 630]]].forEach((L, i) => { const C = curve(L); for (let j = 1; j < C.length; j++) line(g, [C[j - 1], C[j]], 15, rgba('#b8705a', 0.4)); for (let j = 0; j < 6; j++) { const q = clamp(go * 1.6 - i * 0.08) * ((t * 0.09 + j / 6 + i * 0.13) % 1); const w = C[Math.floor(q * (C.length - 1))]; if (go > 0.05) { rr(g, w[0] - 9, w[1] - 13, 18, 14, 4, ['#c2386a', '#2f8fa8', '#7a3fb0', '#e08a3a', '#2f9a78'][i]); disc(g, w[0], w[1] - 15, 4, '#ffe6c0'); } } });
    wall(g, { x0: 440, x1: 640, y: 690, h: 34, M: MAT.mud, cren: 0 });
    town(g, { x0: 446, x1: 600, y: 684, style: 'town', seed: 3, s: 0.42 });
    for (const [x, y] of [[430, 720], [650, 710], [620, 740]]) tree(g, 'palm', x, y, 0.2, LEAF.green, t);
  });
  if (near > 0) group(c, { a: clamp(near * 1.8 - 0.7) }, (g) => {
    const p = pmix('sand', 'ember', red * 0.7);
    town(g, { y: 700, style: 'town', seed: 3, s: 0.8, p });
    g.globalCompositeOperation = 'destination-over'; sky(g, p.sky, V.top, 760); g.globalCompositeOperation = 'source-over';
    sunDisc(g, 230, 270, 52, p.sun);
    band(g, 696, V.bot + 20, vg(g, 696, 1240, [p.near[0], p.near[1]]));
    stall(g, 90, 850, 1.3, ['#c2386a', '#fff0d8'], t); stall(g, 810, 850, 1.3, ['#2f8fa8', '#fff0d8'], t);
    // the balance that lies: a hidden weight under one pan
    balance(g, 450, 1020, 1.3, mix(0, 0.95, cheat), { left: (x, y) => sack(g, x, y, 0.78, { open: 1, grain: 1 }), right: (x, y) => { coins(g, x, y - 8, 0.8, 9); if (cheat > 0) { rr(g, x - 26, y + 40 + 60 * (1 - cheat), 52, 40, 8, '#4a1a48'); disc(g, x, y + 38 + 60 * (1 - cheat), 9, '#ff5a5a'); } } });
  });
}
function measure(c, { t, k }) {
  const even = k(1, 1, 7, E.io);
  const fill = k(1, 3, 6, E.io);
  const day = k(2, 0, 9, E.io);
  const p = pmix('dusk', 'dawn', k(0, 0, 9) * 0.5 + day * 0.5);
  back(c, t, p, { seed: 112, y: 760, peaks: 0.7, sun: [450, 640 - day * 90, 70], cl: 3 });
  town(c, { y: 790, style: 'town', seed: 3, s: 0.6, p, lit: 1 - day });
  front(c, t, p, { y: 860, amp: 8, seed: 5 });
  const tilt = mix(0.9, 0, even) * (1 + 0.1 * Math.sin(t * 2)) + 0.03 * Math.sin(t * 1.4) * even;
  balance(c, 450, 1030, 1.65, tilt, { left: (x, y) => { sack(c, x, y, 1, { open: 1, grain: 1 }); }, right: (x, y) => { for (let i = 0; i < 3; i++) { const s = 34 + i * 12; rr(c, x - 60 + i * 38, y - s, s, s, 6, lg(c, x - 60 + i * 38, 0, x - 20 + i * 38, 0, ['#ffe6a0', '#b8703a'])); } } });
  if (even > 0.95) glow(c, 450, 480, 300, '#fff0b8', 0.5);
  // a measure filled to the brim and over
  rr(c, 60, 980, 130, 100, 10, lg(c, 60, 0, 190, 0, ['#e8a070', '#8a4058'])); for (const y of [996, 1050]) rr(c, 56, y, 138, 12, 3, '#5a2448');
  if (fill > 0) { oval(c, 125, 980, 62, 12 + 34 * fill, '#ffd257'); for (let i = 0; i < 16; i++) oval(c, 75 + rnd(i) * 100, 976 - rnd(i + 3) * 34 * fill, 5, 3.4, i % 2 ? '#fff0b0' : '#d08a2a', i); }
  motes(c, t, { n: 22, a: day, y0: 300, y1: 960 });
}

// One stall kept honest in a street of closed shutters
function reform(c, { t, k }) {
  const shut = k(0, 1, 8, E.lin);
  const threat = k(1, 0.4, 6, E.io) * (1 - k(2, 0, 7) * 0.8);
  const hold = k(2, 0, 7, E.io);
  const p = pmix('gold', 'dusk', k(1, 0, 9));
  sky(c, p.sky, V.top, 760);
  stars(c, t, { a: p.star * 0.7, y1: 460 });
  clouds(c, t, p.cloud, { n: 3, y0: 150, y1: 280, s: 0.8 });
  const M = shade('mud', p, 0.35);
  for (let r = 0; r < 2; r++) for (let i = -4; i < 9; i++) {
    const x = i * 200 + 50 + r * 0;
    const y = 700 + r * 270;
    if (r === 1 && i === 2) continue;
    rr(c, x - 96, y - 262, 192, 266, 4, vg(c, y - 262, y, [cmix(M.a, M.b, 0.12 * ((i + 9) % 3)), cmix(M.a, M.b, 0.4)]));
    rr(c, x - 102, y - 270, 204, 18, 4, M.r);
    arch(c, x, y, 130, 200, '#2a1040');
    const o = 1 - clamp(shut * 9 - rnd(i + r * 20) * 8);
    if (o > 0) { arch(c, x, y, 130, 200, rgba('#ffd48a', o * 0.8)); jar(c, x - 26, y - 4, 0.5 * o); sack(c, x + 26, y - 2, 0.42 * o); }
    c.save(); c.beginPath(); archPath(c, x, y, 130, 200); c.clip(); for (let j = 0; j < 9; j++) rr(c, x - 66, y - 226 + j * 26 - o * 240, 132, 23, 3, j % 2 ? '#a8586a' : '#c2707a'); c.restore();
  }
  band(c, 968, V.bot + 20, vg(c, 968, 1240, [p.near[0], p.near[1]]));
  // sharp words come at it from both sides
  for (let i = 0; i < 6; i++) { const q = (t * 0.5 + i / 6) % 1; const d = i % 2 ? 1 : -1; const L = []; for (let j = 0; j < 7; j++) L.push([450 + d * (470 - q * 300) + (j % 2 ? 22 : 0), 760 + j * 36]); line(c, L, 7, '#ff6a6a', threat * Math.sin(q * Math.PI)); }
  glow(c, 450, 860, 330, '#ffe6a0', 0.6 + 0.35 * hold);
  arch(c, 450, 970, 250, 330, '#ffe9b8');
  stall(c, 450, 970, 1.7, ['#3fae90', '#fff6e0'], t);
  balance(c, 450, 890, 0.52, 0.04 * Math.sin(t * 1.4), { left: (x, y) => sack(c, x, y, 0.34, {}), right: (x, y) => rr(c, x - 16, y - 30, 32, 30, 5, '#d98a3a') });
}

// A cloud they took for shade
function canopy(c, { t, k }) {
  const leave = k(0, 0.4, 9, E.lin);
  const heat = k(1, 0, 3, E.io) * (1 - k(1, 5, 4) * 0.8);
  const cl = k(1, 3.6, 6, E.io);
  const hit = k(2, 0.8, 0.4, E.out);
  const after = k(2, 1.4, 7, E.io);
  const p = after > 0 ? pmix('storm', 'ash', after) : pmix('sand', 'storm', cl);
  const sh = hit * (1 - k(2, 1.4, 4)) * 14;
  c.translate(Math.sin(t * 47) * sh, Math.cos(t * 41) * sh);
  sky(c, [cmix(p.sky[0], '#ff8a4a', heat * 0.6), cmix(p.sky[1], '#ffb060', heat * 0.6), cmix(p.sky[2], '#ffe08a', heat * 0.6), p.sky[3]], V.top, 760);
  sunDisc(c, 450, 300, 70 + heat * 50, '#fff2b0', 1 - cl);
  town(c, { y: 800, style: 'town', seed: 3, s: 1, p, lit: 0.8 * (1 - clamp(after * 2)) * clamp(cl * 2) });
  band(c, 796, V.bot + 20, vg(c, 796, 1240, [p.near[0], p.near[1]]));
  for (let i = 0; i < 7; i++) { const L = []; for (let j = 0; j < 22; j++) L.push([V.l + ((V.r - V.l) * j) / 21, 640 + i * 34 + Math.sin(j * 0.9 + t * 4 + i) * 6]); line(c, L, 4, '#fff6d0', 0.32 * heat); }
  // the canopy
  if (cl > 0) for (let r = 3; r >= 0; r--) for (let i = 0; i < 9; i++) cloud(c, mix(1300, V.l + ((i + 0.5 * (r % 2)) * (V.r - V.l)) / 8, clamp(cl * 1.5 - i * 0.05)) + Math.sin(t * 0.5 + i) * 10, 470 - r * 92, 1.45, '#5a5288', '#1c1840', '#8f88bc', r * 7 + i, clamp(cl * 3), i % 2 ? 1 : -1);
  if (cl > 0) { oval(c, 450, 900, 520 * cl, 90 * cl, rgba('#0f0830', 0.4)); const r = clamp(cl * 2 - 0.6); for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU; steps(c, [[450 + Math.cos(a) * 520, 930 + Math.sin(a) * 160], [450 + Math.cos(a) * 170, 930 + Math.sin(a) * 40]], r, { n: 8, s0: 0.7, s1: 0.55, a: 0.5 }); } }
  if (leave > 0 && cl < 1) steps(c, curve([[640, 830], [740, 900], [860, 960], [1000, 980]]), leave, { n: 14, s0: 0.6, s1: 1, a: 0.6 * (1 - cl) });
  if (hit > 0) { for (let i = 0; i < 3; i++) { const q = clamp(k(2, 0.8 + i * 0.4, 2.4, E.out)); if (q < 1 && q > 0) ring(c, 450, 640, q * 1200, 40 * (1 - q) + 2, '#ffe0c0', 1 - q); } cracks(c, 450, 960, 560, after, p.near[1], 5, 0.4); c.fillStyle = rgba('#fff0e0', 0.8 * hit * (1 - k(2, 1, 1.2))); c.fillRect(V.l - 30, V.top - 30, V.r - V.l + 60, V.bot - V.top + 60); }
}
function lament(c, { t, k }) {
  const drift = k(0, 0, 10, E.io);
  const go = k(1, 0.4, 9, E.lin);
  const eve = k(2, 0, 10, E.io);
  const p = pmix('ash', 'dusk', 0.3 + eve * 0.7);
  sky(c, p.sky, V.top, 760);
  stars(c, t, { a: p.star * eve, y1: 520 });
  sunDisc(c, 680, 420 + eve * 120, 60, p.sun);
  clouds(c, t, p.cloud, { n: 3, y0: 170, y1: 320, s: 0.8 });
  town(c, { y: 800, style: 'town', seed: 3, s: 0.9, p });
  dune(c, { y: 800 - drift * 24, amp: 14 + drift * 14, seed: 5, lit: p.mid[0], dark: p.mid[1], rim: p.rim });
  dune(c, { y: 900, amp: 22, seed: 9, lit: p.near[0], dark: p.near[1], rim: p.rim, step: 620 });
  // the false balance lies in the sand
  group(c, { x: 250, y: 990, r: -1.18 }, (g) => balance(g, 0, 0, 0.72, 0.6));
  dune(c, { y: 1010, amp: 12, seed: 4, lit: cmix(p.near[0], p.near[1], 0.3), dark: p.near[1], rim: null, step: 500 });
  steps(c, curve([[420, 870], [560, 900], [700, 890], [820, 930], [1000, 940]]), go, { n: 20, s0: 0.6, s1: 1.05, col: '#fff0e0', a: 0.75 });
  wind(c, t, { a: 0.4, n: 8, y0: 760, y1: 1000, col: p.rim, v: 180 });
}

export default { blessed, trial, strike: strike2, oath, restored, madyan, measure, reform, canopy, lament };
