// Chapter 3: Nuh. The call, the ship, the water and the washed earth.
import { band, bolt, clamp, clouds, cmix, disc, dk, dust, E, FIRE, flame, glow, group, hill, LEAF, leaf, lg, line, lt, mix, motes, oval, peak, poly, rain, rgba, ring, rnd, rr, sky, sparkle, stars, strike, TAU, tiles, tree, V, vg, water, wind } from '../kit.js';
import { arch, archPath, ark, brazier, colonnade, column, cup, house, idol, jar, K, lamp, lantern, MAT, moon, P, pmany, pmix, room, shade, steps, sunDisc, town } from '../things.js';
import { back, bloom, cracks, curve, front, grove, tuft } from '../lands.js';
import { falls } from '../worlds.js';

// The town of statues at dawn, and the light that comes down the hill to it
function nuhCall(c, { t, k }) {
  const day = k(0, 0, 6) * 0.4 + k(1, 0, 6) * 0.6;
  const come = k(1, 0.4, 6, E.io);
  const p = pmix('ash', 'dawn', day);
  back(c, t, p, { seed: 27, y: 660, peaks: 0.8, sun: [700, mix(700, 430, day), 54] });
  town(c, { y: 770, style: 'town', seed: 41, s: 0.9, p, lit: 0.5 * (1 - day) });
  band(c, 766, V.bot + 20, vg(c, 766, 1200, p.near));
  for (let i = 0; i < 6; i++) { const x = 60 + i * 160; for (let j = 0; j < 4; j++) { const q = (t * 0.07 + i * 0.3 + j / 4) % 1; oval(c, x + Math.sin(t * 0.6 + i + q * 4) * 30, 690 - q * 330, 26 + q * 60, 18 + q * 34, rgba('#8f8494', 0.3 * (1 - q) * (1 - day * 0.7))); } }
  [[330, 170], [450, 200], [570, 240], [690, 200], [810, 170]].forEach(([x, h]) => { idol(c, x, 950, 82, h, shade('grey', p, 0.4)); brazier(c, x, 1000, 0.34, t + x, 1); });
  // the hill in front, and a road down it
  c.beginPath();
  c.moveTo(V.l - 30, V.bot);
  c.lineTo(V.l - 30, 800);
  c.bezierCurveTo(60, 790, 160, 850, 300, 1040);
  c.bezierCurveTo(380, 1130, 420, 1200, 460, V.bot);
  c.fillStyle = vg(c, 800, 1250, [p.mid[0], p.near[1]]);
  c.fill();
  tree(c, 'cyp', 50, 826, 0.6, p.leaf, t);
  steps(c, [[90, 830], [170, 890], [240, 970], [330, 1030], [440, 1040]], come, { n: 17, s0: 0.6, s1: 1.1, col: '#fff0c8', a: 0.9 });
  const q = come * 1.15;
  glow(c, mix(80, 450, q), mix(800, 1020, q), 260, '#ffe6a0', 0.55 * k(1, 0, 1));
}

