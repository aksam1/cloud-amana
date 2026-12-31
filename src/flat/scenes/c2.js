// Chapter 2: from Adam's children to the first idols.
import { band, clamp, cloudSea, cmix, disc, E, glow, group, hill, LEAF, leaf, line, mix, motes, oval, peak, poly, rgba, ridgeY, ring, rnd, rr, sky, stars, TAU, tree, V, vg, wind } from '../kit.js';
import { arch, archPath, brazier, house, idol, K, lamp, lantern, MAT, P, pmany, pmix, room, shade, shaft, town } from '../things.js';
import { back, bloom, chart, curve, front, grove, stall, trail } from '../lands.js';
import { domes, HEAVENS } from '../worlds.js';

// One community, then prophets sent one after another: a lamp set on every rise of a long road
function guidance(c, { t, k }) {
  const spread = k(1, 0, 4, E.soft) + k(2, 0, 3, E.soft) + k(3, 0, 3, E.soft);
  const eve = k(3, 0, 3, E.io) * 0.6 + k(4, 0, 2) * 0.4;
  const lit = k(4, 0.6, 6, E.lin);
  const p = eve > 0.5 ? pmix('gold', 'dusk', (eve - 0.5) * 2) : pmix('green', 'gold', eve * 2);
  const g = back(c, t, p, { seed: 21, y: 640, peaks: 0.7, sun: [630, mix(330, 610, eve), 54] });
  grove(c, t, g, p.leaf, [['cyp', 90, 0.26], ['round', 820, 0.28], ['wide', 300, 0.26]]);
  const R = [[660, 690, 50, 0.32], [330, 760, 32, 0.45], [600, 850, 24, 0.66], [250, 960, 20, 0.95]];
  R.forEach(([x, y, amp, s], i) => {
    const gg = hillAt(c, y, amp, 30 + i, cmix(p.mid[0], p.near[0], i / 3), cmix(p.mid[1], p.near[1], i / 3), p.rim);
    for (let j = 0; j < 5; j++) {
      const q = E.back(clamp(spread * 1.6 - i * 0.7 - j * 0.22 + 1));
      const hx = [120, 760, 440, 860, 20][j] + i * 40 - 60;
      if (q > 0 && Math.abs(hx - x) > 90 * s) house(c, hx, gg(hx) + 30 * s, 110 * s, 80 * s * q, shade('reed', p, 0.35), { roof: 'reed', win: 0, lit: eve * 0.7 });
    }
  });
  const P1 = curve([[590, 1900], [560, 1500], [480, 1180], [250, 980], [480, 900], [600, 842], [430, 790], [330, 752], [520, 712], [664, 672], [700, 640]], 10);
  for (let i = 1; i < P1.length; i++) line(c, [P1[i - 1], P1[i]], mix(44, 7, i / P1.length), rgba('#ffe6b8', 0.8));
  for (let i = 0; i < 9; i++) {
    const [x, y] = P1[Math.min(P1.length - 1, 27 + i * 8)] || P1[P1.length - 1];
    const s = mix(1, 0.24, i / 8);
    const q = E.back(clamp(lit * 11 - i));
    if (q <= 0) continue;
    line(c, [[x - 50 * s, y + 10 * s], [x - 50 * s, y - 130 * s * q]], 11 * s, '#5a2a50');
    lantern(c, x - 50 * s, y - 100 * s * q, 1.2 * s * q, t, 1, 0);
  }
}
const hillAt = (c, y, amp, seed, top, bot, rim) => {
  hill(c, { y, amp, seed, top, bot, rim, h: 420 });
  return (x) => ridgeY(x, y, amp, seed);
};

