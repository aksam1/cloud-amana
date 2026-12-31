// Chapter 5: Thamud and Salih. Red rock, a sign, and three days.
import { band, clamp, clouds, cmix, disc, dk, dune, dust, E, EMBER, flame, glow, group, hill, LEAF, lg, line, lt, mesa, mix, motes, oval, peak, poly, rgba, ring, rnd, rr, sky, stars, TAU, tiles, tree, V, vg, wind } from '../kit.js';
import { archPath, cliff, colonnade, facade, field, jar, K, lantern, MAT, moon, P, pmany, pmix, rock, shade, steps, sunDisc } from '../things.js';
import { cracks, curve, front, tuft } from '../lands.js';

const RED = MAT.red;
/** The valley of the rock: two cliffs and homes cut in them. */
const valley = (c, t, p, { carve = 1, lit = 0, seed = 2, ground = 900, gap = [330, 600], back: bk = 1 } = {}) => {
  const M = shade(RED, p, 0.4);
  if (bk) mesa(c, 460, ground - 20, 300, 230, { lit: cmix(M.a, p.far[0], 0.55), dark: cmix(M.b, p.far[1], 0.5), rim: p.rim });
  cliff(c, V.l - 40, gap[0], 300, ground + 80, M, seed);
  cliff(c, gap[1], V.r + 40, 350, ground + 80, M, seed + 4);
  tiles().forEach((o) => {
    const L = o < 0 ? [[620, 0, 200, 300], [380, 0, 170, 260], [140, 0, 200, 320]] : [[80, 0, 180, 300], [240, 6, 130, 210]];
    const R = o > 0 ? [[140, 0, 200, 300], [400, 0, 170, 260], [660, 0, 200, 320]] : [[690, 6, 140, 220], [838, 0, 170, 280]];
    const S = o === 0 ? [...L, ...R] : o < 0 ? L : R;
    S.forEach(([x, y, w, h], i) => facade(c, o + x, ground + y, w, h, M, { k: clamp(carve * 1.8 - i * 0.2), lit: lit * (i % 5 === 4 ? 0.7 : 1) }));
  });
  return M;
};

// Homes cut straight into the mountain
function hijr(c, { t, k }) {
  const cut = k(1, 0.3, 8, E.lin);
  const plain2 = k(2, 0, 6, E.io);
  const p = pmix('dawn', 'sand', k(0, 0, 6));
  sky(c, p.sky, V.top, 860);
  sunDisc(c, 450, 420 - 60 * k(0, 0, 7), 62, p.sun);
  clouds(c, t, p.cloud, { n: 3, y0: 170, y1: 320, s: 0.8 });
  if (plain2 > 0) group(c, { a: plain2 }, (g) => { colonnade(g, [380, 430, 480, 530], 880, 18, 110 * plain2, shade('sand', p, 0.3), { beam: 1 }); });
  valley(c, t, p, { carve: 0.02 + cut, lit: k(2, 1, 4) * 0.6 });
  front(c, t, p, { y: 930, amp: 12, seed: 3, kind: 'dune' });
  // chips of stone fall as the fronts are cut
  if (cut > 0 && cut < 1) for (let i = 0; i < 40; i++) { const q = (t * 0.9 + rnd(i)) % 1; const x = [80, 240, 690, 838][i % 4] + (rnd(i + 0.5) - 0.5) * 170; rr(c, x + q * 20, 640 + q * 280, 9 * (1 - q * 0.4), 8, 2, i % 2 ? '#ffc49a' : '#c2506a'); }
  dust(c, t, { a: 0.5, y0: 860, y1: 1020 });
}

