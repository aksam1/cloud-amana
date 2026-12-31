// Chapter 6: Ibrahim. The idols, the fire, the valley and the House.
import { band, clamp, cloud, clouds, cmix, COOL, disc, dust, E, FIRE, flame, flower, glow, group, hill, LEAF, lg, line, lmix, mix, motes, oval, peak, poly, rgba, ring, rnd, rr, sky, sparkle, stars, TAU, tiles, tree, V, vg, water } from '../kit.js';
import { arch, archPath, banner, boat, brazier, colonnade, column, house, idol, jar, K, kaaba, lamp, lantern, MAT, moon, mound, P, pmany, pmix, road, rock, room, sack, shade, shaft, steps, sunDisc, tent, town, wall, ziggurat } from '../things.js';
import { back, bloom, chart, curve, front, grove, pebbles, reeds, trail, tuft } from '../lands.js';

/** A skin of water. */
const skin = (c, x, y, s, full = 1) => {
  c.beginPath();
  c.moveTo(x - 12 * s, y - 86 * s);
  c.bezierCurveTo(x - 20 * s, y - 60 * s, x - (30 + 26 * full) * s, y - 46 * s, x - (26 + 18 * full) * s, y - 8 * s);
  c.quadraticCurveTo(x, y + 8 * s, x + (26 + 18 * full) * s, y - 8 * s);
  c.bezierCurveTo(x + (30 + 26 * full) * s, y - 46 * s, x + 20 * s, y - 60 * s, x + 12 * s, y - 86 * s);
  c.closePath();
  c.fillStyle = lg(c, x - 50 * s, 0, x + 50 * s, 0, ['#e09a68', '#a8583f', '#6a2f48']);
  c.fill();
  rr(c, x - 15 * s, y - 94 * s, 30 * s, 12 * s, 4, '#ffd6a0');
};
const dates = (c, x, y, s) => { sack(c, x, y, s, { open: 1 }); for (let i = 0; i < 9; i++) oval(c, x + (rnd(i) - 0.5) * 48 * s, y - (98 + 10 * rnd(i + 2)) * s, 7 * s, 5 * s, i % 2 ? '#8a3a2a' : '#b85a34', i); };
/** Bare mountains round a dry valley. */
const bare = (c, t, p, { y = 800, sun = [680, 300, 56], seed = 69, cl = 2, scale = 1.25 } = {}) => {
  const q = { ...p, peak: [cmix('#c89a8a', p.peak[0], 0.5), cmix('#6a4668', p.peak[1], 0.5), cmix('#b88a80', p.peak[2], 0.5), null, null], mid: [cmix('#d8a888', p.mid[0], 0.4), cmix('#8a5a70', p.mid[1], 0.4)], near: [cmix('#c08a78', p.near[0], 0.4), cmix('#4a2a4e', p.near[1], 0.5)] };
  back(c, t, q, { seed, y, peaks: scale, sun, cl, cy: [160, 300], amp: 16 });
  return q;
};

// A city of idols, and the workshop where they are made
function ur(c, { t, k }) {
  const go = k(1, 0, 2.8, E.io);
  const cut = k(1, 1, 7, E.lin);
  const star = k(2, 0, 5, E.io);
  if (go < 1) group(c, { a: 1 - clamp(go * 1.8 - 0.5) }, (g) => {
    const p = P.gold;
    back(g, t, p, { seed: 59, y: 700, peaks: 0, sun: [250, 300, 58] });
    ziggurat(g, 450, 740, 560, 300, shade('mud', p, 0.2), { fire: 0.6, t });
    town(g, { y: 770, style: 'town', seed: 71, s: 0.72, p });
    water(g, t, 800, p.water, { h: 200, wave: 2 });
    for (const [x, s] of [[90, 0.6], [820, 0.66]]) boat(g, x + 30 * Math.sin(t * 0.2), 850, 0.42 * s * 1.6, { t });
    front(g, t, p, { y: 940, amp: 10, seed: 4 });
    [[130, 150], [290, 190], [450, 230], [610, 190], [770, 150]].forEach(([x, h], i) => { idol(g, x, 1000, 80, h, shade(['grey', 'wood'][i % 2], p, 0.25)); brazier(g, x, 1052, 0.3, t + i, 1); });
    for (const x of [30, 870]) reeds(g, t, x, 900, 0.6);
  });
  if (go > 0) group(c, { a: clamp(go * 1.8 - 0.5) }, (g) => {
    const n = star;
    room(g, t, { M: shade('mud', P.gold, 0.2), y: 890, floor: ['#a8586a', '#3a1a50'], dark: n * 0.3, win: [700, 520, 150, 220, null, (q) => { q.save(); q.beginPath(); archPath(q, 700, 520, 150, 220); q.clip(); const p = pmix('gold', 'night', n); sky(q, p.sky, 260, 560); stars(q, t, { n: 60, a: n, y0: 270, y1: 500, big: 5 }); q.restore(); }] });
    rr(g, 60, 560, 380, 18, 5, '#b8643f');
    [[120, 90, 'wood'], [215, 120, 'grey'], [310, 80, 'wood'], [390, 106, 'grey']].forEach(([x, h, m]) => idol(g, x, 566, 48, h, MAT[m]));
    // the bench, a block, and a shape cut out of it
    rr(g, 180, 850, 460, 30, 6, lg(g, 180, 0, 640, 0, ['#e8a070', '#8a4058']));
    for (const x of [210, 580]) rr(g, x, 878, 30, 120, 4, '#7a3550');
    const w = mix(190, 128, cut);
    const H = 300;
    if (cut < 1) rr(g, 410 - w / 2 - 12, 852 - H * (1 - cut * 0.02), w + 24, H * (1 - cut), 6, lg(g, 320, 0, 500, 0, ['#d9d0dc', '#8a7ca0']));
    idol(g, 410, 856, 130, H * clamp(0.3 + cut), MAT.grey);
    for (let i = 0; i < 24; i++) { const q = (t * 1.4 + rnd(i)) % 1; const a = clamp(cut * 8) * (1 - k(1, 7.4, 0.8)); rr(g, 410 + (rnd(i + 0.3) - 0.5) * 300 * q, 640 - Math.sin(q * Math.PI) * 60 + q * 260, 10 * a, 8 * a, 2, '#e8e0ea'); }
    // mallet and chisel at rest
    group(g, { x: 560, y: 846, r: 1.35 }, (q) => { rr(q, -5, -86, 10, 90, 4, '#d98a5a'); rr(q, -24, -122, 48, 42, 8, '#8a4058'); });
    group(g, { x: 250, y: 846, r: -1.45 }, (q) => { rr(q, -6, -50, 12, 50, 4, '#d98a5a'); poly(q, [[-6, -50], [6, -50], [9, -92], [-9, -92]], '#cfd4e8'); });
    for (let i = 0; i < 12; i++) rr(g, 220 + rnd(i) * 420, 1000 + rnd(i + 3) * 40, 14, 9, 3, '#d8c8d8');
    lamp(g, 610, 848, 0.8, t, 1);
  });
}