// Day and night, the square and the doors
function openly(c, { t, k }) {
  const fast = k(3, 0, 3, E.lin) + k(4, 0, 2, E.lin) + k(5, 0, 2, E.lin) + k(6, 0, 2, E.lin);
  const nightK = k(1, 0, 1.6) * (1 - k(3, 0, 0.8)) + Math.max(0, Math.sin(fast * Math.PI * 2 - 1)) * (fast < 4 ? 1 : 0) + k(7, 0, 3) * 0.45;
  const n = clamp(nightK);
  const p = pmix(k(7, 0, 3) > 0.5 ? 'dusk' : 'day', 'night', k(7, 0, 3) > 0.5 ? 0.2 : n);
  const a = -Math.PI / 2 + fast * TAU;
  back(c, t, p, { seed: 28, y: 620, peaks: 0.5, sun: n < 0.95 ? [450 + Math.cos(a) * 380, 560 + Math.sin(a) * 280, 50, 1 - n] : null, moonAt: n > 0.05 ? [450 - Math.cos(a) * 300, 560 - Math.sin(a) * -260, 44, 0.6, n] : null });
  town(c, { y: 700, style: 'village', seed: 46, s: 0.8, p, lit: n * 0.4 });
  band(c, 695, V.bot + 20, vg(c, 695, 1200, p.near));
  oval(c, 450, 1000, 420, 84, rgba(p.rim, 0.22));
  // the doors of every household
  const call = Math.max(k(0, 0.3, 1.5) * (1 - k(1, 0, 1)), k(3, 0, 0.6) * (1 - k(7, 0, 1)));
  const shut = k(2, 0.6, 3.4, E.io);
  [[90, 860, 1.05], [300, 820, 0.9], [600, 820, 0.9], [810, 860, 1.05]].forEach(([x, y, s], i) => {
    house(c, x, y, 176 * s, 170 * s, shade(['mud', 'sand', 'sand', 'mud'][i], p, 0.5), { roof: i % 2 ? 'flat' : 'dome', door: 0, win: 0 });
    const open = clamp(k(1, 0.6 + i * 0.9, 0.9) - shut);
    const w = 66 * s;
    const h = 104 * s;
    arch(c, x, y, w, h, '#24104a');
    if (open > 0) { arch(c, x, y, w, h, rgba('#ffdc8a', open)); glow(c, x, y - 40, 170 * s, '#ffc56b', 0.6 * open); poly(c, [[x - w / 2, y], [x + w / 2, y], [x + w * 1.1, y + 90], [x - w * 1.1, y + 90]], rgba('#ffdc8a', 0.18 * open)); }
    c.save();
    c.beginPath();
    archPath(c, x, y, w, h);
    c.clip();
    rr(c, x - w / 2, y - h - 6, w * (1 - open * 0.8), h + 10, 0, lg(c, x - w / 2, 0, x + w / 2, 0, [cmix('#d98a5a', p.near[0], n * 0.5), '#7a3558']));
    for (let j = 1; j < 3; j++) line(c, [[x - w / 2, y - (h * j) / 3], [x - w / 2 + w * (1 - open * 0.8), y - (h * j) / 3]], 4, '#5a2448');
    c.restore();
    // covered ears: a bar drawn across each door
    const b = clamp(shut * 4 - i);
    if (b > 0 && k(3, 0, 0.6) < 1) rr(c, x - w * 0.7, y - h * 0.5, w * 1.4 * b, 12, 5, '#ffb07a');
  });
  for (let i = 0; i < 4; i++) { const q = (t * 0.25 + i / 4) % 1; ring(c, 450, 1000, 40 + q * 430, 10 * (1 - q) + 1, '#fff2c4', call * (1 - q) * 0.8, 0.2); }
  if (k(7, 0, 3) > 0) { glow(c, 450, 1000, 260, '#ffd8a0', 0.4 * k(7, 0, 3), 0.4); wind(c, t, { a: 0.4 * k(7, 1, 3), n: 7, y0: 760, y1: 1040, col: '#ffd0b8' }); }
}

// Nine hundred and fifty years, told as the rings of one great tree
function centuries(c, { t, k }) {
  const grow = [0, 1, 2, 3, 4, 5].reduce((s, i) => s + k(i, 0, 3.6, E.lin), 0) / 6;
  const yr = grow * 5;
  const p = pmany([['dawn', 0], ['green', 0.2], ['gold', 0.45], ['ash', 0.65], ['dusk', 0.85], ['night', 1]], grow);
  sky(c, [p.sky[0], p.sky[1], p.sky[2], p.sky[3]], V.top, 1150);
  if (p.star) stars(c, t, { n: 80, a: p.star, seed: 29 });
  const cx = 450;
  const cy = 590;
  const R = 60 + 330 * grow;
  // sun and moon wheel round it, quicker than we can count
  for (let i = 0; i < 2; i++) { const a = t * 0.9 + yr * 2 + i * Math.PI; (i ? moon : sunDisc)(c, cx + Math.cos(a) * 450, cy + Math.sin(a) * 430, i ? 26 : 30, ...(i ? [0.6, 1] : [p.sun, 0.9])); }
  glow(c, cx, cy, R * 1.7, '#ffcf8a', 0.4);
  const edge = (r, s) => { c.beginPath(); for (let j = 0; j <= 72; j++) { const a = (j / 72) * TAU; const q = r * (1 + 0.035 * Math.sin(a * 5 + s) + 0.02 * Math.sin(a * 9 + s * 2)); c[j ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * q, cy + Math.sin(a) * q); } c.closePath(); };
  edge(R + 26, 1); c.fillStyle = '#5a2448'; c.fill();
  edge(R + 14, 1); c.fillStyle = '#8a4058'; c.fill();
  const n = 19;
  for (let i = n; i > 0; i--) {
    const r = (R * i) / n;
    edge(r, 1 + i * 0.05);
    c.fillStyle = i % 2 ? '#ffd69a' : '#f0a873';
    c.fill();
    c.lineWidth = 2;
    c.strokeStyle = 'rgba(138,64,88,.35)';
    c.stroke();
  }
  // the few who believed: a small count of green shoots, hardly more after all the years
  for (let i = 0; i < 7; i++) { const q = E.back(clamp(k(5, 0.2 + i * 0.25, 0.9))); const a = -Math.PI / 2 + (i - 3) * 0.26; if (q > 0) group(c, { x: cx + Math.cos(a) * (R + 20), y: cy + Math.sin(a) * (R + 20), r: a + Math.PI / 2 }, (g) => { leaf(g, -9, -18 * q, 0.7 * q, '#8fe07a', -0.5); leaf(g, 10, -22 * q, 0.8 * q, '#4fc07a', 0.5); }); }
  const done = k(6, 0, 3, E.io);
  if (done > 0) for (let i = 0; i < 3; i++) ring(c, cx, cy, R + 40 + i * 34 + 8 * Math.sin(t + i), 4, '#ffe6a0', done * (0.6 - i * 0.18));
  motes(c, t, { n: 20, a: 0.6 });
}