// Springs, palms and heavy fields
function plenty(c, { t, k }) {
  const g = k(0, 0, 6, E.io);
  const more = k(1, 0, 7, E.io);
  const p = pmix('green', 'gold', k(2, 0, 9) * 0.55);
  sky(c, p.sky, V.top, 700);
  sunDisc(c, 640, 300, 56, p.sun);
  clouds(c, t, p.cloud, { n: 3, y0: 170, y1: 320, s: 0.8 });
  valley(c, t, p, { ground: 720, seed: 5, gap: [300, 620] });
  hill(c, { y: 740, amp: 18, seed: 4, top: p.mid[0], bot: p.mid[1], rim: p.rim });
  const W = curve([[455, 730], [540, 790], [380, 850], [520, 930], [330, 1040], [420, 1400]], 10);
  for (let i = 1; i < W.length; i++) line(c, [W[i - 1], W[i]], mix(20, 170, (i / W.length) ** 1.4), '#eafff6');
  for (let i = 1; i < W.length; i++) line(c, [W[i - 1], W[i]], mix(14, 152, (i / W.length) ** 1.4), cmix(p.water[1], p.water[2], i / W.length));
  for (let i = 0; i < 14; i++) { const q = (rnd(i) + t * 0.06) % 1; const w = W[Math.floor(q * (W.length - 1))]; rr(c, w[0] - 20 + rnd(i + 2) * 40 * q, w[1], 20 + 40 * q, 4, 2, 'rgba(255,255,255,.7)'); }
  [[90, 780, 0.55], [200, 800, 0.6], [310, 780, 0.46], [640, 790, 0.56], [760, 776, 0.5], [850, 800, 0.62], [60, 900, 0.9], [220, 930, 0.95], [680, 910, 0.85], [840, 940, 1]].forEach(([x, y, s], i) => { const q = E.back(clamp(g * 2.2 - i * 0.12)); if (q > 0) tree(c, 'palm', x, y, s * q, [...p.leaf.slice(0, 4), '#ffb03a'], t); });
  field(c, t, 1010, { x0: V.l, x1: 250, n: 70, h: 110, dry: 0.75, grow: g });
  field(c, t, 1010, { x0: 600, x1: V.r + 20, n: 80, h: 120, dry: 0.75, grow: g });
  // folds for the herds
  if (more > 0) for (const [x, y, r] of [[640, 860, 90], [300, 866, 70]]) for (let i = 0; i < 13 * more; i++) { const a = -0.3 + (i / 13) * TAU * 0.92; rock(c, x + Math.cos(a) * r, y + Math.sin(a) * r * 0.26, 26, 22, shade('grey', p, 0.3), i); }
  motes(c, t, { n: 20, a: 0.8, y0: 500, y1: 1000 });
}

// Brought out of the earth and settled in it: a cut through the ground
function salih(c, { t, k }) {
  const call2 = k(1, 0.4, 3);
  const up = k(1, 1, 9, E.lin);
  const p = P.gold;
  sky(c, p.sky, V.top, 560);
  sunDisc(c, 690, 260, 54, p.sun);
  clouds(c, t, p.cloud, { n: 3, y0: 130, y1: 240, s: 0.7 });
  tiles().forEach((o) => { mesa(c, o + 120, 560, 230, 190, { lit: '#ff9a72', dark: '#a03f72', rim: '#ffe0b0' }); mesa(c, o + 760, 560, 260, 230, { lit: '#ff9a72', dark: '#a03f72', rim: '#ffe0b0' }); });
  const M = shade(RED, p, 0.25);
  [[90, 96, 150], [170, 70, 110], [720, 90, 150], [820, 80, 120]].forEach(([x, w, h], i) => facade(c, x, 562, w, h, M, { lit: call2 * (i % 2 ? 0.4 : 0.9) }));
  // the layers of the ground
  const L = [['#8fd070', 556, 30], ['#a8623f', 580, 80], ['#c8804a', 660, 90], ['#8a3f58', 750, 100], ['#5f2a5a', 850, 130], ['#3a1a50', 970, 700]];
  L.forEach(([col, y, h], i) => {
    c.beginPath();
    c.moveTo(V.l - 20, V.bot + 20);
    for (let x = V.l - 20; x <= V.r + 20; x += 30) c.lineTo(x, y + Math.sin(x * 0.012 + i * 1.7) * (i ? 12 : 3));
    c.lineTo(V.r + 20, V.bot + 20);
    c.fillStyle = col;
    c.fill();
    for (let j = 0; j < 12; j++) { const x = V.l + rnd(i * 20 + j) * (V.r - V.l); oval(c, x, y + 30 + rnd(i * 30 + j) * (h - 36), 8 + 14 * rnd(j), 5 + 8 * rnd(j + 2), i % 2 ? 'rgba(255,230,190,.25)' : 'rgba(40,10,50,.25)'); }
  });
  // roots go down, green comes up
  [[250, 1.05, 'round'], [450, 1.3, 'wide'], [610, 0.95, 'cyp']].forEach(([x, s, kd], i) => {
    const q = clamp(up * 1.8 - i * 0.3);
    const root = (x0, y0, a, l, w, n) => { if (w < 2.5 || n <= 0) return; const x1 = x0 + Math.cos(a) * l; const y1 = y0 + Math.sin(a) * l; line(c, [[x0, y0], [(x0 + x1) / 2 + 8, (y0 + y1) / 2], [x1, y1]], w, '#ffd6a0', 0.9); root(x1, y1, a - 0.5, l * 0.74, w * 0.66, n - 1); root(x1, y1, a + 0.45, l * 0.7, w * 0.66, n - 1); };
    if (q > 0.05) root(x, 562, Math.PI / 2, 92 * q * s, 16 * q, 5);
    const g = E.back(clamp(q * 1.6 - 0.5));
    if (g > 0) tree(c, kd, x, 574, 0.5 * s * g, LEAF.gold, t);
    if (q <= 0.4) { oval(c, x, 610, 12, 9, '#ffe6b0'); }
  });
  for (let i = 0; i < 26; i++) tuft(c, t, V.l + ((i + 0.5) * (V.r - V.l)) / 26, 560, 0.42 * clamp(up * 3 - rnd(i)), i % 2 ? '#c4f08a' : '#5fc07a', 4);
  // water in the deep ground
  for (let i = 0; i < 4; i++) rr(c, V.l + ((i * 330 + t * 8) % (V.r - V.l + 200)) - 100, 902 + (i % 2) * 30, 190, 12, 6, rgba('#7fe0f0', 0.5));
}