// What rises, sets
function search(c, { t, k }) {
  const a = k(0, 0.4, 10, E.lin);
  const b = k(1, 0.2, 9, E.lin);
  const d = k(2, 0.2, 11, E.lin);
  const all = k(3, 0, 6, E.io);
  const day = Math.sin(clamp(d) * Math.PI) ** 0.6 * (d < 1 ? 1 : 0);
  const p = pmany([['night', 0], ['dawn', 0.35], ['day', 1]], day);
  sky(c, p.sky, V.top, 900);
  // the whole sky wheels round
  c.save();
  c.translate(450, 520);
  c.rotate(t * 0.01 + (a + b + d) * 0.35 + all * 0.5);
  for (let i = 0; i < 220; i++) {
    const r = 60 + rnd(i) * 1150;
    const th = rnd(i + 0.4) * TAU;
    c.save();
    c.globalAlpha = (1 - day) * (0.3 + 0.7 * rnd(i + 0.7));
    if (all > 0) { c.lineWidth = 2.4; c.lineCap = 'round'; c.strokeStyle = ['#ffffff', '#cfd8ff', '#ffe6c0'][i % 3]; c.beginPath(); c.arc(0, 0, r, th, th + all * 0.42); c.stroke(); } else disc(c, Math.cos(th) * r, Math.sin(th) * r, 1.4 + 1.8 * rnd(i + 0.2), '#ffffff');
    c.restore();
  }
  c.restore();
  const arcAt = (q) => [mix(-20, 920, q), 860 - Math.sin(q * Math.PI) * 560];
  const way = (q, col) => { if (q > 0 && q < 1) for (let i = 0; i < 26; i++) { const f = i / 26; if (f < q) { const [x, y] = arcAt(f); disc(c, x, y, 3, rgba(col, 0.5)); } } };
  way(a, '#ffffff');
  if (a > 0 && a < 1) { const [x, y] = arcAt(a); glow(c, x, y, 190, '#dfe8ff', 0.9); sparkle(c, x, y, 54 + 6 * Math.sin(t * 3), '#ffffff'); }
  way(b, '#fff0c8');
  if (b > 0 && b < 1) { const [x, y] = arcAt(b); moon(c, x, y, 74, 1); }
  way(d, '#fff6d0');
  if (d > 0 && d < 1) { const [x, y] = arcAt(d); sunDisc(c, x, y, 104, p.sun); }
  const q = K(p);
  [[110, 300, 180], [330, 260, 130], [620, 320, 170], [840, 300, 210]].forEach(([x, w, h]) => tiles().forEach((o) => peak(c, o + x, 890, w, h, q)));
  hill(c, { y: 870, amp: 26, seed: 6, top: p.mid[0], bot: p.mid[1], rim: p.rim });
  front(c, t, p, { y: 980, amp: 20, seed: 9 });
  tree(c, 'round', 760, 996, 0.7, p.leaf, t);
}

// A house divided: the shelf of idols, and the door
function father(c, { t, k }) {
  const anger = k(1, 0.4, 3, E.io) * (1 - k(2, 0, 3) * 0.9);
  const shut = k(1, 2.4, 0.6, E.in);
  const out = k(2, 0, 3.4, E.io);
  if (out < 1) group(c, { a: 1 - clamp(out * 1.7 - 0.5) }, (g) => {
    g.translate(Math.sin(t * 40) * 5 * shut * (1 - k(1, 3, 0.7)), 0);
    room(g, t, { M: shade('mud', pmix('gold', 'ember', anger * 0.7), 0.35 + anger * 0.3), y: 900, floor: ['#a8586a', '#3a1a50'], beams: 1 });
    rr(g, 60, 700, 380, 20, 5, '#b8643f');
    [[130, 190, 'grey'], [250, 240, 'wood'], [370, 190, 'grey']].forEach(([x, h, m]) => idol(g, x, 706, 82, h, MAT[m], { gild: 1 }));
    for (const x of [130, 250, 370]) lamp(g, x - 14, 780, 0.5, t + x, 1);
    rr(g, 60, 780, 380, 14, 5, '#8a4058');
    // gentle words: soft rings toward the shelf, and nothing comes back
    for (let i = 0; i < 4; i++) { const q = (t * 0.22 + i / 4) % 1; g.save(); g.globalAlpha = k(0, 1, 2) * (1 - k(1, 0, 1)) * Math.sin(q * Math.PI) * 0.8; g.lineWidth = 7 * (1 - q) + 2; g.strokeStyle = '#fff0c4'; g.beginPath(); g.arc(660, 640, 60 + q * 260, Math.PI * 0.82, Math.PI * 1.18); g.stroke(); g.restore(); }
    // the door
    const o = 1 - shut;
    arch(g, 680, 900, 200, 330, '#2a1048');
    g.save(); g.beginPath(); archPath(g, 680, 900, 200, 330); g.clip();
    if (o > 0) { sky(g, P.gold.sky, 540, 900); sunDisc(g, 700, 760, 34, '#fff4c0'); band(g, 850, 902, P.gold.near[0]); }
    rr(g, 580, 540, 200 * (1 - o * 0.82), 370, 0, lg(g, 580, 0, 780, 0, ['#d98a5a', '#7a3558']));
    for (let i = 1; i < 4; i++) rr(g, 580, 560 + i * 84, 200 * (1 - o * 0.82), 10, 0, '#5a2448');
    g.restore();
    glow(g, 350, 700, 620, '#ff3b4a', 0.4 * anger);
  });
  if (out > 0) group(c, { a: clamp(out * 1.7 - 0.5) }, (g) => {
    const p = P.dusk;
    back(g, t, p, { seed: 61, y: 700, peaks: 0.7, sun: [240, 560, 58] });
    town(g, { x0: 430, y: 780, style: 'village', seed: 9, s: 0.8, p, lit: 0.6 });
    front(g, t, p, { y: 860, amp: 20, seed: 5 });
    house(g, 690, 960, 300, 230, shade('mud', p, 0.35), { roof: 'flat', door: 0, win: 2, lit: 0.8 });
    arch(g, 650, 960, 84, 140, '#5a2448');
    rr(g, 610, 850, 80, 110, 0, lg(g, 610, 0, 690, 0, ['#d98a5a', '#7a3558']));
    lantern(g, 560, 880, 0.9, t, 1, 20);
    steps(g, curve([[640, 990], [560, 1040], [390, 1030], [230, 960], [90, 880]]), k(2, 2, 9, E.lin), { n: 20, s0: 1.1, s1: 0.5, col: '#ffe6c0', a: 0.7 });
    motes(g, t, { n: 24, a: k(2, 3, 5), y0: 420, y1: 980 });
  });
}

const HALL = [[120, 250], [270, 310], [620, 300], [770, 250]];
const temple = (c, t, { dark = 0, broken = 0, z = 1 } = {}) => {
  const M = shade('mud', P.dusk, 0.3 + dark * 0.2);
  room(c, t, { M, y: 880, floor: ['#a04a78', '#2a1048'], dark: 0.35 + dark * 0.2, frieze: ['#c2386a', '#ffd06a'] });
  for (const o of tiles()) colonnade(c, [o + 40, o + 200, o + 700, o + 860], 884, 54, 620, M, {});
  for (let i = 0; i < 4; i++) rr(c, 60 - i * 40, 884 + i * 26, 780 + i * 80, 28, 3, cmix(M.r, M.b, 0.2 + i * 0.15));
  HALL.forEach(([x, h], i) => idol(c, x, 896, 96, h, MAT[i % 2 ? 'wood' : 'grey'], { gild: 1, broken: clamp(broken * 2.2 - i * 0.35), seed: i + 2 }));
  idol(c, 450, 900, 170, 460 * z, MAT.gold, { gild: 0 });
  for (const x of [350, 550]) brazier(c, x, 960, 0.62, t + x, 1 - dark * 0.7);
};