// The terrace of the chiefs above; a low lane and one lamp beneath
function chiefs(c, { t, k }) {
  const down = k(1, 0.5, 5, E.io) * 0.5 + k(2, 0, 4) * 0.5;
  const calm = k(2, 0, 3);
  const p = P.gold;
  sky(c, p.sky, V.top, 900);
  sunDisc(c, 200, 330, 56, p.sun);
  clouds(c, t, p.cloud, { n: 3, y0: 180, y1: 320, s: 0.8 });
  const dy = 60 - down * 180;
  group(c, { y: dy }, (g) => {
    town(g, { y: 620, style: 'town', seed: 50, s: 0.8, p });
    // the terrace: columns, a rich beam, gold cups
    const M = MAT.lime;
    colonnade(g, [120, 340, 560, 780], 690, 44, 380, M, { cap: 'scroll', beam: 1 });
    tiles().slice(1).forEach((o) => colonnade(g, [120, 340, 560, 780].map((x) => x + o), 690, 44, 380, M, { cap: 'scroll', beam: 1 }));
    for (let i = 0; i < 3; i++) poly(g, [[180 + i * 220, 310], [280 + i * 220, 310], [262 + i * 220, 400 + 8 * Math.sin(t + i)], [230 + i * 220, 430 + 8 * Math.sin(t + i)], [198 + i * 220, 400 + 8 * Math.sin(t + i)]], ['#c2386a', '#7a3fb0', '#c2386a'][i]);
    [['#c2386a', 230], ['#7a3fb0', 450], ['#2f8fa8', 670]].forEach(([col, x]) => { rr(g, x - 80, 640, 160, 44, 20, lg(g, x - 80, 0, x + 80, 0, [lt(col, 0.2), dk(col, 0.3)])); rr(g, x - 70, 610, 60, 50, 18, lt(col, 0.35)); cup(g, x + 60, 640, 0.5); });
    rr(g, V.l - 20, 688, V.r - V.l + 40, 34, 0, vg(g, 688, 722, [M.r, M.a]));
    rr(g, V.l - 20, 720, V.r - V.l + 40, 900, 0, vg(g, 720, 1200, [M.a, '#8a4a80', '#3a1a5a']));
    for (let r = 0; r < 9; r++) for (let x = Math.floor(V.l / 130) * 130 + (r % 2) * 65; x < V.r; x += 130) rr(g, x + 5, 740 + r * 44, 120, 36, 4, rgba('#7a3a78', 0.12));
  });
  // the lane below
  const y = mix(1180, 985, down);
  c.fillStyle = vg(c, y - 20, y + 300, ['#7a3f80', '#22103f']);
  c.fillRect(V.l - 20, y, V.r - V.l + 40, 800);
  [[70, 1], [250, 0.85], [660, 0.85], [840, 1]].forEach(([x, s], i) => house(c, x, y + 6, 150 * s, 96 * s, shade('reed', P.dusk, 0.4), { roof: 'reed', lit: 0.3 + 0.7 * calm, seed: i }));
  lamp(c, 445, y + 20, 0.95, t, k(0, 1, 2));
  glow(c, 470, y - 30, 420, '#ffd88a', 0.55 * calm);
  const go = k(3, 0.4, 5, E.io);
  if (go > 0) for (let i = 0; i < 3; i++) ring(c, 470, y, 80 + 260 * ((t * 0.2 + i / 3) % 1), 5, '#ffe6a0', go * (1 - ((t * 0.2 + i / 3) % 1)) * 0.6, 0.2);
}

