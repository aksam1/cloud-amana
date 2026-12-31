// Chapter 14: Dhul-Kifl, Talut, Dawud and Sulayman.
import { band, clamp, cloud, clouds, cmix, disc, dune, dust, E, EMBER, FIRE, flame, glow, group, hill, LEAF, lg, line, lmix, mix, motes, oval, peak, poly, rgba, ring, rnd, rr, sky, sparkle, stars, tiles, tree, V, vg, water, wind } from '../kit.js';
import { arch, balance, banner, boat, book, chest, coins, colonnade, cup, feather, field, K, lamp, lantern, MAT, moon, mound, P, pmix, rock, room, scroll, shade, staff, steps, sunDisc, town, wall } from '../things.js';
import { back, bloom, chart, curve, front, palace, trail, tuft } from '../lands.js';

const land = (c, t, p, { y = 780, sun = null, mo = null, seed = 3, f = 880, peaks = 0.8, amp = 16 } = {}) => { const g = back(c, t, p, { seed, y, peaks, sun, moonAt: mo }); const h = front(c, t, p, { y: f, amp, seed: seed + 4 }); return h || g; };

// One tree, in every wind
function kifl(c, { t, k }) {
  const blow = k(0, 1, 4, E.io) * (1 - k(1, 0, 4, E.io)); const calm = k(1, 1, 8, E.io); const three = k(2, 0.6, 7, E.lin);
  const p = pmix(calm > 0 ? 'green' : 'sand', 'ash', blow * 0.8);
  sky(c, p.sky, V.top, 800); stars(c, t, { a: p.star }); sunDisc(c, 230, 300, 56, p.sun, 1 - blow * 0.5); clouds(c, t, p.cloud, { n: 4, y0: 170, y1: 330, s: 0.9, v: 9 + blow * 60 });
  tiles().forEach((o) => { peak(c, o + 140, 830, 420, 260, K(p)); peak(c, o + 790, 830, 460, 310, K(p)); });
  dune(c, { y: 820, amp: 20, seed: 4, lit: p.mid[0], dark: p.mid[1], rim: p.rim }); dune(c, { y: 910, amp: 16, seed: 9, lit: p.near[0], dark: p.near[1], rim: p.rim, step: 620 });
  group(c, { x: 450, y: 930, r: (0.09 + 0.03 * Math.sin(t * 5)) * blow }, (g) => { for (const [x, y] of [[-120, 50], [-60, 66], [0, 74], [70, 64], [130, 48]]) line(g, [[x * 0.16, -12], [x * 0.6, 22], [x, y]], 17 - Math.abs(x) * 0.05, '#7a3b58'); tree(g, 'round', 0, 8, 1.75, lmix(LEAF.green, p.leaf, 0.3), t); });
  wind(c, t, { a: blow, n: 22, y0: 380, y1: 980, col: '#fff0d8' }); dust(c, t, { a: blow, n: 70, v: 420, y0: 600, y1: 1060 });
  for (let i = 0; i < 12; i++) tuft(c, t, 60 + i * 72, 960 + (i % 3) * 26, 0.8 * E.back(clamp(calm * 2 - i * 0.07)), '#5fc07a');
  [190, 700, 805].forEach((x, i) => { const q = E.back(clamp(three * 4 - i)); if (q > 0) { line(c, [[x, 1010], [x, 1010 - 190 * q]], 11, '#5a2a50'); lantern(c, x, 1010 - 176 * q, 1.35 * q, t + i, 1, 0); glow(c, x, 880, 190 * q, '#ffd98a', 0.6 * q); } });
}

// The chest that came as a sign
function tabut(c, { t, k }) {
  const ask = k(0, 1, 8, E.lin); const come = k(1, 2, 8, E.io); const calm = k(2, 0, 9, E.io);
  const p = pmix('dusk', 'dawn', come * 0.6 + calm * 0.4);
  back(c, t, p, { seed: 150, y: 720, peaks: 0.9, sun: come > 0 ? [700, 560 - come * 220, 54, come] : null });
  town(c, { y: 850, style: 'town', seed: 9, s: 0.85, p, lit: 1 - come * 0.7 });
  band(c, 846, V.bot + 20, vg(c, 846, 1240, [p.near[0], p.near[1]]));
  // an empty seat on its steps
  const M = shade('lime', p, 0.35); for (let i = 0; i < 4; i++) rr(c, 560 - i * 24, 890 + i * 24, 200 + i * 48, 26, 4, cmix(M.r, M.b, 0.15 + i * 0.18)); rr(c, 592, 720, 136, 172, [60, 60, 4, 4], M.b); rr(c, 606, 738, 108, 140, [48, 48, 4, 4], '#7a2f6a'); rr(c, 590, 838, 140, 54, 8, M.a);
  for (let i = 0; i < 7; i++) { const q = clamp(ask * 8 - i); if (q > 0 && come < 1) { const x = 90 + i * 52; const y = 960 + (i % 2) * 40; ring(c, x, y - 70 - q * 20, 24 * q, 6, '#ffd9a8', (1 - come) * 0.8); disc(c, x, y - 70 - q * 20, 5, '#ffd9a8'); lamp(c, x - 10, y, 0.5, t + i, 1 - come * 0.3); } }
  if (come > 0) { const x = mix(80, 300, come); const y = mix(330, 930, come) + 8 * Math.sin(t) * (1 - calm); glow(c, x, y - 50, 420, '#fff2c8', 0.5 * come); for (let i = 0; i < 5; i++) cloud(c, x + (i - 2) * 62, y + 26 + (i % 2) * 12, 0.62, '#ffffff', '#ffd0d8', '#ffffff', i, (1 - calm) * come); chest(c, x, y, 1.35, { col: ['#f0b85a', '#a8582f', '#fff0b0'] }); motes(c, t, { n: 30, a: come, x0: x - 280, x1: x + 280, y0: y - 340, y1: y + 60 }); }
}