// The festival leaves the city; the temple is quiet; then it is not
function broken(c, { t, k }) {
  const go = k(1, 0, 2.6, E.io);
  const hit = k(2, 0.8, 5, E.lin);
  if (go < 1) group(c, { a: 1 - clamp(go * 1.8 - 0.5) }, (g) => {
    const p = P.day;
    back(g, t, p, { seed: 62, y: 700, peaks: 0.7, sun: [700, 290, 54] });
    ziggurat(g, 200, 780, 380, 260, shade('mud', p), {});
    wall(g, { x0: V.l - 20, x1: 520, y: 800, h: 120, M: MAT.mud, gx: 400, gw: 100, open: 1 });
    front(g, t, p, { y: 800, amp: 12, seed: 3 });
    road(g, 700, V.bot + 20, 900, 400, 800, 80, ['#ffe6b8', '#e8a87a']);
    // the crowd's banners go out over the hill
    for (let i = 0; i < 13; i++) { const q = clamp(k(0, 0, 8, E.lin) * 1.7 - i * 0.05); const [x, y] = curve([[400, 810], [520, 850], [700, 830], [1000, 780]], 20)[Math.min(59, Math.floor(q * 59))]; if (q > 0 && q < 1) banner(g, x, y, 90, ['#e8506a', '#ffb03a', '#4fb8c8'][i % 3], t); }
    for (const x of [90, 820]) tree(g, 'palm', x, 880, 0.8, p.leaf, t);
  });
  if (go > 0) group(c, { a: clamp(go * 1.8 - 0.5) }, (g) => {
    g.translate(Math.sin(t * 43) * 7 * Math.sin(clamp(hit) * Math.PI), 0);
    temple(g, t, { broken: hit });
    shaft(g, 760, V.top, 160, 300, 960, 420, '#ffe6c0', 0.3);
    if (hit > 0) { dust(g, t, { a: Math.sin(hit * Math.PI) + 0.2, n: 60, y0: 760, y1: 1020, v: 30, col: '#f0d8d8', r: 8 }); for (let i = 0; i < 20; i++) rock(g, 60 + rnd(i) * 780, 940 + rnd(i + 3) * 90, (16 + 26 * rnd(i + 6)) * clamp(hit * 3 - rnd(i)), 20, MAT[i % 2 ? 'wood' : 'grey'], i); }
  });
}

// So ask them
function ask(c, { t, k }) {
  const near = k(1, 0, 8, E.io) * 0.5 + k(2, 0, 9, E.io) * 0.5;
  group(c, { x: 450, y: 760, s: 1 + near * 0.5 }, (g) => {
    g.translate(-450, -760);
    temple(g, t, { broken: 1, z: 1 });
    for (let i = 0; i < 20; i++) rock(g, 60 + rnd(i) * 780, 940 + rnd(i + 3) * 90, 16 + 26 * rnd(i + 6), 20, MAT[i % 2 ? 'wood' : 'grey'], i);
  });
  // torches of those who came back stand all round
  const back2 = k(0, 0.6, 5, E.lin);
  for (let i = 0; i < 8; i++) { const q = E.back(clamp(back2 * 6 - i * 0.5)); const x = 40 + i * 117; if (Math.abs(x - 450) < 90) continue; if (q > 0) { line(c, [[x, 1100], [x, 1100 - 130 * q]], 10, '#3a1a40'); flame(c, x, 976, 90 * q, t, FIRE, { halo: '#ff9a4d', seed: i }); } }
  // the question goes to the great stone; nothing answers
  const q2 = k(2, 0.6, 3);
  for (let i = 0; i < 4; i++) { const q = (t * 0.2 + i / 4) % 1; ring(c, 450, mix(1000, 560, q), 60 + 150 * (1 - q), 8 * (1 - q) + 2, '#fff2c4', q2 * Math.sin(q * Math.PI), 0.24); }
}

// A fire so great; and then coolness and safety
function fire(c, { t, k }) {
  const up = k(0, 0, 6, E.io);
  const cool = k(1, 0.6, 6, E.io) * 0.55 + k(2, 0, 7, E.io) * 0.45;
  const p = pmix('ember', 'dawn', cool);
  sky(c, p.sky, V.top, 900);
  stars(c, t, { a: p.star, y1: 600 });
  ziggurat(c, 130, 880, 320, 210, shade('mud', p, 0.5), {});
  town(c, { y: 890, style: 'town', seed: 71, s: 0.6, p, lit: 0.5 });
  hill(c, { y: 890, amp: 10, seed: 3, top: p.mid[0], bot: p.mid[1], rim: p.rim });
  const cols = FIRE.map((q, i) => q.map((x, j) => cmix(x, COOL[i][j], cool)));
  const H = 640 * up * (1 - cool * 0.42);
  glow(c, 450, 780, 760, cmix('#ff7a3a', '#9fd8ff', cool), 0.8 * up);
  for (let i = 0; i < 9; i++) { const x = 450 + (i - 4) * 88; const h = H * (1 - Math.abs(i - 4) * 0.13) * (0.8 + 0.2 * rnd(i)); flame(c, x, 985 + (i % 2) * 14, h, t * (1 - cool * 0.5), i % 2 ? cols.slice(0, 3) : cols, { seed: i, w: 0.4, a: 0.94 }); }
  // the wood
  for (let i = 0; i < 12; i++) group(c, { x: 130 + i * 58, y: 1004 + (i % 3) * 10, r: (i % 2 ? 0.2 : -0.2) }, (g) => { rr(g, -90, -13, 180, 26, 12, lg(g, 0, -13, 0, 13, [cmix('#c8643f', '#8a6a8a', cool), '#4a1a38'])); oval(g, 88, 0, 9, 12, '#ffc08a'); });
  if (cool < 1) for (let i = 0; i < 34; i++) { const q = (t * 0.35 + rnd(i)) % 1; disc(c, 450 + (rnd(i + 0.3) - 0.5) * 700 * (0.5 + q), 900 - q * 860, 6 * (1 - q) * up * (1 - cool), '#ffd98a'); }
  if (cool > 0) {
    for (let i = 0; i < 34; i++) { const x = 60 + rnd(i) * 780; const q = E.back(clamp(cool * 2.2 - Math.abs(x - 450) / 500 - rnd(i + 2) * 0.4)); if (q > 0) { tuft(c, t, x, 1010 + rnd(i + 5) * 70, 0.7 * q, i % 2 ? '#8fe07a' : '#3fae78', 4); if (i % 2) flower(c, x + 16, 990 + rnd(i + 5) * 70, 0.6, ['#ffffff', '#ff9fc0', '#ffd257', '#bfe0ff'][i % 4], t, q); } }
    motes(c, t, { n: 34, a: cool, col: '#dff4ff', y0: 260, y1: 1000, up: 30 });
  }
}