// Night above a sleeping town; the stars draw the ship that is to be built
const SHIP = [[180, 470], [260, 600], [370, 640], [560, 640], [670, 590], [740, 450], [600, 500], [450, 510], [300, 500], [180, 470]];
const HOUSE = [[320, 500], [320, 410], [590, 410], [590, 500]];
const ROOF = [[290, 410], [360, 350], [550, 350], [620, 410]];
function command(c, { t, k }) {
  const p = P.night;
  const shut = k(2, 0.4, 5, E.io);
  const draw = k(3, 0.4, 7, E.lin);
  const dawn = k(4, 0, 4, E.io) * 0.35;
  back(c, t, dawn ? pmix('night', 'dusk', dawn) : p, { seed: 31, y: 800, peaks: 0.5, cl: 2, cy: [150, 220], st: { n: 150 } });
  // the town's lamps: only a few are still lit
  town(c, { y: 880, style: 'town', seed: 41, s: 0.62, p, lit: 0.9 - shut * 0.9 });
  [[180, 838], [610, 846], [760, 850]].forEach(([x, y]) => { glow(c, x, y, 70, '#ffc56b', 0.9 * shut); disc(c, x, y, 6 * shut, '#fff0b8'); });
  const g = front(c, t, p, { y: 960, amp: 46, seed: 9 });
  tree(c, 'round', 760, g(760) + 12, 0.8, LEAF.night, t);
  glow(c, 330, g(330) - 10, 220, '#cfd8ff', 0.35 * k(0, 0, 3), 0.5);
  const seg = [SHIP, HOUSE, ROOF];
  let left = draw * 3;
  seg.forEach((S) => {
    const q = clamp(left);
    left -= 1;
    if (q <= 0) return;
    const n = (S.length - 1) * q;
    for (let i = 0; i < n; i++) { const f = Math.min(1, n - i); const b = [mix(S[i][0], S[i + 1][0], f), mix(S[i][1], S[i + 1][1], f)]; line(c, [S[i], b], 4, '#cfe0ff', 0.75); }
    S.forEach(([x, y], i) => i <= n && (glow(c, x, y, 60, '#cfe0ff', 0.8), sparkle(c, x, y, 20 + 4 * Math.sin(t * 2 + i), '#ffffff')));
  });
}

// The ship rises on a dry plain, day after day
function building(c, { t, k }) {
  const b = k(0, 0.6, 5, E.lin) * 0.16 + k(1, 0, 6, E.lin) * 0.3 + k(2, 0, 4, E.lin) * 0.22 + k(3, 0, 4, E.lin) * 0.32;
  const yr = k(1, 0, 6, E.lin) + k(2, 0, 4, E.lin) + k(3, 0, 4, E.lin);
  const p = pmany([['sand', 0], ['gold', 1], ['dusk', 2], ['sand', 3]], yr);
  back(c, t, p, { seed: 32, y: 820, peaks: 0.7, pk: 'mesa', kind: 'dune', amp: 30, sun: [mix(150, 760, (yr % 1.001)), 330 - Math.sin((yr % 1.001) * Math.PI) * 60, 54] });
  front(c, t, p, { y: 930, amp: 14, seed: 6, kind: 'dune' });
  ark(c, 450, 965, 1.02, { built: Math.max(0.02, b) });
  if (b < 0.97) for (const x of [90, 300, 620, 820]) { line(c, [[x, 980], [x + (450 - x) * 0.06, 700]], 9, '#c98a5a'); line(c, [[x + 50, 980], [x + 50 + (450 - x) * 0.06, 700]], 9, '#8a4a52'); for (let i = 0; i < 6; i++) line(c, [[x + (450 - x) * 0.01 * i, 950 - i * 44], [x + 50 + (450 - x) * 0.01 * i, 950 - i * 44]], 6, '#a8653f'); }
  // timber, and pitch in jars
  for (let r = 0; r < 3; r++) for (let i = 0; i < 4 - r; i++) { const q = 1 - clamp(b * 1.5 - (r * 0.3 + i * 0.1)); if (q > 0.2) { rr(c, 60 + i * 36 + r * 18 - 20, 1036 - r * 28, 150, 26, 12, lg(c, 0, 1036 - r * 28, 0, 1062 - r * 28, ['#e09a68', '#8a4058'])); oval(c, 60 + i * 36 + r * 18 + 126, 1049 - r * 28, 10, 13, '#ffd6a0'); } }
  jar(c, 760, 1060, 0.9);
  jar(c, 830, 1050, 0.8, ['#7a5a8a', '#3a2458']);
  dust(c, t, { a: 0.5, y0: 860, y1: 1080 });
  // they mock the ship that has no sea: a dry basin cracks beneath it
  cracks(c, 450, 1010, 520, k(4, 0, 4), p.near[1], 3, 0.2);
}