// Most stopped at the river; a few went over
function river(c, { t, k }) {
  const go = k(0, 0.6, 9, E.lin); const drink = k(1, 0.4, 6, E.lin); const over = k(1, 5, 6, E.lin); const last = k(2, 0, 9, E.io);
  const p = pmix('gold', 'dawn', last * 0.6);
  back(c, t, p, { seed: 151, y: 640, peaks: 0.9, sun: [210, 270, 56] });
  hill(c, { y: 690, amp: 18, seed: 7, top: p.mid[0], bot: p.mid[1], rim: p.rim });
  const Y = (x) => 800 + 16 * Math.sin(x * 0.008 + 1); c.beginPath(); c.moveTo(V.l - 30, Y(V.l)); for (let x = V.l; x <= V.r + 30; x += 30) c.lineTo(x, Y(x)); for (let x = V.r + 30; x >= V.l - 30; x -= 30) c.lineTo(x, Y(x) + 110); c.closePath(); c.fillStyle = vg(c, 780, 930, [p.water[0], p.water[1]]); c.fill(); c.lineWidth = 7; c.strokeStyle = '#ffffff'; c.stroke();
  for (let i = 0; i < 14; i++) { const x = V.l + ((i * 137 + t * 46) % (V.r - V.l)); rr(c, x, Y(x) + 24 + (i % 4) * 20, 60, 5, 3, 'rgba(255,255,255,.6)'); }
  c.beginPath(); c.moveTo(V.l - 30, V.bot + 20); for (let x = V.l - 30; x <= V.r + 30; x += 30) c.lineTo(x, Y(x) + 108); c.lineTo(V.r + 30, V.bot + 20); c.fillStyle = vg(c, 910, 1240, [p.near[0], p.near[1]]); c.fill();
  for (let j = 0; j < 9; j++) { const x = 60 + j * 98; const few = j === 3 || j === 6; steps(c, curve([[x - 30 + (j - 4) * 14, 1200], [x, 1060], [x + 6, few ? 930 : 950]]), go, { n: 11, s0: 1.15, s1: 0.7 }); if (!few) { const q = E.back(clamp(drink * 7 - (j % 7))); if (q > 0) { cup(c, x + 34, 962 + (j % 2) * 14, 0.6 * q, ['#ffe0b0', '#c8784a']); banner(c, x - 20, 990 + (j % 2) * 10, 110, '#c2486a', t + j); } } }
  for (const j of [3, 6]) { const x = 60 + j * 98; for (let i = 0; i < 4; i++) rock(c, x + (i % 2) * 16, Y(x) + 104 - i * 28, 44 - i * 4, 18, MAT.lime, i); steps(c, [[x + 6, 912], [x + 14, 850], [x + 20, 780], [x + 40, 700]], over, { n: 12, s0: 0.75, s1: 0.4, col: '#fff6dc', a: 1 }); if (over > 0.9) { banner(c, x + 44, 712, 70, '#ffc83a', t); glow(c, x + 44, 690, 110, '#fff2b0', 0.6); } }
}

// A small camp against a wall of spears; then one great banner down
function jalut(c, { t, k }) {
  const pray = k(0, 4, 5, E.io); const win = k(1, 1, 3, E.io); const fall = k(1, 3, 1.8, E.in); const last = k(2, 0, 9, E.io);
  const p = pmix('ember', 'dawn', win * 0.4 + last * 0.6);
  back(c, t, p, { seed: 152, y: 700, peaks: 0.9, sun: last > 0 ? [240, 520 - last * 200, 54, last] : null, cl: 4 });
  // the many
  for (let r = 0; r < 4; r++) { const y = 760 + r * 28; const a = 1 - win; group(c, { a }, (g) => { for (let i = 0; i < 44; i++) { const x = V.l + ((i + (r % 2) * 0.5) * (V.r - V.l)) / 44; line(g, [[x, y + 40], [x + 3 * Math.sin(t * 2 + i), y - 54 - 16 * rnd(i + r * 50)]], 4, cmix('#3a1040', p.far[1], 0.3 - r * 0.07)); } }); }
  if (win < 1) for (let i = 0; i < 9; i++) banner(c, V.l + ((i + 0.5) * (V.r - V.l)) / 9, 830, 130, '#7a1438', t + i);
  group(c, { x: 640, y: 850, r: fall * 1.5, a: 1 - last }, (g) => banner(g, 0, 0, 290, '#a8142f', t));
  if (fall >= 1 && last < 1) dust(c, t, { a: 1 - last, n: 40, y0: 780, y1: 880, v: 60, r: 8 });
  band(c, 846, V.bot + 20, vg(c, 846, 1240, [p.near[0], p.near[1]])); hill(c, { y: 856, amp: 14, seed: 3, top: p.near[0], bot: p.near[1], rim: p.rim });
  // the few: five lamps and one plain standard
  [[200, 980], [290, 1010], [385, 972], [150, 1040], [450, 1036]].forEach(([x, y], i) => { lamp(c, x, y, 0.72, t + i, 1); glow(c, x + 26, y - 36, 120 + 80 * pray, '#ffe0a0', 0.5 + 0.35 * pray); }); banner(c, 110, 1000, 170, '#ffc83a', t);
  for (let i = 0; i < 3; i++) { const q = (t * 0.2 + i / 3) % 1; ring(c, 300, 990, 60 + q * 330, 5 * (1 - q) + 1, '#fff2c4', pray * (1 - win) * (1 - q) * 0.7, 0.4); }
  if (last > 0) { bloom(c, t, () => 900, { n: 26, d: 90, k: last, s: 0.5 }); motes(c, t, { n: 26, a: last, y0: 360, y1: 980 }); }
}

