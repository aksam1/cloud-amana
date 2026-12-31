// Chapter 13: Musa and the Children of Israel, in the desert.
import { band, blob, clamp, cloud, clouds, cmix, disc, dune, E, FIRE, flame, glow, group, hill, LEAF, leaf, line, lmix, mesa, mix, motes, oval, peak, poly, rgba, ridgeY, ring, rnd, rr, sky, sparkle, stars, TAU, tiles, tree, V, vg, water } from '../kit.js';
import { arch, banner, boat, brazier, chest, coins, feather, house, jar, K, lamp, MAT, moon, mound, P, pmix, pyramid, road, rock, room, shade, staff, steps, sunDisc, tablets, tent, town, wall } from '../things.js';
import { back, bloom, chart, cracks, curve, front, grove, trail, tuft } from '../lands.js';

const tents = (c, L, p, lit = 0) => L.forEach(([x, y, s], i) => tent(c, x, y, s, { col: [['#ff9a7a', '#a8486a', '#ffd0a0'], ['#5fb8c8', '#2f5a98', '#c8f0f0'], ['#ffc257', '#c8683a', '#fff0c0']][i % 3].map((q) => cmix(q, p.near[1], 0.18)), lit }));
const desert = (c, t, p, { y = 800, sun = null, mo = null, cl = 2, seed = 3 } = {}) => {
  sky(c, p.sky, V.top, y); stars(c, t, { a: p.star, n: 130, y1: y - 120 });
  if (sun) sunDisc(c, sun[0], sun[1], sun[2] || 56, p.sun, sun[3] == null ? 1 : sun[3]);
  if (mo) moon(c, ...mo);
  if (cl) clouds(c, t, p.cloud, { n: cl, y0: 150, y1: 320, s: 0.8, seed });
  dune(c, { y, amp: 24, seed, lit: p.far[0], dark: p.far[1], rim: p.rim });
};

// A cloud for shade, and food on the ground every morning
function manna(c, { t, k }) {
  const shadeK = k(0, 0.4, 4, E.io); const fall = k(0, 3.4, 6, E.lin); const want = k(1, 2, 4, E.io) * (1 - k(2, 0, 2, E.io));
  const p = pmix('sand', 'gold', want * 0.7);
  desert(c, t, p, { y: 780, sun: [660, 250, 58], cl: 0 });
  tiles().forEach((o) => { peak(c, o + 170, 800, 420, 260, K(p)); peak(c, o + 760, 800, 480, 330, K(p)); });
  dune(c, { y: 800, amp: 18, seed: 5, lit: p.mid[0], dark: p.mid[1], rim: p.rim });
  for (let i = 0; i < 7; i++) cloud(c, mix(i % 2 ? V.r + 500 : V.l - 500, 40 + i * 140, shadeK) + 8 * Math.sin(t * 0.4 + i), 330 + (i % 2) * 40, 1.25, '#ffffff', '#c8d4f0', '#ffffff', i + 1, 0.98);
  poly(c, [[V.l, 900], [V.r, 870], [V.r, 1130], [V.l, 1130]], rgba('#4a2a78', 0.0));
  dune(c, { y: 900, amp: 20, seed: 8, lit: cmix(p.near[0], '#a878b8', 0.28 * shadeK), dark: cmix(p.near[1], '#5a3a88', 0.3 * shadeK), rim: p.rim, step: 620 });
  tents(c, [[120, 900, 0.7], [300, 880, 0.5], [800, 900, 0.72], [620, 880, 0.5]], p);
  for (let i = 0; i < 80; i++) { const q = clamp(fall * 2.4 - rnd(i) * 1.3); const x = V.l + rnd(i + 0.4) * (V.r - V.l); const y = 940 + rnd(i + 0.7) * 170; if (q > 0) { oval(c, x, mix(y - 460, y, E.out(q)), 11, 8, '#e8d0e0'); oval(c, x - 1, mix(y - 460, y, E.out(q)) - 2, 9, 6, '#ffffff'); } }
  // the quails: feathers coming down, small tracks among the grain
  for (let i = 0; i < 12; i++) { const q = (t * 0.09 + rnd(i + 2)) % 1; feather(c, V.l + rnd(i + 5) * (V.r - V.l) + 50 * Math.sin(t * 0.8 + i), 380 + q * 620, 0.62, Math.sin(t * 0.8 + i) * 0.6, fall * Math.sin(q * Math.PI)); }
  for (let i = 0; i < 26; i++) { const q = clamp(fall * 30 - i); const x = 90 + ((i * 61) % 740); const y = 1000 + ((i * 37) % 110); if (q > 0) for (const d of [-0.5, 0, 0.5]) line(c, [[x, y], [x + Math.sin(d + 0.8) * 13, y - Math.cos(d + 0.8) * 13]], 3, '#7a3f58', q * 0.7); }
  // onions and lentils, far off in a haze over Egypt
  if (want > 0) group(c, { a: want, y: 8 * Math.sin(t) }, (g) => { oval(g, 450, 560, 270, 130, rgba('#fff0d8', 0.9)); oval(g, 450, 560, 250, 114, rgba('#ffd9b0', 0.9)); for (let i = 0; i < 3; i++) oval(g, 640 + i * 38, 690 + i * 34, 20 - i * 5, 13 - i * 3, rgba('#fff0d8', 0.9)); pyramid(g, 450, 600, 170, 100, MAT.sand); for (const [x, s] of [[300, 1], [350, 0.76]]) { oval(g, x, 590, 34 * s, 30 * s, '#c86a9a'); oval(g, x - 6, 586, 20 * s, 24 * s, '#f0a8c8'); line(g, [[x, 562], [x + 4, 520]], 7 * s, '#5fb878'); line(g, [[x, 562], [x - 14, 526]], 6 * s, '#8fe07a'); } g.beginPath(); g.arc(590, 580, 50, 0, Math.PI); g.fillStyle = '#a8486a'; g.fill(); oval(g, 590, 580, 50, 13, '#ffb04d'); for (let i = 0; i < 9; i++) disc(g, 556 + i * 8.5, 577 + (i % 3) * 4, 5, '#e07a3a'); });
}