// The sign, the pairs, the loaded ship
function boarding(c, { t, k }) {
  const out = k(1, 0, 2.6, E.io);
  const pairs = k(2, 0.4, 8, E.lin);
  const load = k(3, 2, 5, E.io);
  if (out < 1) group(c, { a: 1 - clamp(out * 1.6 - 0.3), x: 450, y: 700, s: 1 + out * 0.3 }, (g) => {
    g.translate(-450, -700);
    room(g, t, { M: MAT.mud, y: 860, floor: ['#b0607a', '#3a1a50'], win: [180, 560, 110, 170, '#8f8cc0'] });
    // the clay oven, and water where the fire should be
    const w = k(0, 0.8, 4, E.io);
    g.beginPath();
    g.moveTo(270, 950); g.bezierCurveTo(250, 760, 350, 600, 390, 590); g.lineTo(580, 590); g.bezierCurveTo(620, 600, 720, 760, 700, 950); g.closePath();
    g.fillStyle = lg(g, 260, 0, 710, 0, ['#ffc08a', '#e07a5a', '#8a3558']); g.fill();
    oval(g, 485, 592, 98, 26, '#5a2048');
    oval(g, 485, 594, 84, 20, cmix('#2a0f38', '#5fdbe6', w));
    arch(g, 485, 950, 130, 120, '#3a1238');
    if (w > 0) {
      for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.24; const L = (150 + 26 * Math.sin(t * 5 + i)) * w; g.beginPath(); g.moveTo(485 + (i - 3) * 16, 596); g.quadraticCurveTo(485 + Math.cos(a) * L * 1.1, 596 + Math.sin(a) * L * 1.5, 485 + Math.cos(a) * L * 3, 596 + 60 * w); g.lineWidth = 17 - Math.abs(i - 3) * 2; g.lineCap = 'round'; g.strokeStyle = i % 2 ? '#9ff2f2' : '#4cc6e4'; g.stroke(); }
      for (const [x, ww] of [[370, 40], [600, 44], [480, 70]]) falls(g, x, 600, ww, 360 * w, t, w);
      water(g, t, mix(1100, 940, w), ['#d6fbff', '#4fc6e0', '#1f6fb0'], { wave: 5, rim: '#ffffff' });
    }
  });
  if (out > 0) {
    c.save();
    c.globalAlpha = clamp(out * 1.6 - 0.3);
    const p = pmix('gold', 'storm', clamp(out * 0.4 + k(1, 2, 4) * 0.6));
    back(c, t, p, { seed: 32, y: 820, peaks: 0.7, pk: 'mesa', kind: 'dune', amp: 26, cl: 0 });
    clouds(c, t * 3, p.cloud, { n: 7, y0: 160, y1: 460, s: 1.5, seed: 4 });
    front(c, t, p, { y: 930, amp: 14, seed: 6, kind: 'dune' });
    ark(c, 450, 960, 0.94, { lit: 0.85, ramp: 1 - load });
    // two by two: only their tracks are shown, from every side, to the ramp
    const W = [[[-60, 1180], [180, 1120], [420, 1050], [600, 1000]], [[960, 1120], [860, 1060], [720, 1010]], [[300, 1300], [470, 1160], [560, 1070], [640, 1010]], [[900, 1270], [780, 1140], [690, 1030]]];
    W.forEach((L, j) => { const C = curve(L, 14); const n = C.length; for (let i = 0; i < n * clamp(pairs * 1.6 - j * 0.15); i += 2) { const [x, y] = C[i]; const s = mix(1.2, 0.5, i / n); for (const d of [-1, 1]) paw(c, x + d * 22 * s, y + (i % 4 ? 8 : 0) * s, s, j, C[Math.min(n - 1, i + 1)], [x, y]); } });
    rain(c, t, { a: k(3, 3, 4) * 0.7, n: 60 });
    c.restore();
  }
}
const paw = (c, x, y, s, kind, to, from) => group(c, { x, y, r: Math.atan2(to[1] - from[1], to[0] - from[0]) + Math.PI / 2, s: s * 0.8, a: 0.85 }, (g) => {
  const col = '#ffe6c0';
  if (kind === 0) { oval(g, 0, 5, 9, 8, col); for (let i = 0; i < 4; i++) oval(g, -10 + i * 6.6, -7 - (i === 1 || i === 2 ? 4 : 0), 3.4, 4.6, col); } else if (kind === 1) for (const d of [-1, 1]) oval(g, d * 5, 0, 4.4, 11, col, d * 0.14);
  else if (kind === 2) for (const a of [-0.6, 0, 0.6]) line(g, [[0, 8], [Math.sin(a) * 18, 8 - Math.cos(a) * 20]], 4, col);
  else { oval(g, 0, 0, 14, 15, col); for (let i = -1; i < 2; i++) oval(g, i * 9, -15, 4, 4, col); }
});