// The families of the earth, seen from above; then a busy town, and its quiet edge
function spreading(c, { t, k }) {
  const go = k(0, 0.4, 5, E.lin) * 0.5 + k(1, 0, 5, E.lin) * 0.5;
  const down = k(2, 0, 2.6, E.io);
  const night = k(3, 0, 3, E.io);
  if (down < 1) {
    group(c, { x: 450, y: 620, s: 1 + down * 1.6, a: 1 - clamp(down * 1.8 - 0.8) }, (g) => {
      g.translate(-450, -620);
      chart(g, t, { river: { p: curve([[470, 330], [420, 460], [520, 600], [470, 760], [560, 990]]), w: 30 }, hills: [[190, 420, 1.1], [270, 440, 0.9], [120, 450, 0.8], [700, 780, 1]], trees: 14, seed: 4 });
      const W = [[[480, 610], [330, 560], [210, 640]], [[480, 610], [640, 500], [790, 420]], [[480, 610], [560, 760], [680, 900]], [[480, 610], [380, 780], [230, 900]], [[480, 610], [470, 440], [560, 300]], [[790, 420], [860, 560], [820, 700]], [[210, 640], [90, 760], [130, 900]]];
      W.forEach((L, i) => {
        const q = clamp(go * 5 - i * 0.5);
        trail(g, curve(L), q, { w: 9 });
        const [x, y] = L[L.length - 1];
        if (q >= 1) for (let j = 0; j < 3; j++) house(g, x + (j - 1) * 40, y + (j % 2) * 14, 44, 32 * E.back(clamp(go * 5 - i * 0.5 - 1 + 0.3 * (3 - j))), MAT.reed, { roof: 'reed', win: 0 });
      });
      for (let j = 0; j < 4; j++) house(g, 420 + j * 42, 610 + (j % 2) * 16, 48, 36, MAT.reed, { roof: 'reed', win: 0 });
    });
  }
  if (down > 0) {
    c.save();
    c.globalAlpha = clamp(down * 1.8 - 0.8);
    const p = pmix('day', 'night', night);
    back(c, t, p, { seed: 5, y: 700, peaks: 0.7, moonAt: night > 0 ? [240, 280, 46, 0.5, night] : null });
    town(c, { y: 800, style: 'village', seed: 3, s: 0.8, p, lit: night * 0.5 });
    band(c, 795, V.bot + 20, vg(c, 795, 1200, [cmix('#ffd8a0', p.near[0], night), cmix('#c0708a', p.near[1], night)]));
    town(c, { x0: V.l, x1: 210, y: 905, style: 'village', seed: 8, s: 1.2, p, lit: night });
    town(c, { x0: 690, x1: V.r, y: 905, style: 'village', seed: 6, s: 1.2, p, lit: night });
    [[330, 900, 0.9, '#ff7a6b'], [560, 896, 0.9, '#4fb8c8'], [450, 960, 1.1, '#ffb03a'], [230, 990, 1.1, '#b87ae0'], [690, 996, 1.1, '#ff7aa0']].forEach(([x, y, s, col]) => stall(c, x, y, s, [cmix(col, p.near[0], night * 0.6), cmix('#fff0d8', p.near[0], night * 0.6)], t));
    // at the edge, one small quiet lamp
    if (night > 0) lamp(c, 120, 1000, 0.8 * night, t, night);
    c.restore();
  }
}