// One rock, twelve springs
function springs(c, { t, k }) {
  const hit = k(0, 6.4, 0.9, E.out); const run = k(1, 0.4, 8, E.lin); const live = k(2, 0, 8, E.io);
  const p = pmix('sand', 'green', run * 0.35 + live * 0.35);
  desert(c, t, p, { y: 700, sun: [220, 270, 58] });
  tiles().forEach((o) => { mesa(c, o + 120, 720, 250, 170, { lit: '#ffb48a', dark: '#c8688a', rim: '#fff0c8' }); mesa(c, o + 800, 720, 280, 210, { lit: '#ffb48a', dark: '#c8688a', rim: '#fff0c8' }); });
  band(c, 716, V.bot + 20, vg(c, 716, 1240, [p.near[0], p.near[1]]));
  const COL = ['#ff6f7d', '#ffb03a', '#8fd07a', '#4fb8c8', '#8a7ae0', '#ff8ac0'];
  for (let i = 0; i < 12; i++) {
    const q = clamp(run * 13 - i); const a = (i - 5.5) / 5.5; const y1 = 1010 - Math.abs(a) * 190 + (i % 2) * 34; const x1 = 450 + a * 400;
    const L = curve([[450 + a * 80, 800], [450 + a * 190, mix(820, y1, 0.42)], [x1, y1]], 10);
    if (q > 0) for (let e = 0; e < 2; e++) for (let j = 1; j < L.length * q; j++) line(c, [L[j - 1], L[j]], (e ? 13 : 20) * mix(0.7, 1.2, j / L.length), e ? '#4fc6e6' : '#e0fffa');
    if (q >= 0.9) { const s = E.back(clamp((q - 0.9) * 10)); oval(c, x1, y1 + 5, 46 * s, 17 * s, '#e0fffa'); oval(c, x1, y1 + 6, 38 * s, 13 * s, '#3fb0dc'); banner(c, x1 + 30, y1 + 4, 74 * s, COL[i % 6], t + i); tuft(c, t, x1 - 40, y1 + 14, 0.8 * s, '#5fc07a', 5); jar(c, x1 - 22, y1 + 26, 0.42 * live, ['#f09a6a', '#a8486a']); }
  }
  rock(c, 450, 830, 330, 260, shade('red', p, 0.3), 4);
  for (let i = 0; i < 12; i++) { const a = (i - 5.5) / 5.5; const q = clamp(run * 13 - i); if (q > 0) { oval(c, 450 + a * 120, 780 + (1 - a * a) * 20, 9, 13, '#3a1a50'); line(c, [[450 + a * 120, 784 + (1 - a * a) * 20], [450 + a * 92, 812]], 13, '#8ff0f4', q); } }
  if (hit > 0) { cracks(c, 450, 690, 110, hit, '#4a1a48', 3, 0.9); if (hit < 1) for (let i = 0; i < 3; i++) ring(c, 450, 760, hit * (180 + i * 110), 12 * (1 - hit) + 1, '#ffffff', 1 - hit); }
  const st = k(0, 3, 2, E.back); if (st > 0) staff(c, 610 - 70 * Math.sin(Math.min(1, hit * 2) * Math.PI) * (hit < 0.5 ? 1 : 0), 870, 260 * st, -0.24);
}

// Forty nights; the mountain crumbles; the tablets
function mountain(c, { t, k }) {
  const nights = k(0, 0.4, 9.6, E.lin); const crumble = k(1, 5, 4.4, E.io); const wake = k(2, 0, 5, E.io); const tab = k(2, 5, 3, E.back);
  const p = pmix('night', 'dawn', wake); const hush = k(1, 1, 3, E.io) * (1 - crumble);
  sky(c, p.sky, V.top, 860); stars(c, t + nights * 30, { n: 190, a: Math.max(p.star, 0.15), y1: 760 });
  const f = (nights * 8) % 1; if (wake < 1 && crumble <= 0) moon(c, 90 + f * 720, 400 - Math.sin(f * Math.PI) * 190, 38, 0.15 + 0.85 * Math.abs(Math.sin(nights * 4.2)), Math.sin(f * Math.PI) * (1 - hush));
  tiles().forEach((o) => { peak(c, o + 90, 900, 440, 300, K(p)); peak(c, o + 830, 900, 460, 340, K(p)); });
  const M = { lit: cmix(p.peak[0], '#ff9a8a', 0.25), dark: cmix(p.peak[1], '#3a1a70', 0.3), foot: p.peak[2], cap: p.peak[3], capD: p.peak[4] };
  const h = mix(560, 70, crumble); const sh = crumble > 0 && crumble < 1 ? Math.sin(t * 50) * 5 : 0;
  if (crumble < 0.98) group(c, { x: sh }, (g) => { g.save(); g.beginPath(); g.rect(V.l - 20, 910 - h, V.r - V.l + 40, h + 10); g.clip(); peak(g, 450, 910, 640, 570, M); g.restore(); });
  if (crumble > 0) { mound(c, 450, 918, 720 * E.out(crumble), 110 * crumble, [M.lit, M.dark], p.rim); for (let i = 0; i < 46; i++) { const q = clamp(crumble * 1.7 - rnd(i) * 0.7); const x = 450 + (rnd(i + 3) - 0.5) * mix(160, 760, q); rock(c, x, mix(mix(360, 860, Math.abs(x - 450) / 380), 905 + rnd(i + 5) * 50, E.in(q)), 22 + 34 * rnd(i + 7), 18 + 24 * rnd(i + 8), { a: M.lit, b: M.dark, r: p.rim, d: M.dark, w: M.lit }, i); } }
  const du = Math.sin(clamp(crumble) * Math.PI) * 0.9 + (crumble >= 1 ? 0 : 0); if (du > 0) for (let i = 0; i < 12; i++) cloud(c, 450 + (i - 5.5) * 100 * (0.5 + crumble), 880 - (i % 3) * 60 * crumble, 1.1 + 0.6 * crumble, cmix('#ffe0d0', p.sky[2], 0.4), cmix('#a8789a', p.sky[1], 0.4), '#ffffff', i, du);
  dune(c, { y: 940, amp: 18, seed: 5, lit: p.near[0], dark: p.near[1], rim: p.rim, step: 620 });
  steps(c, curve([[300, 1180], [380, 1080], [360, 1000], [430, 950]]), k(0, 0, 6, E.lin), { n: 14, s0: 1.2, s1: 0.5, col: '#ffe6c0', a: 0.7 });
  if (tab > 0) { glow(c, 560, 960, 230, '#fff2c0', 0.5 * tab); rock(c, 560, 1010, 210, 70, shade('grey', p, 0.4), 3); tablets(c, 560, 966, 0.9 * tab, { glowing: 0.3 }); }
}

