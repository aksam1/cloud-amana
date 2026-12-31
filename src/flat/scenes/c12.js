// Chapter 12: Musa and Pharaoh. The court, the festival, the signs, the sea.
import { band, clamp, cloud, clouds, cmix, disc, dk, dune, E, flame, glow, group, lg, line, mix, oval, poly, ring, rnd, rr, sky, sparkle, stars, TAU, V, vg, water } from '../kit.js';
import { banner, MAT, P, rock, staff, steps, sunDisc } from '../things.js';
import { curve, front } from '../lands.js';
import { above, bars, contours, fill, hall, inside, leafShape, panels, pArch, pattern, pRect, rays, ripples, shapeOf } from '../views.js';

const splitWalls = (c, t, k, { deep = ['#6fd8f0', '#2a86c8', '#14306f'], fall = 0 } = {}) => {
  for (const d of [-1, 1]) {
    c.save(); c.translate(450, 0); c.scale(d, 1);
    const g = 1 - k; const X = (y) => mix(0, mix(80, 330, (y - 620) / 640), k * (1 - fall));
    c.beginPath(); c.moveTo(V.r - 450 + 60, V.bot + 10);
    c.lineTo(X(1500), V.bot + 10); c.bezierCurveTo(X(1100) + 40, 1100, X(860), 900, X(700), 700);
    const top = 700 - 400 * k * (1 - fall * 0.7); c.bezierCurveTo(X(700) - 14, mix(690, top + 90, k), X(700) + 20, top, X(700) + 110, top);
    c.bezierCurveTo(X(700) + 280, top + 14, 420, mix(690, top + 60, k), V.r - 450 + 60, mix(690, top + 110, k)); c.closePath();
    c.fillStyle = lg(c, X(700), 0, 520, 0, [deep[0], deep[1], deep[2]]); c.fill(); c.save(); c.clip();
    for (let i = 0; i < 16; i++) { const x = X(900) + 20 + i * 36; const q = (t * 0.6 + rnd(i)) % 1; rr(c, x, top + 40 + q * 700, 5, 90, 3, 'rgba(255,255,255,.28)'); }
    for (let i = 0; i < 5; i++) { c.lineWidth = 5; c.strokeStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.moveTo(X(1500) + i * 46, V.bot); c.bezierCurveTo(X(1100) + 60 + i * 44, 1100, X(860) + 26 + i * 40, 900, X(700) + 34 + i * 36, top + 60 + i * 20); c.stroke(); }
    c.restore();
    c.lineWidth = 16; c.lineCap = 'round'; c.strokeStyle = '#f0fcff'; c.beginPath(); c.moveTo(X(700) - 2, mix(700, top + 130, k)); c.bezierCurveTo(X(700) - 6, mix(690, top + 40, k), X(700) + 30, top, X(700) + 110, top); c.bezierCurveTo(X(700) + 280, top + 14, 420, mix(690, top + 60, k), V.r - 450 + 60, mix(690, top + 110, k)); c.stroke();
    for (let i = 0; i < 7; i++) disc(c, X(700) + 20 + i * 40 + 8 * Math.sin(t * 2 + i), top - 6 + i * 6, (12 + 8 * rnd(i)) * k, 'rgba(255,255,255,.8)');
    c.restore();
    if (g > 1) return;
  }
};
// The sea splits
function sea(c, { t, k }) {
  const army = k(0, 1.4, 7, E.io);
  const sure = k(1, 0, 6, E.io);
  const open = k(2, 2.4, 6, E.io);
  const p = P.dawn;
  sky(c, p.sky, V.top, 700); stars(c, t, { a: 0.4, y1: 420 }); sunDisc(c, 450, 610 - k(0, 0, 9) * 30 - open * 60, 64, p.sun);
  clouds(c, t, p.cloud, { n: 4, y0: 150, y1: 320, s: 0.9 });
  dune(c, { y: 690, amp: 14, seed: 4, lit: p.far[0], dark: p.far[1], rim: p.rim });
  if (open < 0.02) water(c, t, 700, ['#ffd9c0', '#6fa8e0', '#2a3f98'], { wave: 6, h: 320, lines: 34, rim: '#fff' });
  else {
    // the dry floor between
    poly(c, [[330, 696], [570, 696], [1240, V.bot + 20], [-340, V.bot + 20]], vg(c, 700, 1240, ['#ffe6c0', '#e8a888', '#6a3a70']));
    for (let i = 0; i < 9; i++) { const y = 720 + i * i * 6; line(c, [[450 - 90 - i * 40, y], [450 + 90 + i * 40, y + 6]], 3 + i * 0.6, 'rgba(120,50,90,.22)'); }
    for (let i = 0; i < 12; i++) rock(c, 450 + (rnd(i) - 0.5) * (120 + i * 46), 760 + i * 34, 16 + i * 3, 12 + i * 2, MAT.mud, i);
    splitWalls(c, t, open);
  }
  // our shore, and dust rising behind us with spears in it
  const sh = 1 - open * 0.9;
  if (sh > 0.1) { group(c, { y: open * 260 }, (g) => { front(g, t, P.gold, { y: 960, amp: 10, seed: 5 }); if (army > 0) { for (let i = 0; i < 26; i++) banner(g, V.l + ((i + 0.5) * (V.r - V.l)) / 26, 1120 + (1 - army) * 160 + 5 * Math.sin(t * 5 + i), 120 + 30 * rnd(i), i % 4 ? null : '#c2284f', t); for (let i = 0; i < 9; i++) cloud(g, V.l + (i * (V.r - V.l)) / 8, 1130 + (1 - army) * 160, 1.1, '#ffd0b0', '#c8708a', '#fff0e0', i, 0.95); } }); }
  // the staff, planted at the edge
  const st = Math.max(sure, 0); if (st > 0) { glow(c, 450, 880, 240, '#fff2c0', 0.55 * st); staff(c, 450, 990, 280 * E.back(st), 0.02); }
}
// A hall made to make people feel small: black stone, gold bands, and a very long way to the seat.
function court(c, { t, k }) {
  const { L } = hall(c, 450, 470, [V.l - 260 < -300 ? V.l - 300 : -300, -420, V.r + 260 > 1200 ? V.r + 300 : 1200, 1240], 11, [['#1a1016', '#2a1a1c'], ['#241418', '#3a2022'], ['#1c1014', '#30191d'], ['#d9a23a', '#1a1016']], { d: 1, step: 0.42, end: '#e23a28' });
  for (let i = 9; i >= 0; i--) {
    const z = i * 0.46 + 0.1;
    for (const s of [-1, 1]) {
      const [x0, y0, p] = L(450 + s * 560, 1240, z);
      const [, y1] = L(450 + s * 560, -420, z);
      const w = 190 * p;
      rr(c, x0 - w / 2, y1, w, y0 - y1, 0, cmix('#b8322a', '#5a1420', i / 11));
      rr(c, x0 - w / 2 + (s > 0 ? 0 : w * 0.6), y1, w * 0.4, y0 - y1, 0, cmix('#e2553a', '#7a1f24', i / 11));
      for (let j = 0; j < 6; j++) rr(c, x0 - w * 0.54, mix(y1, y0, 0.12 + j * 0.15), w * 1.08, 30 * p, 0, j % 2 ? '#ffd257' : '#1f8f9a');
      rr(c, x0 - w * 0.66, y0 - 60 * p, w * 1.32, 60 * p, 0, '#ffd257');
    }
  }
  const g = k(1, 0, 2.4);
  group(c, { x: 450, y: 640, s: 0.9 + 0.5 * g }, () => { for (let i = 0; i < 4; i++) rr(c, -80 + i * 13, -i * 17, 160 - i * 26, 18, 2, i % 2 ? '#ffd257' : '#fff0c0'); rr(c, -34, -178, 68, 114, 10, '#ffd257'); rr(c, -24, -166, 48, 92, 8, '#7a1f24'); poly(c, [[-34, -176], [-20, -206], [0, -182], [20, -206], [34, -176]], '#ffd257'); });
  steps(c, [[414, 1240], [432, 900], [442, 700]], k(0, 0, 3), { n: 16, s0: 1.9, s1: 0.4, col: '#ffffff', a: 0.95 });
  steps(c, [[500, 1240], [474, 900], [460, 700]], k(0, 0.3, 3), { n: 16, s0: 1.9, s1: 0.4, col: '#ffffff', a: 0.95 });
}
// Orders going out to every corner of the land, sealed in red.
function sorcery(c, { t, k }) {
  const g = k(1, 0, 3.4);
  fill(c, '#5a2a9a');
  rays(c, 450, 520, 24, ['#6432a8', '#5a2a9a'], t * 0.015);
  const S = (x, y, r, s) => group(c, { x, y, r, s }, () => { rr(c, -60 + 8, -104 + 12, 120, 208, 8, 'rgba(20,0,60,.35)'); rr(c, -60, -104, 120, 208, 8, '#fff0d0'); rr(c, -70, -118, 140, 30, 15, '#e0b878'); rr(c, -70, 88, 140, 30, 15, '#e0b878'); for (let i = 0; i < 4; i++) rr(c, -40, -66 + i * 24, 80 - (i % 3) * 18, 8, 4, '#a87a5a'); disc(c, 0, 58, 21, '#d8283a'); disc(c, -5, 52, 8, '#ff7a7a'); });
  for (let ringN = 2; ringN >= 0; ringN--) for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + ringN * 0.39; const r = mix(0, 230 + ringN * 210, clamp(g * 1.7 - ringN * 0.2)); if (g > 0.01) S(450 + Math.cos(a) * r, 520 + Math.sin(a) * r * 1.06, a + Math.PI / 2, 0.55 + ringN * 0.24); }
  disc(c, 456, 530, 176, 'rgba(20,0,60,.35)'); disc(c, 450, 520, 176, '#ffd257'); disc(c, 450, 520, 150, '#ffe9a0');
  const m = k(0, 0, 2);
  const P = curve([[360, 640], [470, 610], [390, 540], [510, 500], [420, 430], [530, 400]], 12);
  if (m > 0) { const Q = P.slice(0, Math.max(2, Math.floor(P.length * m))); line(c, Q, 32, '#c98a2a'); line(c, Q, 14, '#e8b84a'); }
  for (let i = 0; i < 12; i++) line(c, [[450 + Math.cos(i * 0.524) * 160, 520 + Math.sin(i * 0.524) * 160], [450 + Math.cos(i * 0.524) * 172, 520 + Math.sin(i * 0.524) * 172]], 9, '#c98a2a');
}
// Ropes, ropes, ropes, all seeming to crawl; then one straight staff, and clean ground around it.
function festival(c, { t, k }) {
  const e = k(1, 0, 3.4);
  fill(c, '#ffc02e');
  const C = [['#c2402f', '#e86a4a'], ['#7a3a1f', '#b0643a'], ['#e8f0e0', '#b8c8a8'], ['#2f7a5a', '#4fae7a']];
  for (let j = 0; j < 17; j++) {
    const y = V.top + 20 + j * 116;
    const P = [];
    const g = k(0, j * 0.08, 1.6);
    for (let i = 0; i <= 54; i++) { const q = i / 54; const x = V.l - 60 + (V.r - V.l + 120) * q; P.push([x, y + Math.sin(x / 74 + j * 1.9 - t * 2.4 * (1 - e)) * 34 * g + Math.sin(x / 210 + j) * 20]); }
    // each side draws back from the staff
    for (const s of [0, 1]) {
      const lim = mix(450, s ? V.r + 80 : V.l - 80, e);
      const Q = P.filter(([x]) => (s ? x >= lim : x <= lim));
      if (Q.length < 2) continue;
      line(c, Q.map(([x, yy]) => [x + 6, yy + 14]), 40, 'rgba(150,80,0,.25)'); line(c, Q, 40, C[j % 4][0]); line(c, Q.map(([x, yy]) => [x, yy - 8]), 11, C[j % 4][1]);
      for (let i = 1; i < Q.length; i += 2) line(c, [[Q[i][0] - 7, Q[i][1] - 15], [Q[i][0] + 7, Q[i][1] + 15]], 4, C[j % 4][1]);
    }
  }
  if (e > 0) { for (let i = 5; i > 0; i--) ring(c, 450, 520, i * 96 * e, 8, '#ffe08a', 0.8); line(c, [[466, V.bot], [466, mix(V.bot, 150, e)]], 50, 'rgba(150,80,0,.28)'); line(c, [[450, V.bot], [450, mix(V.bot, 130, e)]], 48, '#5a2a26'); line(c, [[441, V.bot], [441, mix(V.bot, 134, e)]], 15, '#a85a3f'); }
}
// The magicians' own staffs, laid down side by side, every one pointing the same way.
function believe(c, { t, k }) {
  // a whole field of reeds, and every one of them bows
  const d = k(0, 0.4, 3);
  const p = k(1, 0, 2.4);
  fill(c, '#0f5a3f');
  pattern.scales(c, ['#0f5a3f', '#13674a'], 120);
  for (let j = 0; j < 7; j++) { const y = 150 + j * 170; for (let i = -9; i < 18; i++) {
    const x = i * 84 + (j % 2) * 42 - 60;
    if (x < V.l - 200 || x > V.r + 60) continue;
    const q = clamp(d * 1.7 - 0.7 * rnd(i * 3 + j * 7));
    const b = E.io(q) * (1.45 + 0.5 * rnd(i * 5 + j)) + Math.sin(t * 1.1 + i * 0.5 + j) * 0.05; const L = 180 + 80 * rnd(i * 11 + j * 3); const P = [[x, y + 40 * rnd(i + j * 7)]];
    for (let m = 1; m <= 9; m++) { const a = -1.57 + b * (m / 9); P.push([P[m - 1][0] + Math.cos(a) * (L / 9), P[m - 1][1] + Math.sin(a) * (L / 9)]); }
    line(c, P.map(([u, v]) => [u + 6, v + 8]), 13, 'rgba(0,30,20,.3)'); line(c, P, 13, ['#e0a860', '#c98a4a', '#f2cd92'][(i * 2 + j + 40) % 3]);
    const [u, v] = P[9]; for (const s of [-0.35, 0, 0.35]) leafShape(c, u, v, 58, 13, -1.57 + b + s, '#ffe6b0');
  } }
  if (p > 0) for (let i = -8; i < 18; i++) poly(c, [[i * 100, V.top - 20], [i * 100 + 100, V.top - 20], [i * 100 + 50, V.top + 330 * p + 20 * (i % 2)]], '#c2202f');
}
// The tower of baked brick, up through one sky after another, and still sky above it.
function towerScene(c, { t, k }) {
  const g = k(0, 0, 5, E.lin);
  const out = k(1, 0, 3);
  // what he ordered: clay, a kiln, bricks by the row; and over it all a sky no brick will reach
  const Y0 = mix(560, 800, out);
  [['#0b1040', -900], ['#1a2470', -560], ['#2f4fae', -330], ['#4f8ad8', -170], ['#8fc4ee', -60]].forEach(([col, y], i) => band(c, i ? Y0 + y * mix(0.55, 1, out) : V.top - 20, V.bot + 20, col));
  stars(c, t, { n: 90, y1: Y0 - 400, a: 0.3 + 0.7 * out });
  if (out > 0) for (let i = 0; i < 4; i++) sparkle(c, 150 + i * 190, 40 + (i % 2) * 90, 24 * out, '#ffffff');
  bars(c, 170, Y0 - 230, 0.9, '#ffffff'); bars(c, 720, Y0 - 330, 0.8, '#a8c8f0');
  group(c, { x: 450, y: Y0, s: mix(1, 0.62, out) }, () => {
    rr(c, -2600, 0, 5200, 1900, 0, '#c9603a'); rr(c, -2600, 0, 5200, 18, 0, '#e88a54');
    // the kiln
    shapeOf(c, (q) => { q.moveTo(-250, 40); q.bezierCurveTo(-250, -240, -120, -330, -56, -340); q.lineTo(56, -340); q.bezierCurveTo(120, -330, 250, -240, 250, 40); q.closePath(); }, '#8a3a2c');
    shapeOf(c, (q) => { q.moveTo(40, 40); q.lineTo(20, -340); q.lineTo(56, -340); q.bezierCurveTo(120, -330, 250, -240, 250, 40); q.closePath(); }, '#6a2a26');
    for (let j = 0; j < 6; j++) for (let i = -3; i < 3; i++) if (Math.abs(i + 0.5) < 3.2 - j * 0.4) rr(c, i * 62 + (j % 2) * 24 - 10, -50 - j * 44, 48, 22, 5, 'rgba(255,170,120,.18)');
    rr(c, -76, -372, 152, 40, 8, '#a84a34');
    shapeOf(c, pArch(0, 40, 190, 210), '#2a0f1a');
    for (let i = 0; i < 5; i++) flame(c, -58 + i * 29, 36, 90 + 30 * (i % 2), t, undefined, { seed: i, a: 0.4 + 0.6 * k(0, 0, 1.2) });
    // bricks laid out in rows
    for (let j = 0; j < 5; j++) for (let i = -9; i < 9; i++) { const e = E.back(clamp(g * 6 - j - Math.abs(i) * 0.12 + 0.6)); if (e <= 0) continue; const w = 92 + j * 17; const x = i * (w + 16) + (j % 2) * 40; const y = 92 + j * 84; rr(c, x, y + 22, w * e, 40, 5, '#8a3626'); rr(c, x, y, w * e, 42, 5, ['#ff9f6a', '#f08a54', '#ffb27e'][Math.abs(i * 2 + j) % 3]); }
  });
  // one voice in the crowd below
  const v = k(2, 0, 1.4);
  if (v > 0) ripples(c, 250, 1110, t, '#fff0c0', { n: 4, r: 330, sq: 0.5, w: 8, a: v });
  if (v > 0) disc(c, 250, 1110, 15 * v, '#fff0c0');
}
// A courtyard inside the palace, looking straight up: four walls, and the open sky they cannot close.
function asiyaprayer(c, { t, k }) {
  const g = k(1, 0, 3);
  const q = mix(150, 235, g);
  const X = 450;
  const Y = 480;
  const B = 1500;
  fill(c, '#0d1a5c');
  inside(c, pRect(X - q, Y - q, q * 2, q * 2), () => { fill(c, ['#0a1450', '#2436a0']); for (let i = 0; i < 46; i++) sparkle(c, X - q + rnd(i) * q * 2, Y - q + rnd(i * 3) * q * 2, (6 + 15 * rnd(i * 5)) * (0.7 + 0.3 * Math.sin(t * 1.6 + i)), ['#ffffff', '#ffe9a8', '#bfd4ff'][i % 3], 0.3 + 0.7 * g); });
  const W = [[[-1, -1], [1, -1], '#d9695f'], [[1, -1], [1, 1], '#b84a5a'], [[1, 1], [-1, 1], '#8f3452'], [[-1, 1], [-1, -1], '#c4565c']];
  W.forEach(([a, b, col]) => {
    poly(c, [[X + a[0] * q, Y + a[1] * q], [X + b[0] * q, Y + b[1] * q], [X + b[0] * B, Y + b[1] * B], [X + a[0] * B, Y + a[1] * B]], col);
    for (let j = 1; j < 5; j++) { const r = q + 60 * j * j * 0.75 + 40 * j; line(c, [[X + a[0] * r, Y + a[1] * r], [X + b[0] * r, Y + b[1] * r]], 5 + j * 3, j % 2 ? '#ffd98a' : dk(col, 0.25)); }
    for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) { const u = (i + 0.5) / 3; const r0 = q + 60 * (j + 0.35) ** 2 * 0.75 + 40 * (j + 0.35); const r1 = q + 60 * (j + 0.85) ** 2 * 0.75 + 40 * (j + 0.85); const pt = (r, v) => [X + mix(a[0], b[0], v) * r, Y + mix(a[1], b[1], v) * r]; poly(c, [pt(r0, u - 0.07), pt(r0, u + 0.07), pt(r1, u + 0.07), pt(r1, u - 0.07)], j === 1 && i === 1 && a[1] === 1 ? '#ffe27a' : dk(col, 0.5)); }
  });
  c.lineWidth = 16; c.strokeStyle = '#ffe9b8'; c.strokeRect(X - q, Y - q, q * 2, q * 2);
}
// Five signs on five tiles: flood, eaten leaves, specks past counting, a pond of rings, a red river.
function plagues(c, { t, k }) {
  const l = V.l - 30, r = V.r + 30, T = V.top - 30, B = V.bot + 30;
  const on = [k(0, 0, 2), k(1, 0, 1.4), k(1, 0.9, 1.4), k(1, 1.8, 1.4), k(2, 0, 2)];
  const G = '#e8dcc0';
  panels(c, [
    [[[l, T], [r, T], [r, 250], [l, 330]], () => { fill(c, cmix(G, '#1f5fb8', on[0])); pattern.waves(c, ['#1f5fb8', '#2f7ad0', '#4f9ae8', '#7fbcf5'], { h: 52, amp: 20, y0: mix(400, 40, on[0]), t: t * 2 }); }],
    [[[l, 330], [450, 290], [450, 640], [l, 640]], () => { fill(c, cmix(G, '#9ad04a', on[1])); for (let i = 0; i < 7; i++) { leafShape(c, 40 + (i % 3) * 150 + V.l * 0, 380 + i * 38, 230, 58, -0.5 + rnd(i), '#3f8a34', '#2a6a2a'); for (let j = 0; j < 7; j++) disc(c, 60 + rnd(i * 9 + j) * 380, 330 + rnd(i * 11 + j) * 310, 21 * rnd(i + j * 3) * on[1], '#9ad04a'); } }],
    [[[450, 290], [r, 250], [r, 640], [450, 640]], () => { fill(c, cmix(G, '#ffcf3a', on[2])); for (let i = 0; i < 260 * on[2]; i++) oval(c, 450 + rnd(i) * (r - 450) + Math.sin(t * 5 + i) * 5, 250 + rnd(i * 3 + 1) * 400, 6, 4, '#5a2a1a', rnd(i) * 3); }],
    [[[l, 640], [450, 640], [450, 960], [l, 960]], () => { fill(c, cmix(G, '#1fa08a', on[3])); for (let i = 0; i < 9; i++) { const x = 30 + rnd(i) * 400; const y = 680 + rnd(i * 5) * 250; ripples(c, x, y, t + i, '#bff5e0', { n: 2, r: 74, sq: 0.6, w: 5, a: on[3], sp: 0.4 }); if (i % 2) { disc(c, x, y, 34 * on[3], '#5fd06a'); poly(c, [[x, y], [x + 36, y - 10], [x + 36, y + 10]], '#1fa08a'); } } }],
    [[[450, 640], [r, 640], [r, 960], [450, 960]], () => { fill(c, '#7a5a3a'); line(c, curve([[700, 600], [600, 720], [800, 850], [680, 1000]], 12), 190, cmix('#3f9ad0', '#c2152f', on[4])); line(c, curve([[700, 600], [600, 720], [800, 850], [680, 1000]], 12), 120, cmix('#5fb8e8', '#e2283f', on[4])); }],
    [[[l, 960], [r, 960], [r, B], [l, B]], () => { fill(c, '#3a1f34'); for (let i = -4; i < 14; i++) { rr(c, i * 100 + 14, 1000, 72, 90, 8, '#ffd257'); rr(c, i * 100 + 26, 1012, 48, 66, 6, i % 2 ? '#c2152f' : '#3a1f34'); } }],
  ], '#3a1f34', 20);
}
// The biggest moon there is, and across the bottom of it a line of loaded bundles, going.
function exodus(c, { t, k }) {
  // from above, in the dark: from every door a line of steps, and all the lines become one road to the sea
  const g = k(1, 0, 6.5, E.lin);
  fill(c, '#170f33');
  contours(c, 450, 640, 900, 860, ['#1d1440', '#170f33', '#1d1440', '#170f33'], 5, 0.12);
  shapeOf(c, (q) => { q.moveTo(V.l - 30, V.top - 40); q.lineTo(V.r + 30, V.top - 40); q.lineTo(V.r + 30, 60); q.bezierCurveTo(700, 150, 560, 40, 450, 96); q.bezierCurveTo(330, 150, 160, 60, V.l - 30, 120); q.closePath(); }, '#0b3a5c');
  line(c, curve([[V.l - 30, 128], [160, 80], [330, 146], [450, 104], [560, 60], [720, 130], [V.r + 30, 70]], 12), 9, 'rgba(150,210,240,.45)');
  const D = []; for (let j = 0; j < 3; j++) for (let i = -4; i < 9; i++) D.push([80 + i * 185 + (j % 2) * 92, 860 + j * 130, i, j]);
  D.forEach(([x, y, i, j]) => {
    if (x < V.l - 160 || x > V.r + 160) return;
    const u = (x - 450) / 450;
    const e = 16 * Math.sin(i * 2 + j); const P = curve([[x, y - 40], [520 + u * 300, 720], [560 + u * 130, 580], [480 + u * 60 + e, 440], [350 + e * 1.6, 330], [330 + e * 2, 220], [440 + e * 2, 110]], 8);
    line(c, P, 26, 'rgba(150,130,240,.10)');
    steps(c, P, clamp(0.12 + g * 1.2 - rnd(i * 3 + j) * 0.2), { n: 21, s0: 0.95, s1: 0.8, col: '#c4b4ff', a: 0.9 });
  });
  D.forEach(([x, y, i, j]) => { if (x < V.l - 160 || x > V.r + 160) return; above.house(c, x, y, 104, 88, (rnd(i + j * 5) - 0.5) * 0.3, ['#4a3a86', '#2a1f5a', '#0d0822']); });
}
// Below the surface: one great wheel sinking slowly out of the light.
function closes(c, { t, k }) {
  const s = k(1, 0, 3.2);
  const q = k(2, 0, 2.4);
  fill(c, ['#ffd9b0', '#ffb59a']);
  // two walls of water lean in, meet, and lie flat again
  const W = (d, o, col, foam) => {
    const X = (x) => 450 + d * x;
    const L = mix(330, -60, s) + o;
    const H = mix(150, 330, s) + o * 0.5 + q * 90;
    const P = [[V.r + 60, V.bot], [V.r + 60, H + 120], [L + 330, H + 20], [L + 160, H - 40], [L + 20, H + 20], [L - 60, H + 130], [L - 40, H + 190], [L + 40, H + 210], [L + 90, H + 300], [L + 60 - 170 * s, 900], [L - 20 - 160 * s, 1200], [L - 220 * s, V.bot]].map(([x, y]) => [x === V.r + 60 ? (d > 0 ? V.r + 60 : V.l - 60) : X(x), y]);
    const C = curve(P.slice(1, -1), 8);
    poly(c, [P[0], ...C, P[P.length - 1]], col);
    if (foam) { const F = C.slice(8, 52); line(c, F, 30, '#ffffff'); F.forEach(([x, y], i) => { if (i % 3 === 0) disc(c, x - d * 14, y + 8, 22 + 12 * Math.sin(i * 2 + t * 2), '#ffffff'); }); }
  };
  { W(-1, 70, '#0a5f86', 0); W(1, 90, '#0a5f86', 0); const z = clamp((s - 0.72) * 5); if (z > 0) { c.save(); c.globalAlpha *= z; band(c, 520 + q * 60, V.bot + 20, '#0f7fa4'); c.restore(); } W(-1, 0, '#1492b4', 1); W(1, 20, '#0f7fa4', 1); }
  if (s > 0.6) for (let i = 0; i < 26; i++) { const a = -Math.PI * rnd(i); const r = 380 * (s - 0.6) * 2.5 * (0.4 + 0.6 * rnd(i * 3)) * (1 - q * 0.6); disc(c, 450 + Math.cos(a) * r, 420 + Math.sin(a) * r, (8 + 22 * rnd(i * 5)) * (1 - q), '#ffffff'); }
  if (q > 0) for (let i = 0; i < 7; i++) { const y = 700 + i * 96; line(c, curve([[V.l - 20, y], [150, y + 16 * Math.sin(t + i)], [450, y - 16 * Math.sin(t + i)], [750, y + 16 * Math.sin(t + i + 1)], [V.r + 20, y]], 8), 12, '#7fd4e4', 0.6 * q); }
}
// The beach from above: foam, wet sand, dry sand; and a chain somebody has stopped wearing.
function shore(c, { t, k }) {
  fill(c, '#ffe6ae');
  pattern.dots(c, '#fbdb98', 60, 5);
  const S = Math.sin(t * 0.7) * 26;
  const edge = (o) => { const P = []; for (let i = 0; i <= 24; i++) { const y = V.top - 40 + ((V.bot - V.top + 80) * i) / 24; P.push([380 + o + S + 60 * Math.sin(y / 230) + 24 * Math.sin(y / 90 + t * 0.5) + (y - 500) * 0.12, y]); } return P; };
  const fillTo = (o, col) => poly(c, [...edge(o), [V.l - 40, V.bot + 40], [V.l - 40, V.top - 40]], col);
  fillTo(120 - S * 0.6, '#f0cc8a'); fillTo(40, '#ffffff'); fillTo(8, '#8ff0e4'); fillTo(-70, '#ffffff'); fillTo(-88, '#4fdcd4'); fillTo(-190, '#2fc4c8'); fillTo(-300, '#1fa4b8');
  const g = k(0, 0, 3);
  for (let i = 0; i < 4; i++) steps(c, curve([[330 + i * 20, 200 + i * 190], [520, 180 + i * 200], [700, 230 + i * 190], [V.r + 60, 190 + i * 200]], 8), g, { n: 13, s0: 1.15, s1: 1.15, col: '#c98a4a', a: 0.75 });
  const f = k(1, 0, 1.6, E.back);
  if (f > 0) group(c, { x: 670, y: 900, s: f, r: -0.4 }, () => { for (let i = 0; i < 4; i++) { const x = -150 + i * 62; const o = i > 1 ? 74 : 0; for (const [d, col, w] of [[8, 'rgba(120,70,20,.3)', 19], [0, '#6a7490', 19], [-3, '#a5afc8', 7]]) { c.beginPath(); c.ellipse(x + o, d, i % 2 ? 40 : 40, i % 2 ? 12 : 25, 0, i === 1 ? 0.7 : 0, i === 1 ? TAU - 0.7 : TAU); c.lineWidth = w; c.strokeStyle = col; c.stroke(); } } });
  above.palm(c, 800, 130, 150, ['#1f9a6a', '#3fc07a'], t); above.palm(c, V.r > 1000 ? 1120 : 850, 1130, 130, ['#1f9a6a', '#3fc07a'], t);
}
export default {
  court,
  sorcery,
  festival,
  believe,
  tower: towerScene,
  asiyaprayer,
  plagues,
  exodus,
  sea,
  closes,
  shore,
};