// Rain from above, springs from below, and one ship
function deluge(c, { t, k }) {
  const pour = k(0, 0, 2.6);
  const burst = k(1, 0.3, 4, E.io);
  const rise = k(2, 0, 9, E.io);
  const up = k(3, 0, 6, E.io);
  const p = P.storm;
  back(c, t, p, { seed: 34, y: 760, peaks: 0.8, cl: 0 });
  clouds(c, t * 3, p.cloud, { n: 8, y0: 90, y1: 330, s: 1.7, seed: 8 });
  const f = strike(t, 4.3) * pour;
  bolt(c, 250, V.top, 560, f, 9);
  const lvl = mix(mix(1240, 1010, burst), 660, rise);
  town(c, { y: 870, style: 'town', seed: 41, s: 0.85, p, lit: 1 - rise * 1.2 });
  hill(c, { y: 880, amp: 16, seed: 4, top: p.near[0], bot: p.near[1], rim: p.rim });
  if (burst > 0 && rise < 0.7) [110, 280, 430, 640, 800].forEach((x, i) => { const q = E.out(clamp(burst * 2 - i * 0.2)) * (1 - rise); for (let j = 0; j < 5; j++) { const a = -Math.PI / 2 + (j - 2) * 0.2; const L = (190 + 30 * Math.sin(t * 6 + i + j)) * q; line(c, [[x, 960], [x + Math.cos(a) * L, 960 + Math.sin(a) * L]], 15 - Math.abs(j - 2) * 3, j % 2 ? '#a8f0f6' : '#5fc6e8', 0.9 * q); } oval(c, x, 966, 70 * q, 16 * q, '#d6fbff'); });
  const sy = lvl - 6;
  if (rise > 0.15) ark(c, 450, mix(900, sy + 92, clamp(rise * 1.6)), mix(0.62, 0.72, up), { lit: 1, t, bob: 9 });
  water(c, t, lvl, ['#8fb4d8', '#3f5a9c', '#161a4a'], { wave: 16 + 12 * rise, h: 420, rim: '#cfe4ff' });
  if (rise > 0 && rise < 1) for (let i = 0; i < 9; i++) { const x = 60 + i * 100; const q = clamp((lvl - 780) / 160); glow(c, x, 850, 50 * q, '#ffc56b', q * (1 - rise)); }
  water(c, t + 9, lvl + 90, ['#5a78b4', '#2c3f80', '#10123a'], { wave: 20 + 10 * rise, h: 380, rim: '#9fb8e8', a: rise });
  rain(c, t, { a: pour * (1 - up * 0.3), n: 150, v: 1700 });
  c.fillStyle = rgba('#dfe8ff', 0.35 * f);
  c.fillRect(V.l - 10, V.top - 10, V.r - V.l + 20, V.bot - V.top + 20);
}

const swell = (c, x, y, w, h, C, foam = '#eaf6ff') => {
  c.beginPath();
  c.moveTo(x - w, y + 400);
  c.bezierCurveTo(x - w * 0.8, y, x - w * 0.3, y - h, x + w * 0.1, y - h);
  c.bezierCurveTo(x + w * 0.34, y - h, x + w * 0.4, y - h * 0.62, x + w * 0.24, y - h * 0.56);
  c.bezierCurveTo(x + w * 0.2, y - h * 0.2, x + w * 0.5, y + 60, x + w, y + 400);
  c.closePath();
  c.fillStyle = vg(c, y - h, y + 380, C);
  c.fill();
  c.lineWidth = 16;
  c.lineCap = 'round';
  c.strokeStyle = foam;
  c.beginPath();
  c.moveTo(x - w * 0.42, y - h * 0.62);
  c.bezierCurveTo(x - w * 0.26, y - h * 0.9, x - w * 0.1, y - h, x + w * 0.1, y - h);
  c.bezierCurveTo(x + w * 0.34, y - h, x + w * 0.4, y - h * 0.62, x + w * 0.24, y - h * 0.56);
  c.stroke();
  for (let i = 0; i < 3; i++) { c.lineWidth = 6; c.strokeStyle = rgba('#ffffff', 0.25); c.beginPath(); c.moveTo(x - w * (0.6 - i * 0.12), y + 160); c.bezierCurveTo(x - w * (0.4 - i * 0.1), y - h * 0.4, x - w * 0.05, y - h * (0.72 - i * 0.1), x + w * 0.12, y - h * (0.74 - i * 0.1)); c.stroke(); }
};
// Waves like mountains, a ship, and a peak that will not hold
function son(c, { t, k }) {
  const near = k(1, 0, 5, E.io);
  const peakK = k(2, 0, 4, E.io);
  const wave = k(3, 0, 3.4, E.io);
  const gone = k(4, 0, 3, E.io);
  const p = P.storm;
  sky(c, p.sky, V.top, 900);
  clouds(c, t * 3, p.cloud, { n: 7, y0: 100, y1: 320, s: 1.5, seed: 12 });
  swell(c, mix(120, 60, near), 820 + Math.sin(t * 0.8) * 16, 420, 260, ['#5a72b0', '#262e6a']);
  peak(c, mix(930, 700, near), 990, 460, mix(470, 540, peakK) * (1 - gone * 0.3), { lit: '#7a74a8', dark: '#34305f', foot: '#4a467c' });
  swell(c, 880, 900 + Math.sin(t * 0.9 + 2) * 14, 300, 120, ['#4f68a8', '#1c2258']);
  ark(c, mix(400, 270, near), 860 + Math.sin(t * 0.8) * 22, 0.62, { lit: 1, t, bob: 8 });
  // the wave that comes between
  if (wave > 0) swell(c, mix(-560, 560, wave) + gone * 700, 860, 480, 620 * Math.sin(Math.PI * clamp(wave * 0.62 + gone * 0.38)), ['#8fb0dc', '#3a4a92', '#131640']);
  water(c, t, 930, ['#7f9ccc', '#2f3f80', '#10123a'], { wave: 24, h: 380, rim: '#cfe4ff' });
  water(c, t + 5, 1040, ['#4a62a0', '#20285f', '#0c0e30'], { wave: 26, h: 380, rim: '#8fa8dc' });
  rain(c, t, { a: 0.8 - gone * 0.4, n: 120, slant: 0.4 });
}