// Gold melted down and poured into a mould
function calf(c, { t, k }) {
  const melt = k(0, 0.6, 5, E.lin); const pour = k(0, 5, 4, E.io); const cult = k(1, 0, 8, E.io); const truth = k(2, 0, 6, E.io);
  const p = pmix('ember', 'night', truth * 0.55);
  desert(c, t, p, { y: 760, cl: 2 }); tiles().forEach((o) => { peak(c, o + 720, 800, 540, 420, K(p)); });
  dune(c, { y: 820, amp: 16, seed: 6, lit: p.mid[0], dark: p.mid[1], rim: p.rim }); tents(c, [[90, 860, 0.6], [220, 850, 0.46], [840, 860, 0.62]], p, 0.7);
  band(c, 900, V.bot + 20, vg(c, 900, 1240, [p.near[0], p.near[1]]));
  glow(c, 450, 880, 420, '#ff8a3a', 0.6 * (1 - truth * 0.7));
  if (cult < 1) group(c, { a: 1 - cult }, (g) => {
    for (let i = 0; i < 9; i++) flame(g, 210 + i * 26, 1000, 80 + 40 * rnd(i), t, FIRE, { seed: i });
    g.beginPath(); g.moveTo(180, 830); g.lineTo(460, 830); g.quadraticCurveTo(440, 960, 320, 960); g.quadraticCurveTo(200, 960, 180, 830); g.fillStyle = vg(g, 830, 960, ['#7a4a78', '#2f1248']); g.fill(); oval(g, 320, 832, 138, 26, '#ffd76a'); oval(g, 320, 834, 116, 18, cmix('#ffb03a', '#fff2b0', 0.5 + 0.5 * Math.sin(t * 3)));
    for (let i = 0; i < 22; i++) { const q = clamp(melt * 24 - i); if (q > 0 && q < 1) { const x = 320 + (rnd(i) - 0.5) * 190; const y = mix(420, 826, E.in(q)); if (i % 3) ring(g, x, y, 17, 7, i % 2 ? '#ffd76a' : '#fff0a8'); else { line(g, [[x - 18, y - 8], [x, y + 8], [x + 18, y - 8]], 6, '#ffd76a'); disc(g, x, y + 12, 8, '#ff6f7d'); } } }
    rr(g, 560, 880, 230, 120, 12, vg(g, 880, 1000, ['#c98a7a', '#5a2a58'])); rr(g, 668, 880, 14, 120, 0, 'rgba(40,10,60,.4)'); oval(g, 675, 882, 40, 10, '#3a1040');
    if (pour > 0) { g.beginPath(); g.moveTo(455, 838); g.bezierCurveTo(600, 800, 670, 830, 675, 884); g.lineWidth = 16 * Math.sin(Math.min(1, pour * 1.1) * Math.PI) + 2; g.strokeStyle = '#ffd76a'; g.stroke(); glow(g, 675, 884, 160, '#ffd76a', pour); }
  });
  // what they set up, kept under its cloth: only the sound of it goes out
  if (cult > 0) group(c, { a: cult }, (g) => {
    for (let i = 0; i < 3; i++) rr(g, 300 - i * 30, 930 + i * 26, 300 + i * 60, 28, 4, cmix('#ffd0a0', p.near[1], 0.25 + i * 0.2));
    glow(g, 450, 850, 260, '#ffc83a', 0.8 * (1 - truth * 0.6));
    g.beginPath(); g.moveTo(330, 932); g.bezierCurveTo(338, 860, 350, 790, 420, 780); g.bezierCurveTo(470, 770, 530, 790, 545, 850); g.bezierCurveTo(552, 890, 566, 910, 572, 932); g.closePath(); g.fillStyle = vg(g, 780, 932, ['#ffe27a', '#c8702a']); g.fill(); for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(400 + i * 28, 790 + Math.abs(i - 2) * 8); g.quadraticCurveTo(380 + i * 34, 860, 364 + i * 44, 930); g.lineWidth = 4; g.strokeStyle = 'rgba(140,50,30,.35)'; g.stroke(); }
    for (let i = 0; i < 4; i++) { const q = (t * 0.3 + i / 4) % 1; ring(g, 450, 850, 130 + q * 260, 6 * (1 - q) + 1, '#ffd76a', (1 - q) * 0.6 * (1 - truth)); }
    for (const x of [150, 260, 640, 750]) brazier(g, x, 960, 0.9, t + x, 1 - truth * 0.4);
  });
  // apart from the noise, one steady lamp
  if (truth > 0) { lamp(c, 170, 1075, 1.25 * E.back(truth), t, truth); glow(c, 220, 1010, 420, '#fff0b8', 0.75 * truth); motes(c, t, { n: 16, a: truth, x0: 40, x1: 420, y0: 720, y1: 1060 }); }
}

