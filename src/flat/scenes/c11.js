// Chapter 11: Musa. The river, the desert, the mountain. The serpent and the shining hand are told, not drawn.
import { band, clamp, clouds, cmix, disc, dune, dust, E, FIRE, flame, glow, group, hill, LEAF, lg, line, lmix, mesa, mix, motes, oval, peak, poly, rgba, ridgeY, ring, rnd, rr, sky, sparkle, stars, TAU, tiles, tree, V, vg, water, wind } from '../kit.js';
import { banner, chest, cliff, column, cup, house, jar, K, lamp, MAT, moon, P, pmany, pmix, room, shade, staff, steps, sunDisc, tent, town, wall, well } from '../things.js';
import { back, curve, front, nile, palace, reeds, snakeTrack, tuft } from '../lands.js';

const hut = (c, x, y, s, p, lit, i) => house(c, x, y, 96 * s, 66 * s, shade('mud', p, 0.4), { roof: 'flat', lit, seed: i, win: 1 });

// A great house, and the small lamps under it
function pharaoh(c, { t, k }) {
  const rise = k(0, 0.4, 7, E.io);
  const out = k(1, 1, 8, E.lin);
  const p = pmix('gold', 'ember', k(1, 0, 9));
  nile(c, t, p, { y: 620, near: 0, sun: [450, 330, 70], style: 'city', s: 0.4 });
  band(c, 720, V.bot + 20, vg(c, 720, 1240, [p.near[0], p.near[1]]));
  palace(c, t, p, 450, 860, 0.7 + 0.34 * rise, { lit: 0.6 });
  for (const x of [80, 820]) { poly(c, [[x - 26, 880], [x - 16, 880 - 430 * rise], [x, 836 - 430 * rise], [x + 16, 880 - 430 * rise], [x + 26, 880]], lg(c, x - 26, 0, x + 26, 0, ['#ffe6b0', '#c8785a'])); }
  poly(c, [[V.l, 880], [V.r, 880], [V.r, 1200], [V.l, 1200]], rgba('#24083a', 0.35 * rise));
  for (let i = 0; i < 14; i++) { const x = 50 + (i % 7) * 134 + Math.floor(i / 7) * 56; const y = 970 + Math.floor(i / 7) * 72; const on = i % 2 ? 1 : 1 - clamp(out * 8 - i / 2); hut(c, x, y, 1, p, on, i); if (on > 0) glow(c, x - 20, y - 20, 70, '#ffc56b', 0.6 * on); }
}

// Reeds, a basket, a promise
function basketScene(c, { t, k }) {
  const calm = k(0, 0, 8);
  const set = k(1, 0.8, 6, E.io);
  const p = pmix('night', 'dawn', k(1, 0, 12) * 0.3 + k(2, 0, 10) * 0.5);
  sky(c, p.sky, V.top, 700);
  stars(c, t, { n: 120, a: p.star, y1: 560 });
  moon(c, 640, 270, 50, 0.7, 1 - k(2, 0, 8) * 0.8);
  dune(c, { y: 660, amp: 22, seed: 4, lit: p.far[0], dark: p.far[1], rim: p.rim });
  town(c, { x0: 520, y: 700, style: 'city', seed: 5, s: 0.44, p, lit: 0.7 });
  water(c, t, 700, p.water, { wave: 5, h: 360, lines: 30, rim: p.rim });
  if (set < 0.02 || true) { const x = mix(180, 470, set); const y = mix(900, 860, set) + Math.sin(t * 1.2) * 6; for (let i = 0; i < 3; i++) { const q = (t * 0.25 + i / 3) % 1; ring(c, x, y + 6, 90 + q * 170, 5 * (1 - q) + 1, '#ffffff', (1 - q) * 0.7, 0.2); } glow(c, x, y - 30, 230, '#ffe6a0', 0.35 + 0.35 * set); group(c, { x, y, r: Math.sin(t * 0.9) * 0.04 }, (g) => { chest(g, 0, 0, 1.2, { lid: 1 }); }); oval(c, x, y + 8, 120, 14, rgba(p.water[2], 0.5)); }
  for (const [x, s] of [[40, 1.2], [150, 0.9], [780, 0.9], [870, 1.2], [690, 0.7]]) reeds(c, t, x, 1010, s, [cmix('#6fd08a', p.near[0], 0.4), cmix('#1f7a74', p.near[1], 0.4), '#c9794a'], 9);
  hill(c, { y: 1000, amp: 12, seed: 6, top: p.near[0], bot: p.near[1], rim: p.rim });
  for (let i = 0; i < 7; i++) { const q = (t * 0.2 + rnd(i)) % 1; disc(c, rnd(i + 3) * 900, 620 + rnd(i) * 300, 4 * Math.sin(q * Math.PI) * calm, '#ffe9a0'); }
}