// Bring it up from the west
function king(c, { t, k }) {
  const rise = k(1, 0.5, 8, E.io);
  const empty = k(1, 5, 5, E.io);
  const p = pmany([['night', 0], ['dawn', 0.5], ['day', 1]], rise * 0.85 + k(2, 0, 9) * 0.15);
  const M = shade('lime', p, 0.35);
  const x = mix(70, 270, rise);
  const y = mix(840, 420, rise);
  sky(c, p.sky, V.top, 800);
  stars(c, t, { a: p.star, y1: 620 });
  // the arc it always takes, from the east; from the other side the same arc stays bare
  const ar = (q) => [mix(20, 880, q), 800 - Math.sin(q * Math.PI) * 480];
  for (let i = 0; i < 34; i++) { const q = i / 33; const [a, b] = ar(q); const on = q < 0.5 ? clamp(rise * 1.6 - q) : empty; if (on > 0.02) disc(c, a, b, q < 0.5 ? 6 : 4, q < 0.5 ? rgba('#ffe08a', on) : rgba('#ffffff', 0.55 * on)); }
  sunDisc(c, x, y, 70, p.sun);
  if (empty > 0) { ring(c, 690, 470, 62, 5, '#ffffff', 0.7 * empty); for (let i = 0; i < 3; i++) { const q = (t * 0.3 + i / 3) % 1; ring(c, 690, 470, 62 + q * 60, 3, '#ffffff', 0.4 * empty * (1 - q)); } }
  clouds(c, t, p.cloud, { n: 2, y0: 200, y1: 300, s: 0.6 });
  town(c, { y: 810, style: 'town', seed: 71, s: 0.6, p, lit: 1 - rise });
  // the king's balcony
  band(c, 806, V.bot + 20, vg(c, 806, 1250, [cmix(M.a, p.near[0], 0.3), p.near[1]]));
  for (const o of tiles()) for (const a of [30, 870]) column(c, o + a, 960, 66, 760, M, {});
  rr(c, V.l - 20, 930, V.r - V.l + 40, 40, 0, vg(c, 930, 970, [M.r, M.a]));
  for (let a = Math.floor(V.l / 60) * 60; a < V.r; a += 60) rr(c, a + 10, 842, 26, 90, 10, lg(c, a + 10, 0, a + 36, 0, [M.r, M.b]));
  rr(c, V.l - 20, 826, V.r - V.l + 40, 24, 0, M.r);
  // a throne with its back to us, and a crown left on its arm
  const dim = k(2, 1, 6);
  rr(c, 560, 790, 170, 300, [80, 80, 6, 6], lg(c, 560, 0, 730, 0, [cmix('#ffe08a', '#a87a8a', dim * 0.6), '#a8503f']));
  rr(c, 580, 812, 130, 270, [64, 64, 4, 4], '#7a2454');
  for (let i = 0; i < 5; i++) poly(c, [[600 + i * 18, 776], [609 + i * 18, 742 - (i === 2 ? 14 : 0)], [618 + i * 18, 776]], '#ffd76a');
  rr(c, 598, 772, 94, 20, 4, '#ffd76a');
}

const feather = (c, x, y, s, r, col, a = 1) => group(c, { x, y, s, r, a }, (g) => {
  g.beginPath(); g.moveTo(0, 74); g.bezierCurveTo(-34, 30, -30, -50, 4, -92); g.bezierCurveTo(32, -50, 28, 30, 0, 74);
  g.fillStyle = lg(g, -28, 0, 28, 0, col); g.fill();
  line(g, [[2, -84], [0, 104]], 4, rgba('#ffffff', 0.7));
  for (let i = 0; i < 4; i++) { line(g, [[0, 40 - i * 28], [20, 18 - i * 28]], 2.4, 'rgba(255,255,255,.4)'); line(g, [[0, 40 - i * 28], [-20, 18 - i * 28]], 2.4, 'rgba(30,10,60,.25)'); }
});
const FOUR = [[['#ff9a6a', '#c2386a'], 120, 560], [['#7fd8e8', '#2a6ab0'], 330, 480], [['#ffe08a', '#e08a3a'], 600, 490], [['#b8e08a', '#3a9a78'], 800, 570]];
// Four birds, told by a feather of each
function birds(c, { t, k }) {
  const near = k(1, 0.3, 4, E.io);
  const apart = k(2, 0.4, 4, E.io);
  const call2 = k(2, 6.4, 1.4);
  const home = k(3, 0.6, 4.4, E.io);
  const p = pmix('gold', 'dawn', k(0, 0, 10) * 0.4);
  sky(c, p.sky, V.top, 800);
  stars(c, t, { a: p.star * 0.6, y1: 500 });
  sunDisc(c, 450, 330, 54, p.sun, 0.9);
  clouds(c, t, p.cloud, { n: 3, y0: 170, y1: 300, s: 0.7 });
  // four hills, one feather for each
  const q = K(p);
  peak(c, 330, 850, 330, 290, q); peak(c, 600, 850, 330, 280, q); peak(c, 90, 880, 380, 240, q); peak(c, 820, 880, 380, 230, q);
  const g = front(c, t, p, { y: 850, amp: 16, seed: 4 });
  bloom(c, t, g, { n: 12, d: 90, seed: 5, s: 0.45 });
  for (let i = 0; i < 4; i++) { const w = (t * 0.25 + i / 4) % 1; ring(c, 450, 940, 40 + w * 480, 7 * (1 - w) + 1, '#fff2c4', call2 * (1 - home * 0.6) * (1 - w), 0.4); }
  FOUR.forEach(([col, hx, hy], i) => {
    const nx = 330 + i * 80;
    const ny = 880 - (i % 2) * 14;
    const start = [i < 2 ? -100 : 1000, 300 + i * 40];
    let x = mix(start[0], nx, near);
    let y = mix(start[1], ny, near) + Math.sin(t * 1.4 + i) * 8;
    if (apart > 0) { x = mix(nx, hx, apart); y = mix(ny, hy, apart) - Math.sin(apart * Math.PI) * 120; }
    if (home > 0) { const h = clamp(home * 1.3 - i * 0.08); x = mix(hx, nx, h) + Math.sin(h * Math.PI) * (i < 2 ? 120 : -120); y = mix(hy, 850, h) - Math.sin(h * Math.PI) * 180 + Math.sin(t * 1.6 + i) * 10; for (let j = 0; j < 8; j++) disc(c, x + (j * 14 - 50) * (i < 2 ? -1 : 1) * Math.sin(h * Math.PI), y + 30 + j * 8 * Math.sin(h * Math.PI), 4 * Math.sin(h * Math.PI), '#fff6d0'); }
    glow(c, x, y, 100, '#fff0c0', 0.5 * near);
    feather(c, x, y, 0.72, (i - 1.5) * 0.24 + Math.sin(t * 1.3 + i) * 0.12, col, near);
  });
}

// A long way west
function journey(c, { t, k }) {
  const go = k(0, 0.6, 9, E.lin) * 0.2 + k(1, 0, 10, E.lin) * 0.45 + k(2, 0, 10, E.lin) * 0.35;
  const night = k(3, 0, 6, E.io);
  const Rt = curve([[770, 960], [700, 800], [620, 640], [470, 500], [300, 480], [210, 620], [170, 800]], 14);
  const j = Math.min(Rt.length - 1, Math.floor(go * (Rt.length - 1)));
  group(c, { x: 450, y: 620, s: 1.28, ox: 0 }, (g) => {
    g.translate(-450 - (Rt[j][0] - 450) * 0.3, -620 - (Rt[j][1] - 640) * 0.3);
    chart(g, t, { sea: ['#2a94c8', '#174f9a'], land: ['#ffe0a0', '#e8a878'], dunes: 1, seed: 7, shapes: [[[60, 200], [420, 160], [900, 220], [1200, 400], [1100, 760], [960, 1080], [700, 1120], [420, 1080], [180, 1120], [80, 940], [110, 720], [40, 500]]], hills: [[330, 330, 1.2], [420, 350, 1], [240, 350, 0.9], [560, 320, 0.9], [250, 700, 0.8], [240, 880, 0.9]] });
    for (const L of [[[360, 380], [500, 460], [640, 600], [780, 780], [860, 1090]], [[480, 370], [640, 440], [780, 560], [860, 760], [890, 1090]]]) { const C = curve(L); for (let i = 1; i < C.length; i++) line(g, [C[i - 1], C[i]], 26, '#fff2c4'); for (let i = 1; i < C.length; i++) line(g, [C[i - 1], C[i]], 17, '#3fa8d8'); for (let i = 3; i < C.length; i += 5) { tree(g, 'palm', C[i][0] + 26, C[i][1], 0.17, LEAF.green, t); } }
    town(g, { x0: 730, x1: 830, y: 990, style: 'town', seed: 4, s: 0.3 });
    ziggurat(g, 800, 960, 110, 70, MAT.mud, {});
    trail(g, Rt, go, { w: 10, col: '#ffffff', end: '#ff7a5a' });
    [[620, 640], [440, 490], [215, 610]].forEach(([x, y], i) => { const q = E.back(clamp(go * 4 - [1.1, 2.1, 3.1][i])); if (q > 0) tent(g, x + 50, y + 20, 0.24 * q, {}); });
    if (go > 0.97) tent(g, 170, 830, 0.34, { col: ['#c2386a', '#7a2454', '#ffb0a0'], lit: night });
  });
  if (night > 0) { c.fillStyle = rgba('#120a48', 0.5 * night); c.fillRect(V.l - 10, V.top - 10, V.r - V.l + 20, V.bot - V.top + 20); stars(c, t, { n: 90, a: night, y1: 1100 }); }
}