// The tablets laid down; what was gold becomes ash on the sea
function anger(c, { t, k }) {
  const come = k(0, 0.4, 5, E.lin); const lay = k(0, 6, 2, E.io); const plea = k(1, 0, 6, E.io); const burn = k(2, 0.6, 5, E.io); const seaK = k(2, 6, 3, E.io); const calm = k(3, 0, 9, E.io);
  const p = pmix(calm > 0 || seaK > 0.5 ? 'dawn' : 'ember', 'ash', (1 - plea) * 0.4 * (1 - seaK));
  if (seaK < 1) group(c, { a: 1 - seaK }, (g) => {
    desert(g, t, p, { y: 760, cl: 3 }); tiles().forEach((o) => peak(g, o + 230, 800, 560, 440, K(p))); band(g, 860, V.bot + 20, vg(g, 860, 1240, [p.near[0], p.near[1]]));
    for (let i = 0; i < 3; i++) rr(g, 560 - i * 26, 890 + i * 24, 230 + i * 52, 26, 4, cmix('#ffd0a0', p.near[1], 0.25 + i * 0.2));
    const gone = clamp(burn * 1.3); g.save(); g.globalAlpha *= 1 - gone; g.beginPath(); g.moveTo(580, 892); g.bezierCurveTo(590, 820, 610, 770, 680, 768); g.bezierCurveTo(750, 770, 764, 830, 772, 892); g.closePath(); g.fillStyle = vg(g, 768, 892, [cmix('#ffe27a', '#5a2a40', burn), cmix('#c8702a', '#2a1030', burn)]); g.fill(); g.restore();
    if (burn > 0) for (let i = 0; i < 8; i++) flame(g, 570 + i * 30, 900, 190 * Math.sin(Math.min(1, burn * 1.2) * Math.PI * 0.8) * (0.6 + 0.5 * rnd(i)), t, FIRE, { seed: i, halo: i === 4 ? '#ff8a3a' : null });
    for (let i = 0; i < 26; i++) { const q = (t * 0.2 + rnd(i)) % 1; disc(g, 670 - q * 260 + Math.sin(t + i) * 20, 860 - q * 420, 6 * (1 - q), i % 2 ? '#8a7a98' : '#ffb04d', burn); }
    steps(g, curve([[130, 1180], [240, 1100], [220, 1030], [330, 985]]), come, { n: 13, s0: 1.4, s1: 0.9, col: '#ffe6c0', a: 0.75 });
    if (lay > 0) { rock(g, 330, 990, 230, 56, shade('grey', p, 0.4), 7); tablets(g, 330, mix(760, 950, lay), 0.85, {}); }
    if (plea > 0) { lamp(g, 160, 1010, 0.9 * plea, t, plea); glow(g, 200, 960, 260, '#ffe0a0', 0.6 * plea); }
  });
  if (seaK > 0) group(c, { a: seaK }, (g) => {
    sky(g, P.dawn.sky, V.top, 700); sunDisc(g, 450, 560 - calm * 90, 62, P.dawn.sun); clouds(g, t, P.dawn.cloud, { n: 4, y0: 170, y1: 340, s: 0.9 });
    dune(g, { y: 690, amp: 14, seed: 4, lit: P.dawn.far[0], dark: P.dawn.far[1], rim: P.dawn.rim }); water(g, t, 700, P.dawn.water, { wave: 5, h: 340, lines: 34, rim: '#fff' });
    for (let i = 0; i < 90; i++) { const q = clamp(k(2, 6.6, 4, E.lin) * 0.6 + calm * 0.8 - rnd(i) * 0.4); const x = V.l + rnd(i + 3) * (V.r - V.l); oval(g, x + q * 140, mix(330 + rnd(i + 6) * 140, 760 + rnd(i + 9) * 230, E.io(q)), 6, 4, '#6a5a80', 0); }
    g.save(); g.globalAlpha *= calm; water(g, t, 980, ['#ffe0c8', '#9ac0f0', '#3a4aa8'], { wave: 4, h: 260, lines: 16, rim: '#ffffff' }); g.restore();
    for (let i = 0; i < 3; i++) { const q = (t * 0.14 + i / 3) % 1; ring(g, 450, 860, 60 + q * 420, 5 * (1 - q) + 1, '#ffffff', calm * (1 - q) * 0.7, 0.22); }
  });
}

// The mountain, over them like a canopy
function liftedmount(c, { t, k }) {
  const up = k(1, 0.6, 7, E.io); const hold = k(2, 0.6, 6, E.io); const down = 0;
  const p = pmix('dusk', 'night', up * 0.6);
  const sh = Math.sin(t * 34) * 3 * Math.sin(Math.min(1, k(1, 0.6, 7, E.lin)) * Math.PI);
  sky(c, p.sky, V.top, 900); stars(c, t, { a: Math.max(0.4, p.star), y1: 800 });
  tiles().forEach((o) => { peak(c, o + 60, 880, 360, 200, K(p)); peak(c, o + 850, 880, 360, 230, K(p)); });
  if (up > 0) { oval(c, 450, 880, 420 * (0.8 + 0.2 * up), 40, '#2a1040'); }
  band(c, 878, V.bot + 20, vg(c, 878, 1240, [p.near[0], p.near[1]]));
  if (up > 0) { oval(c, 450, 960, 470 * up + 60, 110 * up, rgba('#12062e', 0.5)); }
  group(c, { x: 450 + sh, y: 890 - up * 330 + down + 8 * Math.sin(t * 0.7) * up }, (g) => {
    peak(g, 0, 0, 780, 460, K(p));
    if (up > 0) { const N = 11; const Q = [[-388, -4]]; for (let i = 0; i <= N; i++) Q.push([-388 + (776 * i) / N, i % 2 ? 40 + 60 * rnd(i) + (1 - Math.abs(i / N - 0.5) * 2) * 90 : 18 + (1 - Math.abs(i / N - 0.5) * 2) * 40]); Q.push([388, -4]); poly(g, Q, vg(g, -4, 170, [cmix(p.peak[1], '#2a1050', 0.3), '#1c0a3c'])); for (let i = 0; i < 16; i++) { const q = (t * 0.45 + rnd(i)) % 1; rock(g, (rnd(i + 2) - 0.5) * 640, 60 + q * 260, 10 + 14 * rnd(i), 10 + 10 * rnd(i + 1), { a: p.peak[1], b: '#1c0a3c', r: p.peak[0], d: '#1c0a3c', w: p.peak[0] }, i); } }
  });
  tents(c, [[110, 1000, 0.62], [270, 980, 0.5], [640, 984, 0.52], [800, 1004, 0.64]], p, 1);
  for (let i = 0; i < 24; i++) { const x = 60 + ((i * 143) % 790); const y = 1000 + ((i * 31) % 80); const fl = up > 0 && hold < 1 ? 0.6 + 0.4 * Math.sin(t * 9 + i * 2) : 1; glow(c, x, y, 46, '#ffc56b', 0.75 * fl); disc(c, x, y, 5, '#fff2c8'); }
  if (hold > 0) { glow(c, 450, 1000, 240, '#fff2c0', 0.55 * hold); tablets(c, 450, 990, 0.95 * E.back(hold), { glowing: 0.4 }); }
}