// A hall in the rock, and through its door one great stone
function doubt(c, { t, k }) {
  const look = k(1, 0.4, 7, E.io) * 0.6 + k(2, 0, 9, E.io) * 0.4;
  const p = P.dusk;
  const z = 1 + look * 0.75;
  group(c, { x: 450, y: 700, s: z }, (g) => {
    g.translate(-450, -700);
    g.save();
    g.beginPath();
    archPath(g, 450, 880, 300, 460);
    g.clip();
    sky(g, p.sky, 380, 880);
    stars(g, t, { n: 60, a: 0.7, y0: 380, y1: 700 });
    peak(g, 330, 850, 200, 130, K(p));
    peak(g, 590, 850, 200, 100, K(p));
    band(g, 840, 900, vg(g, 840, 900, p.mid));
    rock(g, 450, 866, 170, 170, shade(RED, p, 0.15), 6);
    glow(g, 450, 790, 170, '#ff9a72', 0.3 + 0.3 * look);
    g.restore();
    const M = shade(RED, p, 0.3);
    g.save();
    g.beginPath();
    g.rect(V.l - 30, V.top - 20, V.r - V.l + 60, V.bot - V.top + 40);
    archPath(g, 450, 880, 300, 460);
    g.fillStyle = lg(g, 0, 200, 0, 1200, ['#6a2458', '#8a3560', '#4a1a50']);
    g.fill('evenodd');
    g.restore();
    for (let r = 0; r < 16; r++) line(g, [[V.l, 180 + r * 44], [290, 176 + r * 44]], 3, 'rgba(255,190,160,.12)');
    for (let r = 0; r < 16; r++) line(g, [[610, 176 + r * 44], [V.r, 180 + r * 44]], 3, 'rgba(255,190,160,.12)');
    g.beginPath(); archPath(g, 450, 880, 300, 460); g.lineWidth = 16; g.strokeStyle = M.r; g.stroke();
    colonnade(g, [60, 215], 900, 46, 520, M, {});
    colonnade(g, [685, 840], 900, 46, 520, M, {});
    band(g, 880, V.bot + 30, vg(g, 880, 1200, ['#7a2f66', '#2a0f3f']));
    poly(g, [[310, 882], [590, 882], [760, 1200], [140, 1200]], rgba('#ff9a8a', 0.2));
    [[130, '#c2386a'], [770, '#7a3fb0']].forEach(([x, col]) => { rr(g, x - 80, 906, 160, 44, 20, lg(g, x - 80, 0, x + 80, 0, [lt(col, 0.2), dk(col, 0.3)])); rr(g, x - 60, 878, 120, 44, 18, lt(col, 0.3)); });
    lantern(g, 215, 420, 1.1, t, 1, 200);
    lantern(g, 685, 420, 1.1, t + 2, 1, 200);
  });
}