// A prayer for a son
function ismail(c, { t, k }) {
  const night = k(0, 3, 6) * (1 - k(2, 3, 6, E.io));
  const rise = k(1, 1, 8);
  const grow = k(2, 1.5, 7, E.back);
  const p = k(2, 3, 6) > 0 ? pmix('dawn', 'night', night) : pmix('gold', 'night', night);
  const g = back(c, t, p, { seed: 68, y: 760, peaks: 0.8, moonAt: night > 0.1 ? [690, 260, 48, 0.8, night] : null, sun: night < 0.9 ? [200, 420, 54, 1 - night] : null });
  grove(c, t, g, p.leaf, [['wide', 70, 0.4], ['cyp', 830, 0.4]]);
  front(c, t, p, { y: 860, amp: 14, seed: 7 });
  tent(c, 300, 960, 1.35, { col: ['#a8486a', '#5a2458', '#ffb0a0'], lit: 0.4 + 0.6 * night });
  tent(c, 700, 930, 0.86, { col: ['#3f8a9a', '#1f4a78', '#9fe0d8'], lit: 0.3 + 0.5 * night });
  // a prayer goes up as small lights, scattered over the whole sky
  for (let i = 0; i < 26; i++) { const q = (t * 0.07 + rnd(i)) % 1; const x = 300 + (rnd(i + 0.3) - 0.5) * 760 * q; const y = 820 - q * 700; glow(c, x, y, 26, '#ffe6a0', rise * Math.sin(q * Math.PI) * (1 - grow * 0.6)); disc(c, x, y, 4 * rise * Math.sin(q * Math.PI) * (1 - grow * 0.6), '#fff6d8'); }
  // good news: a young tree beside the tents
  if (grow > 0) { oval(c, 505, 1000, 80 * grow, 16 * grow, rgba(p.near[1], 0.5)); tree(c, 'round', 505, 1000, 0.56 * grow, LEAF.green, t); bloom(c, t, () => 985, { n: 14, x0: 380, x1: 640, d: 50, k: grow, s: 0.42 }); }
}

// A dry valley among bare mountains
function valley(c, { t, k }) {
  const go = k(1, 0.5, 9, E.lin);
  const hope = k(2, 0, 10, E.io);
  const q = bare(c, t, pmix('sand', 'gold', k(1, 0, 10) * 0.5 + hope * 0.3), { y: 780, seed: 69 });
  // the low rise where the House will stand
  oval(c, 470, 880, 210, 40, cmix(q.mid[0], '#ffffff', 0.16));
  mound(c, 470, 892, 420, 56, [cmix(q.mid[0], '#ffffff', 0.1), q.mid[1]], q.rim);
  front(c, t, q, { y: 930, amp: 14, seed: 6 });
  pebbles(c, () => 930, { n: 18, d: 170 });
  tree(c, 'wide', 250, 1010, 0.72, LEAF.olive, t);
  oval(c, 250, 1012, 110, 18, rgba(q.near[1], 0.45));
  dates(c, 330, 1030, 0.72);
  skin(c, 410, 1030, 0.86, 1);
  steps(c, curve([[440, 1040], [560, 1020], [680, 950], [720, 880], [790, 800]]), go, { n: 20, s0: 1, s1: 0.32 });
  // what he asked for: hearts that lean toward this place, and fruit
  if (hope > 0) for (let i = 0; i < 9; i++) { const a = Math.PI * (1.04 + 0.92 * (i / 8)); const e = clamp(hope * 1.6 - i * 0.06); const x0 = 450 + Math.cos(a) * 720; const y0 = 900 + Math.sin(a) * 560; for (let j = 0; j < 12; j++) { const f = (j / 12 + t * 0.04) % 1; if (f < e) disc(c, mix(x0, 470, f), mix(y0, 870, f), 4 * (1 - f * 0.4), rgba('#fff4c8', Math.sin(f * Math.PI) * 0.9)); } }
}

// Seven times between two hills, and then water
function zamzam(c, { t, k }) {
  const run = k(0, 5, 4, E.io) * 0 + k(1, 0.3, 9.2, E.lin);
  const well2 = k(2, 1.6, 7, E.io);
  const life = k(3, 0, 9, E.io);
  const p0 = pmix('sand', 'green', life * 0.4);
  const q = bare(c, t, p0, { y: 720, seed: 69, scale: 1 });
  // Safa and Marwa
  const hillS = (x, w, h) => { c.beginPath(); c.moveTo(x - w, 930); c.bezierCurveTo(x - w * 0.5, 920, x - w * 0.36, 930 - h, x, 930 - h); c.bezierCurveTo(x + w * 0.4, 930 - h, x + w * 0.5, 920, x + w, 930); c.closePath(); c.fillStyle = vg(c, 930 - h, 960, [cmix(q.mid[0], '#ffffff', 0.12), q.near[0]]); c.fill(); };
  front(c, t, q, { y: 900, amp: 8, seed: 6 });
  hillS(120, 210, 190);
  hillS(790, 210, 170);
  for (let i = 0; i < 5; i++) { rock(c, 70 + i * 26, 754 + Math.abs(i - 2) * 9, 38, 30, shade('grey', p0, 0.2), i); rock(c, 742 + i * 26, 774 + Math.abs(i - 2) * 9, 38, 30, shade('grey', p0, 0.2), i + 6); }
  const up = k(0, 3.6, 5, E.lin);
  steps(c, [[330, 1000], [230, 920], [160, 830], [125, 770]], up, { n: 9, s0: 0.9, s1: 0.5 });
  // seven runs, one above another
  for (let r = 0; r < 7; r++) { const e = clamp(run * 7 - r); if (e <= 0) continue; const y = 880 + r * 17; const L = []; for (let i = 0; i <= 26; i++) { const f = r % 2 ? 1 - i / 26 : i / 26; L.push([mix(160, 750, f), y - Math.sin(f * Math.PI) * -34 - Math.abs(f - 0.5) ** 3 * 500]); } trail(c, L, e, { w: 6, gap: 20, col: ['#fff6d8', '#ffd98a', '#ffb07a', '#ff9a9a', '#e8a0e0', '#b0b8ff', '#a0f0f0'][r], a: 0.95 * (1 - well2 * 0.5) }); if (e < 1) { const [x, yy] = L[Math.floor(e * 26)]; glow(c, x, yy, 60, '#fff2c0', 0.9); } }
  for (let i = 0; i < 7; i++) { const on = run * 7 >= i + 1; disc(c, 450 + (i - 3) * 44, 170, 13, on ? '#ffe08a' : 'rgba(255,255,255,.35)'); }
  skin(c, 330, 1068, 0.7, 0);
  // the spring
  if (well2 > 0) {
    const cx = 450;
    const cy = 1040;
    oval(c, cx, cy, 260 * well2, 58 * well2, '#fff2c8');
    oval(c, cx, cy + 2, 246 * well2, 50 * well2, lg(c, 0, cy - 50, 0, cy + 50, ['#d6fffa', '#5fdce6', '#2a9ad0']));
    for (let i = 0; i < 4; i++) { const f = (t * 0.35 + i / 4) % 1; ring(c, cx, cy, (20 + 210 * f) * well2, 6 * (1 - f) + 1, '#ffffff', 1 - f, 0.2); }
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * 0.26; const L = (80 + 16 * Math.sin(t * 5 + i)) * Math.sin(clamp(well2 * 1.2) * Math.PI * 0.6); line(c, [[cx, cy], [cx + Math.cos(a) * L, cy + Math.sin(a) * L]], 12 - Math.abs(i - 2) * 2, i % 2 ? '#a8f2f6' : '#e6ffff'); }
  }
  if (life > 0) for (let i = 0; i < 26; i++) { const a = rnd(i) * TAU; tuft(c, t, 450 + Math.cos(a) * 290, 1046 + Math.sin(a) * 66, 0.7 * E.back(clamp(life * 2 - rnd(i + 3))), i % 2 ? '#8fe07a' : '#3fae78', 4); }
}