// Question after question, until only one is left
function cow(c, { t, k }) {
  const ask = k(1, 0.4, 9, E.lin); const life = Math.sin(clamp(k(2, 2, 6, E.lin)) * Math.PI); const out = k(2, 0, 2, E.io); const last = k(3, 0, 8, E.io);
  const p = pmix(out > 0.5 && last < 0.2 ? 'night' : 'green', last > 0 ? 'gold' : 'dusk', last > 0 ? last : out > 0 ? 0.2 : 0);
  if (out < 1 || last > 0) {
    back(c, t, p, { seed: 143, y: 700, peaks: 0.7, sun: [680, 280, 54] }); front(c, t, p, { y: 820, amp: 20, seed: 5 });
    [[80, 850, 0.7], [820, 850, 0.8], [700, 830, 0.5]].forEach(([x, y, s]) => tree(c, 'round', x, y, s, p.leaf, t));
    // hoof marks over a meadow never ploughed
    const L = curve([[-20, 1080], [180, 1000], [380, 1040], [560, 960], [760, 990], [930, 930]]); for (let i = 0; i < 24; i++) { const q = clamp((ask + last) * 26 - i); const [x, y] = L[Math.floor((i / 24) * (L.length - 1))]; if (q > 0) for (const d of [-6, 6]) oval(c, x + d, y + (i % 2) * 20, 5, 9, 'rgba(70,20,70,.5)', d * 0.03); }
    bloom(c, t, () => 940, { n: 30, d: 130, s: 0.5, cols: ['#ffe257', '#fff4a8', '#ffc83a'], k: 0.3 + 0.7 * Math.max(ask, last) });
    if (ask > 0 && last <= 0) { const Q = [(g) => { for (let i = 0; i < 3; i++) { disc(g, -72 + i * 72, 0, 32, '#3a2a88'); moon(g, -72 + i * 72, 0, 20, [0.3, 0.55, 1][i]); } }, (g) => { ['#8a5a4a', '#e8e0f0', '#3a2a58', '#ffd83a'].forEach((q, i) => { const w = clamp(ask * 6 - 3); disc(g, -72 + i * 48, 0, i === 3 ? 20 + 8 * w : 20, q); if (i < 3 && w > 0) line(g, [[-90 + i * 48, 18], [-54 + i * 48, -18]], 6, '#ff5a6a', w); }); }, (g) => { line(g, [[-84, 14], [-10, 14], [18, -20]], 9, '#a8653f'); poly(g, [[-84, 12], [-60, 34], [-50, 12]], '#c9c0d8'); rr(g, 44, -4, 46, 36, 4, '#a898c0'); line(g, [[44, -4], [44, -34], [90, -34], [90, -4]], 6, '#a8653f'); const w = clamp(ask * 6 - 5); if (w > 0) { line(g, [[-76, 34], [10, -30]], 7, '#ff5a6a', w); line(g, [[40, 34], [96, -36]], 7, '#ff5a6a', w); } }]; Q.forEach((fn, i) => { const q = E.back(clamp(ask * 4 - i * 1.2)); if (q > 0) group(c, { x: 450 + [-140, 130, -40][i], y: 330 + i * 130, s: q }, (g) => { rr(g, -124, -54, 248, 108, 40, 'rgba(40,10,70,.25)'); rr(g, -124, -60, 248, 108, 40, '#fff8ec'); g.translate(0, -6); fn(g); }); }); }
    if (last > 0) glow(c, 560, 940, 420, '#ffe257', 0.4 * last);
  }
  if (out > 0 && last < 1) group(c, { a: out * (1 - last) }, (g) => {
    room(g, t, { M: shade('mud', P.night, 0.4), y: 900, floor: ['#5a3a70', '#1a0c40'], dark: 0.45, win: [670, 520, 130, 200, '#6a7ae0'] });
    lamp(g, 420, 930, 1.5, t, life); glow(g, 480, 850, 560 * (0.3 + life), '#ffdf9a', 0.85 * life); for (let i = 0; i < 3; i++) ring(g, 480, 860, 60 + i * 80 + life * 40, 4, '#fff2c4', life * 0.4);
  });
}

// Keys, gold, a procession; and the ground opens
function qarun(c, { t, k }) {
  const heap = k(0, 0.4, 7, E.lin); const show = k(1, 0, 2.6, E.io); const go = k(1, 1, 9, E.lin); const sw = k(2, 0.8, 7, E.io); const gone = k(3, 0, 8, E.io);
  const p = pmix(gone > 0 ? 'dawn' : 'gold', 'ember', Math.sin(clamp(sw) * Math.PI) * 0.7);
  if (show < 1) group(c, { a: 1 - show }, (g) => {
    room(g, t, { M: MAT.sand, y: 880, floor: ['#c8785a', '#3a1040'], frieze: ['#c2284f', '#ffd06a'] }); glow(g, 450, 820, 620, '#ffc83a', 0.55);
    for (let i = 0; i < 9; i++) { const q = E.back(clamp(heap * 10 - i)); if (q > 0) mound(g, 60 + i * 98, 940 + (i % 2) * 40, 230 * q, 150 * q, ['#ffd84d', '#c8702a'], '#fff4b0'); }
    for (let i = 0; i < 40; i++) { const q = clamp(heap * 44 - i); if (q > 0) { const x = rnd(i) * 900; const y = 830 + rnd(i + 4) * 170; if (i % 5 === 0) { poly(g, [[x, y - 16], [x + 15, y], [x, y + 16], [x - 15, y]], ['#ff6f9d', '#4fd0e0', '#8fe07a'][i % 3]); } else { oval(g, x, y, 15, 9, '#fff0a0'); oval(g, x, y + 2, 11, 6, '#ffb83a'); } } }
    for (let i = 0; i < 9; i++) sparkle(g, rnd(i + 0.1) * 900, 760 + rnd(i + 0.7) * 230, 20 * (0.5 + 0.5 * Math.sin(t * 2.4 + i)), '#ffffff', 0.9);
    // the keys alone
    line(g, [[450, V.top], [450, 330]], 9, '#8a4a5a'); ring(g, 450, 400, 72, 13, '#ffd76a'); for (let i = 0; i < 11; i++) { const a = Math.PI * (0.06 + i * 0.088) + Math.sin(t * 1.1 + i) * 0.03; group(g, { x: 450 + Math.cos(a) * 72, y: 400 + Math.sin(a) * 72, r: a - Math.PI / 2, s: 0.9 + 0.25 * (i % 3) }, (h) => { const col = ['#ffd76a', '#e8a04a', '#d8d0e8'][i % 3]; ring(h, 0, 18, 15, 7, col); rr(h, -4, 32, 8, 92, 3, col); rr(h, 2, 100, 24, 8, 2, col); rr(h, 2, 114, 18, 8, 2, col); }); }
  });
  if (show > 0) group(c, { a: show }, (g) => {
    const shk = sw > 0 && sw < 1 ? Math.sin(t * 46) * 5 : 0; g.translate(shk, 0);
    sky(g, p.sky, V.top, 800); sunDisc(g, 210, 270, 56, p.sun); clouds(g, t, p.cloud, { n: 3, y0: 160, y1: 300, s: 0.8 }); dune(g, { y: 740, amp: 18, seed: 3, lit: p.far[0], dark: p.far[1], rim: p.rim });
    town(g, { x0: V.l, x1: 210, y: 850, style: 'town', seed: 5, s: 0.7, p }); town(g, { x0: 700, x1: V.r, y: 850, style: 'town', seed: 7, s: 0.7, p });
    g.save(); g.beginPath(); g.rect(V.l - 30, V.top - 20, V.r - V.l + 60, 900 - V.top + 20); g.clip();
    group(g, { x: 450, y: 890 + sw * 620, r: sw * 0.12 }, (h) => { const M = shade('gold', p, 0.12) || MAT.sand; rr(h, -210, -330, 420, 330, 6, vg(h, -330, 0, ['#ffe08a', '#d88a4a'])); rr(h, -226, -350, 452, 34, 4, '#fff2c0'); for (const x of [-180, -110, 110, 180]) rr(h, x - 17, -316, 34, 316, 3, vg(h, -316, 0, ['#fff4d0', '#e0a068'])); poly(h, [[-226, -350], [0, -460], [226, -350]], '#e8a04a'); disc(h, 0, -390, 24, '#c2284f'); arch(h, 0, 0, 110, 190, '#5a1a48'); for (const x of [-146, 146]) arch(h, x, -150, 36, 80, '#7a2454'); });
    g.restore();
    band(g, 886, V.bot + 20, vg(g, 886, 1240, [p.near[0], p.near[1]]));
    if (sw > 0) { const w = Math.sin(clamp(sw * 1.05) * Math.PI) * 300 + (sw >= 0.95 ? 0 : 0); if (w > 4) { oval(g, 450, 894, w, w * 0.12, '#1c0630'); oval(g, 450, 900, w * 0.86, w * 0.08, '#4a0c30'); } cracks(g, 450, 930, 420, Math.min(1, sw * 2) * (1 - gone * 0.4), '#3a0c38', 5, 0.3); for (let i = 0; i < 9; i++) cloud(g, 450 + (i - 4) * 90, 880, 1, '#ffd8b0', '#a8586a', '#fff0d8', i, Math.sin(clamp(sw) * Math.PI)); }
    if (sw < 0.08) for (let i = 0; i < 9; i++) { const x = ((go * 1000 + i * 118) % 1200) - 150; banner(g, x, 960 + 4 * Math.abs(Math.sin(t * 4 + i)), 150, ['#c2284f', '#ffb03a', '#8a3fb0'][i % 3], t); disc(g, x, 810 + 4 * Math.abs(Math.sin(t * 4 + i)), 9, '#ffe27a'); }
    if (sw < 0.4) for (let i = 0; i < 14; i++) { const x = ((go * 1000 + i * 70) % 1200) - 150; oval(g, x, 1000 + (i % 3) * 12, 11, 6, '#ffd76a'); }
    if (gone > 0) { for (let i = 0; i < 12; i++) tuft(g, t, 250 + i * 36, 910 + (i % 3) * 16, 0.7 * E.back(clamp(gone * 2 - i * 0.07)), '#7ac07a', 4); }
  });
}