/** A camel's print: two broad toes on a soft pad. */
const pad = (c, x, y, s, r, a = 1, col = '#7a3058') => group(c, { x, y, r, s, a }, (g) => { oval(g, 0, 2, 17, 19, rgba(col, 0.35)); oval(g, -8, -4, 8, 14, rgba(col, 0.75), -0.1); oval(g, 8, -4, 8, 14, rgba(col, 0.75), 0.1); });
const pads = (c, Pt, k, { n = 16, s0 = 1.2, s1 = 0.5, col } = {}) => { const L = curve(Pt, 14); for (let i = 0; i < n * k; i++) { const u = (i / n) * (L.length - 2); const j = Math.floor(u); const [x, y] = L[j]; const [x2, y2] = L[j + 1]; const r = Math.atan2(y2 - y, x2 - x) + Math.PI / 2; const s = mix(s0, s1, i / n); pad(c, x + (i % 2 ? 20 : -20) * s * Math.cos(r), y + (i % 2 ? 9 : -9) * s, s, r, clamp(n * k - i), col); } };

// A sign no one could deny: only its tracks are shown
function camel(c, { t, k }) {
  const come = k(1, 1, 8, E.lin);
  const green = k(2, 0, 8, E.io);
  const p = pmix('sand', 'green', green * 0.35);
  sky(c, p.sky, V.top, 800);
  sunDisc(c, 220, 280, 56, p.sun);
  clouds(c, t, p.cloud, { n: 3, y0: 170, y1: 330, s: 0.8 });
  tiles().forEach((o) => { mesa(c, o + 90, 830, 260, 220, { lit: '#ffb48a', dark: '#c8688a', rim: '#fff0c8' }); mesa(c, o + 840, 830, 240, 260, { lit: '#ffb48a', dark: '#c8688a', rim: '#fff0c8' }); });
  dune(c, { y: 810, amp: 16, seed: 3, lit: p.mid[0], dark: p.mid[1], rim: p.rim });
  rock(c, 420, 900, 420, 400, RED, 11);
  rock(c, 610, 905, 170, 150, shade(RED, P.gold, 0.3), 4);
  dune(c, { y: 900, amp: 18, seed: 6, lit: p.near[0], dark: p.near[1], rim: p.rim, step: 640 });
  for (let i = 0; i < 3; i++) { const q = (t * 0.3 + i / 3) % 1; ring(c, 700, 940, 40 + 260 * q, 6 * (1 - q) + 1, '#fff0c8', clamp(come * 5) * (1 - come) * (1 - q), 0.24); }
  pads(c, [[720, 930], [640, 970], [470, 990], [330, 1050], [260, 1160]], come, { n: 18, s0: 0.62, s1: 1.7 });
  dust(c, t, { a: clamp(come * 4) * (1 - come * 0.6), y0: 880, y1: 1040, n: 50 });
  if (green > 0) for (let i = 0; i < 30; i++) { const x = V.l + rnd(i) * (V.r - V.l); tuft(c, t, x, 960 + rnd(i + 3) * 120, 0.8 * E.back(clamp(green * 2 - rnd(i + 5))), i % 2 ? '#8fe07a' : '#3fae78', 5); }
}