// The palace steps at the water
function asiya(c, { t, k }) {
  const come = k(0, 0.4, 8, E.io);
  const warm = k(1, 0.6, 7, E.io);
  const p = pmix('dawn', 'eve', warm);
  sky(c, p.sky, V.top, 640);
  sunDisc(c, 230, 300, 56, p.sun);
  clouds(c, t, p.cloud, { n: 2, y0: 160, y1: 280, s: 0.7 });
  palace(c, t, p, 640, 700, 0.84, { lit: warm * 0.8 });
  const M = shade('lime', p, 0.3);
  band(c, 696, 760, vg(c, 696, 760, [M.r, M.a]));
  for (let i = 0; i < 5; i++) band(c, 756 + i * 26, 784 + i * 26, cmix(M.r, M.b, 0.12 + i * 0.13));
  for (const x of [90, 220]) { column(c, x, 760, 46, 330, M, { cap: 'lotus' }); }
  tree(c, 'palm', 340, 760, 0.7, p.leaf, t);
  water(c, t, 884, p.water, { wave: 4, h: 260, lines: 24, rim: '#ffffff' });
  for (let i = 0; i < 8; i++) { const x = 90 + ((i * 131) % 740); const y = 930 + ((i * 47) % 90); oval(c, x, y, 40, 11, '#3fae78'); if (i % 2) for (let j = -2; j < 3; j++) oval(c, x + j * 7, y - 16, 6, 17, j % 2 ? '#ffb0d0' : '#ffffff', j * 0.35); }
  const x = mix(-140, 560, come);
  const y = mix(990, 900, come) + 5 * Math.sin(t * 1.2) * (1 - warm);
  glow(c, x, y - 30, 220 + 90 * warm, '#ffe6a0', 0.4 + 0.4 * warm);
  chest(c, x, y, 0.96, { lid: 1 - clamp(warm * 3) });
  if (warm > 0.3) { oval(c, x, y - 58, 74, 14, '#fff6e8'); oval(c, x - 10, y - 62, 50, 9, '#bfe0ff'); }
  for (const xx of [50, 860]) reeds(c, t, xx, 1060, 0.9);
  motes(c, t, { n: 22, a: warm, y0: 380, y1: 980 });
}