// Two seas, one seam, and a rock
function twoseas(c, { t, k }) {
  const come = k(0, 0.4, 6, E.lin); const slip = k(0, 7, 4, E.io); const back2 = k(1, 0.6, 7, E.lin); const find = k(1, 6, 4, E.io) * 0.6 + k(2, 0, 9) * 0.4;
  const p = pmix('day', 'gold', k(1, 0, 10) * 0.6); const sg = (y) => 500 + 60 * Math.sin(y * 0.011 + t * 0.12) + (y - 620) * 0.14;
  sky(c, p.sky, V.top, 620); sunDisc(c, 680, 270, 56, p.sun); clouds(c, t, p.cloud, { n: 3, y0: 160, y1: 320, s: 0.8 });
  water(c, t, 620, ['#8fe8e0', '#2fa8a8', '#0f5a78'], { wave: 3, h: 420, lines: 22 });
  c.save(); c.beginPath(); c.moveTo(V.r + 30, 610); for (let y = 610; y <= V.bot + 30; y += 24) c.lineTo(sg(y), y); c.lineTo(V.r + 30, V.bot + 30); c.closePath(); c.clip(); water(c, t + 5, 620, ['#8fb0ff', '#3f5fd0', '#1f1f78'], { wave: 3, h: 420, lines: 22 }); c.restore();
  for (let y = 624; y < 1240; y += 13) { const z = (y - 610) / 600; oval(c, sg(y) + 5 * Math.sin(t * 2 + y), y, 7 + 16 * z, 3 + 4 * z, 'rgba(255,255,255,.75)'); }
  // the shore, the rock where they rested
  c.beginPath(); c.moveTo(V.l - 30, V.bot + 20); c.lineTo(V.l - 30, 800); c.bezierCurveTo(120, 800, 220, 850, 250, 930); c.bezierCurveTo(290, 1040, 420, 1080, 520, 1240); c.lineTo(560, V.bot + 20); c.closePath(); c.fillStyle = vg(c, 800, 1240, [p.near[0], p.near[1]]); c.fill(); c.lineWidth = 9; c.strokeStyle = 'rgba(255,255,255,.7)'; c.stroke();
  rock(c, 150, 920, 270, 200, shade('red', p, 0.3), 6); tree(c, 'palm', 50, 850, 0.8, p.leaf, t);
  for (const d of [0, 1]) steps(c, [[40 + d * 46, 1190], [120 + d * 40, 1080], [150 + d * 40, 980]], come, { n: 9, s0: 1.2, s1: 0.8 });
  // a path through the water, left open behind it
  if (slip > 0) { const L = curve([[250, 940], [350, 900], [430, 830], [470, 740], [500, 660]], 12); for (let i = 1; i < L.length * slip; i++) line(c, [L[i - 1], L[i]], mix(34, 8, i / L.length), '#e6fffa', 0.85); for (let i = 1; i < L.length * slip; i++) line(c, [L[i - 1], L[i]], mix(20, 4, i / L.length), '#5fd0d8', 0.9); const e = L[Math.min(L.length - 1, Math.floor(L.length * slip))]; for (let i = 0; i < 3; i++) { const q = (t * 0.5 + i / 3) % 1; ring(c, e[0], e[1], 10 + q * 70, 4 * (1 - q) + 1, '#ffffff', 1 - q, 0.3); } }
  for (const d of [0, 1]) steps(c, [[330 + d * 30, 1180], [260 + d * 34, 1100], [210 + d * 36, 1010]], back2, { n: 9, s0: 1.2, s1: 0.8, col: '#fff0c0', a: 0.9 });
  if (find > 0) { for (let i = 0; i < 16; i++) tuft(c, t, 40 + ((i * 47) % 200), 960 + ((i * 29) % 120), 0.8 * E.back(clamp(find * 2 - i * 0.05)), i % 2 ? '#8fe07a' : '#3fae78', 5); glow(c, 160, 880, 340, '#fff2c0', 0.45 * find); }
}