// One window still lit in a sleeping street, then the room behind it
function idris(c, { t, k }) {
  const go = k(1, 0, 2.6, E.io);
  const day = k(2, 0, 5, E.io);
  const gust = k(3, 0, 1.4, E.io);
  const p = P.night;
  if (go < 1) group(c, { x: 560, y: 660, s: 1 + go * 2.6, a: 1 - clamp(go * 2 - 1) }, (g) => {
    g.translate(-560, -660);
    back(g, t, p, { seed: 7, y: 700, peaks: 0.6, moonAt: [220, 260, 56, 0.7] });
    town(g, { y: 740, style: 'village', seed: 21, s: 0.9, p });
    band(g, 735, V.bot + 20, vg(g, 735, 1200, ['#3a3f9a', '#141450']));
    poly(g, [[380, V.bot], [430, 740], [500, 740], [760, V.bot]], rgba('#8f9aea', 0.3));
    town(g, { x0: V.l, x1: 330, y: 950, style: 'village', seed: 14, s: 1.8, p });
    house(g, 660, 950, 330, 300, shade('mud', p, 0.5), { roof: 'flat', door: 0, win: 0 });
    glow(g, 560, 700, 300, '#ffc56b', 0.5 + 0.03 * Math.sin(t * 5));
    arch(g, 570, 740, 74, 100, '#ffd88a');
    rr(g, 525, 738, 92, 12, 4, '#8a78c8');
    poly(g, [[533, 742], [607, 742], [560, 1080], [330, 1080]], rgba('#ffd88a', 0.16));
    house(g, 860, 960, 160, 190, shade('mud', p, 0.5), { roof: 'dome', win: 1 });
  });
  if (go > 0) group(c, { a: clamp(go * 2 - 1) }, (g) => {
    room(g, t, { M: shade('mud', pmix('night', 'dawn', day), 0.35), y: 900, floor: ['#8a4a78', '#2a1444'], dark: 0.3 - day * 0.25, win: [660, 560, 150, 240, null, (q) => { q.save(); q.beginPath(); archPath(q, 660, 560, 150, 240); q.clip(); sky(q, pmix('night', 'dawn', day).sky, 280, 600); stars(q, t, { n: 60, a: 1 - day, y0: 280, y1: 560 }); q.restore(); }] });
    shaft(g, 660, 440, 120, 420, 1060, 420, '#ffd9b0', day * 0.5);
    // a plain mat, and a shelf of written leaves
    poly(g, [[300, 1010], [620, 1010], [690, 1100], [230, 1100]], '#2f9a90');
    poly(g, [[322, 1018], [600, 1018], [656, 1090], [264, 1090]], '#5fd0b8');
    poly(g, [[350, 1026], [570, 1026], [612, 1080], [308, 1080]], '#2f9a90');
    rr(g, 90, 600, 250, 16, 5, '#c97a5a');
    for (let i = 0; i < 6; i++) rr(g, 110 + i * 36, 600 - 84 + (i % 3) * 14, 26, 84 - (i % 3) * 14, 5, ['#ffd98a', '#e8707a', '#4fb0b8', '#b88ae8'][i % 4]);
    const wob = 1 - gust * (0.35 + 0.35 * Math.sin(t * 11));
    lamp(g, 215, 900, 1.5, t, wob);
    lamp(g, 760, 905, 1, t + 3, 1 - gust * (0.4 + 0.4 * Math.sin(t * 9 + 2)));
    glow(g, 440, 900, 520, '#ffcf8a', 0.3 * wob);
    wind(g, t, { a: gust * 0.6, n: 6, y0: 500, y1: 900, col: '#ffe6c0', v: 700 });
  });
}

// A market square through the seasons: the word goes out, and a ring of lamps slowly grows
function call(c, { t, k }) {
  const yr = k(2, 0, 4, E.lin) + k(3, 0, 4, E.lin) + k(4, 0, 4, E.lin);
  const ringK = k(1, 0.4, 3) * 0.2 + k(4, 0.4, 7, E.soft) * 0.8;
  const p = pmany([['day', 0], ['gold', 1], ['ash', 2], ['dusk', 3]], yr);
  back(c, t, p, { seed: 12, y: 640, peaks: 0.8, sun: [mix(200, 700, yr / 3), 320 + 80 * (yr / 3), 50, 1 - yr / 5] });
  town(c, { y: 700, style: 'village', seed: 33, s: 0.85, p, lit: clamp(yr - 2) });
  town(c, { y: 770, style: 'village', seed: 37, s: 1, p, lit: clamp(yr - 2), key: 'b' });
  band(c, 764, V.bot + 20, vg(c, 764, 1240, [p.near[0], p.near[1]]));
  [[90, 860, 1, '#ff7a6b'], [270, 830, 0.8, '#4fb8c8'], [650, 830, 0.8, '#ffb03a'], [830, 866, 1, '#b87ae0']].forEach(([x, y, s, col]) => stall(c, x, y, s, [cmix(col, p.near[0], 0.25), '#fff0d8'], t));
  // the paved round of the square
  for (let i = 4; i >= 0; i--) oval(c, 450, 960, 110 + i * 62, (110 + i * 62) * 0.24, i % 2 ? rgba(p.rim, 0.24) : rgba(p.near[1], 0.4));
  const speak = k(0, 0.6, 2);
  for (let i = 0; i < 4; i++) { const q = (t * 0.22 + i / 4) % 1; ring(c, 450, 950, 60 + q * 480, 9 * (1 - q) + 1, '#fff2c4', speak * (1 - q) * 0.7, 0.24); }
  for (let i = 0; i < 3; i++) rr(c, 390 + i * 14, 950 - i * 16, 120 - i * 28, 18, 6, cmix('#ffe6c8', p.near[1], 0.25 + i * 0.05));
  for (let i = 0; i < 16; i++) {
    const q = E.back(clamp(ringK * 17 - ((i * 7) % 16)));
    if (q <= 0) continue;
    const a = (i / 16) * TAU + 0.2;
    lamp(c, 450 + Math.cos(a) * 270, 972 + Math.sin(a) * 68, 0.5 * q, t + i, 1);
  }
  const snow = clamp(1 - Math.abs(yr - 2) * 1.6);
  for (let i = 0; i < 46 * snow; i++) disc(c, V.l + rnd(i) * (V.r - V.l), 200 + ((rnd(i + 0.4) * 800 + t * 90) % 800), 5, '#ffffff');
  const lf = clamp(1 - Math.abs(yr - 1) * 1.2);
  for (let i = 0; i < 18 * lf; i++) leaf(c, V.l + ((rnd(i) * 900 + t * 80) % (V.r - V.l)), 500 + rnd(i + 2) * 380 + Math.sin(t * 2 + i) * 30, 0.6, ['#ffb36b', '#e0708a'][i % 2], t * 2 + i);
}

