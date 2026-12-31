// Chapter 3: Nuh. The call, the ship, the water and the washed earth.
// Nine hundred and fifty years, told as the rings of one great tree
import { band, clamp, clouds, disc, dk, E, FIRE, flame, glow, group, LEAF, leaf, line, lt, mix, motes, oval, peak, poly, rain, rgba, ring, rnd, rr, sky, stars, TAU, tree, V, vg, water } from '../kit.js';
import { ark, banner, house, MAT, moon, P, pmany, steps, sunDisc } from '../things.js';
import { curve } from '../lands.js';
import { above, bars, fill, frame, inside, mount, pattern, pDome, pRect, ripples, shapeOf, strata, swirl } from '../views.js';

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
// The square of the statues from high above in low sun: five long shadows, and one line of steps coming in.
function nuhCall(c, { t, k }) {
  fill(c, '#ffe08a');
  pattern.checks(c, '#ffdf85', '#ffd56a', 150);
  const sh = k(0, 0, 2.4);
  const S = [[180, 250], [430, 330], [690, 230], [280, 560], [620, 580]];
  S.forEach(([x, y]) => poly(c, [[x - 44, y + 30], [x + 44, y - 30], [x + 44 + 330 * sh, y + 330 * sh], [x - 44 + 330 * sh, y + 400 * sh]], '#a06ad0'));
  S.forEach(([x, y], i) => {
    disc(c, x, y, 78, '#e0a05a');
    disc(c, x, y, 62, '#8a93b8');
    disc(c, x - 6, y - 8, 46, '#b4bcd8');
    disc(c, x - 12, y - 14, 22, '#dfe4f4');
    for (let j = 0; j < 3; j++) disc(c, x - 90 + j * 26, y + 96, 9, i % 2 ? '#ff6f61' : '#38b48b');
  });
  steps(c, curve([[80, V.bot - 200], [170, 1150], [330, 960], [450, 800], [450, 470]], 10), k(1, 0, 3.4), { n: 30, s0: 2, s1: 1.7, col: '#5b2a86', a: 0.95 });
  ripples(c, 450, 460, t, '#ffffff', { n: 3, r: 420 * k(2, 0, 2), sq: 1, w: 10, a: 0.9 * k(2) });
}
// Shutters on every wall, half of them in daylight, half at night. One by one they close.
function openly(c, { t, k }) {
  fill(c, '#7fdcf5');
  poly(c, [[V.r + 30, V.top - 30], [V.r + 30, V.bot + 30], [V.l - 30, V.bot + 30], [V.l - 30, 1300], [V.r + 30, 60]], '#25357f');
  disc(c, 140, 120, 66, '#ffd23f');
  moon(c, 800, 1010, 46, 0.4, 1);
  const shut = k(6, 0, 3);
  let n = 0;
  for (let r = 0; r < 5; r++) for (let q = -2; q < 5; q++) {
    const x = 165 + q * 285;
    const y = 260 + r * 215;
    if (x < V.l - 150 || x > V.r + 150) continue;
    const dark = y - 60 > 1300 - ((x - V.l + 30) / (V.r - V.l + 60)) * 1240;
    n = Math.round(rnd(r * 7 + q + 9) * 9);
    const e = 1 - E.io(clamp(shut * 2 - n * 0.1));
    const body = dark ? '#33479c' : '#ffffff';
    rr(c, x - 116, y - 96, 232, 176, 18, body);
    rr(c, x - 60, y - 74, 120, 132, 10, dark ? '#ffc94a' : '#ffb27a');
    const col = [['#ff6f61', '#d94b52'], ['#2fbf9a', '#1a937c'], ['#ffb13d', '#e08a24']][Math.abs(r + q) % 3];
    for (const s of [-1, 1]) {
      const w = 62;
      const x0 = mix(x + s * 30, x + s * 86, e);
      rr(c, x0 - (w / 2) * mix(1, 0.62, e), y - 78, w * mix(1, 0.62, e), 140, 6, dark ? dk(col[0], 0.35) : col[0]);
      for (let j = 0; j < 5; j++) rr(c, x0 - 20 * mix(1, 0.62, e), y - 64 + j * 26, 40 * mix(1, 0.62, e), 10, 5, dark ? dk(col[1], 0.4) : col[1]);
    }
  }
  const w = k(1, 0, 2);
  line(c, curve([[V.l, 1240], [260, 1000], [430, 860], [640, 640], [V.r, 380]], 12), 14, rgba('#fff3c8', 0.9 * w));
}
// The chiefs' wall, crimson and enormous; at its foot, small warm houses.
function chiefs(c, { t, k }) {
  fill(c, '#fbe3c0');
  disc(c, 170, 330, 120, '#ffc46a');
  const st = 6;
  for (let i = 0; i < st; i++) {
    const x = 330 + i * 0 + (st - 1 - i) * 92;
    const y = V.top - 20 + i * 0;
    c.fillStyle = ['#8f1838', '#a51f3f', '#ba2847', '#cf3550', '#e0485a', '#ee6068'][i];
    c.fillRect(x - 0, 120 + (st - 1 - i) * -0 + i * 150, V.r - x + 30, V.bot);
    c.fillStyle = 'rgba(255,240,200,.55)';
    c.fillRect(x, 120 + i * 150, V.r - x + 30, 12);
  }
  // cushions and cups along the heights
  for (let i = 0; i < 3; i++) {
    const x = 812 - i * 92 + 10;
    const y = 120 + i * 150;
    const e = k(0, 0.4 + i * 0.3, 0.8, E.back);
    group(c, { x, y, s: e }, () => {
      rr(c, -20, -44, 96, 46, 22, ['#ffc94a', '#4ad0c0', '#a884f0'][i]);
      rr(c, -8, -70, 72, 34, 17, ['#f09a3a', '#2fa89c', '#7a5ad0'][i]);
    });
  }
  for (let i = 0; i < 4; i++) banner(c, 470 + i * 118, 440 + ((i * 97) % 200), 1.1, ['#ffc94a', '#fbe3c0'][i % 2], t);
  band(c, 1000, V.bot + 20, '#7a2f3f');
  for (let i = 0; i < 4; i++) {
    const x = 20 + i * 104;
    house(c, x, 1010, 92, 66 + (i % 2) * 14, MAT.lime, { roof: 'dome', win: 1, lit: 0.4 + 0.6 * k(2, i * 0.2), seed: i });
    glow(c, x, 980, 90, '#ffd873', 0.5 * k(2, i * 0.2));
  }
}
// The ship as a drawing: white lines on blue.
function command(c, { t, k }) {
  fill(c, '#1f5fd8');
  for (let x = 450 - Math.ceil((450 - V.l) / 60) * 60; x < V.r; x += 60) line(c, [[x, V.top], [x, V.bot]], x % 300 === 150 ? 3 : 1.5, 'rgba(255,255,255,.2)');
  for (let y = V.top; y < V.bot; y += 60) line(c, [[V.l, y], [V.r, y]], 1.5, 'rgba(255,255,255,.2)');
  const g = k(1, 0, 4, E.lin);
  const part = (P, a, b, w = 7) => {
    const q = clamp((g - a) / (b - a));
    if (q <= 0) return;
    const m = Math.max(1, Math.floor((P.length - 1) * q));
    line(c, P.slice(0, m + 1), w, '#ffffff');
  };
  const hull = curve([[70, 470], [110, 640], [230, 750], [450, 780], [670, 750], [790, 640], [830, 470]], 12);
  part(hull, 0, 0.35, 11);
  part(curve([[70, 470], [450, 530], [830, 470]], 16), 0.15, 0.4, 9);
  for (let i = 1; i < 5; i++) part(curve([[70 + i * 12, 470 + i * 52], [450, 530 + i * 52], [830 - i * 12, 470 + i * 52]], 16), 0.25 + i * 0.05, 0.5 + i * 0.05, 4);
  for (let i = 0; i < 9; i++) part([[170 + i * 70, 500 + Math.sin(((i + 1) / 10) * Math.PI) * 20], [190 + i * 65, 690 + Math.sin(((i + 1) / 10) * Math.PI) * 80]], 0.4 + i * 0.03, 0.55 + i * 0.03, 4);
  part([[230, 500], [230, 350], [670, 350], [670, 500]], 0.6, 0.8, 8);
  part([[190, 350], [290, 270], [610, 270], [710, 350], [190, 350]], 0.7, 0.9, 8);
  for (let i = 0; i < 4; i++) part([[280 + i * 100, 450], [280 + i * 100, 395], [325 + i * 100, 395], [325 + i * 100, 450], [280 + i * 100, 450]], 0.8, 1, 5);
  const m = k(2, 0, 1.4);
  if (m > 0) {
    for (const [a, b] of [[[70, 860], [830, 860]], [[880, 270], [880, 780]]]) {
      line(c, [a, [mix(a[0], b[0], m), mix(a[1], b[1], m)]], 4, '#ffe27a');
      for (const q of [a, b]) disc(c, q[0], q[1], 9 * m, '#ffe27a');
    }
  }
  const z = k(0, 0, 2.4) * (1 - k(1, 0, 1.4));
  if (z > 0) for (let i = 1; i < 6; i++) { c.save(); c.setLineDash([26, 18]); c.lineDashOffset = t * 12 * (i % 2 ? 1 : -1); ring(c, 450, 530, i * 74 * z, 5, '#ffffff', 0.9 - i * 0.13); c.restore(); }
  if (g < 0.02) disc(c, 450, 530, 15, '#ffffff');
}
// Planks and nails, close up: the side of the ship laid board by board.
function building(c, { t, k }) {
  fill(c, '#5a2a3c');
  for (let i = -1; i < 7; i++) {
    line(c, curve([[90 + i * 150, V.top - 20], [60 + i * 150, 420], [110 + i * 150, 900], [200 + i * 150, V.bot]], 8), 46, '#7d3d46');
  }
  const n = 11;
  for (let j = 0; j < n; j++) {
    const y = 40 + j * 122;
    const e = j < 5 ? k(0, j * 0.35, 1) : j < 9 ? k(1, (j - 5) * 0.4, 1) : 0;
    const e2 = Math.max(e, j < 7 ? k(0, 2, 1) * (j < 7) : 0, k(3, (j - 9) * 0.5, 1));
    if (e2 <= 0.01) continue;
    const s = j % 2 ? 1 : -1;
    const dx = (1 - e2) * s * 1100;
    const col = ['#f0a24f', '#e58c42', '#f7b461', '#d97a3c'][j % 4];
    c.save();
    c.translate(dx, 0);
    const Q = curve([[V.l - 40, y + 30], [250, y - 8], [600, y + 4], [V.r + 40, y + 44]], 10);
    line(c, Q.map(([x, b]) => [x, b + 10]), 116, 'rgba(50,14,40,.45)', 1, 'butt');
    line(c, Q, 112, col, 1, 'butt');
    line(c, Q.map(([x, b]) => [x, b - 46]), 10, lt(col, 0.35), 1, 'butt');
    for (let q = 0; q < 3; q++) line(c, Q.map(([x, b]) => [x, b - 16 + q * 22 + Math.sin(x / 80 + q + j) * 5]), 3, dk(col, 0.22));
    for (let i = -1; i < 7; i++) {
      const x = 80 + i * 150 + j * 4;
      disc(c, x, y + 10 + 4 * Math.sin(x / 200), 13, '#5a2a3c');
      disc(c, x - 2, y + 7 + 4 * Math.sin(x / 200), 9, '#dfe6f0');
    }
    c.restore();
  }
}
// The oven: water where there should be fire.
function boarding(c, { t, k }) {
  const f = k(0, 0, 2.6);
  fill(c, '#c2412f');
  pattern.bricks(c, '#cc4d38', { w: 150, h: 74, gap: 8, cols: ['#cc4d38', '#d65a40', '#b93c2d'], seed: 8 });
  const lvl = mix(1250, 880, f);
  // the clay oven
  shapeOf(c, (g) => { g.moveTo(190, 900); g.bezierCurveTo(170, 560, 260, 330, 330, 300); g.lineTo(570, 300); g.bezierCurveTo(640, 330, 730, 560, 710, 900); g.closePath(); }, '#ffd29a');
  shapeOf(c, (g) => { g.moveTo(500, 300); g.lineTo(570, 300); g.bezierCurveTo(640, 330, 730, 560, 710, 900); g.lineTo(560, 900); g.bezierCurveTo(600, 640, 560, 400, 500, 300); }, '#e89a6a');
  oval(c, 450, 302, 124, 34, '#7a2432');
  shapeOf(c, pDome(450, 880, 190, 230), '#7a2432');
  // water pours over the rim and out of the mouth
  for (let i = 0; i < 7; i++) {
    const a = (i / 6 - 0.5) * 2;
    line(c, curve([[450 + a * 40, 300], [450 + a * 90, 220 - (1 - a * a) * 130 * f], [450 + a * 190, 330], [450 + a * 230, mix(330, 960, f)]], 10), 40 * f, i % 2 ? '#3fc4ee' : '#7fe2f8');
  }
  shapeOf(c, pDome(450, 890, 160, 190 * f + 1), '#3fc4ee');
  pattern.waves(c, ['#1f9fd8', '#1880c4', '#1469ac', '#0f5594'], { h: 80, amp: 16, y0: lvl, t: t * 2 });
  // two by two
  const p = k(2, 0, 3.4);
  for (let i = 0; i < 8; i++) {
    const e = E.back(clamp(p * 8 - i));
    if (e > 0) for (const s of [-1, 1]) oval(c, 60 + i * 112 + s * 0, 1062 + s * 20 - i * 3, 24 * e, 13 * e, '#fff3d0', -0.1);
  }
}
// The ship from straight above, a seed in the middle of the turning storm.
function deluge(c, { t, k }) {
  const g = k(2, 0, 3);
  fill(c, '#0c3158');
  swirl(c, 450, 540, 1400, 14, ['#0f4a7c', '#1666a0', '#0c3a66', '#2284bc'], 1.5, t * 0.09);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU + t * 0.16;
    const r = 230 + (i % 4) * 130;
    line(c, Array.from({ length: 9 }, (_, j) => [450 + Math.cos(a + j * 0.06) * (r + j * 5), 540 + Math.sin(a + j * 0.06) * (r + j * 5)]), 11, i % 2 ? '#d8f6ff' : '#7fd4f0', 0.9);
  }
  disc(c, 450, 540, 190, '#2284bc');
  disc(c, 450, 540, 160, '#1b75ae');
  const e = k(3, 0, 2);
  glow(c, 450, 540, 260, '#ffe2a0', 0.5 * e);
  group(c, { x: 450, y: 540, r: 0.4 + Math.sin(t * 0.7) * 0.08 }, () => {
    above.boat(c, 0, 0, 270, 130, 0, ['#8a3f3a', '#e08a48', '#b8623c']);
    rr(c, -34, -70, 68, 140, 8, '#8a2f4a');
    rr(c, -34, -70, 34, 140, 8, '#b8455a');
  });
  rain(c, t, { a: 0.4 + 0.6 * k(0), n: 90, y1: V.bot, col: '#e8f8ff', slant: 0.5 });
}
// The mountain cut open: the ship at rest on its top, and the water going down into the earth.
function recede(c, { t, k }) {
  const w = k(2, 0, 4);
  fill(c, ['#ffc6a0', '#ffe8c4']);
  bars(c, 160, 170, 0.9, '#fff6e6');
  bars(c, 740, 260, 0.8, '#ffd9bd');
  const lvl = mix(560, 940, w);
  band(c, lvl, V.bot + 20, '#38b8c8');
  for (let x = V.l; x < V.r; x += 90) oval(c, x + Math.sin(t) * 10, lvl + 12, 34, 6, '#a8f0ec');
  mount(c, 450, 1300, 1150, 860, 'loaf', ['#c97850', '#b0603f', '#e09a6a']);
  strata(c, [[1000, '#9a4a48', 10, 3], [1130, '#6f3048', 12, 5], [1290, '#48204a', 12, 6]]);
  // channels that drink the water
  for (const [x, s] of [[130, 1], [770, -1], [300, 1], [620, -1]]) {
    line(c, curve([[x, 990], [x + s * 40, 1080], [x + s * 6, 1170], [x + s * 60, 1300]], 10), 34, '#38b8c8', w);
    for (let i = 0; i < 4; i++) disc(c, x + s * 22, 1010 + ((t * 90 + i * 70) % 270), 8, rgba('#d8fffa', w));
  }
  ark(c, 450, 480, 0.62, { t });
}
// A lantern over black water, and the lantern again beneath it.
function plea(c, { t, k }) {
  const q = k(3, 0, 2.4);
  fill(c, '#0a1030');
  disc(c, 450, 330, 380, '#121b4c');
  disc(c, 450, 330, 270, '#1a2766');
  band(c, 640, V.bot + 20, '#060a22');
  const lamp1 = (a, y, s) => group(c, { x: 450, y, sx: 1, s: 1, a }, () => {
    c.scale(1, s);
    line(c, [[0, -700], [0, -190]], 8, '#6a5a9a');
    ring(c, 0, -190, 26, 9, '#e0a04a');
    poly(c, [[-70, -110], [0, -170], [70, -110]], '#e0a04a');
    rr(c, -62, -110, 124, 150, 14, '#ffcf6a');
    rr(c, -40, -92, 80, 114, 10, '#fff2c0');
    flame(c, 0, 10, 86, t, FIRE, { seed: 2 });
    rr(c, -76, 36, 152, 24, 10, '#b8743a');
    for (const x of [-52, 52]) line(c, [[x, -108], [x, 36]], 8, '#b8743a');
  });
  glow(c, 450, 420, 420, '#ffb84a', 0.45 + 0.1 * Math.sin(t * 1.4));
  lamp1(1, 440, 1);
  inside(c, (g) => g.rect(V.l - 20, 640, V.r - V.l + 40, 1200), () => {
    lamp1(0.5, 840, -1);
    for (let i = 0; i < 14; i++) rr(c, 450 - 210 + Math.sin(t * 1.2 + i) * 34 + (i % 3) * 30, 690 + i * 44, 240 + (i % 4) * 50, 12, 6, i % 2 ? '#060a22' : '#0d1436');
  });
  for (let i = 0; i < 6; i++) line(c, [[V.l, 660 + i * i * 14], [V.l + 180 + i * 40, 660 + i * i * 14]], 5, '#223070');
  for (let i = 0; i < 6; i++) line(c, [[V.r, 690 + i * i * 14], [V.r - 170 - i * 36, 690 + i * i * 14]], 5, '#223070');
  ripples(c, 450, 700, t, '#ffcf6a', { n: 4, r: 420, sq: 0.18, a: 0.3 + 0.6 * q, w: 6 });
}
// From inside the ship: the door stands open on a green land.
function descend(c, { t, k }) {
  const g = k(0, 0, 2);
  fill(c, ['#6fd8f0', '#d8f8e0']);
  bars(c, 330, 330, 0.7, '#ffffff');
  bars(c, 590, 420, 0.6, '#ffffff');
  mount(c, 560, 700, 420, 190, 'loaf', ['#6acb8a', '#49b07c', '#a4e4a0']);
  mount(c, 310, 700, 380, 140, 'loaf', ['#86d88a', '#5cbf80', '#c0f0a4']);
  band(c, 690, V.bot + 20, '#a4e06a');
  band(c, 800, V.bot + 20, '#8bd25a');
  [[250, 720, 'round', 0.7], [640, 730, 'cyp', 0.8], [330, 760, 'cyp', 0.7], [590, 790, 'round', 0.8]].forEach(([x, y, m, s]) => tree(c, m, x, y, s * g, LEAF.green, t));
  const p = k(3, 0, 3);
  for (let i = 0; i < 5; i++) {
    const a = (i - 2) * 0.42;
    steps(c, [[450, 960], [450 + Math.sin(a) * 150, 830], [450 + Math.sin(a) * 260, 720]], p, { n: 14, s0: 1.4, s1: 0.4, col: '#3f7a3a', a: 0.7 });
  }
  frame(c, pRect(190, 200, 520, 780, 26), '#6b2f3a', { rim: '#c9743f', w: 34 });
  for (let i = 0; i < 9; i++) for (const s of [0, 1]) {
    const x0 = s ? 728 : V.l - 20;
    rr(c, x0, V.top + 40 + i * 190, s ? V.r - 728 + 20 : 172 - V.l + 20, 12, 5, '#8a4146');
  }
  for (let i = 0; i < 4; i++) line(c, [[V.l, V.top + 40 + i * 60 - 20], [V.r, V.top + 40 + i * 60 - 20]], 8, '#8a4146');
  poly(c, [[190, 980], [710, 980], [900, V.bot + 20], [0, V.bot + 20]], '#d98a4a');
  for (let i = 1; i < 7; i++) line(c, [[190 + i * 74, 980], [i * 128, V.bot + 20]], 7, '#b0633c');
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