// The boat, the road, the wall
function boatwall(c, { t, k }) {
  const hole = k(0, 5.6, 1.6, E.back); const s2 = k(1, 0, 2.2, E.io); const s3 = k(2, 0, 2.4, E.io); const fix = k(2, 2.6, 7, E.lin); const last = k(3, 0, 9);
  if (s2 < 1) group(c, { a: 1 - s2 }, (g) => { const p = P.day; sky(g, p.sky, V.top, 660); sunDisc(g, 210, 270, 56, p.sun); clouds(g, t, p.cloud, { n: 4, y0: 150, y1: 360, s: 0.9 }); hill(g, { y: 650, amp: 26, seed: 4, top: p.far[0], bot: p.far[1], rim: p.rim, h: 200 }); water(g, t, 680, p.water, { wave: 8, h: 320, lines: 26, rim: '#ffffff' }); boat(g, 450, 900, 1.9, { t, sail: 1, hole: clamp(hole) }); if (hole > 0) { for (let i = 0; i < 9; i++) { const q = (t * 0.7 + i / 9) % 1; disc(g, 520 + q * 90, 880 - Math.sin(q * Math.PI) * 60, 7 * (1 - q), '#dffaff', hole); } group(g, { x: 640, y: 960 + 5 * Math.sin(t), r: 0.3 }, (h) => rr(h, -60, -9, 120, 18, 4, '#d9985f')); } water(g, t + 2, 930, [p.water[0], p.water[1], p.water[2]], { wave: 9, h: 260, lines: 12, rim: '#ffffff' }); });
  if (s2 > 0 && s3 < 1) group(c, { a: s2 * (1 - s3) }, (g) => { const p = pmix('gold', 'dusk', k(1, 0, 8)); back(g, t, p, { seed: 146, y: 720, peaks: 0.7, sun: [660, 430 + 160 * k(1, 0, 8), 56] }); front(g, t, p, { y: 830, amp: 14, seed: 6 }); road(g, 450, 1900, 1100, 520, 800, 40, [p.rim, cmix(p.near[0], '#ffe6c0', 0.5)], { bend: -60 }); tree(g, 'round', 150, 860, 0.9, p.leaf, t); tree(g, 'cyp', 800, 850, 0.8, p.leaf, t); for (const d of [0, 1]) steps(g, curve([[420 + d * 70, 1200], [430 + d * 56, 1060], [440 + d * 40, 940]]), k(1, 0.4, 5, E.lin), { n: 10, s0: 1.3, s1: 0.7 }); for (let i = 0; i < 16; i++) { const q = (t * 0.1 + rnd(i)) % 1; leaf(g, rnd(i + 2) * 900 + q * 80, 560 + q * 440, 0.55, ['#ffb03a', '#e8506a'][i % 2], t + i, Math.sin(q * Math.PI) * k(1, 2, 4)); } });
  if (s3 > 0) group(c, { a: s3 }, (g) => { const p = pmix('gold', 'dawn', last * 0.6); back(g, t, p, { seed: 9, y: 700, peaks: 0.6, sun: [220, 300, 56] }); town(g, { y: 820, style: 'town', seed: 21, s: 0.8, p }); band(g, 816, V.bot + 20, vg(g, 816, 1240, [p.near[0], p.near[1]])); const M = shade('mud', p, 0.3); const n = 8; const m = 11; for (let r = 0; r < n; r++) for (let i = 0; i < m; i++) { const q = E.io(clamp(fix * (n + 3) - r)); const lean = (r / n) ** 1.6; const miss = rnd(r * 13 + i) > 0.82 && r > 2; const x = 130 + i * 60 + (r % 2) * 26 + lean * 130 * (1 - q); const y = 1000 - r * 46 + lean * 40 * (1 - q); if (miss && q < 0.6) continue; group(g, { x: x + 28, y: y - 20, r: lean * 0.24 * (1 - q) }, (h) => { rr(h, -28, -21, 56, 42, 6, cmix(M.a, M.b, 0.45 * rnd(r * 9 + i))); rr(h, -28, -21, 56, 7, 4, rgba('#fff0d0', 0.4)); }); } if (fix < 1) { for (let i = 0; i < 5; i++) rr(g, 160 + i * 130, 1030 + (i % 2) * 22, 56, 34, 6, M.b); } motes(g, t, { n: 18, a: last, y0: 400, y1: 1000 }); });
}