// A high summit above the clouds at daybreak
function raised(c, { t, k }) {
  const day = k(0, 0, 6) * 0.3 + k(1, 0, 5) * 0.25 + k(2, 0, 5) * 0.25 + k(3, 0, 6) * 0.2;
  const climb = k(4, 0, 7, E.io);
  const p = pmany([['night', 0], ['dawn', 0.5], ['heaven', 1]], day);
  sky(c, p.sky, V.top, 1100);
  stars(c, t, { n: 130, seed: 24, a: 1 - day * 0.6, y1: 900, dy: climb * 160 });
  domes(c, 450, 1180, 560, 120, 6, (i) => k(3, i * 0.2, 2, E.out) * 0.6 + 0.4 * k(4, i * 0.1, 2), HEAVENS.slice(1), t, { a: 0.3 });
  cloudSea(c, t, 860 + climb * 190, [p.cloud[0], p.cloud[1], p.cloud[2], p.mid[1]], 2);
  const q = K(p);
  peak(c, 120, 1010 + climb * 260, 420, 300, q);
  peak(c, 800, 1010 + climb * 280, 380, 260, q);
  peak(c, 450, 1130 + climb * 330, 760, 640, q);
  cloudSea(c, t * 1.4, 1010 + climb * 240, [p.cloud[0], p.cloud[1], p.cloud[2], p.near[1]], 3);
  motes(c, t, { n: 34, a: 0.4 + day * 0.6, y0: 200, y1: 1000, up: 40 });
}

// Five lamps in five doorways
const FIVE = [[110, 0.92], [280, 1.02], [450, 1.1], [620, 1.02], [790, 0.92]];
function righteous(c, { t, k }) {
  const eve = k(0, 0, 5) * 0.3 + k(3, 0, 4) * 0.5 + k(4, 0, 3) * 0.2;
  const p = pmany([['green', 0], ['gold', 0.4], ['night', 1]], eve);
  back(c, t, p, { seed: 25, y: 700, peaks: 0.9, sun: eve < 0.7 ? [690, 330 + eve * 420, 52, 1 - eve] : null, moonAt: eve > 0.6 ? [700, 250, 44, 0.8, (eve - 0.6) * 2.5] : null });
  front(c, t, p, { y: 860, amp: 16, seed: 9 });
  for (let i = 0; i < 6; i++) tree(c, i % 2 ? 'cyp' : 'round', 25 + i * 170, 850 + (i % 2) * 6, 0.5, p.leaf, t);
  FIVE.forEach(([x, s], i) => {
    const on = clamp(k(i < 1 ? 0 : i < 3 ? 1 : i < 4 ? 2 : 3, 0.4 + (i % 2) * 0.8, 1.2)) * (1 - k(4, 0.6 + i * 0.9, 1.4));
    house(c, x, 950, 146 * s, 150 * s, shade(['mud', 'sand', 'lime', 'sand', 'mud'][i], p, 0.4), { roof: ['flat', 'dome', 'flat', 'dome', 'flat'][i], door: 0, win: 0 });
    glow(c, x, 890, 150 * s, '#ffc56b', 0.75 * on);
    arch(c, x, 951, 62 * s, 96 * s, cmix('#3a1a50', '#ffdf96', on));
    lamp(c, x - 4, 1000, 0.62 * s, t + i, on);
  });
  bloom(c, t, () => 1000, { n: 14, seed: 3, d: 60, s: 0.4 });
  // the light they left is grieved for: petals over the steps
  const g = k(4, 2, 4);
  for (let i = 0; i < 20; i++) { const q = (t * 0.1 + rnd(i)) % 1; leaf(c, V.l + rnd(i + 0.4) * (V.r - V.l), 400 + q * 620, 0.45, ['#ffffff', '#ffc8d8'][i % 2], t + i, g * Math.sin(q * Math.PI)); }
}