// A settled valley, a night, a morning
function dream(c, { t, k }) {
  const night = k(1, 0, 3.4, E.io) * (1 - k(2, 0, 3.4, E.io));
  const p = k(2, 0, 3.4) > 0 ? pmix('dawn', 'night', night) : pmix('gold', 'night', night);
  const q = bare(c, t, p, { y: 740, seed: 69, sun: night < 1 ? [k(2, 0, 3) > 0 ? 700 : 220, 320, 54, 1 - night] : null });
  stars(c, t, { n: 140, a: night, y1: 640, big: 12 });
  const g = front(c, t, q, { y: 850, amp: 10, seed: 6 });
  [['palm', 330, 0.6], ['palm', 560, 0.66], ['palm', 610, 0.5]].forEach(([kd, x, s]) => tree(c, kd, x, 890, s, p.leaf, t));
  [[90, 890, 0.6], [215, 930, 0.72], [700, 900, 0.62], [820, 950, 0.78]].forEach(([x, y, s], i) => tent(c, x, y, s, { col: [['#a8486a', '#5a2458', '#ffb0a0'], ['#3f8a9a', '#1f4a78', '#9fe0d8'], ['#c8804a', '#7a3a4a', '#ffd6a0']][i % 3], lit: night * 0.9 }));
  oval(c, 450, 950, 150, 32, '#fff2c8');
  oval(c, 450, 951, 140, 27, lg(c, 0, 920, 0, 980, p.water));
  tuft(c, t, 310, g(310) + 90, 0.8, '#5fc07a', 5);
  tuft(c, t, 590, g(590) + 90, 0.8, '#5fc07a', 5);
  // the dream: only clouds of night light passing over
  if (night > 0) for (let i = 0; i < 8; i++) cloud(c, V.l + ((i * 190 + t * 24) % (V.r - V.l + 400)) - 200, 330 + Math.sin(i * 2 + t * 0.4) * 60 + (i % 3) * 60, 0.9 + 0.2 * (i % 3), '#b8a4f0', '#6a4fc0', '#ffe6ff', i, night * 0.7);
  steps(c, curve([[240, 960], [340, 1010], [430, 1030], [480, 1030]]), k(2, 3, 5, E.lin), { n: 9, s0: 0.9, s1: 0.9 });
  steps(c, curve([[800, 980], [690, 1020], [580, 1032], [520, 1030]]), k(2, 3, 5, E.lin), { n: 9, s0: 0.9, s1: 0.9 });
}

// Two walk up together; and the trial is over
function ransom(c, { t, k }) {
  const up = k(0, 0.4, 8.6, E.lin) * 0.6 + k(1, 0, 6, E.lin) * 0.4;
  const hush = k(1, 0, 8, E.io);
  const free = k(2, 0.6, 7, E.io);
  const p = free > 0 ? pmix('dusk', 'dawn', free) : pmix('gold', 'dusk', hush);
  sky(c, p.sky, V.top, 820);
  stars(c, t, { a: p.star, y1: 560 });
  clouds(c, t, p.cloud, { n: 5, y0: 160 - free * 40, y1: 420, s: 1, seed: 6 });
  const q = K({ ...p, peak: [cmix('#c89a8a', p.peak[0], 0.5), cmix('#6a4668', p.peak[1], 0.5), cmix('#b88a80', p.peak[2], 0.5), null, null] });
  tiles().forEach((o) => [[70, 330, 230], [300, 300, 190], [760, 340, 260]].forEach(([x, w, h]) => peak(c, o + x, 860, w, h, q)));
  band(c, 850, V.bot + 20, vg(c, 850, 1100, [p.mid[0], p.mid[1]]));
  // when the call comes, the whole land lightens at once, from edge to edge
  if (free > 0) band(c, V.top, 1000, vg(c, V.top, 1000, [rgba('#fff2d0', 0.3 * free), rgba('#fff2d0', 0.42 * free), rgba('#fff2d0', 0)]));
  c.beginPath();
  c.moveTo(V.l - 30, V.bot + 10);
  c.lineTo(V.l - 30, 1010);
  c.bezierCurveTo(140, 980, 300, 860, 520, 700);
  c.bezierCurveTo(600, 660, 700, 660, 790, 690);
  c.bezierCurveTo(850, 760, 900, 860, V.r + 30, 960);
  c.lineTo(V.r + 30, V.bot + 10);
  c.fillStyle = vg(c, 680, 1240, [p.mid[0], p.near[1]]);
  c.fill();
  line(c, [[V.l - 30, 1010], [120, 975], [260, 885], [400, 785], [520, 700], [600, 668], [700, 664], [790, 690]], 6, p.rim);
  rr(c, 610, 640, 130, 34, 12, lg(c, 610, 0, 740, 0, ['#e8dce4', '#9a88a8']));
  const L = curve([[60, 1180], [180, 1080], [330, 950], [470, 810], [600, 716]]);
  steps(c, L, up, { n: 20, s0: 1.3, s1: 0.5, col: '#fff0d0', a: 0.7 });
  steps(c, L.map(([x, y], i) => [x + 74 * (1 - i / L.length * 0.6), y + 26]), up, { n: 20, s0: 1.1, s1: 0.42, col: '#fff0d0', a: 0.7 });
  if (free > 0) { bloom(c, t, (x) => (x < 520 ? mix(1020, 700, clamp((x - 60) / 460)) : 690), { n: 26, x0: 60, x1: 860, d: 170, k: free, s: 0.46 }); motes(c, t, { n: 34, a: free, y0: 240, y1: 1000, up: 40 }); }
}