// One day hers, the next day theirs
function drink(c, { t, k }) {
  const d = k(0, 0.6, 8, E.lin) * 2.98 + k(1, 0, 9, E.lin) * 3 + k(2, 0, 10, E.lin) * 0;
  const day = Math.floor(d + 0.001);
  const f = d - day;
  const night = f > 0.8 ? Math.sin(((f - 0.8) / 0.2) * Math.PI) : 0;
  const hers = day % 2 === 0;
  const p = pmix('green', 'night', night);
  const M = shade(RED, p, 0.4);
  sky(c, p.sky, V.top, 760);
  stars(c, t, { a: p.star, y1: 600 });
  sunDisc(c, mix(120, 780, clamp(f / 0.8)), 400 - Math.sin(clamp(f / 0.8) * Math.PI) * 130, 50, p.sun, 1 - night);
  cliff(c, V.l - 40, 250, 420, 820, M, 3);
  cliff(c, 690, V.r + 40, 380, 820, M, 9);
  front(c, t, p, { y: 800, amp: 16, seed: 5 });
  for (const [x, s] of [[70, 0.8], [830, 0.86], [180, 0.6]]) tree(c, 'palm', x, 830, s, p.leaf, t);
  // the shared water
  oval(c, 450, 930, 300, 84, shade('grey', p, 0.3).b);
  for (let i = 0; i < 22; i++) { const a = (i / 22) * TAU; rock(c, 450 + Math.cos(a) * 290, 944 + Math.sin(a) * 78, 66, 44, shade('grey', p, 0.3), i); }
  oval(c, 450, 928, 252, 58, lg(c, 0, 870, 0, 990, p.water));
  for (let i = 0; i < 3; i++) { const q = (t * 0.3 + i / 3) % 1; ring(c, hers ? 330 : 570, 926, 20 + 150 * q, 5 * (1 - q) + 1, '#ffffff', 1 - q, 0.24); }
  const a = hers ? 1 - night : 1 - night;
  if (hers) group(c, { a }, (g) => pads(g, [[-20, 1130], [140, 1090], [250, 1030], [300, 1010]], clamp(f * 3), { n: 9, s0: 1.4, s1: 0.8 }));
  else group(c, { a }, (g) => [[620, 1040, 0.8], [700, 1064, 1], [790, 1040, 0.85], [850, 1080, 1]].forEach(([x, y, s], i) => { const q = E.back(clamp(f * 6 - i * 0.5)); if (q > 0) jar(g, x, y, s * q, [['#5fb8c8', '#2a5a94'], ['#ff9a7a', '#a8406a']][i % 2]); }));
  // the days, taken in turn
  for (let i = 0; i < 6; i++) { const on = i <= day && d > 0; const x = 200 + i * 100; const cur = i === day ? 1 : 0; rr(c, x - 36, 150 - cur * 6, 72, 72, 20, on ? (i % 2 ? '#5fc8d8' : '#ffb45a') : 'rgba(255,255,255,.28)'); if (i % 2) jar(c, x, 214 - cur * 6, 0.62, ['#ffffff', '#cfeef4']); else pad(c, x, 190 - cur * 6, 1.15, 0, 1, '#ffffff'); }
}

// Nine against one sign
function nine(c, { t, k }) {
  const nineK = k(0, 0.6, 7, E.lin);
  const go = k(1, 0, 9, E.io);
  const dawn = k(2, 0, 7, E.io);
  const doom = k(3, 0, 10, E.io);
  const p = dawn > 0 ? pmix('night', doom > 0 ? 'ash' : 'dusk', dawn * 0.75) : P.night;
  sky(c, p.sky, V.top, 760);
  stars(c, t, { a: 1 - dawn * 0.8, y1: 640 });
  moon(c, 690, 230, 46, 0.3, 1 - dawn);
  valley(c, t, p, { ground: 740, seed: 7, gap: [310, 590] });
  front(c, t, p, { y: 770, amp: 14, seed: 4 });
  // the water, and tracks beside it that end
  oval(c, 640, 960, 200, 50, shade('grey', p, 0.4).b);
  oval(c, 640, 956, 176, 38, lg(c, 0, 920, 0, 1000, p.water));
  pads(c, [[940, 1130], [830, 1090], [760, 1030], [700, 1020]], 1, { n: 8, s0: 1.3, s1: 0.8, col: '#cfd8ff' });
  for (let i = 0; i < 9; i++) {
    const q = E.back(clamp(nineK * 10 - i)) * (1 - dawn);
    if (q <= 0) continue;
    const a0 = [70 + (i % 5) * 92, 860 + (i % 2) * 40 + Math.floor(i / 5) * 60];
    const x = mix(a0[0], 420 + (i % 3) * 60, go);
    const y = mix(a0[1], 900 + Math.floor(i / 3) * 46, go);
    line(c, [[x, y], [x, y - 60 * q]], 8, '#3a1a40');
    flame(c, x, y - 54 * q, 66 * q, t, EMBER, { halo: '#ff3b4a', seed: i });
  }
  glow(c, 480, 900, 420, '#ff3b4a', 0.35 * go * (1 - dawn));
  if (dawn > 0) { wind(c, t, { a: dawn * 0.4, n: 7, y0: 800, y1: 1040, col: '#e8d8e8', v: 200 }); cracks(c, 640, 1010, 360, doom, p.near[1], 6); clouds(c, t, p.cloud, { n: 5, y0: 160, y1: 360, s: 1.2, a: doom, seed: 7 }); }
}