// What lay behind each one
function reasons(c, { t, k }) {
  const seize = k(0, 1, 8, E.io); const s2 = k(1, 0, 2.2, E.io); const s3 = k(2, 0, 2.4, E.io); const show = k(2, 1.6, 5, E.io); const last = k(3, 0, 9, E.io);
  if (s2 < 1) group(c, { a: 1 - s2 }, (g) => { const p = P.day; sky(g, p.sky, V.top, 640); sunDisc(g, 690, 260, 56, p.sun); clouds(g, t, p.cloud, { n: 3, y0: 150, y1: 300, s: 0.8 }); water(g, t, 640, p.water, { wave: 5, h: 420, lines: 32, rim: '#ffffff' }); const M = MAT.dark || MAT.grey; for (let i = 0; i < 3; i++) boat(g, 720 - i * 50 + seize * 60, 700 + i * 26, 1 + i * 0.12, { t: t + i, cloth: ['#d8283f', '#7a1238'] }); [[250, 760, 0.7], [420, 800, 0.8], [120, 830, 0.8]].forEach(([x, y, s], i) => { const X = mix(x, 760 + i * 40, seize); line(g, [[X + 60 * s, y], [860, 770]], 5, '#fff0d8', seize * 0.8); boat(g, X, y, s, { t: t + i * 2 }); }); boat(g, 330, 985, 1.5, { t, hole: 1 }); glow(g, 330, 930, 300, '#fff2c0', 0.5 * seize); });
  if (s2 > 0 && s3 < 1) group(c, { a: s2 * (1 - s3) }, (g) => { const b = k(1, 3, 6, E.io); const p = pmix('dusk', 'dawn', b); back(g, t, p, { seed: 147, y: 700, peaks: 0.8, sun: [230, 560 - b * 220, 54, b] }); front(g, t, p, { y: 830, amp: 16, seed: 6 }); house(g, 450, 930, 330, 220, shade('lime', p, 0.35), { roof: 'dome', lit: 0.4 + 0.6 * b, win: 2 }); tree(g, 'round', 130, 880, 1, lmix(LEAF.dry, LEAF.blossom, b), t); tree(g, 'round', 790, 885, 0.9, lmix(LEAF.dry, LEAF.green, b), t); bloom(g, t, () => 960, { n: 34, d: 110, k: b, s: 0.7 }); motes(g, t, { n: 26, a: b, y0: 400, y1: 1000 }); });
  if (s3 > 0) group(c, { a: s3 }, (g) => { const p = pmix('gold', 'green', last * 0.7); back(g, t, p, { seed: 9, y: 520, peaks: 0.6, sun: [210, 230, 50] }); town(g, { y: 610, style: 'town', seed: 21, s: 0.6, p }); const M = shade('mud', p, 0.3); for (let r = 0; r < 5; r++) for (let i = 0; i < 14; i++) rr(g, 60 + i * 58 + (r % 2) * 24, 690 - (r + 1) * 36, 54, 33, 5, cmix(M.a, M.b, 0.45 * rnd(r * 9 + i))); ['#c8785a', '#a05a60', '#7a3f60', '#4f2a58', '#2a1548'].forEach((q, i) => { const y = 690 + i * 92; g.beginPath(); g.moveTo(V.l - 20, V.bot + 20); for (let x = V.l - 20; x <= V.r + 20; x += 30) g.lineTo(x, y + (i ? 10 : 2) * Math.sin(x * 0.012 + i * 2)); g.lineTo(V.r + 20, V.bot + 20); g.fillStyle = q; g.fill(); }); tuft(g, t, 100, 694, 0.8, '#7ac07a'); tuft(g, t, 790, 694, 0.9, '#7ac07a'); if (show > 0) { g.beginPath(); blob(g, [[290, 900], [340, 830], [470, 812], [590, 840], [620, 920], [560, 980], [420, 992], [320, 970]].map(([x, y]) => [450 + (x - 450) * show, 900 + (y - 900) * show])); g.fillStyle = '#1c0a36'; g.fill(); glow(g, 450, 890, 330 * show, '#ffd76a', 0.7 * show); chest(g, 450, 960, 1.2 * E.back(show), { lid: 0.5 }); coins(g, 540, 958, 0.8 * show, 6); } const gr = last; if (gr > 0) for (const x of [300, 600]) tree(g, 'round', x, 694, 0.55 * E.back(gr), p.leaf, t); });
}

// The green edge they would not enter; then forty years of circles
function forty(c, { t, k }) {
  const come = k(0, 0.4, 6, E.lin); const years = k(1, 0.6, 12.4, E.lin); const map = k(1, 0, 2.2, E.io); const dawn = k(2, 0, 9, E.io);
  if (map < 1) group(c, { a: 1 - map }, (g) => { const p = P.gold; sky(g, p.sky, V.top, 700); sunDisc(g, 690, 270, 56, p.sun); clouds(g, t, p.cloud, { n: 3, y0: 150, y1: 300, s: 0.8 }); hill(g, { y: 660, amp: 40, seed: 4, top: '#8fe08a', bot: '#2f9a78', rim: '#f0ffd0' }); grove(g, t, (x) => ridgeY(x, 660, 40, 4), LEAF.green, [['round', 90, 0.4], ['cyp', 220, 0.4], ['wide', 700, 0.44], ['round', 840, 0.5]]); wall(g, { x0: 250, x1: 650, y: 720, h: 130, M: shade('lime', p, 0.3), gx: 450, gw: 80, towers: 3, open: 1, light: 1 }); band(g, 716, 800, vg(g, 716, 800, ['#7ad07a', '#3fa878'])); dune(g, { y: 800, amp: 12, seed: 5, lit: p.near[0], dark: p.near[1], rim: p.rim }); for (let j = 0; j < 5; j++) steps(g, curve([[60 + j * 190, 1230], [140 + j * 150, 1060], [220 + j * 115, 880]]), come, { n: 13, s0: 1.2, s1: 0.6 }); line(g, [[180, 862], [720, 862]], 7, '#fff2d0', k(0, 6, 3) * 0.8); tents(g, [[110, 1000, 0.7], [800, 1000, 0.72]], p); });
  if (map > 0) group(c, { a: map }, (g) => {
    chart(g, t, { sea: ['#ffd9a0', '#d88a6a'], land: ['#ffe0a8', '#e8a070'], dunes: 1, seed: 148, shapes: [[[-300, V.top - 100], [450, V.top - 100], [1300, V.top - 100], [1300, 1700], [450, 1700], [-300, 1700]]], hills: [[120, 330, 1], [760, 360, 1.1], [820, 900, 1], [90, 930, 1]] });
    c.save(); oval(g, 450, 215, 260, 90, '#8fe08a'); oval(g, 450, 208, 240, 76, '#b8f09a'); for (const x of [320, 400, 500, 580]) tree(g, 'round', x, 240, 0.36, LEAF.green, t); c.restore();
    const L = []; for (let i = 0; i <= 400; i++) { const a = (i / 400) * TAU * 5 + 0.6; const R = 300 - 26 * Math.sin(i * 0.05) - (i / 400) * 90; L.push([450 + Math.cos(a) * R * 1.12, 640 + Math.sin(a) * R * 0.86 + 20 * Math.sin(i * 0.03)]); } const n = Math.floor(400 * years); for (let i = 3; i < n; i += 4) disc(g, L[i][0], L[i][1], 4.6, i % 80 < 40 ? '#a8486a' : '#7a3fa0'); if (n > 1 && years < 1) glow(g, L[n - 1][0], L[n - 1][1], 90, '#ffffff', 0.9);
    // forty marks, one for each year
    for (let i = 0; i < 40; i++) { const q = E.back(clamp(years * 40 - i)); if (q > 0) { const a = -Math.PI / 2 + (i / 40) * TAU; rr(g, 450 + Math.cos(a) * 92 - 3.5, 640 + Math.sin(a) * 92 - 11 * q, 7, 22 * q, 3, i % 5 === 4 ? '#c2284f' : '#8a3f70'); } }
    if (dawn > 0) { trail(g, curve([[560, 560], [620, 440], [560, 340], [460, 260]]), dawn, { col: '#3f9a6a', w: 10, gap: 22 }); glow(g, 450, 215, 330, '#fff2a8', 0.5 * dawn); }
  });
}

export default { manna, springs, mountain, calf, anger, liftedmount, cow, qarun, twoseas, boatwall, reasons, forty };
