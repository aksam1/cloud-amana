// Chapter 5: Thamud and Salih. Red rock, a sign, and three days.
import { band, clamp, clouds, cmix, disc, dk, dune, dust, E, glow, group, LEAF, lg, line, lt, mesa, mix, oval, peak, poly, rgba, rnd, rr, sky, sparkle, stars, TAU, tiles, tree, V, vg } from '../kit.js';
import { archPath, colonnade, facade, house, K, lantern, MAT, P, shade, steps, sunDisc } from '../things.js';
import { curve, tuft } from '../lands.js';
import { above, bars, fill, frame, inside, mount, panels, pArch, pattern, pDisc, pRough, ripples, shapeOf, strata } from '../views.js';

const RED = MAT.red;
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
    // nothing out there yet: only the way, and a star
    poly(g, [[436, 842], [464, 842], [560, 900], [340, 900]], rgba('#ffb08a', 0.35));
    sparkle(g, 450, 560, 30, '#fff0c0', 0.5 + 0.5 * look, t * 0.1);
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
// One house front, cut out of the living rock and filling the picture.
function hijr(c, { t, k }) {
  const g = k(1, 0, 3.4);
  fill(c, '#e2603f');
  strata(c, [[60, '#ea6d47', 22, 2], [250, '#dc5a3e', 26, 4], [470, '#f07b50', 20, 6], [720, '#d9553c', 26, 8], [960, '#e86a46', 22, 9], [1160, '#c9473a', 20, 3]]);
  const h = (y0, y1) => mix(1080, y0, clamp(g * 1.4 - (y1 || 0)));
  const A = '#ffb27a';
  const D = '#8a2338';
  if (g > 0.01) {
    rr(c, 130, h(380), 640, 1080 - h(380), 4, D);
    rr(c, 150, h(400), 600, 1080 - h(400), 4, '#f08c5c');
    for (let i = 0; i < 4; i++) { const x = 190 + i * 160; rr(c, x, h(480, 0.2), 60, 1080 - h(480, 0.2), 4, A); rr(c, x + 36, h(480, 0.2), 24, 1080 - h(480, 0.2), 4, '#d9704f'); rr(c, x - 14, h(462, 0.2), 88, 26, 4, '#ffd0a0'); }
    const e = clamp(g * 2 - 1);
    if (e > 0) {
      for (let i = 0; i < 5; i++) { rr(c, 150 + i * 60, 380 - 42 * (i + 1) * e, 60, 42 * (i + 1) * e, 2, A); rr(c, 690 - i * 60, 380 - 42 * (i + 1) * e, 60, 42 * (i + 1) * e, 2, '#e88a5e'); }
      rr(c, 366, 660, 168, 420, 6, D);
      rr(c, 386, 690, 128, 390, 4, '#3a0f2a');
      poly(c, [[346, 660], [450, 580], [554, 660]], '#ffd0a0');
    }
  }
  const w = 1 - k(1, 3, 1);
  for (let i = 0; i < 16; i++) { const x = 160 + rnd(i) * 580; const y = 420 + rnd(i + 9) * 560; line(c, [[x, y], [x + 34, y + 26]], 6, rgba('#8a2338', 0.5 * (1 - g))); }
  dust(c, t, { a: 0.7 * w, n: 26, y0: 600, y1: 1080, col: '#ffd9a8' });
  strata(c, [[1080, '#f7a75a', 6, 4]]);
  const p = k(2, 0, 2, E.back);
  if (p > 0.01) for (let i = 0; i < 6; i++) house(c, V.l + 40 + ((V.r - V.l) * (i + 0.2)) / 6, 1190, 120 * p, (100 + (i % 3) * 30) * p, MAT.lime, { roof: i % 2 ? 'cren' : 'dome', seed: i });
}
// Fields sewn together like a quilt, with springs for buttons.
function plenty(c, { t, k }) {
  fill(c, '#0f6e5c');
  const X = [-560, -300, -40, 210, 470, 700, 960, 1240, 1500];
  const Y = [-190, 90, 330, 600, 830, 1100, 1360, 1620, 1850];
  const C = ['#9fd84a', '#5cc05a', '#ffd84a', '#2f9f62', '#c9e85a', '#f5a83a', '#7ad06a'];
  for (let j = 0; j < Y.length - 1; j++) for (let i = 0; i < X.length - 1; i++) {
    const e = k(0, 0.1 * ((i + j) % 6), 1, E.back);
    const [x0, x1, y0, y1] = [X[i] + 9, X[i + 1] - 9, Y[j] + 9, Y[j + 1] - 9];
    const q = Math.floor(rnd(i * 7 + j * 13) * 7);
    const jx = (rnd(i + j) - 0.5) * 40;
    const Q = [[x0 + jx * 0.4, y0], [x1, y0 + jx * 0.5], [x1 - jx * 0.4, y1], [x0, y1 - jx * 0.5]];
    c.save();
    c.beginPath(); Q.forEach((p, n) => c[n ? 'lineTo' : 'moveTo'](p[0], p[1])); c.closePath(); c.clip();
    c.fillStyle = C[q]; c.fillRect(x0 - 30, y0 - 30, x1 - x0 + 60, y1 - y0 + 60);
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const m = (i * 3 + j) % 5;
    if (m === 0) for (let r = 0; r < 8; r++) rr(c, x0 + 10 + r * 34, y0 - 10, 14, (y1 - y0 + 20) * e, 7, dk(C[q], 0.18));
    else if (m === 1) [[-62, -50], [54, -60], [-4, 14], [-70, 70], [66, 66]].forEach(([a, b], n) => above.palm(c, cx + a, cy + b, 52 * e, ['#0f7f5a', '#1da36a'], t));
    else if (m === 2) { shapeOf(c, pRough(cx, cy, 92 * e, 80 * e, i + j, 0.1), '#d8fbff'); shapeOf(c, pRough(cx, cy, 78 * e, 66 * e, i + j, 0.1), '#2fb4e8'); ripples(c, cx, cy, t + i, '#ffffff', { n: 2, r: 60, sq: 0.9, w: 4 }); }
    else if (m === 3) for (let r = 0; r < 7; r++) rr(c, x0 - 10, y0 + 8 + r * 36, (x1 - x0 + 20) * e, 14, 7, lt(C[q], 0.3));
    else [[-60, -56], [30, -50], [-20, 30], [66, 40], [-80, 76]].forEach(([a, b]) => above.tree(c, cx + a, cy + b, 32 * e, ['#1f8a55', '#3fb56a', '#c4ee7a']));
    c.restore();
  }
}
// The she-camel is known by her tracks: two great soft prints, close up, and the pasture she was given.
function camel(c, { t, k }) {
  const g = k(1, 0, 2.6);
  fill(c, '#f4a64e');
  pattern.waves(c, ['#f4a64e', '#efa045', '#f7b05c'], { h: 74, amp: 16, len: 190 });
  shapeOf(c, pRough(790, 260, mix(60, 430, g), mix(60, 520, g), 4, 0.13, 13), '#3f9e4c');
  shapeOf(c, pRough(800, 250, mix(40, 370, g), mix(40, 450, g), 4, 0.13, 13), '#63c153');
  for (let i = 0; i < 34; i++) { const a = rnd(i) * TAU; const r = Math.sqrt(rnd(i * 3)) * 350 * g; tuft(c, t, 800 + Math.cos(a) * r, 260 + Math.sin(a) * r * 1.15, 0.7 * g, i % 3 ? '#2f8a44' : '#b8e85a'); }
  const print = (x, y, s, r) => group(c, { x, y, s, r }, () => {
    for (const q of [-1, 1]) {
      shapeOf(c, pRough(q * 52, 10, 58, 104, 3 + q, 0.06, 12), 'rgba(122,40,50,.35)');
      shapeOf(c, pRough(q * 50, 0, 54, 98, 3 + q, 0.06, 12), '#b85a38');
      shapeOf(c, pRough(q * 48, 12, 38, 74, 3 + q, 0.06, 12), '#9a4434');
      poly(c, [[q * 34, -88], [q * 50, -124], [q * 66, -88]], '#9a4434');
    }
  });
  [[250, 980, 1.3, 0.5], [470, 730, 1.05, 0.55], [610, 480, 0.84, 0.5], [740, 280, 0.66, 0.45]].forEach(([x, y, s, r], i) => print(x, y, s * k(0, 0.3 + i * 0.6, 0.6, E.back), r));
}
// The well from above, shared like a clock face: one day hers, one day theirs.
function drink(c, { t, k }) {
  const day = Math.floor(t / 3.2) % 2;
  const f = clamp((t % 3.2) / 0.6);
  const her = day ? 1 - f : f;
  fill(c, '#fff0d0');
  poly(c, [[V.l - 30, V.top - 30], [V.r + 30, V.top - 30], [V.l - 30, V.bot + 30]], '#ffcf5a');
  const A = 0.35 + 0.65 * her;
  for (let i = 0; i < 9; i++) for (const q of [-1, 1]) oval(c, 60 + i * 44 + q * 13, 90 + i * 36 + (i % 2) * 44, 12, 23, rgba('#b85a38', A), -0.7);
  for (let i = 0; i < 6; i++) group(c, { a: 1.35 - A }, () => { const x = 840 - i * 60 - (i % 2) * 40; const y = 1050 - i * 6 - (i % 2) * 90; disc(c, x + 8, y + 12, 44, 'rgba(60,20,60,.2)'); disc(c, x, y, 44, i % 2 ? '#e2574c' : '#2f8aa8'); disc(c, x, y, 30, i % 2 ? '#a02f4c' : '#1c5f86'); disc(c, x, y, 21, '#7fe2f8'); });
  const n = 18;
  disc(c, 466, 580, 316, 'rgba(90,30,60,.2)');
  for (let i = 0; i < n; i++) { const a = (i / n) * TAU; group(c, { x: 450 + Math.cos(a) * 262, y: 560 + Math.sin(a) * 262, r: a }, () => { rr(c, -44, -42, 88, 84, 18, ['#a59ab8', '#c4b8d0', '#8f84a8'][i % 3]); rr(c, -40, -38, 60, 30, 12, 'rgba(255,255,255,.35)'); }); }
  disc(c, 450, 560, 222, '#1c5f86');
  disc(c, 450, 560, 206, '#2fb4e8');
  inside(c, pDisc(450, 560, 206), () => { poly(c, [[450 - 300, 560 + 300], [450 + 300, 560 - 300], [450 + 300, 560 + 300]], '#1f97d0'); });
  ripples(c, 450, 560, t, '#ffffff', { n: 4, r: 200, sq: 1, w: 6 });
  line(c, [[450 - 146, 560 + 146], [450 + 146, 560 - 146]], 9, '#fff0d0');
}
// The sleeping city as a black plan; nine sparks move through its lanes.
function nine(c, { t, k }) {
  fill(c, '#3d1030');
  const s = 150;
  for (let j = -2; j < 13; j++) for (let i = Math.floor(V.l / s) - 1; i * s < V.r + s; i++) {
    const w = 116 - rnd(i * 3 + j) * 20;
    rr(c, i * s + 14, j * 130 + 12, w, 100, 10, ['#150a20', '#1c0d2a', '#0f0718'][Math.abs(i + j * 2) % 3]);
    if (rnd(i * 7 + j * 5) > 0.7) rr(c, i * s + 40, j * 130 + 40, 24, 24, 4, '#4a2048');
  }
  const m = k(1, 0, 3.4);
  oval(c, 700, 860, 130, 88, '#0f2f5a');
  oval(c, 700, 860, 104, 66, '#1c5f9a');
  const g = k(0, 0, 2);
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * TAU + t * 0.15;
    let x = mix(450 + (rnd(i) - 0.5) * 900, 380 + Math.cos(a) * 140, g);
    let y = mix(400 + (rnd(i + 5) - 0.5) * 900, 380 + Math.sin(a) * 140, g);
    if (i === 8) x = 380 + Math.cos(a) * 140 * g;
    glow(c, x, y, 90, '#ff5a3c', 0.55);
    disc(c, x, y, 19, '#ff8a3c');
    disc(c, x, y, 9, '#ffe9a0');
  }
  // one more goes out alone
  if (m > 0) { const P = [mix(380, 640, m), mix(380, 800, m)]; line(c, [[380, 380], [380, mix(380, 800, clamp(m * 2))], [mix(380, 640, clamp(m * 2 - 1)), mix(380, 800, clamp(m * 2))]], 9, '#ff3b4a'); disc(c, m < 0.5 ? 380 : mix(380, 640, m * 2 - 1), m < 0.5 ? mix(380, 800, m * 2) : 800, 22, '#ff3b4a'); P; }
}
// Three days, one above another; each with less light than the last.
function three(c, { t, k }) {
  const H = [[V.top - 30, 330], [330, 690], [690, V.bot + 30]];
  const C = [['#ffd45a', '#f29b3a', '#c9622f'], ['#f2704a', '#c23f4a', '#8a2446'], ['#4a2a6a', '#2c1850', '#170c34']];
  panels(c, H.map(([a, b], i) => [[[V.l - 30, a], [V.r + 30, a - 0], [V.r + 30, b], [V.l - 30, b]], () => {
    const on = k(0, i * 0.8, 1.2);
    fill(c, cmix('#241140', C[i][0], on));
    const y = Math.min(b, a < 0 ? 330 : i === 2 ? 1060 : b);
    disc(c, 200 + i * 230, y - 150 + i * 30, 86, cmix('#241140', ['#fff3c0', '#ffc07a', '#8a6ab8'][i], on));
    // homes cut into a rock
    const X = 690 - i * 220; mount(c, X, y + 6, 440, 210, 'loaf', [cmix('#241140', C[i][1], on), cmix('#241140', dk(C[i][2], 0.12), on), cmix('#241140', C[i][2], on)]);
    for (const [dx, h] of [[-90, 66], [0, 96], [92, 60]]) { shapeOf(c, pArch(X + dx, y - 24, 50, h), '#1a0c30'); if (i < 2 && dx) shapeOf(c, pArch(X + dx, y - 24, 30, h - 18), cmix('#1a0c30', '#ffd873', on * (1 - i * 0.5))); }
    band(c, y - 26, b + 10, cmix('#241140', C[i][2], on));
    house(c, 180 + i * 60, y - 20, 130, 110, [MAT.red, MAT.red, MAT.dark][i], { roof: 'step', lit: i === 2 ? 0 : 1 - i * 0.5, seed: i });
    if (i === 2) { const s = k(2, 0, 3); steps(c, [[520, 1030], [650, 1000], [790, 940], [V.r + 40, 880]], s, { n: 20, s0: 1.4, s1: 0.8, col: '#ffe9b0', a: 0.95 }); }
  }]), '#fff0d8', 18);
}
// One cry. The rock breaks in every direction at once.
function blast(c, { t, k }) {
  const b = k(1, 0, 0.7, E.out);
  const s = Math.sin(t * 40) * 6 * (1 - k(1, 1, 1.6)) * (b > 0 ? 1 : 0);
  c.translate(s, -s);
  fill(c, cmix('#8a7a9a', '#1a1022', b));
  if (b < 1) { c.save(); c.globalAlpha *= 1 - b; pattern.bricks(c, '#94849f', { w: 300, h: 170, gap: 12, r: 26, cols: ['#94849f', '#82728f', '#9c8ca8'], seed: 17 }); c.restore(); }
  const star = (r, n, o, col) => { const P = []; for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * TAU + o; const q = i % 2 ? r * (0.5 + 0.12 * rnd(i)) : r * (0.8 + 0.5 * rnd(i * 3)); P.push([450 + Math.cos(a) * q, 520 + Math.sin(a) * q * 1.15]); } poly(c, P, col); };
  star(900 * b, 13, 0.1, '#c22f3c');
  star(660 * b, 12, 0.3, '#ff7a3c');
  star(430 * b, 11, 0.5, '#ffd84a');
  star(220 * b, 9, 0.2, '#ffffff');
  for (let i = 0; i < 30; i++) {
    const a = (i / 30) * TAU + rnd(i) * 0.2;
    const r = mix(40, 420 + rnd(i * 5) * 420, b) + t * 3 * b;
    group(c, { x: 450 + Math.cos(a) * r, y: 520 + Math.sin(a) * r * 1.15, r: a + t * 0.1, a: b * 3 }, () => { const q = 30 + rnd(i * 7) * 46; poly(c, [[-q, -q * 0.5], [q * 0.3, -q * 0.8], [q, 0], [q * 0.2, q * 0.7], [-q * 0.8, q * 0.5]], ['#d9785a', '#b0503f', '#f0a07a'][i % 3]); poly(c, [[q * 0.3, -q * 0.8], [q, 0], [q * 0.2, q * 0.7]], '#6a2a3a'); });
  }
  const q = k(2, 0, 2.4);
  if (q > 0) { for (let i = 0; i < 8; i++) bars(c, V.l + rnd(i) * (V.r - V.l), 900 + i * 60, 1.2, i % 2 ? '#7a6a86' : '#5f5070', q);
    dust(c, t, { a: q, n: 40, y0: 200, y1: 1100, col: '#ffd9a8' }); }
}
// From inside one of the empty rooms: bright sand, and steps that go away.
function farewell(c, { t, k }) {
  fill(c, ['#8fe0ec', '#fff2c8']);
  disc(c, 560, 360, 60, '#fffbe0');
  dune(c, { y: 640, amp: 40, seed: 3, lit: '#ffe0a0', dark: '#f0b46a', rim: '#fff6dc', h: 500 });
  dune(c, { y: 760, amp: 40, seed: 8, lit: '#ffd084', dark: '#e59a58', rim: '#fff0c8', h: 500 });
  steps(c, curve([[430, 1010], [480, 880], [400, 780], [470, 690], [560, 640]], 10), k(0, 0, 3.4), { n: 26, s0: 1.7, s1: 0.4, col: '#a0503a', a: 0.85 });
  frame(c, (g) => { g.moveTo(230, 1010); g.lineTo(265, 230); g.lineTo(635, 230); g.lineTo(670, 1010); g.closePath(); }, ['#3a1530', '#5a2238'], { rim: '#b8583f', w: 22, shade: 0.2 });
  poly(c, [[230, 1010], [670, 1010], [900, V.bot + 20], [60, V.bot + 20]], '#ffb86a');
  poly(c, [[230, 1010], [60, V.bot + 20], [V.l - 20, V.bot + 20], [V.l - 20, 1200]], '#4a1b34');
  for (let i = 0; i < 24; i++) { const x = V.l + rnd(i) * (V.r - V.l); const y = V.top + rnd(i * 3) * 1250; if (x > 190 && x < 710 && y > 180) continue; line(c, [[x, y], [x + 40, y + 34]], 7, 'rgba(255,150,110,.16)'); }
  const w = k(2, 0, 2.4);
  if (w > 0) dust(c, t, { a: w * 0.6, n: 20, y0: 300, y1: 1000 });
}
export default {
  hijr,
  plenty,
  salih,
  doubt,
  camel,
  drink,
  nine,
  three,
  blast,
  farewell,
};
