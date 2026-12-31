// Chapter 6: Ibrahim. The idols, the fire, the valley and the House.
// A long way west
import { band, clamp, cmix, disc, dk, E, glow, group, LEAF, line, lt, mix, oval, poly, rgba, ring, rnd, rr, sparkle, stars, TAU, tree, V } from '../kit.js';
import { basket, idol, MAT, moon, P, steps, tent, town } from '../things.js';
import { chart, curve, grove, trail, tuft } from '../lands.js';
import { above, contours, drop, fill, frame, inside, leafShape, onRim, panels, paper, pattern, pDisc, pDome, pRough, rays, ribbon, ripples, shapeOf, strata } from '../views.js';

function journey(c, { t, k }) {
  const go = k(0, 0.6, 9, E.lin) * 0.2 + k(1, 0, 10, E.lin) * 0.45 + k(2, 0, 10, E.lin) * 0.35;
  const night = k(3, 0, 6, E.io);
  const Rt = curve([[770, 960], [700, 800], [620, 640], [470, 500], [300, 480], [210, 620], [170, 800]], 14);
  const j = Math.min(Rt.length - 1, Math.floor(go * (Rt.length - 1)));
  group(c, { x: 450, y: 620, s: 1.28, ox: 0 }, (g) => {
    g.translate(-450 - (Rt[j][0] - 450) * 0.3, -620 - (Rt[j][1] - 640) * 0.3);
    chart(g, t, { sea: ['#2a94c8', '#174f9a'], land: ['#ffe0a0', '#e8a878'], dunes: 1, seed: 7, shapes: [[[60, 200], [420, 160], [900, 220], [1200, 400], [1100, 760], [960, 1080], [700, 1120], [420, 1080], [180, 1120], [80, 940], [110, 720], [40, 500]]], hills: [[330, 330, 1.2], [420, 350, 1], [240, 350, 0.9], [560, 320, 0.9], [620, 860, 0.8], [520, 940, 0.9]] });
    // the land that was blessed, green at the end of the way
    shapeOf(g, pRough(190, 760, 150, 230, 6, 0.12), '#a8cc5a'); shapeOf(g, pRough(180, 780, 104, 170, 9, 0.12), '#7fb84a');
    for (const [x, y] of [[110, 660], [250, 640], [110, 760], [270, 780], [230, 900], [120, 900]]) tree(g, 'round', x, y, 0.22 * (0.4 + 0.6 * clamp(go * 1.6)), LEAF.green, t);
    town(g, { x0: 730, x1: 830, y: 990, style: 'town', seed: 4, s: 0.3 });
    trail(g, Rt, go, { w: 10, col: '#ffffff', end: '#ff7a5a' });
    [[620, 640], [440, 490], [215, 610]].forEach(([x, y], i) => { const q = E.back(clamp(go * 4 - [1.1, 2.1, 3.1][i])); if (q > 0) tent(g, x + 50, y + 20, 0.24 * q, {}); });
    if (go > 0.97) tent(g, 170, 830, 0.34, { col: ['#c2386a', '#7a2454', '#ffb0a0'], lit: night });
  });
  if (night > 0) { c.fillStyle = rgba('#120a48', 0.5 * night); c.fillRect(V.l - 10, V.top - 10, V.r - V.l + 20, V.bot - V.top + 20); stars(c, t, { n: 90, a: night, y1: 1100 }); }
}
// The carver's bench from above: hammer, chisel, chips, and a stone that is only half made.
function ur(c, { t, k }) {
  fill(c, '#a8b03a');
  for (let i = -3; i < 9; i++) { rr(c, i * 170 + 4, V.top - 20, 162, V.bot - V.top + 40, 0, i % 2 ? '#b4bc44' : '#9ea634'); line(c, curve([[i * 170 + 60, V.top], [i * 170 + 80, 400], [i * 170 + 50, 900], [i * 170 + 90, V.bot]], 8), 4, '#8c942a'); }
  const h = k(0, 0, 2);
  group(c, { x: 330, y: 560, r: -0.24 }, () => {
    rr(c, -110 + 22, -340 + 28, 240, 700, 40, 'rgba(40,40,10,.28)');
    rr(c, -120, -340, 240, 700, 40, '#d9dbe8');
    rr(c, 10, -340, 110, 700, 40, '#b2b6cc');
    rr(c, -120, -340, 240, mix(60, 330, h), 40, '#eef0f8');
    for (let i = 0; i < 3; i++) rr(c, -120, -200 + i * 80, 240 * clamp(h * 3 - i), 20, 4, '#9a9eb8');
    for (let i = 0; i < 9; i++) line(c, [[-90 + rnd(i) * 170, 60 + rnd(i + 4) * 250], [-70 + rnd(i) * 170, 80 + rnd(i + 4) * 250]], 6, '#8c90aa');
  });
  const tap = Math.abs(Math.sin(t * 2.2)) ** 6;
  group(c, { x: 610, y: 600, r: 0.7 }, () => { rr(c, -18, -190, 36, 260, 8, '#5a6080'); rr(c, 0, -190, 18, 260, 8, '#434866'); rr(c, -30, 40, 60, 190, 20, '#e2603f'); rr(c, 2, 40, 28, 190, 20, '#b8443a'); });
  group(c, { x: 760 - tap * 26, y: 860 - tap * 20, r: 0.62 - tap * 0.14 }, () => { rr(c, -22, -40, 44, 440, 20, '#8a4a34'); rr(c, 2, -40, 20, 440, 20, '#6a3428'); rr(c, -112, -120, 224, 110, 18, '#4a5070'); rr(c, -112, -120, 224, 40, 18, '#6a7194'); });
  for (let i = 0; i < 22; i++) { const x = 380 + rnd(i) * 480; const y = 160 + rnd(i * 3) * 900; const q = 9 + 14 * rnd(i * 5); poly(c, [[x - q, y], [x, y - q], [x + q, y + q * 0.3], [x - q * 0.2, y + q]], ['#eef0f8', '#c4c8dc'][i % 2]); }
}
// Three tall strips of sky: a star, a moon, a sun. Each one comes up; each one goes down.
function search(c, { t, k }) {
  const w = (V.r - V.l) / 3;
  const arc = (b, d) => { const u = k(b, d, 1.8); const s = k(b, d + 3.4, 2.4); return s > 0 ? mix(330, 1010, s) : mix(1300, 330, u); };
  const S = [['#0b1240', '#15205e', 0], ['#1c5a7a', '#2a7896', 1], ['#ffb02e', '#ffc95a', 2]];
  panels(c, S.map(([a, b, i]) => [[[V.l + i * w, V.top - 30], [V.l + (i + 1) * w, V.top - 30], [V.l + (i + 1) * w, V.bot + 30], [V.l + i * w, V.bot + 30]], () => {
    const x = V.l + (i + 0.5) * w;
    const y = arc(i, 0.2);
    fill(c, a);
    for (let r = 4; r > 0; r--) disc(c, x, y, r * 105, rgba(b, 0.45));
    if (i === 0) { stars(c, t, { n: 60, a: 0.5 }); sparkle(c, x, y, 92, '#ffffff', 1, t * 0.2); }
    if (i === 1) moon(c, x, y, 92, 1, 1);
    if (i === 2) { rays(c, x, y, 18, ['rgba(255,240,170,.35)', 'rgba(0,0,0,0)'], t * 0.05, 900); disc(c, x, y, 118, '#fff3c0'); disc(c, x, y, 96, '#ffe27a'); }
    band(c, 1290, V.bot + 20, ['#1f2a78', '#0f4460', '#e2673a'][i]);
    shapeOf(c, pRough(x + [40, -60, 30][i], 1290, 420, 330, i + 2, 0.06), ['#1f2a78', '#0f4460', '#e2673a'][i]);
  }]), '#fff6e2', 14);
}
// A great shut door, nails and all.
function father(c, { t, k }) {
  const s = k(1, 0, 0.9, E.out);
  fill(c, '#ff8573');
  pattern.bricks(c, '#ff9280', { w: 200, h: 96, gap: 9, cols: ['#ff9280', '#f97c6c'], seed: 6, r: 12 });
  shapeOf(c, pDome(450, 1120, 660, 1010), '#ffd9b0');
  shapeOf(c, pDome(450, 1120, 560, 950), '#5a1b3c');
  inside(c, pDome(450, 1120, 560, 950), () => {
    glow(c, 450, 760, 330, '#ffc46a', 1 - s);
    for (const q of [-1, 1]) {
      const W = mix(120, 278, s);
      const x0 = q < 0 ? 170 : 730 - W;
      rr(c, x0, 120, W, 1010, 0, '#0f8f8a');
      for (let i = 0; i < 4; i++) rr(c, x0 + (i * W) / 4, 120, W / 4 - 5, 1010, 0, i % 2 ? '#12a29a' : '#0c7f7c');
      for (const y of [420, 700, 980]) { rr(c, x0, y - 24, W, 48, 6, '#0a4f5c'); for (let i = 0; i < 4; i++) disc(c, x0 + ((i + 0.5) * W) / 4, y, 13, '#ffd257'); }
    }
    for (const q of [-1, 1]) ring(c, 450 + q * 44 * s - (1 - s) * q * -170, 600, 34, 11, '#ffd257');
  });
  if (s > 0 && s < 1) for (let i = 0; i < 8; i++) line(c, [[450, 640], [450 + Math.cos(i) * 500 * s, 640 + Math.sin(i) * 500 * s]], 8, rgba('#fff', 1 - s));
  band(c, 1120, V.bot + 20, '#7a2446');
  // his greeting stays at the sill
  const g = k(2, 0, 1.6, E.back);
  if (g > 0) { for (const a of [-2.3, -1.57, -0.84]) leafShape(c, 450, 1140, 170 * g, 40 * g, a, '#b8f07a', '#4fae5a'); oval(c, 450, 1144, 90 * g, 18 * g, '#5a1b3c'); }
}
// Pieces flying from the middle; only the largest stands.
function broken(c, { t, k }) {
  const b = k(2, 0, 1.2, E.out);
  fill(c, '#ffd02e');
  rays(c, 450, 560, 22, ['#ffdb55', '#ffd02e'], 0.1);
  for (let i = 0; i < 34; i++) {
    const a = i * 2.4;
    const h = 70 + rnd(i) * 40;
    const r = mix(200 + (i % 3) * 60, 260 + rnd(i * 7) * 620, b);
    const x = 450 + Math.cos(a) * r;
    const y = 560 + Math.sin(a) * r * 1.2;
    const q = mix(34, 24 + rnd(i * 11) * 58, b);
    group(c, { x, y, r: a * b * 2 + t * 0.03 * b, a: b * 1.4 }, () => { poly(c, [[-q, -q * 0.6], [q * 0.2, -q], [q, -q * 0.1], [q * 0.4, q * 0.8], [-q * 0.7, q * 0.6]], ['#5f6a9a', '#7a86b8', '#4a5482'][i % 3]); poly(c, [[-q, -q * 0.6], [q * 0.2, -q], [q * 0.3, -q * 0.2]], '#b4bfe4'); });
    if (h < 0) return;
  }
  if (b < 0.9) [[150, 720], [270, 800], [640, 800], [760, 720], [200, 1000], [700, 1000]].forEach(([x, y], i) => group(c, { a: 1 - b * 1.2 }, () => idol(c, x, y, 100, 230, MAT.blue, { seed: i })));
  oval(c, 450, 930, 200, 40, 'rgba(120,60,20,.3)');
  poly(c, [[330, 900], [362, 330], [398, 330], [398, 280], [430, 280], [430, 230], [470, 230], [470, 280], [502, 280], [502, 330], [538, 330], [570, 900]], '#4a3a8a');
  poly(c, [[450, 900], [450, 230], [470, 230], [470, 280], [502, 280], [502, 330], [538, 330], [570, 900]], '#33276a');
  for (const y of [420, 600, 780]) poly(c, [[357 - (y - 420) * 0.056, y], [543 + (y - 420) * 0.056, y], [545 + (y - 420) * 0.056, y + 34], [355 - (y - 420) * 0.056, y + 34]], '#ffd257');
  rr(c, 290, 890, 320, 56, 4, '#2a1f58');
}
// They ask it. The answer is a very large nothing.
function ask(c, { t, k }) {
  const q = k(1, 0, 1.4, E.back);
  const n = k(2, 0, 2);
  fill(c, '#0d6b4a');
  pattern.zellige(c, ['#107552', '#0d6b4a', '#118059'], 170);
  // questions from every side
  for (let i = 0; i < 9; i++) { const e = k(0, i * 0.16, 0.8, E.back) * (1 - n * 0.55); const x = 60 + i * 98; const y = 1180 - Math.sin((i / 8) * Math.PI) * 40; group(c, { x, y, s: e }, () => { rr(c, -40, -34, 80, 58, 22, ['#ffb52e', '#ff7a5c', '#7fe0c0'][i % 3]); poly(c, [[-8, 20], [18, 20], [i < 4 ? 24 : -18, 48]], ['#ffb52e', '#ff7a5c', '#7fe0c0'][i % 3]); for (let j = 0; j < 3; j++) disc(c, -19 + j * 19, -5, 6, '#0d3a2c'); }); }
  // the stone they are asked to ask
  poly(c, [[372, 1050], [388, 820], [412, 820], [412, 790], [434, 790], [434, 762], [466, 762], [466, 790], [488, 790], [488, 820], [512, 820], [528, 1050]], '#0b2f26'); poly(c, [[450, 1050], [450, 762], [466, 762], [466, 790], [488, 790], [488, 820], [512, 820], [528, 1050]], '#071f1a'); for (const y of [870, 950]) rr(c, 388 - (y - 820) * 0.07, y, 124 + (y - 820) * 0.14, 17, 3, '#d9a23a'); rr(c, 340, 1040, 220, 34, 4, '#071f1a');
  if (q > 0) group(c, { x: 450, y: 730, s: q, r: Math.sin(t * 0.7) * 0.012 }, () => { c.translate(-450, -730); rr(c, 78, 86, 760, 560, 130, 'rgba(0,30,20,.35)'); rr(c, 64, 66, 772, 560, 130, '#ffffff'); poly(c, [[400, 600], [500, 600], [452, 726]], '#ffffff'); for (let i = 0; i < 3; i++) disc(c, 350 + i * 100, 346, 24 * (1 - n) * (0.8 + 0.2 * Math.sin(t * 3 - i)), '#c9d8d0'); });
}
// The fire from straight above: a ring of flame, and in its middle cool, still blue.
function fire(c, { t, k }) {
  const q = k(1, 0, 3);
  fill(c, '#5a1030');
  const X = 450;
  const Y = 540;
  const crown = (r, n, h, col, o) => { const P = []; for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * TAU + o; const R = i % 2 ? r : r + h * (0.7 + 0.5 * Math.sin(t * 3 + i * 2.1)); P.push([X + Math.cos(a) * R, Y + Math.sin(a) * R]); } poly(c, P, col); };
  crown(500, 26, 190, '#a31c3a', t * 0.03);
  crown(440, 24, 160, '#e23a3a', -t * 0.04);
  crown(380, 22, 130, '#ff7a2e', t * 0.05);
  crown(320, 20, 100, '#ffc23f', -t * 0.05);
  const r = mix(1, 320, q);
  disc(c, X, Y, 330, '#ffe98a');
  disc(c, X, Y, r, '#bff4ff');
  // cool and safe inside: frost on calm water
  inside(c, pDisc(X, Y, r), () => {
    rr(c, X - 340, Y - 340, 680, 340, 0, '#d8f8ff'); rr(c, X - 340, Y - 40, 680, 400, 0, '#7fdcf5');
    pattern.waves(c, ['#7fdcf5', '#5cc8ee'], { h: 60, amp: 14, len: 150 });
    rr(c, X - 340, Y - 340, 680, 300, 0, '#d8f8ff');
    for (let i = 0; i < 15; i++) { const x = X - 290 + (i % 5) * 146 + (Math.floor(i / 5) % 2) * 60; const y = Y - 280 + Math.floor(i / 5) * 200 + ((t * 26 + i * 40) % 90); group(c, { x, y, r: t * 0.2 + i, a: q }, () => { for (let j = 0; j < 6; j++) onRim(c, 0, 0, 0, (j / 6) * TAU, () => { rr(c, -4, -46, 8, 46, 4, '#3fb4e8'); line(c, [[-14, -42], [0, -28], [14, -42]], 6, '#3fb4e8'); }); }); }
  });
  for (let i = 0; i < 10; i++) line(c, [[X + Math.cos(i * 0.63) * 700, Y + Math.sin(i * 0.63) * 760], [X + Math.cos(i * 0.63 + 0.3) * 860, Y + Math.sin(i * 0.63 + 0.3) * 900]], 34, '#7a3a2a');
}
// One crown, very large and very near. Then the sun comes up beside it, where it always does.
function king(c, { t, k }) {
  const s = k(1, 0, 3.4);
  fill(c, cmix('#7a1235', '#e8503a', s));
  const sy = mix(1300, 420, s);
  if (s > 0.01) { rays(c, 860, sy, 26, ['rgba(255,220,110,.35)', 'rgba(255,220,110,0)'], t * 0.03); disc(c, 860, sy, 330, '#ffc23f'); disc(c, 860, sy, 280, '#ffe07a'); }
  const dim = s * 0.45;
  group(c, { x: 330, y: 700, r: -0.12, s: 1.1 }, () => {
    const g = (a) => cmix(a, '#6a2038', dim);
    shapeOf(c, (q) => { q.moveTo(-270, 90); q.lineTo(-310, -230); q.lineTo(-160, -60); q.lineTo(-90, -320); q.lineTo(20, -80); q.lineTo(120, -330); q.lineTo(180, -60); q.lineTo(310, -230); q.lineTo(270, 90); q.closePath(); }, g('#ffc23f'));
    shapeOf(c, (q) => { q.moveTo(20, -80); q.lineTo(120, -330); q.lineTo(180, -60); q.lineTo(310, -230); q.lineTo(270, 90); q.lineTo(40, 90); q.closePath(); }, g('#e8952a'));
    rr(c, -284, 60, 568, 96, 20, g('#ffd86a'));
    rr(c, 40, 60, 244, 96, 20, g('#f0a83a'));
    for (let i = 0; i < 5; i++) { disc(c, -210 + i * 105, 108, 30, g(['#e2334a', '#2fb5a8'][i % 2])); disc(c, -218 + i * 105, 98, 9, g('#ffffff')); }
    for (const [x, y] of [[-310, -236], [-90, -328], [120, -338], [310, -236]]) disc(c, x, y, 24, g('#fff0c0'));
  });
  shapeOf(c, (q) => { q.moveTo(V.l - 20, 900); q.bezierCurveTo(140, 820, 560, 830, 700, 930); q.bezierCurveTo(790, 1000, V.r, 1000, V.r + 20, 1010); q.lineTo(V.r + 20, V.bot + 20); q.lineTo(V.l - 20, V.bot + 20); }, '#4a0f3a');
  shapeOf(c, (q) => { q.moveTo(V.l - 20, 1010); q.bezierCurveTo(240, 930, 560, 960, V.r + 20, 1110); q.lineTo(V.r + 20, V.bot + 20); q.lineTo(V.l - 20, V.bot + 20); }, '#350a30');
}
// Four hills seen from above, one in each quarter; feathers of four colors come from all of them to the middle.
function birds(c, { t, k }) {
  // hilltops from above, running off every edge: how many there were is not told
  const C = [['#ff6f61', '#ff8f7a', '#ffb09a'], ['#2f9fe0', '#56b8f0', '#8ad4fa'], ['#ffb52e', '#ffc95a', '#ffe08a'], ['#7a5ad8', '#9a7cec', '#c0a8fa']];
  fill(c, '#23907c');
  const s = k(2, 0, 1.8);
  const r = k(2, 2.6, 2);
  const M = [450, 560];
  const H = [];
  for (let j = -1; j < 6; j++) for (let i = -5; i < 9; i++) { const x = 10 + i * 292 + (j % 2 ? 146 : 0) + (rnd(i * 7 + j) - 0.5) * 60; const y = 40 + j * 262 + (rnd(i + j * 9) - 0.5) * 60; if (x < V.l - 170 || x > V.r + 170 || Math.hypot(x - M[0], y - M[1]) < 150) continue; H.push([x, y, 120 + 34 * rnd(i * 3 + j * 5), i + j * 3 + 20]); }
  H.forEach(([x, y, R, q]) => { shapeOf(c, pRough(x + 16, y + 22, R, R * 0.92, q, 0.1), 'rgba(6,60,60,.3)'); contours(c, x, y, R, R * 0.92, ['#1b7a6c', '#2fa58a', '#5cc49c', '#a4e4b4'], q, 0.1); });
  const tuft = (x, y, R, o0, e) => C.forEach(([a], i) => { for (let j = 0; j < 4; j++) { const o = ((i + j * 4) / 16) * TAU + o0 + t * 0.12; const z = e * k(1, i * 0.3, 0.8, E.back); leafShape(c, x + Math.cos(o) * R * 0.35, y + Math.sin(o) * R * 0.35, R * z, R * 0.2 * z, o, '#ffffff', dk(a, 0.1)); leafShape(c, x + Math.cos(o) * R * 0.42, y + Math.sin(o) * R * 0.42, R * 0.78 * z, R * 0.13 * z, o, a, dk(a, 0.4)); } });
  const away = s * (1 - r);
  if (away > 0.02) H.forEach(([x, y, , q]) => tuft(mix(M[0], x, away), mix(M[1], y, away), 74, q, Math.min(1, away * 3)));
  if (away < 0.98) tuft(M[0], M[1], 190, 0, 1 - away);
  if (away < 0.98) disc(c, M[0], M[1], 24 * (1 - away), '#fff6e2');
}
// From inside the tent: striped cloth on both sides, and the night beyond the open flap.
function ismail(c, { t, k }) {
  fill(c, ['#0a1452', '#1d3a9a', '#3f7ad8']);
  stars(c, t, { n: 90, y1: 900 });
  moon(c, 540, 330, 56, 0.35, 1);
  shapeOf(c, pRough(450, 1160, 520, 300, 3, 0.05), '#122468');
  const m = k(2, 0, 2);
  if (m > 0) sparkle(c, 420, 520, 60 * m, '#fff6c0', 1, t * 0.2);
  frame(c, (g) => { g.moveTo(450, 90); g.bezierCurveTo(400, 480, 330, 800, 170, 1080); g.lineTo(730, 1080); g.bezierCurveTo(570, 800, 500, 480, 450, 90); g.closePath(); }, '#fff0d4', { shade: 0.6 });
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) {
    const a = 0.3 + i * 0.27;
    poly(c, [[450, V.top - 40], [450 + s * Math.tan(a) * 1500, V.bot + 60], [450 + s * Math.tan(a + 0.13) * 1500, V.bot + 60]], i % 2 ? '#2fa39a' : '#e2574c');
  }
  shapeOf(c, (g) => { g.moveTo(450, 90); g.bezierCurveTo(400, 480, 330, 800, 170, 1080); g.lineTo(120, 1080); g.bezierCurveTo(300, 780, 380, 440, 440, V.top); g.closePath(); }, '#ffd257');
  shapeOf(c, (g) => { g.moveTo(450, 90); g.bezierCurveTo(500, 480, 570, 800, 730, 1080); g.lineTo(780, 1080); g.bezierCurveTo(600, 780, 520, 440, 460, V.top); g.closePath(); }, '#ffd257');
  band(c, 1080, V.bot + 20, '#a8324a');
  for (let i = 0; i < 9; i++) rr(c, V.l + (i * (V.r - V.l)) / 9 + 10, 1110, (V.r - V.l) / 9 - 20, 30, 6, i % 2 ? '#ffd257' : '#c94a5a');
  // a small cradle by the opening
  const b = k(0, 0.6, 1.4, E.back);
  basket(c, 450, 1076, 1.3 * b, {});
}
// Bare mountains folded round a dry floor, one sheet of rock behind another; at the bottom of it, one small tree.
function valley(c, { t, k }) {
  const g = k(0, 0, 2.6);
  paper(c, ['#6e2f3a', '#94433f', '#b85f46', '#d6804f', '#eda463', '#f9c98a', '#ffe6b8'], { x: 450, y: 590, rx: 620, ry: 760, step: 0.79, seed: 12, amp: 0.2, n: 11, k: g });
  const e = k(1, 0, 1.2, E.back);
  steps(c, curve([[480, 660], [560, 760], [510, 880], [600, 980], [690, 1120]], 10), k(1, 0.6, 3.4), { n: 24, s0: 0.8, s1: 1.8, col: '#7a3a34', a: 0.8 });
  // under a large tree
  above.tree(c, 440, 520, 128 * (0.3 + 0.7 * g), ['#7a9a4a', '#a4bf5a', '#dbe88a'], t);
  if (e > 0) { group(c, { x: 500, y: 690, s: e }, () => { disc(c, 6, 8, 24, 'rgba(90,40,30,.3)'); disc(c, 0, 0, 24, '#8a4a34'); disc(c, -4, -4, 12, '#c98a5a'); for (let i = 0; i < 5; i++) oval(c, 52 + (i % 3) * 17, -6 + (i >> 1) * 15, 9, 6, '#7a2f2a', 0.5); }); }
}
// Two hills and seven crossings, down the picture like lacing; where they end, water.
function zamzam(c, { t, k }) {
  fill(c, '#fbeaa8');
  pattern.dots(c, '#f5df8f', 64, 6);
  const L = (q) => shapeOf(c, (g) => { const X = q < 0 ? V.l - 20 : V.r + 20; const e = q < 0 ? 180 : 720; g.moveTo(X, V.top - 20); for (let i = 0; i <= 18; i++) g.quadraticCurveTo(e + q * -46 * (i % 2 ? 1 : 0.1), V.top + i * 130 - 65, e + q * (i % 2 ? 26 : -10), V.top + i * 130); g.lineTo(X, V.bot + 20); }, q < 0 ? '#d9693f' : '#2f8f8a');
  L(-1); L(1);
  for (const q of [-1, 1]) for (let i = 0; i < 9; i++) line(c, [[q < 0 ? 40 : 790, 60 + i * 130], [q < 0 ? 120 : 860, 90 + i * 130]], 9, q < 0 ? '#ee8a58' : '#4fb0a4');
  steps(c, [[330, 1120], [150, 900], [90, 560], [110, 250]], k(0, 0.4, 3.6), { n: 20, s0: 1.7, s1: 1.2, col: '#fff3d0', a: 0.95 });
  for (let i = 0; i < 4; i++) ring(c, 110, 170, 60 + i * 46 + 6 * Math.sin(t + i), 5, '#fff3d0', k(0, 3, 1) * (0.8 - i * 0.18));
  const a = k(1, 0, 6, E.lin);
  const n = 7;
  for (let i = 0; i < n; i++) {
    const e = clamp(a * n - i);
    if (e <= 0) break;
    const y0 = 90 + i * 108;
    const s = i % 2 ? -1 : 1;
    const P = curve([[450 - s * 262, y0], [450 - s * 90, y0 + 66], [450 + s * 90, y0 + 66], [450 + s * 262, y0 + 108]], 12);
    trail(c, P, e, { col: '#7a2f5a', w: 16, gap: 34 });
    disc(c, 450 - s * 262, y0, 17, '#ffffff');
  }
  const w = k(2, 0, 2.4, E.back);
  if (w > 0) {
    shapeOf(c, pRough(450, 980, 250 * w, 120 * w, 5, 0.08), '#ffffff');
    shapeOf(c, pRough(450, 980, 226 * w, 104 * w, 5, 0.08), '#2fb4e8');
    ripples(c, 450, 980, t, '#ffffff', { n: 4, r: 210 * w, sq: 0.45, w: 6 });
    for (let i = 0; i < 7; i++) { const q = (t * 0.8 + i / 7) % 1; const x = (i - 3) * 34; drop(c, 450 + x * (1 + q), 970 - Math.sin(q * Math.PI) * 130, 13 * w, '#5fd0f4'); }
  }
}
// Sleep: cloud inside cloud inside cloud, and far within, the night.
function dream(c, { t, k }) {
  const d = 0.55 + 0.45 * k(1, 0, 3);
  const C = ['#cfc0f7', '#b8a4f2', '#9d86ea', '#7f68dc', '#5f4cc4', '#4334a0', '#2a2178'];
  fill(c, C[C.length - 1]);
  stars(c, t, { n: 70, y1: 1000 });
  moon(c, 450, 520, 74, 0.28, 1);
  for (let i = C.length - 2; i >= 0; i--) {
    const r = (190 + (C.length - 2 - i) * 74) * mix(1.4, 1, d);
    frame(c, pRough(450, 520, r * 0.92, r * 1.12, 2, 0, 24), C[i], { shade: 0.25 });
    const n = 9 + (C.length - i);
    for (let j = 0; j < n; j++) { const a = (j / n) * TAU + i * 0.35 + Math.sin(t * 0.25 + i) * 0.05; disc(c, 450 + Math.cos(a) * r * 1.04, 520 + Math.sin(a) * r * 1.26, r * 0.27 + 14, C[i]); }
  }
  const m = k(2, 0, 2.4);
  if (m > 0) { band(c, 1040, V.bot + 20, rgba('#ffb48a', m)); for (let i = 0; i < 12; i++) disc(c, V.l + ((i + 0.5) / 12) * (V.r - V.l), 1050, 64, rgba('#ffb48a', m)); for (let i = 0; i < 12; i++) disc(c, V.l + (i / 11) * (V.r - V.l), 1140, 70, rgba('#ff9a7a', m)); }
}
// The knife, laid down and not used, on clean white stone; light from above, blossom coming down.
function ransom(c, { t, k }) {
  const g = k(2, 0, 3.4, E.lin);
  const h = 0.35 + 0.65 * k(1, 0, 1.6);
  fill(c, '#c8f2e4');
  contours(c, 455, 680, 1500, 1500, ['#c8f2e4', '#b4ead8', '#c8f2e4', '#b4ead8', '#c8f2e4', '#b4ead8', '#c8f2e4', '#b4ead8', '#c8f2e4'], 6, 0.07);
  // the trial, a break right across the ground; then the call, and flowers all along it
  const Q = curve([[V.l - 40, 900], [90, 800], [250, 830], [330, 640], [500, 600], [560, 420], [720, 400], [800, 230], [V.r + 40, 170]], 14);
  const w = (i) => (22 + 26 * rnd(i * 3)) * h;
  const side = (d) => Q.map(([x, y], i) => [x + d * w(i) * 0.6 + (rnd(i * 5) - 0.5) * 18, y + d * w(i)]);
  poly(c, [...side(-1), ...side(1).reverse()].map(([x, y]) => [x + 6, y + 12]), '#8fd4bf');
  poly(c, [...side(-1), ...side(1).reverse()], '#0f5a52');
  Q.forEach(([x, y], i) => { if (i % 2) return; for (let j = 0; j < 2; j++) { const e = E.back(clamp(g * 3 - (i / Q.length) * 1.9 - j * 0.2)); if (e <= 0) continue; const R = (30 + 20 * rnd(i * 7 + j)) * e; const X = x + (rnd(i + j * 3) - 0.5) * 60; const Y = y + (rnd(i * 2 + j * 5) - 0.5) * 66; for (const s of [0.6, 3.5]) leafShape(c, X, Y, R * 1.7, R * 0.5, s + i, '#3fae86', '#1f7f66'); for (let q = 0; q < 6; q++) { const a = (q / 6) * TAU + i + Math.sin(t * 0.8 + i) * 0.06; disc(c, X + Math.cos(a) * R * 0.62, Y + Math.sin(a) * R * 0.62, R * 0.5, (i / 2 + j) % 3 ? '#ffffff' : '#ff9fb8'); } disc(c, X, Y, R * 0.36, '#ffc94a'); } });
  if (g > 0) for (let i = 0; i < 18; i++) { const q = (t * 0.07 + rnd(i)) % 1; oval(c, V.l + rnd(i * 3) * (V.r - V.l) + Math.sin(t + i) * 24, mix(V.top, 1100, q), 13, 8, rgba(i % 2 ? '#ff9fb8' : '#ffffff', g), t * 0.5 + i); }
}
// The spread for the guests, straight from above: a rug to the edges, one covered dish nobody touches.
function guests(c, { t, k }) {
  fill(c, '#a3182f');
  pattern.zellige(c, ['#b8263a', '#d9a23a', '#7a1028'], 160);
  rr(c, 60, 130, 780, 860, 30, '#1f3a6e');
  rr(c, 90, 160, 720, 800, 22, '#f6e2b8');
  rr(c, 116, 186, 668, 748, 16, '#c9303f');
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { poly(c, [[136 + i * 70, 560 + s * 350], [171 + i * 70, 560 + s * 316], [206 + i * 70, 560 + s * 350]], '#f6e2b8'); }
  const h = k(0, 0, 1.4, E.back);
  disc(c, 462, 578, 258 * h, 'rgba(70,0,30,.35)');
  disc(c, 450, 560, 258 * h, '#e8b04a');
  disc(c, 450, 560, 228 * h, '#ffd98a');
  disc(c, 450, 560, 176 * h, '#d98a3a');
  disc(c, 446, 554, 160 * h, '#ffc65a');
  for (let i = 0; i < 12; i++) line(c, [[450, 556], [450 + Math.cos((i / 12) * TAU) * 154 * h, 556 + Math.sin((i / 12) * TAU) * 154 * h]], 5, '#e0963f');
  disc(c, 450, 554, 34 * h, '#a3182f');
  disc(c, 444, 546, 16 * h, '#ff8a7a');
  [[190, 270], [710, 270], [190, 850], [710, 850]].forEach(([x, y], i) => { const e = k(0, 0.6 + i * 0.2, 0.8, E.back); disc(c, x + 6, y + 9, 52 * e, 'rgba(70,0,30,.35)'); disc(c, x, y, 52 * e, '#1f8a8a'); disc(c, x, y, 38 * e, '#125f6a'); });
  const n = k(2, 0, 1.6, E.back);
  if (n > 0) [[190, 270], [710, 270], [190, 850], [710, 850]].forEach(([x, y], i) => { for (let j = 0; j < 6; j++) leafShape(c, x, y, 78 * n, 24 * n, (j / 6) * TAU + i, '#ffffff', '#ff9fb8'); disc(c, x, y, 13 * n, '#ffd257'); });
}
// One road, top to bottom: green where it sets out, red where it is going.
function toward(c, { t, k }) {
  const d = k(1, 0, 3.4);
  fill(c, '#2a0f28');
  [['#4a1530', 40], ['#7a2236', 250], ['#b0443a', 450], ['#d98a4a', 640], ['#e0c45a', 800], ['#8fc65a', 960], ['#4fae5e', 1130], ['#2f9058', 1300]].forEach(([col, y], i) => strata(c, [[y, col, 26, i + 3]]));
  const Q = [[330, V.bot + 20], [430, 1240], [680, 1080], [560, 900], [240, 760], [300, 590], [600, 470], [560, 330], [440, 230]];
  ribbon(c, Q, 150, 24, '#fff3d8', 1);
  trail(c, curve(Q, 14), 0.25 + 0.75 * d, { col: '#e2574c', w: 13, gap: 44 });
  for (let i = 0; i < 9; i++) { const x = 190 + i * 66; const h = 90 + 70 * rnd(i * 3); rr(c, x, 230 - h, 56, h, 4, '#120616'); if (i % 2) rr(c, x + 18, 230 - h + 26, 18, 24, 3, '#ff5a3c'); if (i % 3 === 0) poly(c, [[x, 230 - h], [x + 28, 230 - h - 36], [x + 56, 230 - h]], '#120616'); }
  tent(c, 190, 1180, 0.9, { col: ['#fff0d4', '#e2574c', '#ffd257'] });
  grove(c, t, () => 1140, LEAF.green, [['round', 780, 0.8], ['cyp', 860, 0.8], ['round', 40, 0.7]]);
  const p = k(1, 1.4, 2);
  if (p > 0) for (let i = 0; i < 5; i++) line(c, [[V.l, 60 + i * 34], [V.r, 40 + i * 34]], 8, rgba('#ff5a3c', 0));
}
// The courses of the House, close enough to touch: grey stone on grey stone, and the one that was stood on.
function houseScene(c, { t, k }) {
  const g = k(1, 0, 4, E.lin);
  fill(c, ['#ffd98a', '#ffeec4']);
  disc(c, 720, 220, 110, '#fff6da');
  const n = 8;
  const laid = mix(2.2, n, g);
  for (let j = 0; j < n; j++) {
    const y = 960 - (j + 1) * 118;
    for (let i = 0; i < 5; i++) {
      const w = 186;
      const x = 150 + i * w - (j % 2) * 92;
      const e = clamp((laid - j) * 5 - i);
      if (e <= 0) continue;
      const yy = y - (1 - E.out(e)) * 200;
      const x0 = Math.max(x, 104);
      const col = ['#8d93a8', '#a0a6ba', '#7c8298', '#b0b6c8'][Math.floor(rnd(i + j * 7) * 4)];
      const W = Math.min(x + w, V.r + 40) - x0;
      rr(c, x0 + 4, yy + 4, W - 8, 110, 14, col);
      rr(c, x0 + 14, yy + 14, W - 40, 26, 12, lt(col, 0.28));
      rr(c, x0 + 14, yy + 88, W - 28, 16, 8, dk(col, 0.2));
    }
  }
  if (V.r > 1000) for (let j = 0; j < n; j++) for (let i = 5; i * 186 + 150 < V.r + 200; i++) if (laid > j + 0.8) rr(c, 154 + i * 186 - (j % 2) * 92, 960 - (j + 1) * 118 + 4, 178, 110, 14, ['#8d93a8', '#a0a6ba', '#7c8298', '#b0b6c8'][Math.floor(rnd(i + j * 7) * 4)]);
  band(c, 960, V.bot + 20, '#c98a5a');
  strata(c, [[1010, '#b0704a', 8, 3]]);
  const m = k(2, 0, 1.6, E.back);
  if (m > 0) group(c, { x: 210, y: 1070, s: m }, () => { oval(c, 6, 10, 130, 26, 'rgba(70,20,40,.3)'); shapeOf(c, pRough(0, -50, 118, 66, 4, 0.08), '#e0a03a'); shapeOf(c, pRough(0, -76, 108, 36, 4, 0.08), '#ffd06a'); });
}
// The House from straight above, and ring within ring of those who answered.
function pilgrimage(c, { t, k }) {
  const g = k(1, 0, 4, E.lin);
  const h = k(2, 0, 2);
  fill(c, '#f6f1e6');
  const X = 450;
  const Y = 540;
  [['#ece2cc', 640], ['#f6f1e6', 560], ['#ece2cc', 480], ['#f6f1e6', 400], ['#ece2cc', 320], ['#ffffff', 240]].forEach(([col, r]) => disc(c, X, Y, r * 1.25, col));
  for (let r = 0; r < 11; r++) {
    const R = 210 + r * 56;
    const n = Math.round((TAU * R) / 36);
    const e = clamp(g * 1.6 - r * 0.07 + 0.12);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU - t * (0.16 - r * 0.006) * (0.3 + 0.7 * h);
      if (rnd(i * 7 + r * 31) > e) continue;
      const q = 6 + 3 * rnd(i + r);
      disc(c, X + Math.cos(a) * R, Y + Math.sin(a) * R, q, ['#1fa08a', '#d9a23a', '#c94a4a', '#2f6fb8', '#5a3a6a'][Math.floor(rnd(i * 3 + r * 5) * 5)]);
    }
  }
  c.save();
  c.translate(X, Y);
  c.rotate(0.5);
  // the House that Ibrahim raised, from above: plain stone
  rr(c, -84, -72, 204, 194, 6, 'rgba(60,40,30,.28)');
  rr(c, -106, -98, 204, 188, 6, '#6c7288');
  for (let j = 0; j < 4; j++) for (let i = -1; i < 4; i++) { const x0 = Math.max(-102, -102 + i * 66 + (j % 2) * 33); const x1 = Math.min(94, -102 + (i + 1) * 66 + (j % 2) * 33); if (x1 - x0 < 8) continue; rr(c, x0 + 2, -94 + j * 46 + 2, x1 - x0 - 4, 42, 6, ['#8d93a8', '#a0a6ba', '#b0b6c8'][Math.floor(rnd(i * 3 + j * 7) * 3)]); }
  c.restore();
}
// One trunk with two great arms, trained flat against a cream wall: his two sons, and a house after each.
function friend(c, { t, k }) {
  fill(c, '#fff3cf');
  pattern.bricks(c, '#fbeabb', { w: 170, h: 90, gap: 8, r: 10 });
  const g = 0.25 + 0.75 * k(0, 0, 3.4);
  const B = '#7a4a34';
  line(c, [[450, V.bot], [450, 720]], 56, B);
  for (const s of [-1, 1]) for (let j = 0; j < 4; j++) {
    const y = 900 - j * 190;
    const w = 370 * clamp(g * 2 - j * 0.28);
    if (w <= 8) continue;
    line(c, [[450, 730], [450, y - 70]], 40 - j * 7, B);
    line(c, curve([[450, y + 50], [450 + s * 70, y - 10], [450 + s * w, y - 20 + Math.sin(t * 0.6 + j) * 4]], 12), 26 - j * 4, B);
    for (let i = 1; i < 8; i++) {
      const x = 450 + s * (w * i) / 7.4;
      if (Math.abs(x - 450) < 50) continue;
      const f = E.back(clamp(g * 3 - j * 0.4 - i * 0.12));
      leafShape(c, x, y - 18, 82 * f, 24 * f, -1.57 - s * 0.5 + 0.2 * Math.sin(i), i % 2 ? '#2f9f62' : '#57bd6a', '#1c7a4c');
      leafShape(c, x, y - 18, 82 * f, 24 * f, 1.57 - s * 0.6 + 0.2 * Math.sin(i), i % 2 ? '#57bd6a' : '#2f9f62', '#1c7a4c');
      if (i % 3 === 1) { disc(c, x + s * 14, y + 34, 25 * f, s < 0 ? '#f0803c' : '#ffc23f'); disc(c, x + s * 14 - 7, y + 27, 7 * f, '#fff6d8'); }
    }
  }
  // the one he prayed for, on Ismail's side
  const m = k(1, 0, 2, E.back);
  if (m > 0) { const [x, y] = [120, 300]; for (let j = 0; j < 8; j++) leafShape(c, x, y, 104 * m, 32 * m, (j / 8) * TAU + t * 0.03, '#ffffff', '#ffd98a'); disc(c, x, y, 26 * m, '#ffb52e'); }
}
export default {
  ur,
  search,
  father,
  broken,
  ask,
  fire,
  king,
  birds,
  journey,
  ismail,
  valley,
  zamzam,
  dream,
  ransom,
  guests,
  toward,
  house: houseScene,
  pilgrimage,
  friend,
};