// Three days counted out
function three(c, { t, k }) {
  const d = k(1, 0, 9.5, E.lin) * 2.99;
  const leave = k(2, 0, 2.4, E.io);
  const day = Math.min(2, Math.floor(d));
  const f = d - Math.floor(d);
  const night = leave > 0 ? 1 : f > 0.62 ? Math.sin(((f - 0.62) / 0.38) * Math.PI * 0.5) : f < 0.1 && d > 1 ? 1 - f * 10 : 0;
  const base = ['gold', 'dusk', 'ember'][day];
  const p = pmix(base, 'night', night);
  sky(c, p.sky, V.top, 860);
  stars(c, t, { a: Math.max(night, p.star), y1: 640 });
  sunDisc(c, mix(180, 720, clamp(f / 0.7)), 480 - Math.sin(clamp(f / 0.7) * Math.PI) * 160, 56, p.sun, 1 - night);
  valley(c, t, p, { ground: 880, seed: 3, lit: Math.max(night, 0.2) });
  front(c, t, p, { y: 900, amp: 12, seed: 6, kind: 'dune' });
  const show = k(0, 1, 2);
  for (let i = 0; i < 3; i++) {
    const gone = i < day || (i === day && (f > 0.95 || leave > 0)) ? 1 : 0;
    const x = 350 + i * 100;
    const cur = !gone && i === day;
    if (cur) glow(c, x, 210, 90, '#ffd98a', show * 0.8);
    c.save();
    c.globalAlpha = show;
    disc(c, x, 210, 34, gone ? 'rgba(255,255,255,.2)' : ['#ffe08a', '#ff9a5a', '#ff4f5a'][i]);
    disc(c, x, 210, 22, gone ? 'rgba(255,255,255,.12)' : ['#fff6d0', '#ffd0a0', '#ff9a8a'][i]);
    c.restore();
  }
  if (leave > 0) {
    const go = k(2, 1, 10, E.lin);
    const W = curve([[455, 880], [400, 930], [500, 1000], [420, 1090], [560, 1260]]);
    for (const d2 of [-1, 0, 1]) steps(c, W.map(([x, y], i) => [x + d2 * 28 * (0.3 + i / W.length), y]), clamp(go * 1.2 - Math.abs(d2) * 0.1), { n: 28, s0: 0.35, s1: 1.4, col: '#cfd8ff', a: 0.85 });
    const j = Math.min(W.length - 1, Math.floor(go * (W.length - 1)));
    lantern(c, W[j][0], W[j][1] - 20, mix(0.35, 1.2, go), t, 1, 0);
  }
}