// Steps along the bank, and one lamp in a small house
function nursed(c, { t, k }) {
  const walk = k(0, 0.4, 8, E.lin);
  const inn = k(1, 0, 2.6, E.io);
  const home = k(2, 0, 3, E.io);
  const sure = k(3, 0, 8);
  if (inn < 1) group(c, { a: 1 - inn }, (g) => {
    const p = P.dawn;
    sky(g, p.sky, V.top, 700); stars(g, t, { a: 0.5, y1: 420 }); sunDisc(g, 680, 560, 58, p.sun);
    palace(g, t, p, 790, 700, 0.34, { lit: 1 });
    water(g, t, 696, p.water, { wave: 3, h: 180, lines: 20, rim: p.rim });
    const q = mix(120, 640, walk); chest(g, q, 780 + 4 * Math.sin(t), 0.4, { lid: 1 });
    hill(g, { y: 850, amp: 16, seed: 5, top: p.near[0], bot: p.near[1], rim: p.rim });
    for (let i = 0; i < 9; i++) reeds(g, t, 40 + i * 106, 890 + (i % 2) * 14, 0.62);
    steps(g, curve([[40, 980], [240, 950], [450, 975], [640, 940]]), walk, { n: 17, s0: 0.8, s1: 0.7, col: '#fff0d8', a: 0.85 });
  });
  if (inn > 0 && home < 1) group(c, { a: inn * (1 - home) }, (g) => {
    room(g, t, { M: MAT.sand, y: 880, floor: ['#d89a8a', '#3a1a50'], frieze: ['#2f9fb0', '#ffd06a'], win: [690, 580, 170, 270, '#ffd9b0'] });
    // cup after cup turned away
    const no = k(1, 1, 6, E.lin);
    for (let i = 0; i < 6; i++) { const e = E.back(clamp(no * 7 - i)); if (e > 0) { cup(g, 110 + i * 84, 1000 + (i % 2) * 40, 0.62 * e, ['#e8e0f0', '#8a7ab0']); } }
    chest(g, 330, 890, 1.3, { lid: 0 }); oval(g, 330, 812, 96, 17, '#fff6e8'); oval(g, 318, 808, 62, 10, '#bfe0ff');
    const s = k(1, 7, 2, E.back); if (s > 0) { glow(g, 690, 820, 260, '#fff0c0', 0.6 * s); steps(g, [[900, 1040], [760, 990], [640, 960]], s, { n: 7, s0: 0.9, s1: 0.8, col: '#fff0d8', a: 0.9 }); }
  });
  if (home > 0) group(c, { a: home }, (g) => {
    room(g, t, { M: shade('mud', P.gold, 0.15), y: 900, floor: ['#b86a6a', '#3a1a50'], beams: 1, win: [190, 600, 120, 190, '#ffd08a'] });
    glow(g, 500, 800, 560, '#ffdf9a', 0.55 + 0.25 * sure);
    // the same basket, by the fire at home
    chest(g, 500, 960, 1.4, {}); oval(g, 500, 876, 104, 18, '#fff6e8'); oval(g, 488, 872, 66, 10, '#ffd0dc');
    lamp(g, 700, 910, 1.2, t, 1); jar(g, 300, 910, 1.1);
    rr(g, 610, 560, 230, 16, 5, '#a8586a'); for (let i = 0; i < 4; i++) jar(g, 640 + i * 54, 562, 0.5, [['#7fd0d8', '#2a6a98'], ['#ffb07a', '#a8486a']][i % 2]);
    motes(g, t, { n: 26, a: sure, y0: 380, y1: 980 });
  });
}

// One blow, and a night of asking forgiveness
function blow(c, { t, k }) {
  const grow = k(0, 0.4, 8, E.io);
  const fight = k(1, 0, 2, E.io);
  const hit = k(1, 4.4, 0.3, E.out);
  const night = k(2, 0, 4, E.io);
  const peace = k(2, 5, 6, E.io) * 0.6 + k(3, 0, 8) * 0.4;
  const p = night > 0 ? pmix('dusk', 'night', night) : pmix('sand', 'dusk', fight);
  if (fight < 1) group(c, { a: 1 - fight }, (g) => {
    nile(g, t, P.sand, { y: 600, near: 0 }); band(g, 800, V.bot + 20, vg(g, 800, 1240, ['#ffe6c0', '#c88a8a', '#4a2258']));
    palace(g, t, P.sand, 250, 820, 0.62, { lit: 0.3 });
    tree(g, 'palm', 640, 960, mix(0.5, 1.4, grow), LEAF.green, t); oval(g, 640, 962, 110, 18, rgba('#4a2258', 0.35));
  });
  if (fight > 0) group(c, { a: fight }, (g) => {
    const sh = hit * (1 - k(1, 4.7, 1.5)) * 12;
    g.translate(Math.sin(t * 50) * sh, 0);
    sky(g, p.sky, V.top, 700); stars(g, t, { a: p.star, n: 130, y1: 620 });
    town(g, { y: 700, style: 'city', seed: 9, s: 0.9, p, lit: night * 0.7 });
    band(g, 696, V.bot + 20, vg(g, 696, 1240, [p.near[0], p.near[1]]));
    town(g, { x0: V.l, x1: 170, y: 960, style: 'city', seed: 12, s: 1.7, p, lit: night * 0.6 }); town(g, { x0: 690, x1: V.r, y: 960, style: 'city', seed: 14, s: 1.7, p, lit: night * 0.6 });
    // the scuffle is a turn of dust in the lane; then it is over
    const w = fight * (1 - k(1, 5.4, 3));
    for (let i = 0; i < 40; i++) { const a = t * (2 + rnd(i)) + i; const r = 40 + 130 * rnd(i + 2); disc(g, 450 + Math.cos(a) * r, 920 + Math.sin(a) * r * 0.36 - rnd(i + 5) * 90, (8 + 18 * rnd(i + 7)) * w, rgba(i % 2 ? '#ffe0c0' : '#d89a8a', 0.55)); }
    if (hit > 0 && hit < 1.01) { const q = k(1, 4.4, 1.6, E.out); if (q < 1) ring(g, 450, 900, q * 420, 26 * (1 - q) + 1, '#ffffff', 1 - q, 0.4); }
    // what is left: a staff fallen, not to be lifted again
    if (hit > 0) group(g, { x: 400, y: 970, r: 1.45 }, (h) => { rr(h, -7, -150, 14, 180, 6, '#a8586a'); });
    if (night > 0) { glow(g, 450, 930, 420, '#cfdcff', 0.35 * night, 0.4); for (let i = 0; i < 26; i++) { const q = (t * 0.09 + rnd(i)) % 1; disc(g, 450 + (rnd(i + 0.3) - 0.5) * 560 * q, 930 - q * 620, 4 * Math.sin(q * Math.PI) * night, '#fff2d0'); } motes(g, t, { n: 28, a: peace, y0: 300, y1: 980, col: '#dfe8ff' }); }
  });
}