// Peaks that answer
function psalms(c, { t, k }) {
  const read = k(0, 1, 7, E.io); const sing = k(1, 0.4, 5, E.io); const all = k(2, 0, 9, E.io);
  const p = pmix('dawn', 'green', all * 0.4 + sing * 0.2);
  sky(c, p.sky, V.top, 880); stars(c, t, { a: 0.35, y1: 420 }); sunDisc(c, 700, 300, 54, p.sun);
  for (let i = 0; i < 6; i++) { const q = (t * 0.13 + i / 6) % 1; ring(c, 450, 960, 120 + q * 900, 12 * (1 - q) + 2, ['#ffffff', '#ffe6a0', '#ffc8e0'][i % 3], sing * (1 - q) * 0.55); }
  const beat2 = (i) => 1 + 0.028 * sing * Math.sin(t * 2.2 - i * 0.8);
  tiles().forEach((o) => { [[80, 380, 420, 0], [820, 400, 460, 1], [300, 380, 340, 2], [620, 360, 310, 3], [460, 300, 220, 4]].forEach(([x, w, h, i]) => { peak(c, o + x, 860, w, h * beat2(i), K(p)); glow(c, o + x, 860 - h, 150, '#fff4cf', 0.5 * sing * (0.5 + 0.5 * Math.sin(t * 2.2 - i))); }); });
  const g = front(c, t, p, { y: 860, amp: 18, seed: 5 }); void g;
  for (const [x, y, s] of [[70, 900, 0.8], [180, 890, 0.5], [830, 905, 0.86], [720, 890, 0.5]]) tree(c, x % 20 ? 'round' : 'cyp', x, y, s, p.leaf, t);
  glow(c, 450, 960, 300, '#fff2c0', 0.4 + 0.3 * read); rock(c, 450, 1040, 210, 90, shade('lime', p, 0.35), 3); book(c, 450, 960, 1.3, { open: read, glowing: 0.3 });
  for (let i = 0; i < 18; i++) { const q = (t * 0.06 + rnd(i)) % 1; const a = i * 0.9 + q * 3; feather(c, 450 + Math.cos(a) * (180 + 230 * q), 900 - q * 560 + Math.sin(a) * 50, 0.5, a, sing * Math.sin(q * Math.PI), [['#fff0d8', '#c98a6a'], ['#bfe8ff', '#4f8ad0'], ['#ffd0e0', '#c8588a']][i % 3]); }
}

const RINGROW = (c, x, y, n, m, s, q, col) => { for (let r = 0; r < m; r++) for (let i = 0; i < n; i++) { const e = E.back(clamp(q * (n * m) * 1.05 - (r * n + i))); if (e > 0) ring(c, x + i * 38 * s + (r % 2) * 19 * s, y + r * 30 * s, 17 * s * e, 6 * s, col[(i + r) % col.length]); } };
// Iron that bends like cloth, ring into ring
function iron(c, { t, k }) {
  const soft = k(0, 1, 4, E.io); const link = k(0, 4, 6, E.lin) * 0.5 + k(1, 0, 9, E.lin) * 0.5; const done = k(2, 0, 9, E.io);
  room(c, t, { M: shade('red', P.eve || P.dusk, 0.3), y: 880, floor: ['#8a4a68', '#2a1040'], dark: 0.2, win: [170, 470, 130, 210, '#ffd0a0'] });
  // the coals are cold: no fire is needed
  const M = MAT.grey; rr(c, 610, 880, 210, 90, 10, vg(c, 880, 970, [M.a, M.b])); rr(c, 580, 848, 270, 40, 8, M.r); poly(c, [[850, 850], [900, 858], [850, 880]], M.b);
  group(c, { x: 690, y: 836 }, (g) => { const Q = []; for (let i = 0; i <= 24; i++) Q.push([-170 + i * 14.2, -Math.sin((i / 24) * Math.PI) * 130 * soft * (0.9 + 0.1 * Math.sin(t * 1.4)) + Math.sin(i * 0.6 + t * 2) * 10 * soft * (1 - i / 24)]); line(g, Q, 30, '#5a5a88'); line(g, Q.map(([x, y]) => [x, y - 6]), 11, '#c8d0f0'); });
  glow(c, 690, 770, 260, '#d8e4ff', 0.4 * soft);
  rr(c, 118, 560, 8, 0, 0, '#000');
  group(c, { x: 90, y: 560 }, (g) => { rr(g, -20, -34, 440, 16, 6, '#7a3b58'); RINGROW(g, 10, 0, 10, 12, 1, link, ['#dfe6ff', '#a8b4e0', '#c4cef0']); });
  if (done > 0) { for (let i = 0; i < 9; i++) sparkle(c, 110 + rnd(i) * 380, 560 + rnd(i + 3) * 330, 26 * (0.5 + 0.5 * Math.sin(t * 2 + i)), '#ffffff', done); glow(c, 290, 740, 340, '#e8f0ff', 0.35 * done); }
  // earned by his own hands
  coins(c, 470, 1010, 0.9 * clamp(k(1, 3, 4)), 7);
}