// One blast
function blast(c, { t, k }) {
  const hit = k(1, 0.6, 0.35, E.out);
  const roll = k(1, 0.6, 5, E.out);
  const off = k(2, 0, 6, E.lin);
  const rest = k(3, 0, 9);
  const sh = hit * (1 - k(1, 2, 5)) * 16;
  const p = pmix('ash', 'dusk', rest * 0.4);
  c.translate(Math.sin(t * 47) * sh, Math.cos(t * 39) * sh * 0.7);
  sky(c, p.sky, V.top, 860);
  clouds(c, t * 0.4, p.cloud, { n: 5, y0: 150, y1: 420, s: 1.2 });
  valley(c, t, p, { ground: 880, seed: 3, lit: 1 - Math.max(off * 1.3 - 0.1, hit * 0.4) });
  front(c, t, p, { y: 900, amp: 12, seed: 6, kind: 'dune' });
  cracks(c, 455, 960, 640, roll, p.near[1], 8, 0.4);
  if (roll > 0) {
    for (const [a, b, s] of [[70, 470, 3], [220, 520, 5], [690, 520, 7], [840, 500, 2], [150, 640, 9], [790, 660, 4]]) cracks(c, a, b, 84, roll, '#3a1038', s, 1);
    for (let i = 0; i < 5; i++) { const q = clamp(k(1, 0.6 + i * 0.35, 2.6, E.out)); if (q > 0 && q < 1) ring(c, 455, 640, q * 1200, 46 * (1 - q) + 2, i % 2 ? '#ffffff' : '#ffd9c0', (1 - q) * 0.9); }
    for (let i = 0; i < 34; i++) { const q = clamp(k(1, 0.8 + rnd(i) * 2, 1.8, E.in)); const x = [40, 200, 300, 620, 720, 880][i % 6] + (rnd(i + 0.4) - 0.5) * 120; if (q > 0) rock(c, x, mix(330, 930 + rnd(i + 2) * 60, q), 26 + 34 * rnd(i + 5), 22 + 22 * rnd(i + 6), shade(RED, p, 0.4), i); }
    dust(c, t, { a: (1 - rest * 0.8), n: 90, y0: 640, y1: 1040, v: 60, col: '#f0d8d0', r: 9 });
    band(c, 700, 1100, vg(c, 700, 1100, [rgba('#e8d0c8', 0), rgba('#e8d0c8', 0.5 * roll * (1 - rest * 0.7)), rgba('#e8d0c8', 0)]));
  }
  c.fillStyle = rgba('#fff4e8', 0.8 * hit * (1 - k(1, 0.8, 1.2)));
  c.fillRect(V.l - 40, V.top - 40, V.r - V.l + 80, V.bot - V.top + 80);
}

// The road away; and the houses that still stand open in the rock
function farewell(c, { t, k }) {
  const go = k(1, 0, 9, E.lin);
  const now = k(2, 0, 8, E.io);
  const p = now > 0 ? pmany([['dusk', 0], ['night', 0.35], ['dawn', 0.7], ['sand', 1]], now) : P.dusk;
  sky(c, p.sky, V.top, 700);
  stars(c, t, { a: p.star, y1: 560, dy: now * 300 });
  sunDisc(c, 240, 420, 56, p.sun, 1 - p.star * 0.8);
  clouds(c, t + now * 90, p.cloud, { n: 3, y0: 170, y1: 330, s: 0.8 });
  const M = shade(RED, p, 0.35);
  cliff(c, 330 - (V.l < 0 ? 500 : 0), V.r + 40, 330, 860, M, 12);
  [[470, 150, 250], [630, 180, 330], [810, 160, 270]].forEach(([x, w, h], i) => facade(c, x, 830, w, h, M, { lit: 0, steps: 1 }));
  for (const o of tiles().slice(1)) if (o > 0) facade(c, o + 200, 830, 190, 320, M, {});
  // sand drifts into the doorways as the ages pass
  dune(c, { y: 850 - now * 26, amp: 18 + now * 14, seed: 4, lit: p.mid[0], dark: p.mid[1], rim: p.rim });
  dune(c, { y: 950, amp: 26, seed: 9, lit: p.near[0], dark: p.near[1], rim: p.rim, step: 620 });
  for (const d of [0, 1, 2]) steps(c, curve([[520 + d * 26, 880], [400 + d * 24, 920], [250 + d * 20, 910], [120 + d * 14, 950], [-60, 980 + d * 20]]), clamp(go * 1.2 - d * 0.1), { n: 22, s0: 0.5, s1: 0.95, a: 0.5 * (1 - now) });
  wind(c, t, { a: 0.35, n: 7, y0: 700, y1: 960, col: p.rim, v: 200 });
}

export default { hijr, plenty, salih, doubt, camel, drink, nine, three, blast, farewell };