// Alone over the desert
function flight(c, { t, k }) {
  const warn = k(0, 0.4, 7, E.lin);
  const go = k(1, 0, 3, E.io);
  const far = k(1, 2, 10, E.lin) * 0.7 + k(2, 0, 10, E.lin) * 0.3;
  if (go < 1) group(c, { a: 1 - go }, (g) => {
    const p = P.dusk;
    sky(g, p.sky, V.top, 760); stars(g, t, { a: 0.7, y1: 500 }); sunDisc(g, 220, 620, 60, p.sun);
    town(g, { y: 720, style: 'city', seed: 9, s: 1, p, lit: 0.8 });
    wall(g, { y: 840, h: 200, M: shade('sand', p, 0.45), gx: 560, gw: 160, open: 1 });
    band(g, 836, V.bot + 20, vg(g, 836, 1240, [p.near[0], p.near[1]]));
    steps(g, curve([[-40, 900], [160, 880], [360, 910], [540, 870]]), warn, { n: 18, s0: 0.8, s1: 0.8, col: '#ffb0a0', a: 0.9 });
    steps(g, curve([[570, 880], [600, 960], [540, 1060], [600, 1200]]), clamp(warn * 2 - 1), { n: 12, s0: 0.9, s1: 1.4, col: '#fff0d8', a: 0.9 });
    for (let i = 0; i < 5; i++) banner(g, 120 + i * 60, 660, 70, '#e8506a', t);
  });
  if (go > 0) group(c, { a: go }, (g) => {
    const p = pmany([['dusk', 0], ['night', 0.3], ['dawn', 0.65], ['sand', 1]], far);
    sky(g, p.sky, V.top, 700); stars(g, t, { a: p.star, n: 130, y1: 600, dy: far * 120 }); if (far > 0.5) sunDisc(g, 680, 700 - (far - 0.5) * 700, 58, p.sun);
    clouds(g, t, p.cloud, { n: 2, y0: 200, y1: 320, s: 0.7 });
    [[680, 34, 3, p.far], [760, 46, 6, p.mid], [880, 60, 9, p.near]].forEach(([y, amp, s, C], i) => dune(g, { y, amp, seed: s, lit: C[0], dark: C[1], rim: p.rim, step: 420 + i * 120, dx: far * (40 + i * 60) }));
    steps(g, curve([[-40, 1190], [180, 1090], [360, 1070], [470, 960], [430, 880], [560, 800], [640, 740], [760, 690]]), far, { n: 42, s0: 1.4, s1: 0.3, col: '#ffffff', a: 0.8 });
    // far ahead: a green edge
    if (far > 0.6) { const q = clamp(far * 2.4 - 1.4); [[780, 0.2], [820, 0.24], [860, 0.2]].forEach(([x, s]) => tree(g, 'palm', x, 674, s * q, LEAF.green, t)); }
  });
}