// A meal no hand reached for
function guests(c, { t, k }) {
  const set = k(0, 0.8, 5, E.back);
  const fear = k(1, 0.5, 5, E.io) * (1 - k(2, 0, 4, E.io));
  const glad = k(2, 0.6, 6, E.io);
  const p = P.dusk;
  // under the open side of the tent
  sky(c, p.sky, V.top, 800);
  stars(c, t, { a: 0.8, y1: 600 });
  back(c, t, p, { seed: 73, y: 760, peaks: 0.6, cl: 1 });
  front(c, t, p, { y: 830, amp: 8, seed: 4 });
  const C = ['#a8486a', '#5a2458', '#ffb0a0'];
  poly(c, [[V.l - 40, V.top - 40], [V.r + 40, V.top - 40], [V.r + 40, 330], [780, 250], [450, 190], [120, 250], [V.l - 40, 330]], vg(c, V.top, 330, [C[1], C[0]]));
  for (let i = -8; i < 9; i++) poly(c, [[450 + i * 60, V.top - 40], [450 + i * 60 + 20, V.top - 40], [450 + i * 118 + 34, 200 + Math.abs(i) * 16], [450 + i * 118, 200 + Math.abs(i) * 16]], rgba(C[2], 0.3));
  for (const x of [70, 830]) line(c, [[x, 270], [x, 960]], 18, '#7a3a50');
  lantern(c, 450, 400, 1.6, t, 1 - fear * 0.55, 150);
  band(c, 900, V.bot + 20, vg(c, 900, 1240, ['#8a3a68', '#24103f']));
  // the rug and the covered dish, the bread, the cups
  poly(c, [[190, 930], [710, 930], [860, 1090], [40, 1090]], '#c2386a');
  poly(c, [[220, 944], [680, 944], [806, 1074], [94, 1074]], '#ffd08a');
  poly(c, [[240, 954], [660, 954], [770, 1064], [130, 1064]], '#8a2a5a');
  for (let i = 0; i < 9; i++) poly(c, [[190 + i * 62, 1052], [210 + i * 62, 1036], [230 + i * 62, 1052], [210 + i * 62, 1066]], '#ffd08a');
  if (set > 0) group(c, { x: 450, y: 1010, s: set }, (g) => {
    oval(g, 0, 10, 180, 40, '#6a2048');
    oval(g, 0, 0, 176, 38, '#ffd98a');
    oval(g, 0, -3, 150, 29, '#c8783a');
    g.beginPath(); g.moveTo(-124, -6); g.bezierCurveTo(-120, -110, 120, -110, 124, -6); g.closePath(); g.fillStyle = lg(g, -120, 0, 120, 0, ['#fff0b8', '#f0b04a', '#a8583a']); g.fill();
    disc(g, 0, -92, 13, '#ffe6a0');
    for (let i = 0; i < 4; i++) { const q = (t * 0.3 + i / 4) % 1; line(g, [[-60 + i * 40, -96 - q * 90], [-50 + i * 40 + 8 * Math.sin(t * 2 + i), -120 - q * 90], [-60 + i * 40, -146 - q * 90]], 6, '#ffffff', Math.sin(q * Math.PI) * 0.35 * (1 - fear)); }
  });
  [[250, 1016], [650, 1016]].forEach(([x, y], i) => { const q = E.back(clamp(set * 1.4 - 0.3 - i * 0.1)); if (q > 0) { oval(c, x, y, 52 * q, 17 * q, '#ffe0a8'); oval(c, x, y - 7, 44 * q, 14 * q, '#f0b878'); jar(c, x + (i ? 90 : -90), y + 8, 0.56 * q, ['#7fd0d8', '#2a6a98']); } });
  c.fillStyle = rgba('#14083a', 0.34 * fear);
  c.fillRect(V.l - 10, V.top - 10, V.r - V.l + 20, V.bot - V.top + 20);
  // good news: the bare branch by the tent comes into flower
  tree(c, 'bare', 770, 930, 0.62, ['', '', '', '#6a3a58', null], t);
  if (glad > 0) for (let i = 0; i < 26; i++) { const a = -Math.PI * (0.1 + 0.8 * rnd(i)); const r = 60 + 80 * rnd(i + 4); flower(c, 770 + Math.cos(a) * r, 790 + Math.sin(a) * r * 0.9, 0.5, ['#ffffff', '#ffc0d4', '#ff9fc0'][i % 3], t, E.back(clamp(glad * 2 - rnd(i + 7)))); }
  motes(c, t, { n: 20, a: glad, y0: 400, y1: 900 });
}

// From the ridge, the cities on the plain
function toward(c, { t, k }) {
  const go = k(0, 0.4, 9, E.lin) * 0.5 + k(1, 0, 9, E.lin) * 0.5;
  const cloudy = k(1, 3, 7, E.io) * 0.6 + k(2, 0, 8, E.io) * 0.4;
  const p = pmix('dawn', 'storm', cloudy * 0.62);
  sky(c, p.sky, V.top, 760);
  sunDisc(c, 210, 420, 58, p.sun, 1 - cloudy);
  stars(c, t, { a: p.star * 0.5, y1: 460 });
  clouds(c, t, p.cloud, { n: 5, y0: 170, y1: 360, s: 1.1, seed: 5 });
  [[150, 260, 120], [420, 300, 140], [760, 330, 160]].forEach(([x, w, h]) => tiles().forEach((o) => peak(c, o + x, 720, w, h, K(p))));
  band(c, 700, V.bot + 20, vg(c, 700, 1000, [p.far[0], p.mid[1]]));
  for (const [x, y, s] of [[560, 760, 0.34], [720, 790, 0.4], [840, 750, 0.3]]) { oval(c, x, y + 6, 330 * s, 40 * s, rgba(p.near[0], 0.7)); town(c, { x0: x - 200 * s, x1: x + 170 * s, y, style: 'town', seed: Math.round(x), s, p, lit: 0.5 }); }
  // the ridge he stands on
  c.beginPath();
  c.moveTo(V.l - 30, V.bot + 10); c.lineTo(V.l - 30, 830); c.bezierCurveTo(130, 820, 300, 850, 470, 960); c.bezierCurveTo(580, 1030, 700, 1090, V.r + 30, 1120); c.lineTo(V.r + 30, V.bot + 10);
  c.fillStyle = vg(c, 820, 1240, [p.near[0], p.near[1]]);
  c.fill();
  tent(c, 90, 850, 0.5, { col: ['#a8486a', '#5a2458', '#ffb0a0'], lit: 0.4 });
  tree(c, 'wide', 230, 872, 0.6, p.leaf, t);
  steps(c, curve([[130, 880], [270, 900], [400, 960], [480, 1010]]), go * 2, { n: 13, s0: 0.7, s1: 1, col: '#ffe6d0', a: 0.75 });
  if (go > 0.5) steps(c, curve([[500, 1020], [620, 1080], [780, 1120], [960, 1130]]), go * 2 - 1, { n: 12, s0: 1, s1: 0.9, col: '#ffe6d0', a: 0.75 });
}