// Two come over the wall; ninety-nine, and one
function disputants(c, { t, k }) {
  const over = k(0, 2, 5, E.lin); const show = k(1, 0, 2.4, E.io); const cnt = k(1, 1.2, 5, E.lin); const pull = k(1, 6, 3, E.io); const bow = k(2, 0, 3, E.io); const mercy = k(2, 4, 6, E.io) * 0.6 + k(3, 0, 9) * 0.4;
  const p = pmix('night', 'dawn', mercy * 0.7);
  if (show < 1 || bow > 0) group(c, { a: bow > 0 ? bow : 1 - show }, (g) => {
    sky(g, p.sky, V.top, 760); stars(g, t, { a: p.star, y1: 560 }); moon(g, 210, 230, 44, 0.6, 1 - mercy); wall(g, { y: 900, h: 330, M: shade('lime', p, 0.4), cren: 1 });
    arch(g, 450, 902, 230, 280, '#2a1050'); arch(g, 450, 902, 196, 252, cmix('#5a3a88', '#ffd8a0', 0.25 + 0.6 * mercy)); lantern(g, 450, 700, 1.2, t, 1, 50);
    band(g, 898, V.bot + 20, vg(g, 898, 1240, [cmix(p.near[0], '#a87aa8', 0.3), p.near[1]])); poly(g, [[380, 930], [520, 930], [600, 1070], [300, 1070]], '#c2486a'); poly(g, [[394, 942], [506, 942], [572, 1056], [328, 1056]], '#ff9a8a'); poly(g, [[430, 952], [470, 952], [490, 1040], [410, 1040]], '#ffd9b0');
    if (bow <= 0) { for (const d of [-1, 1]) { line(g, [[450 + d * 260, V.top], [450 + d * 260, 0]], 1, '#000', 0); const X = 450 + d * 270; line(g, [[X, 560], [X, mix(560, 920, over)]], 8, '#ffd9a8'); for (let i = 0; i < 6; i++) if (over > i / 6) oval(g, X + (i % 2) * 14 - 7, 600 + i * 56, 7, 11, '#ffe6c0'); steps(g, [[X, 940], [X - d * 40, 980], [X - d * 90, 1010]], k(0, 7, 2.4, E.lin), { n: 6, s0: 0.9, s1: 1, col: '#ffe6c0', a: 0.85 }); } }
    glow(g, 450, 980, 380, '#fff2c8', 0.2 + 0.55 * mercy); motes(g, t, { n: 26, a: mercy, y0: 420, y1: 1000 });
  });
  if (show > 0 && bow < 1) group(c, { a: show * (1 - bow) }, (g) => {
    const q2 = P.green; sky(g, q2.sky, V.top, 1000); hill(g, { y: 330, amp: 20, seed: 4, top: q2.near[0], bot: q2.near[1], rim: q2.rim, h: 900 });
    const pen = (x, y, w, h) => { rr(g, x, y, w, h, 50, 'rgba(20,80,80,.25)'); for (let i = 0; i < 26; i++) { const u = i / 26; const per = u * 2 * (w + h); let a, b; if (per < w) { a = x + per; b = y; } else if (per < w + h) { a = x + w; b = y + per - w; } else if (per < 2 * w + h) { a = x + w - (per - w - h); b = y + h; } else { a = x; b = y + h - (per - 2 * w - h); } rock(g, a, b + 14, 46, 30, MAT.lime, i); } };
    pen(70, 380, 500, 560); pen(650, 560, 180, 210); const tuftW = (x, y, s) => { for (const [a, b, r] of [[-9, 2, 11], [8, 3, 11], [0, -6, 13], [0, 5, 11]]) disc(g, x + a * s, y + b * s + 2, r * s, '#d8c8e8'); for (const [a, b, r] of [[-9, 2, 10], [8, 3, 10], [0, -6, 12]]) disc(g, x + a * s, y + b * s, r * s, '#ffffff'); };
    for (let i = 0; i < 99; i++) { const e = E.back(clamp(cnt * 105 - i)); if (e > 0) tuftW(118 + (i % 10) * 45, 430 + Math.floor(i / 10) * 50, 0.86 * e); }
    tuftW(mix(740, 610, pull * (0.85 + 0.15 * Math.sin(t * 3))), 670, 1.5); glow(g, 740, 660, 170, '#fff2b0', 0.6); if (pull > 0) for (let i = 0; i < 3; i++) line(g, [[600 - i * 16, 650], [584 - i * 16, 670], [600 - i * 16, 690]], 7, '#ff6f7d', pull);
  });
}