// The well of Madyan, and the shade beside it
function shepherds(c, { t, k }) {
  const busy = 1 - k(1, 4, 5, E.io);
  const pour = k(1, 0.6, 5, E.io);
  const shade2 = k(1, 5, 5, E.io);
  const p = pmix('sand', 'gold', k(1, 0, 11) * 0.7 + k(2, 0, 9) * 0.3);
  back(c, t, p, { seed: 122, y: 700, peaks: 0.7, pk: 'mesa', sun: [250, 290, 58], cl: 2 });
  front(c, t, p, { y: 820, amp: 10, seed: 6 });
  well(c, 330, 960, 1.6, MAT.grey, { bucket: 0.5 + 0.5 * Math.sin(t * 1.2) });
  // troughs: the crowded one, and the one that waits
  const trough = (x, y, w, fill) => { rr(c, x - w / 2, y - 44, w, 48, 10, lg(c, x - w / 2, 0, x + w / 2, 0, ['#d9d0dc', '#8a7ca0'])); oval(c, x, y - 42, w * 0.46, 13, '#4a3a60'); if (fill > 0) oval(c, x, y - 42 + 3 * (1 - fill), w * 0.44 * fill, 11 * fill, '#5fd0ea'); };
  trough(130, 1050, 190, 1);
  trough(560, 1040, 200, pour);
  if (pour > 0 && pour < 1) { c.beginPath(); c.moveTo(430, 870); c.quadraticCurveTo(520, 850, 548, 990); c.lineWidth = 18; c.lineCap = 'round'; c.strokeStyle = '#8feaf4'; c.stroke(); }
  for (let i = 0; i < 40; i++) { const a = rnd(i) * TAU; const r = 90 + 110 * rnd(i + 3); group(c, { x: 200 + Math.cos(a) * r * 1.3, y: 1070 + Math.sin(a) * r * 0.4, r: rnd(i) * 6, a: 0.55 * busy + 0.15, s: 0.55 }, (g) => { for (const d of [-1, 1]) oval(g, d * 5, 0, 4.4, 11, '#5a2a50', d * 0.14); }); }
  for (let i = 0; i < 18; i++) group(c, { x: 640 + rnd(i) * 200, y: 1060 + rnd(i + 2) * 40, r: -1 + rnd(i), a: 0.5, s: 0.55 }, (g) => { for (const d of [-1, 1]) oval(g, d * 5, 0, 4.4, 11, '#5a2a50', d * 0.14); });
  if (busy > 0) dust(c, t, { a: busy * 0.7, n: 40, y0: 900, y1: 1080, v: 60, r: 8 });
  // the tree and its shade
  oval(c, 740, 962, 190, 34, rgba(p.near[1], 0.4 + 0.2 * shade2));
  tree(c, 'wide', 740, 968, 1.25, lmix(LEAF.green, p.leaf, 0.3), t);
  glow(c, 740, 900, 230, '#dfffd0', 0.4 * shade2);
}