// A sea like a mirror; then the earth takes back its water
function recede(c, { t, k }) {
  const down = k(1, 0.6, 8, E.io) * 0.45 + k(2, 0, 7, E.io) * 0.55;
  const p = pmany([['ash', 0], ['dawn', 0.4], ['green', 1]], k(0, 0, 6) * 0.35 + k(1, 0, 7) * 0.3 + k(2, 0, 6) * 0.35);
  sky(c, p.sky, V.top, 820);
  stars(c, t, { n: 50, a: p.star * 0.6, y1: 500 });
  sunDisc(c, 660, mix(520, 330, down), 56, p.sun);
  clouds(c, t, p.cloud, { n: 3, y0: 200, y1: 420, s: 0.8, a: 0.9 });
  const lvl = mix(700, 960, down);
  const q = K(p);
  peak(c, 90, 1010, 420, 420, q);
  peak(c, 850, 1010, 460, 380, q);
  // Judi: a broad mountain for the ship to rest on
  c.beginPath();
  c.moveTo(-40, 1200);
  c.bezierCurveTo(120, 900, 230, 730, 330, 700);
  c.lineTo(590, 700);
  c.bezierCurveTo(700, 740, 800, 920, 960, 1200);
  c.fillStyle = vg(c, 700, 1200, [p.mid[0], p.mid[1]]);
  c.fill();
  line(c, [[180, 790], [260, 728], [330, 702], [590, 702], [670, 736], [740, 810]], 6, p.rim);
  poly(c, [[590, 700], [640, 800], [600, 900], [680, 1200], [960, 1200], [800, 920], [690, 736]], rgba(p.mid[1], 0.6));
  for (let i = 0; i < 12; i++) tuft(c, t, 260 + i * 34, 704, 0.5 * k(2, 2 + i * 0.1, 1.4, E.back), i % 2 ? '#8fe07a' : '#3fae78', 4);
  ark(c, 460, 712 + Math.sin(t) * 3 * (1 - clamp(down * 4)), 0.62, { lit: 1 - down * 0.8 });
  water(c, t, lvl, p.water, { wave: 2, lines: 14, h: 320, rim: '#ffffff' });
  if (down < 0.15) group(c, { a: 0.24 * (1 - down * 6), sx: -1, x: 460, y: 712, r: Math.PI }, (g) => { g.translate(-460, -712); ark(g, 460, 712, 0.62, {}); });
  // streams run off the slopes
  for (const [x, y] of [[250, 760], [700, 770], [560, 720]]) if (down > 0.3) falls(c, x, y, 14, Math.max(0, lvl - y), t, clamp(down * 2 - 0.6) * (1 - k(2, 5, 3) * 0.6));
}

// The edge of the deck at dusk
function plea(c, { t, k }) {
  const eve = k(0, 0, 6) * 0.3 + k(1, 0, 8) * 0.4 + k(2, 0, 8) * 0.3;
  const calm = k(3, 0, 4, E.io);
  const p = pmix('dusk', 'night', eve);
  sky(c, p.sky, V.top, 700);
  stars(c, t, { n: 130, a: 0.3 + eve * 0.7, y1: 660, seed: 37 });
  sunDisc(c, 450, 690 + eve * 100, 70, p.sun, 1 - eve);
  clouds(c, t, p.cloud, { n: 3, y0: 260, y1: 460, s: 0.9 });
  // far off, one bare peak stands where the water has begun to go down
  peak(c, 690, 712, 170, 90, K(p));
  water(c, t, 700, p.water, { wave: 7 * (1 - calm), h: 380, lines: 26 });
  c.save();
  c.translate(450, 1000);
  c.rotate(Math.sin(t * 0.7) * 0.02 * (1 - calm * 0.7));
  c.translate(-450, -1000);
  const M = shade('wood', p, 0.35);
  const x0 = V.l - 60;
  const x1 = V.r + 60;
  rr(c, x0, 1000, x1 - x0, 600, 0, vg(c, 1000, 1400, [M.a, M.d]));
  for (let i = 0; i < 8; i++) line(c, [[x0, 1040 + i * 40], [x1, 1040 + i * 40]], 4, rgba(M.d, 0.5));
  for (let x = Math.floor(x0 / 150) * 150; x < x1; x += 150) rr(c, x, 850, 26, 156, 6, lg(c, x, 0, x + 26, 0, [M.r, M.b]));
  rr(c, x0, 836, x1 - x0, 28, 8, vg(c, 836, 864, [M.r, M.a]));
  rr(c, x0, 920, x1 - x0, 14, 4, M.b);
  c.restore();
  lantern(c, 210, 800, 1.3 + calm * 0.2, t, 1, 260);
  glow(c, 210, 800, 420, '#ffcf73', 0.3 + 0.3 * calm);
}