// Five standing stones set up to remember, then bowed to
function statues(c, { t, k }) {
  const up = (i) => k(0, 0.5 + i * 0.7, 1.2, E.back);
  const age = k(1, 0, 4) * 0.35 + k(2, 0, 4) * 0.3 + k(3, 0, 4) * 0.35;
  const gild = k(3, 1, 4);
  const far = k(5, 0, 5, E.io);
  const p = pmany([['day', 0], ['gold', 0.4], ['ash', 0.75], ['dusk', 1]], age);
  back(c, t, p, { seed: 26, y: 640, peaks: 0.6, sun: [250 + age * 400, 340 + age * 90, 50, 1 - age * 0.5] });
  const z = 1 - far * 0.42;
  group(c, { x: mix(450, 640, far), y: mix(960, 930, far), s: z }, (g) => {
    g.translate(-450, -960);
    town(g, { x0: -500, x1: 1500, y: 780, style: age > 0.5 ? 'town' : 'village', seed: 41, s: 0.9, p, lit: age > 0.8 ? 0.7 : 0 });
    rr(g, -900, 776, 2700, 900, 0, vg(g, 776, 1300, [p.near[0], p.near[1]]));
    for (let i = 0; i < 3; i++) rr(g, 30 - i * 26, 936 + i * 20, 840 + i * 52, 24, 4, cmix('#ffe6c8', p.near[1], 0.2 + i * 0.16));
    [[120, 230], [285, 270], [450, 310], [615, 270], [780, 230]].forEach(([x, h], i) => {
      const q = up(i);
      if (q <= 0) return;
      idol(g, x, 940, 96, h * q, cmix2(p, gild), { gild: gild > 0.5 });
      if (gild > 0) { brazier(g, x, 1012, 0.42 * gild, t + i, 1); for (let j = 0; j < 7; j++) disc(g, x - 42 + j * 14, 940 - h * 0.6 + Math.sin((j / 6) * Math.PI) * 24, 8 * gild, ['#ff7a8a', '#ffd257'][j % 2]); }
    });
  });
  // a bare hill apart from it all, with the first light on it
  if (far > 0) {
    c.beginPath();
    c.moveTo(V.l - 30, V.bot);
    c.lineTo(V.l - 30, mix(1300, 900, far));
    c.bezierCurveTo(60, mix(1300, 820, far), 240, mix(1300, 850, far), 460, mix(1400, 1110, far));
    c.bezierCurveTo(620, mix(1500, 1290, far), 760, 1420, 980, V.bot);
    c.fillStyle = vg(c, 830, 1200, ['#ffc58a', '#8a3f7a']);
    c.fill();
    tree(c, 'round', 130, mix(1330, 862, far), 0.7, LEAF.gold, t);
    glow(c, 130, 800, 260, '#ffe6a0', 0.5 * far);
  }
}
const cmix2 = (p, g) => shade(g > 0.5 ? 'sand' : 'grey', p, 0.3);

export default { 'shith-guidance': guidance, spreading, idris, call, raised, righteous, statues };