// The field, grazed by night; and the case understood
function fieldScene(c, { t, k }) {
  const eat = k(0, 0.6, 8.6, E.lin); const day = k(1, 0, 6, E.io); const two = k(1, 2, 6, E.io); const last = k(2, 0, 10, E.io);
  const p = pmix('night', 'green', day * 0.7 + last * 0.3);
  back(c, t, p, { seed: 156, y: 680, peaks: 0.7, moonAt: day < 1 ? [690, 260, 48, 0.8, 1 - day] : null, sun: day > 0 ? [690, 300, 54, day] : null });
  front(c, t, p, { y: 760, amp: 14, seed: 5 });
  for (let i = 0; i < 11; i++) { const x = V.l + 20 + i * ((V.r - V.l) / 10); if (i > 3 && i < 6) continue; line(c, [[x, 850], [x, 780]], 12, cmix('#a8653f', p.near[1], 0.3)); line(c, [[x - 46, 800], [x + 46, 800]], 8, cmix('#c98a5a', p.near[1], 0.3)); }
  band(c, 846, V.bot + 20, vg(c, 846, 1240, [cmix(p.near[0], '#a86a5a', 0.35), p.near[1]]));
  field(c, t, 1010, { n: 84, h: mix(150, 34, eat) + 110 * last, dry: 0.35, rows: 4 });
  for (let i = 0; i < 46; i++) { const q = clamp(eat * 48 - i); const x = 420 + (rnd(i) - 0.5) * (120 + i * 16); const y = 840 + (i / 46) * 200; if (q > 0) for (const d of [-6, 6]) oval(c, x + d, y, 5, 9, 'rgba(255,240,220,.7)', d * 0.04); }
  for (let i = 0; i < 9; i++) { const q = clamp(eat * 9 - i); if (q > 0) for (const [a, b] of [[-8, 0], [8, 1], [0, -7]]) disc(c, 90 + i * 90 + a, 800 + (i % 3) * 8 + b, 9 * q, '#ffffff'); }
  if (two > 0) { group(c, { a: two }, (g) => { balance(g, 450, 700, 1.15, 0.12 * Math.sin(t * 0.9) * (1 - last), {}); for (const d of [-1, 1]) { glow(g, 450 + d * 230, 930, 230, '#ffe6a0', 0.75 * two); lamp(g, 450 + d * 230 - 20, 950, d < 0 ? 1 : 1.2, t + d, 1); } }); }
}

// Wind for a road, and ranks upon ranks
function kingdom(c, { t, k }) {
  const rise = k(0, 0.4, 7, E.soft); const m = k(1, 0, 2.4, E.io); const go = k(1, 0.6, 10, E.lin) + k(2, 0, 12, E.lin); const p = pmix('day', 'gold', m);
  sky(c, p.sky, V.top, 760); sunDisc(c, 700, 250, 56, p.sun); clouds(c, t, p.cloud, { n: 5, y0: 150, y1: 400, s: 0.9, v: 60 }); hill(c, { y: 700, amp: 26, seed: 4, top: p.far[0], bot: p.far[1], rim: p.rim });
  const M = shade('lime', p, 0.2); group(c, { x: 450, y: 800, s: 1 - m * 0.18 }, (g) => { for (const [x, w, h, d] of [[-290, 90, 260, 0.1], [290, 90, 270, 0.2], [-190, 110, 340, 0.24], [190, 110, 330, 0.3], [0, 210, 400, 0.5]]) { const q = E.back(clamp(rise * 1.7 - d)); if (q <= 0) continue; rr(g, x - w / 2, -h * q, w, h * q, 4, lg(g, x - w / 2, 0, x + w / 2, 0, [M.a, M.b])); g.beginPath(); g.ellipse(x, -h * q, w * 0.52, w * 0.56, 0, Math.PI, 0); g.fillStyle = vg(g, -h * q - w * 0.56, -h * q, ['#ffe08a', '#e07a4a']); g.fill(); line(g, [[x, -h * q - w * 0.56], [x, -h * q - w * 0.56 - 30]], 5, '#ffe08a'); arch(g, x, -h * q + 130, w * 0.3, w * 0.62, '#5a2a70'); } rr(g, -370, -110 * rise, 740, 110 * rise, 4, M.r); for (let i = 0; i < 9; i++) arch(g, -320 + i * 80, 0, 44, 78 * rise, '#6a3a80'); });
  band(c, 796, V.bot + 20, vg(c, 796, 1240, [p.near[0], p.near[1]])); wind(c, t, { a: 0.9 * (1 - m * 0.5), n: 14, y0: 230, y1: 780, v: 640 });
  if (m < 1) group(c, { a: 1 - m }, (g) => { water(g, t, 890, P.day.water, { wave: 5, h: 260, lines: 20, rim: '#ffffff' }); for (const [x, y, s] of [[180, 960, 0.9], [560, 1000, 1.1]]) boat(g, ((x + t * 40) % 1100) - 100, y, s, { t: t + x }); });
  if (m > 0) group(c, { a: m }, (g) => { for (let r = 0; r < 3; r++) { const y = 880 + r * 72; for (let i = 0; i < 13; i++) { const x = V.l + ((((i * 100 + go * 260) % 1300) + 1300) % 1300) * ((V.r - V.l + 200) / 1300) - 100; if (r === 0) feather(g, x, y - 60 + 8 * Math.sin(t * 3 + i), 0.8, 0.25, 1, [['#bfe8ff', '#4f8ad0'], ['#fff0d8', '#c98a6a']][i % 2]); else if (r === 1) flame(g, x, y + 12, 84, t, EMBER.slice(2).concat(FIRE.slice(1, 3)), { seed: i }); else banner(g, x, y + 26 + 3 * Math.abs(Math.sin(t * 3 + i)), 120, ['#3f8fd0', '#ffb03a'][i % 2], t + i); } } });
}