// Course upon course
function houseScene(c, { t, k }) {
  const b = 0.06 * k(0, 5, 4) + k(1, 0.4, 9.4, E.lin) * 0.56 + k(2, 0.4, 9, E.lin) * 0.38;
  const eve = k(3, 0, 9, E.io);
  const p = pmix('sand', 'gold', eve * 0.8 + 0.1);
  const q = bare(c, t, p, { y: 760, seed: 69, sun: [710, 300 + eve * 90, 58] });
  front(c, t, q, { y: 880, amp: 8, seed: 6 });
  oval(c, 450, 970, 330, 46, cmix(q.near[0], '#ffffff', 0.2));
  // the marks of the foundation
  rr(c, 316, 956, 268, 14, 4, rgba('#ffffff', 0.5 * k(0, 3, 3)));
  kaaba(c, 440, 972, 1.12, { built: Math.max(0.001, Math.min(1, b)), M: shade('grey', p, 0.2) });
  // stones brought from the hills
  for (let i = 0; i < 14; i++) { const left = clamp(1.25 - b * 1.3 - i / 14 * 0.9 + 0.3); if (left > 0.15) rock(c, 90 + (i % 5) * 46 + Math.floor(i / 5) * 20, 1050 - Math.floor(i / 5) * 32, 52, 40, shade('grey', p, 0.2), i); }
  // the stone he stood on
  const st = k(2, 0.4, 2, E.back);
  if (st > 0) { rr(c, 700 - 44 * st, 1000 - 44 * st, 88 * st, 44 * st, 9, lg(c, 656, 0, 744, 0, ['#fff2d8', '#e8b48a', '#a8687a'])); glow(c, 700, 980, 120, '#ffe6a0', 0.5 * st); }
  for (let i = 0; i < 16; i++) { const f = (t * 0.6 + rnd(i)) % 1; disc(c, 440 + (rnd(i + 0.4) - 0.5) * 300, 960 - b * 270 - Math.sin(f * Math.PI) * 30, 4 * (1 - f) * (b > 0.05 && b < 0.99 ? 1 : 0), '#fff0d8'); }
  motes(c, t, { n: 24, a: eve, y0: 300, y1: 960 });
}

// From every distant pass
function pilgrimage(c, { t, k }) {
  const call2 = k(0, 0.6, 4);
  const come = k(1, 0, 10, E.lin);
  const near = k(2, 0, 3.4, E.io);
  if (near < 1) group(c, { x: 450, y: 600, s: 1 + near * 1.4, a: 1 - clamp(near * 1.8 - 0.7) }, (g) => {
    g.translate(-450, -600);
    chart(g, t, { land: ['#ffe0a0', '#e8a878'], sea: ['#2a94c8', '#174f9a'], dunes: 1, seed: 9, shapes: [[[-100, 240], [240, 170], [560, 210], [980, 180], [1050, 520], [960, 860], [700, 1050], [420, 990], [140, 1080], [-120, 900]]], hills: [[330, 520, 0.8], [560, 500, 0.8], [600, 700, 0.9], [300, 720, 0.8], [450, 440, 0.7]] });
    for (let i = 0; i < 4; i++) { const q = (t * 0.2 + i / 4) % 1; ring(g, 450, 600, 40 + q * 520, 8 * (1 - q) + 1, '#ffffff', call2 * (1 - q) * 0.8); }
    for (let i = 0; i < 13; i++) { const a = (i / 13) * TAU + 0.2; const e = clamp(come * 1.7 - rnd(i) * 0.6); const x0 = 450 + Math.cos(a) * 470; const y0 = 600 + Math.sin(a) * 430; const m = [450 + Math.cos(a + 0.35) * 250, 600 + Math.sin(a + 0.35) * 230]; trail(g, curve([[x0, y0], m, [450 + Math.cos(a) * 46, 600 + Math.sin(a) * 40]]), e, { w: 8, gap: 22, col: ['#ffffff', '#ff9a8a', '#8ae0e8', '#ffe08a', '#c8a8ff'][i % 5] }); }
    kaaba(g, 446, 634, 0.3, { M: MAT.grey });
  });
  if (near > 0) group(c, { a: clamp(near * 1.8 - 0.7) }, (g) => {
    const p = P.night;
    sky(g, p.sky, V.top, 760);
    stars(g, t, { n: 140, y1: 640 });
    bare(g, t, p, { y: 660, seed: 69, sun: null, scale: 0.8 });
    // the white court, and rings of lights going round
    band(g, 700, V.bot + 20, vg(g, 700, 1200, ['#c8c4f0', '#4a489c', '#1a1650']));
    for (let r = 6; r > 0; r--) oval(g, 450, 890, 150 + r * 78, (150 + r * 78) * 0.34, rgba('#ffffff', 0.1));
    const dots = [];
    for (let r = 0; r < 6; r++) { const n = 26 + r * 9; for (let i = 0; i < n; i++) { const a = (i / n) * TAU - t * (0.16 - r * 0.012) + r; dots.push([450 + Math.cos(a) * (205 + r * 72), 890 + Math.sin(a) * (205 + r * 72) * 0.34, r]); } }
    const on = k(2, 1.6, 5);
    const dot = ([x, y], i) => { const q = clamp(on * 1.5 - rnd(i) * 0.5); glow(g, x, y, 26 * q, '#fff0c0', 0.6 * q); disc(g, x, y, 6 * q, '#fffaf0'); };
    dots.filter((d) => d[1] < 890).forEach(dot);
    kaaba(g, 436, 930, 0.92, { robe: 1 });
    dots.filter((d) => d[1] >= 890).forEach(dot);
  });
}

// A leader for all people: two trees from one root, and a road of lamps down the ages
function friend(c, { t, k }) {
  const a = k(0, 0.6, 8, E.io);
  const line2 = k(1, 0.5, 9, E.lin);
  const day = k(2, 0, 8, E.io) * 0.7 + k(3, 0, 8) * 0.3;
  const p = pmix('night', 'dawn', day);
  const q = bare(c, t, p, { y: 680, seed: 77, sun: null, scale: 0.9 });
  hill(c, { y: 760, amp: 16, seed: 5, top: q.mid[0], bot: q.mid[1], rim: q.rim });
  const L = curve([[450, 1010], [560, 930], [380, 860], [520, 800], [460, 756], [480, 730]], 10);
  for (let i = 1; i < L.length; i++) line(c, [L[i - 1], L[i]], mix(60, 6, i / L.length), rgba('#ffe6c0', 0.5));
  for (let i = 0; i < 12; i++) { const e = clamp(line2 * 13 - i); if (e <= 0) continue; const [x, y] = L[Math.min(L.length - 1, 4 + i * 4)]; const s = mix(1, 0.2, i / 11); lamp(c, x - 40 * s, y, 0.62 * s, t + i, E.back(e)); }
  // the last and farthest lamp shines a little steadier than the rest
  if (line2 > 0.95) { const [x, y] = L[L.length - 1]; sparkle(c, x, y - 12, 26 + 4 * Math.sin(t * 2), '#ffffff', clamp(line2 * 20 - 19)); }
  front(c, t, q, { y: 990, amp: 8, seed: 3 });
  const s1 = E.back(a);
  if (s1 > 0) { tree(c, 'round', 190, 1010, 1.05 * s1, lmix(LEAF.night, LEAF.green, 0.35 + 0.65 * day), t); tree(c, 'wide', 720, 1010, 1.05 * s1, lmix(LEAF.night, LEAF.olive, 0.35 + 0.65 * day), t + 2); }
  for (const [x0, d] of [[190, 1], [720, -1]]) for (let i = 0; i < 3; i++) line(c, [[x0, 1012], [x0 + d * 90 * a, 1040 + i * 14], [mix(x0, 455, a), 1066 + i * 18]], 12 - i * 3, '#b87a5a', a);
  bloom(c, t, () => 1000, { n: 14, d: 70, k: day, s: 0.45 });
  motes(c, t, { n: 26, a: 0.8, y0: 300, y1: 1000 });
}

export default { ur, search, father, broken, ask, fire, king, birds, journey, ismail, valley, zamzam, dream, ransom, guests, toward, house: houseScene, pilgrimage, friend };
