// Chapter 12: Musa and Pharaoh. The court, the festival, the signs, the sea.
import { band, clamp, cloud, clouds, cmix, disc, dk, dune, E, glow, group, lg, line, mix, oval, poly, rgba, ring, rnd, rr, sky, sparkle, stars, TAU, V, vg, water } from '../kit.js';
import { banner, MAT, P, rock, staff, steps, sunDisc } from '../things.js';
import { curve, front } from '../lands.js';
import { above, bars, fill, hall, inside, leafShape, panels, pattern, pRect, pRough, rays, ripples, shapeOf, strata } from '../views.js';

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
  const d = k(0, 0, 3);
  const p = k(1, 0, 2.4);
  fill(c, '#0f5a3f');
  pattern.scales(c, ['#0f5a3f', '#13674a'], 120);
  let n = 0;
  for (let j = 0; j < 6; j++) for (let i = -9; i < 17; i++) {
    const x = 40 + i * 92 + (j % 2) * 46;
    if (x < V.l - 60 || x > V.r + 60) continue;
    n++;
    const y = 60 + j * 226;
    const e = E.out(clamp(d * 2.4 - rnd(n) * 1.3));
    const w = [20, 28, 16, 24][n % 4]; group(c, { x, y, r: (1 - e) * (rnd(n * 3) - 0.5) * 5 + (rnd(n * 7) - 0.5) * 0.24 }, () => { rr(c, -w / 2 + 9, -80, w, 186, 9, 'rgba(0,30,20,.4)'); poly(c, [[-w / 2, -96], [w / 2 - 3, -90], [w / 2 + 2, 92], [-w / 2 - 2, 96]], ['#c98a4a', '#a8683a', '#e0a860'][n % 3]); poly(c, [[-w / 2, -96], [-w / 2 + 7, -95], [-w / 2 + 5, 95], [-w / 2 - 2, 96]], '#f2cd92'); disc(c, 2, -30 + 70 * rnd(n), 5, '#6a3a22'); });
  }
  if (p > 0) for (let i = -8; i < 18; i++) poly(c, [[i * 100, V.top - 20], [i * 100 + 100, V.top - 20], [i * 100 + 50, V.top + 330 * p + 20 * (i % 2)]], '#c2202f');
}
// The tower of baked brick, up through one sky after another, and still sky above it.
function towerScene(c, { t, k }) {
  const g = k(0, 0, 5, E.lin);
  const out = k(1, 0, 3);
  const Y = (y) => mix(y, 640 + (y - 640) * 0.56, out);
  [['#0b1040', -400], ['#1a2470', -60], ['#2f4fae', 170], ['#4f8ad8', 400], ['#8fc4ee', 640], ['#ffe2b8', 900]].forEach(([col, y], i) => band(c, i ? Y(y) : V.top - 20, V.bot + 20, col));
  stars(c, t, { n: 90, y1: Y(300), a: 0.4 + 0.6 * out });
  if (out > 0) for (let i = 0; i < 4; i++) sparkle(c, 150 + i * 190, 60 + (i % 2) * 70, 24 * out, '#ffffff');
  bars(c, 180, Y(520), 0.9, '#ffffff'); bars(c, 740, Y(600), 0.8, '#e8f4ff'); bars(c, 690, Y(330), 0.7, '#a8c8f0');
  const s = mix(1, 0.56, out);
  const n = 20;
  for (let j = 0; j < Math.ceil(n * (0.25 + 0.75 * g)); j++) {
    const w = (330 - j * 9.5) * s;
    const y = Y(1010) - (j + 1) * 48 * s;
    rr(c, 450 - w / 2, y, w, 49 * s, 3, j % 2 ? '#e2683f' : '#d0563a');
    rr(c, 450 + w * 0.16, y, w * 0.34, 49 * s, 3, j % 2 ? '#b8442f' : '#a83a2c');
    for (let i = 0; i < 6; i++) rr(c, 450 - w / 2 + ((i + (j % 2) * 0.5) * w) / 6, y, 4 * s, 48 * s, 0, 'rgba(90,20,30,.4)');
    if (j % 5 === 2) rr(c, 450 - 20 * s, y + 6 * s, 34 * s, 42 * s, 14 * s, '#5a1a2a');
    if (j % 5 === 4) rr(c, 450 - w / 2 - 14 * s, y, w + 28 * s, 13 * s, 4, '#ffc07a');
  }
  strata(c, [[Y(1000), '#a8452f', 6, 2], [1120, '#7a2c2c', 8, 4]]);
  for (let i = 0; i < 7; i++) rr(c, 60 + i * 34 + (i % 2) * 6, Y(985) - (i % 3) * 22, 32, 20, 3, '#ff9f6a');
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
  const g = k(1, 0, 6, E.lin);
  fill(c, '#1f2452');
  const m = k(0, 0, 2.6);
  const y = mix(700, 460, m);
  disc(c, 450, y, 430, '#ffe9a0'); disc(c, 450, y, 430, 'rgba(255,255,255,.1)');
  for (const [a, b, r] of [[-150, -170, 70], [120, -60, 96], [-60, 110, 60], [190, 160, 46], [-240, 40, 40], [40, -260, 40]]) { disc(c, 450 + a, y + b, r, '#f5d67f'); disc(c, 450 + a + 7, y + b + 8, r * 0.86, '#fbe093'); }
  const G = (x) => 860 + 40 * Math.sin(x / 210) + 14 * Math.sin(x / 70);
  c.beginPath(); c.moveTo(V.l - 20, V.bot + 20); for (let x = V.l - 20; x <= V.r + 30; x += 20) c.lineTo(x, G(x)); c.lineTo(V.r + 30, V.bot + 20); c.closePath(); c.fillStyle = '#12132f'; c.fill();
  strata(c, [[1010, '#0c0c22', 26, 5]]);
  for (let i = 0; i < 16; i++) {
    const x = mix(V.l - 200, V.r + 200, (i / 16 + g * 0.25 + t * 0.004) % 1);
    const yy = G(x) + 6 + Math.abs(Math.sin(t * 3 + i)) * -5;
    group(c, { x, y: yy, a: clamp(k(1, i * 0.1, 0.8)), s: 0.95 }, () => { const D = '#12132f'; if (i % 3 === 0) { rr(c, -44, -64, 88, 42, 6, D); disc(c, -26, -16, 19, D); disc(c, 26, -16, 19, D); disc(c, -26, -16, 9, '#f5d67f'); disc(c, 26, -16, 9, '#f5d67f'); shapeOf(c, pRough(0, -84, 44, 32, i, 0.1, 10), D); } else if (i % 3 === 1) { line(c, [[0, 4], [0, -126]], 9, D); shapeOf(c, pRough(18, -112, 26, 25, i, 0.1, 9), D); } else { shapeOf(c, pRough(0, -30, 36, 34, i, 0.12, 10), D); poly(c, [[-13, -60], [0, -84], [13, -60]], D); } });
  }
  steps(c, [[V.r - 40, 1150], [450, 1070], [60, 1120]].reverse(), g, { n: 26, s0: 1.2, s1: 1.2, col: '#3a3f7a', a: 0.9 });
}
// Below the surface: one great wheel sinking slowly out of the light.
function closes(c, { t, k }) {
  const d = k(1, 0, 5, E.lin);
  fill(c, ['#2fd0d0', '#0f8fa8', '#0a4a70', '#08254a']);
  for (let i = 0; i < 6; i++) poly(c, [[120 + i * 130, V.top - 20], [180 + i * 130, V.top - 20], [90 + i * 190 + Math.sin(t * 0.4 + i) * 30, 1150], [-60 + i * 190 + Math.sin(t * 0.4 + i) * 30, 1150]], rgba('#d6fff4', 0.13 * (1 - d * 0.6)));
  const w = k(0, 0, 2);
  pattern.waves(c, ['rgba(255,255,255,.5)', 'rgba(47,208,208,1)'], { h: 24, amp: 11, y0: V.top - 10, y1: V.top + 40, t: t * 2 });
  const y = mix(180, 620, Math.max(d, w * 0.3)) + Math.sin(t * 0.6) * 10;
  group(c, { x: 450 + Math.sin(t * 0.3) * 18, y, r: 0.4 + d * 0.8 + t * 0.03 }, () => {
    c.scale(1, 0.86);
    ring(c, 0, 0, 270, 58, '#7a3f2f'); ring(c, 0, 0, 286, 13, '#ffd257'); ring(c, 0, 0, 246, 9, '#b0643f');
    for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; if (i === 4) { line(c, [[0, 0], [Math.cos(a) * 130, Math.sin(a) * 130]], 34, '#8f4c36'); continue; } line(c, [[0, 0], [Math.cos(a) * 252, Math.sin(a) * 252]], 34, '#8f4c36'); line(c, [[Math.cos(a) * 60, Math.sin(a) * 60], [Math.cos(a) * 226, Math.sin(a) * 226]], 10, '#c9824a'); }
    disc(c, 0, 0, 62, '#ffd257'); disc(c, 0, 0, 40, '#b8743a'); disc(c, 0, 0, 16, '#3a1f2a');
  });
  for (let i = 0; i < 26; i++) { const q = (t * (0.08 + 0.08 * rnd(i)) + rnd(i * 3)) % 1; const r = 7 + 20 * rnd(i * 7); ring(c, 200 + rnd(i * 5) * 500 + Math.sin(t + i) * 16, mix(1100, V.top, q), r, 4, '#d6fff4', 0.8 * (0.4 + 0.6 * w)); }
  const s = k(2, 0, 2);
  strata(c, [[1090, '#0a3a5a', 26, 3], [1200, '#072a48', 20, 6]]);
  [[150, 1100, 0.7], [740, 1110, -0.5], [620, 1150, 1.2]].forEach(([x, yy, r], i) => { c.globalAlpha = clamp(s + 0.3); line(c, [[x, yy], [x + Math.cos(-r) * 150, yy - Math.abs(Math.sin(r)) * 150]], 11, '#2f7a94'); c.globalAlpha = 1; });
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