// Down among the grass: little doors, little roads
function ants(c, { t, k }) {
  const alarm = k(0, 2.6, 7, E.lin); const calm = k(1, 0, 7, E.io); const last = k(2, 0, 9); const p = pmix('gold', 'green', calm);
  const sh = alarm > 0 && calm < 1 ? Math.sin(t * 30) * 5 * (1 - calm) * alarm : 0;
  sky(c, p.sky, V.top, 900); sunDisc(c, 220, 270, 70, p.sun); for (let i = 0; i < 12; i++) oval(c, 60 + i * 80, 860, 90, 220 + 60 * rnd(i), cmix(p.far[0], p.sky[3], 0.35), 0);
  c.save(); c.translate(0, sh);
  for (let i = 0; i < 22; i++) { const x = V.l + ((i + 0.5) * (V.r - V.l)) / 22; const h = 420 + 330 * rnd(i + 2); const b = Math.sin(t * 0.8 + i) * 20 + (rnd(i) - 0.5) * 90; if (x > 290 && x < 640) continue; c.beginPath(); c.moveTo(x - 17, 980); c.quadraticCurveTo(x - 10, 980 - h * 0.6, x + b, 980 - h); c.quadraticCurveTo(x + 18, 980 - h * 0.5, x + 19, 980); c.closePath(); c.fillStyle = vg(c, 980 - h, 980, [['#b8f08a', '#8fe07a', '#d8f0a0'][i % 3], ['#2f9a78', '#1f7a74'][i % 2]]); c.fill(); }
  mound(c, 465, 985, 470, 330, ['#e8a06a', '#7a3a60'], '#ffe0b0'); band(c, 975, V.bot + 20, vg(c, 975, 1240, ['#a85a60', '#3a1848']));
  const D = [[465, 730], [390, 810], [545, 820], [460, 880], [350, 920], [590, 930]]; D.forEach(([x, y], i) => { oval(c, x, y, 25, 19, '#ffcf9a'); oval(c, x, y + 2, 20, 15, '#2a0f38'); glow(c, x, y, 60, '#ffb04d', 0.5 * calm); void i; });
  // crumbs and leaf-bits hurry along the little roads and go in
  D.forEach(([x, y], j) => { const L = curve([[j % 2 ? V.r + 40 : V.l - 40, 1080 + j * 14], [j % 2 ? 760 : 170, 1040], [mix(x, 465, 0.2) + (j % 2 ? 110 : -110), 960], [x, y]], 12); for (let i = 0; i < 16; i++) { const q = i / 16 + (alarm * 1.6 + t * 0.03); if (q > 1 && calm < 0.4) continue; const z = Math.floor((q % 1) * (L.length - 1)); const [a, b] = L[z]; const by = b + 3 * Math.sin(t * 14 + i); if (i % 2) oval(c, a, by, 12, 7, ['#8fe07a', '#ffd257', '#ff9f8a'][i % 3], 0.4); else disc(c, a, by, 5, '#fff0d8'); } });
  c.restore();
  if (alarm > 0 && calm < 1) { dust(c, t, { a: alarm * (1 - calm), n: 40, y0: 860, y1: 1080, v: 80 }); for (let i = 0; i < 3; i++) { const q = (t * 0.9 + i / 3) % 1; ring(c, 800, 1000, 60 + q * 520, 10 * (1 - q) + 1, '#fff0d8', alarm * (1 - calm) * (1 - q) * 0.6, 0.2); } }
  bloom(c, t, () => 1000, { n: 18, d: 60, k: calm, s: 0.8 }); motes(c, t, { n: 24, a: calm * (0.6 + 0.4 * last), y0: 300, y1: 960 });
}