// Ten years, a tree for each
function hired(c, { t, k }) {
  const invite = k(0, 0.4, 7);
  const yr = k(1, 0.2, 10.6, E.lin) * 10;
  const d = yr % 1;
  const p = yr > 0 && yr < 10 ? pmany([['green', 0], ['gold', 0.4], ['ash', 0.7], ['green', 1]], d) : P.green;
  sky(c, p.sky, V.top, 640);
  sunDisc(c, mix(120, 780, yr > 0 && yr < 10 ? d : 0.75), 330, 50, p.sun);
  clouds(c, t + yr * 30, p.cloud, { n: 3, y0: 170, y1: 300, s: 0.7 });
  tiles().forEach((o) => { mesa(c, o + 160, 650, 240, 130, { lit: p.peak[0], dark: p.peak[1], rim: p.rim }); mesa(c, o + 720, 650, 280, 170, { lit: p.peak[0], dark: p.peak[1], rim: p.rim }); });
  const g1 = [650, 740, 830].map((y, i) => { hill(c, { y, amp: 26, seed: 3 + i * 3, top: cmix(p.mid[0], p.near[0], i / 2), bot: cmix(p.mid[1], p.near[1], i / 2), rim: p.rim }); return (x) => ridgeY(x, y, 26, 3 + i * 3); });
  // paths trodden by the flock
  for (let i = 0; i < 3; i++) steps(c, curve([[V.l, 720 + i * 90], [300, 700 + i * 92], [600, 730 + i * 86], [V.r, 700 + i * 92]]), clamp(yr / 10 + 0.05), { n: 40, s0: 0.35, s1: 0.35, a: 0.4 });
  tent(c, 230, 960, 1.1, { col: ['#3f8a9a', '#1f4a78', '#9fe0d8'], lit: 0.5 * invite + 0.3 });
  tent(c, 480, 940, 0.7 * E.back(clamp(yr - 0.4)), { col: ['#a8486a', '#5a2458', '#ffb0a0'], lit: 0.5 });
  staff(c, 340, 990, 190, 0.12);
  for (let i = 0; i < 10; i++) { const q = E.back(clamp(yr - i)); if (q > 0) { const x = 60 + i * 88; tree(c, 'round', x, 1060 + (i % 2) * 14, (0.26 + 0.2 * clamp((yr - i) / 6)) * q, p.leaf, t); } }
  steps(c, curve([[620, 900], [500, 960], [380, 980]]), invite, { n: 9, s0: 0.5, s1: 0.7, a: 0.5 * (1 - clamp(yr)) });
}

// A fire seen far off; a quiet valley and a green tree
function tuwa(c, { t, k }) {
  const see = k(0, 2, 5, E.io);
  const go = k(1, 1, 9, E.lin);
  const near = k(2, 0, 3.4, E.io);
  const still2 = k(2, 2, 7, E.io);
  if (near < 1) group(c, { a: 1 - near }, (g) => {
    const p = P.night;
    sky(g, p.sky, V.top, 760); stars(g, t, { n: 150, y1: 600 });
    peak(g, 620, 800, 760, 560, { lit: '#4a4fb0', dark: '#1c1a5a', foot: '#2c3184', cap: '#c9d4ff', capD: '#8f98dc' });
    peak(g, 120, 800, 460, 300, K(p));
    if (see > 0) { glow(g, 560, 560, 250 * see, '#ffb060', 0.9); flame(g, 560, 572, 58 * see, t, FIRE, { halo: '#ff9a4d' }); }
    hill(g, { y: 780, amp: 22, seed: 4, top: p.mid[0], bot: p.mid[1], rim: p.rim }); front(g, t, p, { y: 880, amp: 16, seed: 9 });
    tent(g, 180, 950, 1, { col: ['#3f5a9a', '#1f2a68', '#8f9ae0'], lit: 0.5 }); tent(g, 330, 930, 0.6, { col: ['#5a4a9a', '#2a2068', '#a89ae0'], lit: 0.3 });
    wind(g, t, { a: 0.5, n: 12, y0: 500, y1: 1000, col: '#cfd8ff', v: 500 });
    for (let i = 0; i < 30; i++) disc(g, V.l + ((rnd(i) * 900 + t * 60) % (V.r - V.l)), 300 + ((rnd(i + 2) * 700 + t * 50) % 700), 3, '#dfe6ff');
    steps(g, curve([[270, 990], [420, 940], [520, 860], [500, 770], [600, 700], [560, 610]]), go, { n: 26, s0: 1, s1: 0.28, col: '#cfd8ff', a: 0.9 });
  });
  if (near > 0) group(c, { a: near }, (g) => {
    // the blessed valley: evenly quiet, no light with a middle to it
    const p = pmix('night', 'green', 0.0);
    sky(g, ['#141058', '#26308f', '#3f6ab0', '#7fc0b8'], V.top, 900); stars(g, t, { n: 130, y1: 640 });
    cliff(g, V.l - 40, 250, 330, 960, shade('dark', p, 0.4), 3); cliff(g, 690, V.r + 40, 290, 960, shade('dark', p, 0.4), 8);
    hill(g, { y: 850, amp: 12, seed: 3, top: '#3f8a8a', bot: '#14345a', rim: '#a8f0d0' });
    band(g, 560, 1000, vg(g, 560, 1000, [rgba('#d0ffe0', 0), rgba('#d0ffe0', 0.2 * still2), rgba('#d0ffe0', 0)]));
    tree(g, 'wide', 520, 930, 1.75, ['#b8f0a0', '#4fb88a', '#1f7a7a', '#5a3a5e', null], t * 0.7);
    for (let i = 0; i < 18; i++) tuft(g, t, V.l + ((i + 0.5) * (V.r - V.l)) / 18, 900 + (i % 3) * 40, 0.8, i % 2 ? '#8fe0a0' : '#3f9a88', 5);
    // his sandals, left at the edge
    for (const d of [0, 1]) group(g, { x: 230 + d * 42, y: 1010 + d * 6, r: 0.2 }, (h) => { oval(h, 0, 0, 15, 36, '#a8586a'); oval(h, 0, -2, 11, 30, '#ffd0a0'); line(h, [[-12, -8], [0, -20], [12, -8]], 5, '#7a3550'); });
    steps(g, [[290, 990], [360, 960], [410, 950]], still2, { n: 5, s0: 0.9, s1: 0.8, col: '#d0ffe0', a: 0.8 });
  });
}