// Peace on a washed earth
function descend(c, { t, k }) {
  const ramp = k(0, 0.6, 3, E.io);
  const out = k(1, 0.4, 8, E.lin);
  const bow = k(2, 0, 5, E.io);
  const fire = k(3, 0.4, 1.6, E.back);
  const grow = k(4, 0, 6, E.io);
  const far = k(5, 0, 3, E.io);
  if (far < 1) {
    const p = pmix('green', 'gold', grow * 0.7);
    const g = back(c, t, p, { seed: 38, y: 760, peaks: 0.9, sun: [180, 300, 54] });
    if (bow > 0) for (let i = 0; i < 6; i++) { c.save(); c.globalAlpha = 0.6 * bow; c.lineWidth = 17; c.strokeStyle = ['#ff7a7a', '#ffb45a', '#ffe67a', '#7ae08a', '#5fc0f0', '#a88af0'][i]; c.beginPath(); c.arc(560, 860, 470 - i * 17, Math.PI, Math.PI * (1 + bow)); c.stroke(); c.restore(); }
    grove(c, t, g, p.leaf, [['round', 60, 0.36], ['cyp', 130, 0.34], ['wide', 850, 0.44]]);
    ark(c, 330, 850, 0.72, { ramp });
    front(c, t, p, { y: 900, amp: 16, seed: 5 });
    const W = [[[540, 970], [650, 1010], [780, 1010], [960, 960]], [[540, 980], [560, 1060], [700, 1130], [900, 1160]], [[530, 980], [440, 1050], [260, 1080], [-60, 1060]], [[530, 985], [470, 1130], [380, 1300]]];
    W.forEach((L, j) => { const C = curve(L, 14); for (let i = 0; i < C.length * clamp(out * 1.7 - j * 0.2); i += 2) for (const d of [-1, 1]) paw(c, C[i][0] + d * 18, C[i][1] + (i % 4 ? 7 : 0), 0.7, j, C[Math.min(C.length - 1, i + 1)], C[i]); });
    bloom(c, t, () => 940, { n: 20, seed: 6, d: 120, k: k(1, 0, 4), s: 0.5 });
    if (fire > 0) { for (let j = 0; j < 7; j++) { const q = (t * 0.1 + j / 7) % 1; oval(c, 730 + Math.sin(t * 0.7 + q * 5) * 18, 880 - q * 420, 14 + q * 34, 12 + q * 24, rgba('#ffffff', 0.35 * (1 - q) * fire)); } flame(c, 730, 985, 110 * fire, t, FIRE, { halo: '#ff9a4d' }); }
    [[640, 0.62], [800, 0.72], [540, 0.5], [880, 0.6], [90, 0.7], [200, 0.6]].forEach(([x, s], i) => { const q = E.back(clamp(grow * 2.4 - i * 0.25)); if (q > 0) house(c, x, 930 + s * 40, 130 * s, 94 * s * q, shade('reed', p, 0.3), { roof: 'reed', win: 0, lit: grow }); });
  }
  if (far > 0) group(c, { a: E.soft(far) }, (g) => {
    const p = P.sand;
    back(g, t, p, { seed: 40, y: 800, peaks: 0, kind: 'dune', amp: 34, sun: [230, 280, 60] });
    group(g, { y: (1 - far) * 60 }, (q) => {
      for (const o of tiles()) for (let i = 0; i < 9; i++) column(q, o + 180 + i * 72, 806 + (i % 2) * 14, 24 + (i % 3) * 5, 250 + 170 * rnd(i + 2), MAT.lime, { cap: 'plain' });
      town(q, { y: 836, style: 'stone', seed: 60, s: 0.62, p });
    });
    front(g, t, p, { y: 930, amp: 40, seed: 11, kind: 'dune' });
    steps(g, curve([[60, 1200], [260, 1080], [380, 1000], [450, 900]]), k(5, 1, 6, E.lin), { n: 18, s0: 1.2, s1: 0.4 });
    dust(g, t, { a: 0.6, y0: 780, y1: 1000 });
  });
}

export default {
  'nuh-call': nuhCall,
  'openly-secretly': openly,
  centuries,
  chiefs,
  command,
  building,
  boarding,
  deluge,
  son,
  recede,
  plea,
  descend,
};