// A gap among the feathers; news of a far throne
function hoopoe(c, { t, k }) {
  const land2 = k(0, 5, 3, E.io); const fly = k(1, 0, 2.4, E.io); const go = k(1, 1, 5, E.lin); const see = k(1, 6, 2.6, E.io); const last = k(2, 0, 9, E.io);
  if (fly < 1) group(c, { a: 1 - fly }, (g) => { const p = P.dawn; back(g, t, p, { seed: 159, y: 720, peaks: 0.8, sun: [220, 300, 54] }); wall(g, { y: 960, h: 170, M: shade('lime', p, 0.3) }); for (let i = 0; i < 9; i++) { const x = 90 + i * 90; if (i === 5) { ring(g, x, 730, 40, 5, '#ffffff', 0.7 * (1 - land2)); continue; } feather(g, x, 726 + 5 * Math.sin(t + i), 1.05, 0.1 * Math.sin(t * 0.8 + i), 1, [['#bfe8ff', '#4f8ad0'], ['#fff0d8', '#c98a6a'], ['#d8f0b0', '#4fa06a'], ['#ffd0e0', '#c8588a']][i % 4]); } if (land2 > 0) crest(g, mix(-60, 540, land2), mix(330, 720, land2) - Math.sin(land2 * Math.PI) * 90, 1.25, mix(-1, 0, land2)); });
  if (fly > 0 && see < 1) group(c, { a: fly * (1 - see) }, (g) => { chart(g, t, { sea: ['#2a94c8', '#174f9a'], land: ['#ffdf9f', '#e8a070'], dunes: 1, seed: 159, shapes: [[[330, 150], [600, 110], [1200, 60], [1250, 700], [1000, 1080], [680, 1130], [560, 960], [480, 760], [400, 540], [340, 340]], [[-300, 150], [150, 190], [230, 420], [330, 700], [430, 960], [340, 1300], [-300, 1300]]], hills: [[640, 900, 1], [720, 960, 0.9], [560, 420, 0.8]] }); town(g, { x0: 420, x1: 560, y: 270, style: 'town', seed: 2, s: 0.4, p: P.gold }); const L = curve([[480, 270], [580, 440], [520, 620], [640, 780], [690, 1010]]); trail(g, L, go, { col: '#c2486a', w: 10 }); const e = L[Math.floor((L.length - 1) * go)]; crest(g, e[0], e[1] - 30, 0.8, 2.6 + 0.2 * Math.sin(t * 5)); if (go > 0.9) palace(g, t, P.gold, 720, 1040, 0.24, {}); });
  if (see > 0) group(c, { a: see }, (g) => { const p = P.gold; sky(g, p.sky, V.top, 900); const M = shade('gold', p, 0.2); band(g, V.top - 20, 900, vg(g, V.top, 900, ['#c8486a', '#ff8a5a', '#ffd07a'])); rr(g, 300, 230, 300, 300, [150, 150, 6, 6], '#fff0b8'); sunDisc(g, 450, 400, 76, '#ff9a4a'); for (let i = 0; i < 7; i++) rr(g, 304 + i * 48, 230, 6, 300, 0, 'rgba(160,50,60,.4)'); for (const o of tiles()) colonnade(g, [o + 100, o + 215, o + 685, o + 800], 900, 58, 620, M, { cap: 'lotus' }); band(g, 896, V.bot + 20, vg(g, 896, 1240, ['#d8786a', '#4a1a50'])); shaftSun(g, last); throne(g, 450, 900, 1.05, t); });
}
const shaftSun = (c, a) => poly(c, [[330, 530], [570, 530], [700, 1150], [200, 1150]], rgba('#ffe08a', 0.22 + 0.1 * a));
/** The hoopoe's crest: a fan of tipped feathers. */
const crest = (c, x, y, s, r) => group(c, { x, y, s, r }, (g) => { for (let i = -3; i <= 3; i++) group(g, { r: i * 0.24, a: 1 }, (h) => { h.beginPath(); h.moveTo(0, 30); h.bezierCurveTo(-13, 0, -11, -40, 0, -56); h.bezierCurveTo(11, -40, 13, 0, 0, 30); h.fillStyle = '#ffa85a'; h.fill(); oval(h, 0, -46, 7, 11, '#2a1040'); oval(h, 0, -30, 6, 4, '#ffffff'); }); });
const throne = (c, x, y, s, t) => group(c, { x, y, s }, (g) => { glow(g, 0, -170, 330, '#ffd98a', 0.6); for (let i = 0; i < 4; i++) rr(g, -190 + i * 26, -26 - i * 24, 380 - i * 52, 28, 5, cmix('#fff0c0', '#c8704a', 0.15 + i * 0.1)); rr(g, -92, -360, 184, 270, [92, 92, 6, 6], lg(g, -92, 0, 92, 0, ['#ffe48a', '#d88a3a'])); rr(g, -70, -336, 140, 230, [70, 70, 4, 4], '#a82a5a'); for (let i = 0; i < 5; i++) { const a = Math.PI * (1.1 + i * 0.2); disc(g, Math.cos(a) * 80, -270 + Math.sin(a) * 80, 10, ['#4fd0e0', '#ff6f9d', '#8fe07a'][i % 3]); sparkle(g, Math.cos(a) * 80, -270 + Math.sin(a) * 80, 16 * (0.5 + 0.5 * Math.sin(t * 2 + i)), '#ffffff'); } rr(g, -108, -170, 216, 34, 12, '#ffe48a'); for (const d of [-96, 96]) { rr(g, d - 13, -186, 26, 90, 8, '#ffd76a'); disc(g, d, -192, 17, '#ffe48a'); } });