function signs(c, { t, k }) {
  const drop = k(0, 2.4, 1.2, E.in);
  const run = k(1, 0.4, 5, E.io);
  const safe = k(1, 6.6, 3, E.io);
  const white = k(2, 0.6, 5, E.io);
  const ask = k(3, 0, 9, E.lin);
  sky(c, ['#141058', '#26308f', '#3f6ab0', '#7fc0b8'], V.top, 860);
  stars(c, t, { n: 130, y1: 620 });
  const p = P.night;
  cliff(c, V.l - 40, 200, 380, 900, shade('dark', p, 0.4), 3);
  cliff(c, 740, V.r + 40, 340, 900, shade('dark', p, 0.4), 8);
  band(c, 800, V.bot + 20, vg(c, 800, 1240, ['#8a86d0', '#4a4a9f', '#14124a']));
  for (let i = 0; i < 6; i++) { const L = []; for (let j = 0; j < 24; j++) L.push([V.l + ((V.r - V.l) * j) / 23, 846 + i * 40 + Math.sin(j * 0.6 + i) * 6]); line(c, L, 3, 'rgba(255,255,255,.16)'); }
  tree(c, 'wide', 690, 850, 0.95, ['#b8f0a0', '#4fb88a', '#1f7a7a', '#5a3a5e', null], t * 0.7);
  // thrown down, it leaves a winding track; taken up again, it is a staff
  const end = snakeTrack(c, [[330, 965], [430, 990], [540, 960], [640, 1000], [760, 980]], run, { col: '#2a2468', a: 0.75, w: 15 });
  if (run > 0 && run < 1) for (let i = 0; i < 12; i++) disc(c, end[0] + (rnd(i) - 0.5) * 80, end[1] - rnd(i + 2) * 40, 5 * rnd(i + 4), '#dfe0ff');
  const a = run > 0.02 ? safe : 1;
  group(c, { x: 330, y: mix(900, 965, drop), r: mix(0.1, 1.42, drop) * (1 - safe) + 0.06 * safe, a }, (g) => staff(g, 0, 0, 300, 0));
  if (white > 0) { band(c, 640, 1000, vg(c, 640, 1000, [rgba('#ffffff', 0), rgba('#ffffff', 0.26 * white), rgba('#ffffff', 0)])); for (let i = 0; i < 14; i++) sparkle(c, V.l + rnd(i) * (V.r - V.l), 660 + rnd(i + 3) * 280, 16 * (0.5 + 0.5 * Math.sin(t * 2 + i)), '#ffffff', white); }
  // and beside it, a second staff: his brother
  const br = E.back(clamp(k(2, 6, 3) + ask * 0));
  if (br > 0) group(c, { x: 440, y: 975, s: br }, (g) => { glow(g, 0, -120, 160, '#ffe6a0', 0.4); staff(g, 0, 0, 280, -0.05); });
}

export default { pharaoh, basket: basketScene, asiya, nursed, blow, flight, shepherds, hired, tuwa, signs };