// A letter, a throne, a floor like water
function saba(c, { t, k }) {
  const seal = k(0, 0, 3, E.io); const thr = k(0, 5, 4, E.io); const glass = k(1, 0.4, 5, E.io); const yes = k(2, 0, 8, E.io); const last = k(3, 0, 9); const p = pmix('day', 'dawn', yes * 0.8);
  const M = shade('lime', p, 0.15); sky(c, p.sky, V.top, 860); clouds(c, t, p.cloud, { n: 4, y0: 230, y1: 460, s: 0.8 }); hill(c, { y: 800, amp: 20, seed: 4, top: p.far[0], bot: p.far[1], rim: p.rim });
  for (const o of tiles()) { colonnade(c, [o + 70, o + 210, o + 690, o + 830], 890, 52, 640, M, {}); }
  band(c, 160, 236, vg(c, 160, 236, [M.r, M.a])); for (let x = Math.floor(V.l / 50) * 50; x < V.r; x += 50) disc(c, x + 25, 198, 12, ['#3fa8c8', '#ffc83a', '#e8688a'][Math.abs(x / 50) % 3]);
  water(c, t, 888, ['#c8f4f0', '#5fc0dc', '#2a5ab0'], { wave: 0.6, h: 360, lines: 20 });
  // the glass over the water: bright straight seams and still reflections
  if (glass < 1) { band(c, 888, V.bot + 20, vg(c, 888, 1240, [rgba(M.r, 1 - glass), rgba(cmix(M.b, '#3a1a60', 0.3), 1 - glass)])); }
  for (let i = -7; i < 8; i++) line(c, [[450 + i * 64, 890], [450 + i * 250, 1300]], 3, '#ffffff', 0.35 + 0.35 * glass); for (let i = 0; i < 6; i++) band(c, 890 + i * i * 13, 893 + i * i * 13, `rgba(255,255,255,${0.3 + 0.3 * glass})`);
  if (glass > 0) for (let i = 0; i < 9; i++) { const q = (t * 0.12 + i / 9) % 1; ring(c, rnd(i) * 900, 960 + rnd(i + 3) * 140, 8 + q * 50, 3, '#ffffff', glass * (1 - q) * 0.6, 0.25); }
  if (thr > 0) group(c, { a: thr }, () => { group(c, { x: 0, y: 1790 }, (g) => { g.scale(1, -1); g.globalAlpha *= 0.22 * glass; throne(g, 450, 900, 0.9, t); }); throne(c, 450, 900, 0.9, t); });
  if (thr < 1) scroll(c, 450, 640, 270, 300, seal, { a: 1 - thr });
  steps(c, curve([[330, 1180], [380, 1080], [420, 1000]]), k(1, 4, 4, E.lin), { n: 8, s0: 1.2, s1: 0.8, col: '#ffffff', a: 0.9 });
  glow(c, 450, 960, 460, '#fff2c8', 0.55 * yes); motes(c, t, { n: 30, a: Math.max(yes, last), y0: 320, y1: 1000 });
}

// The staff in the quiet hall, and the work that went on
function termite(c, { t, k }) {
  const work = 1 - k(1, 7.2, 2, E.io); const gn = k(1, 0.4, 6.4, E.lin); const fall = k(1, 6.8, 1, E.in); const night = k(0, 0, 9) * 0.5 + k(1, 0, 6) * 0.5; const peace = k(2, 0, 9, E.io) * 0.6 + k(3, 0, 9) * 0.4;
  const p = pmix(peace > 0 ? 'dawn' : 'gold', 'dusk', peace > 0 ? 1 - peace : night);
  sky(c, p.sky, V.top, 860); stars(c, t, { a: p.star }); hill(c, { y: 720, amp: 24, seed: 4, top: p.far[0], bot: p.far[1], rim: p.rim });
  // the building outside: blocks go up while flames move about it
  const M = shade('lime', p, 0.35); const bl = k(0, 0, 10, E.lin) * 14 + k(1, 0, 7, E.lin) * 12; for (let i = 0; i < 36; i++) { const r = Math.floor(i / 8); const e = i < 10 ? 1 : E.back(clamp(bl - (i - 10))); if (e > 0) rr(c, 500 + (i % 8) * 46 - (r % 2) * 14, 800 - r * 44 - (1 - Math.min(1, e)) * 40, 43, 41, 4, cmix(M.a, M.b, rnd(i) * 0.5)); } for (const x of [540, 700, 860]) line(c, [[x, 800], [x, 540]], 7, '#7a3b58'); line(c, [[510, 600], [890, 600]], 7, '#7a3b58');
  for (let i = 0; i < 6; i++) flame(c, 530 + ((i * 70 + 40 * Math.sin(t * 0.8 + i * 2)) % 360), 806 - (i % 3) * 86, 70 * work, t, EMBER, { seed: i });
  // the hall they looked into
  const H = shade('sand', p, 0.45); band(c, V.top - 20, 200, H.b); for (const o of tiles()) { rr(c, o + 0, 190, 90, 720, 0, lg(c, o, 0, o + 90, 0, [H.a, H.b])); rr(c, o + 440, 190, 44, 720, 0, lg(c, o + 440, 0, o + 484, 0, [H.a, H.b])); } rr(c, V.l - 20, 180, V.r - V.l + 40, 34, 0, H.r);
  band(c, 896, V.bot + 20, vg(c, 896, 1240, [cmix(H.a, '#8a4a78', 0.4), '#2a1048'])); for (let i = -7; i < 8; i++) line(c, [[270 + i * 80, 900], [270 + i * 260, 1300]], 3, 'rgba(255,230,200,.16)');
  lantern(c, 265, 330, 1.3, t, 1 - peace * 0.4, 130);
  const y0 = 1010; group(c, { x: 270, y: y0, r: fall * 1.5 }, (g) => { staff(g, 0, 0, 400, 0); });
  if (gn > 0 && fall < 1) { for (let i = 0; i < 16; i++) { const q = (t * 0.5 + rnd(i)) % 1; disc(c, 270 + (rnd(i + 2) - 0.5) * 70 * q, y0 - 14 + q * 16, 4 * (1 - q), '#ffd9a8', gn > 0 ? 1 : 0); } } if (gn > 0) mound(c, 272, y0 + 8, 90 * gn, 26 * gn, ['#e8b07a', '#8a4a58'], '#ffe6c0');
  if (fall >= 1) for (let i = 0; i < 2; i++) { const q = clamp(k(1, 7.8 + i * 0.3, 1.8, E.out)); ring(c, 400, 1010, 40 + q * 380, 9 * (1 - q) + 1, '#fff0d8', 1 - q, 0.24); }
  glow(c, 330, 960, 340, '#fff2c0', 0.4 * peace);
}

export default { kifl, tabut, river, jalut, psalms, iron, disputants, field: fieldScene, kingdom, ants, hoopoe, saba, termite };
