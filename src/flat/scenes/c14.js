// Chapter 14: Dhul-Kifl, Talut, Dawud and Sulayman.
import { band, clamp, clouds, cmix, disc, E, FIRE, flame, glow, group, hill, lg, line, mix, motes, oval, poly, rgba, ring, rnd, rr, sky, sparkle, TAU, tiles, V, vg, water, wind } from '../kit.js';
import { coins, colonnade, house, MAT, moon, P, pmix, sack, scroll, shade, steps } from '../things.js';
import { curve } from '../lands.js';
import { drop, fill, hourglass, inside, leafShape, mount, pattern, pRough, rays, ripples, shapeOf, specks, strata } from '../views.js';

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
// Patience: sand going down, grain by grain.
function kifl(c, { t, k }) {
  fill(c, '#f7efe0');
  disc(c, 450, 560, 430, '#cfeee6'); disc(c, 450, 560, 330, '#b0e2d8');
  hourglass(c, 450, 560, 1.75, 0.12 + 0.78 * k(1, 0, 8, E.lin), { sand: '#ff9f3c', glass: 'rgba(255,255,255,.55)', wood: ['#1f7f7a', '#0f5a5c'], t });
  const g = k(0, 0, 2, E.back);
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) leafShape(c, 450 + s * (300 + i * 14), 900 - i * 112, 96 * g, 28 * g, s > 0 ? -0.6 : Math.PI + 0.6, i % 2 ? '#1f7f7a' : '#3fb09c', '#0f5a5c');
}
// The chest coming down through a soft white hush.
function tabut(c, { t, k }) {
  const d = k(1, 0, 3.4);
  fill(c, ['#b8a4ff', '#dccfff', '#fff0f4']);
  // it comes to them along a road, larger and larger; how it was carried is told, not shown
  band(c, 560, V.bot + 20, '#a98af0'); strata(c, [[700, '#8f6fe0', 16, 3], [900, '#7355c8', 18, 5]]);
  poly(c, [[430, 562], [470, 562], [930, V.bot], [-30, V.bot]], '#f4e8ff'); for (let i = 0; i < 6; i++) { const q = (i + 0.5) / 6; const yy = 562 + (q ** 2) * 900; rr(c, 450 - 6 - q * 12, yy, 12 + q * 24, 20 + q * 60, 6, '#c8b0f8'); }
  const y = mix(556, 640, d); const z = mix(0.08, 1, d);
  // what they asked about instead: wealth
  const w = 1 - k(1, 0, 1);
  if (w > 0) group(c, { x: 450, y: 600, a: w }, () => { sack(c, 0, 90, 2.1, { open: 0 }); coins(c, 190, 96, 1.3, 7); coins(c, -190, 96, 1.3, 5); });
  if (d > 0) group(c, { x: 450, y: y + 200 * z, s: z }, () => {
    c.translate(0, -200);
    oval(c, 0, 220, 300, 30, 'rgba(90,60,160,.2)');
    rr(c, -270, -60, 540, 260, 14, '#c9783a'); rr(c, 90, -60, 180, 260, 14, '#a85c30');
    shapeOf(c, (g) => { g.moveTo(-284, -60); g.bezierCurveTo(-280, -210, -180, -230, 0, -230); g.bezierCurveTo(180, -230, 280, -210, 284, -60); g.closePath(); }, '#e0934a');
    shapeOf(c, (g) => { g.moveTo(90, -60); g.bezierCurveTo(110, -170, 90, -226, 60, -229); g.bezierCurveTo(200, -224, 280, -200, 284, -60); g.closePath(); }, '#c07838');
    for (const x of [-220, 0, 220]) { rr(c, x - 26, -214 + Math.abs(x) * 0.12, 52, 410 - Math.abs(x) * 0.12, 6, '#ffd257'); for (let j = 0; j < 5; j++) disc(c, x, -150 + j * 78, 9, '#c98a2a'); }
    rr(c, -290, -76, 580, 38, 8, '#ffe08a'); for (let i = 0; i < 13; i++) disc(c, -264 + i * 44, -57, 8, '#d8433a');
    for (const x of [-112, 112]) for (let q = 0; q < 2; q++) group(c, { x, y: 78, r: (q * Math.PI) / 4 }, () => rr(c, -42, -42, 84, 84, 4, '#ffd257'));
    for (const x of [-112, 112]) disc(c, x, 78, 24, '#1f8f8a');
    rr(c, -34, -40, 68, 78, 10, '#fff0c0'); disc(c, 0, -8, 11, '#7a3f1f'); rr(c, -4, -8, 8, 30, 3, '#7a3f1f');
  });
  for (let i = 0; i < 16; i++) { const q = (t * 0.06 + rnd(i)) % 1; oval(c, 60 + rnd(i * 3) * 780 + Math.sin(t + i) * 30, mix(V.top, 1200, q), 12, 7, rgba('#ffffff', d), t * 0.6 + i); }
}
// One handful, the size of a whole river.
function river(c, { t, k }) {
  const g = k(1, 0, 2.8, E.back);
  fill(c, '#ffb93a');
  // the many who drank, and their cups
  let n = 0;
  for (let j = 0; j < 9; j++) for (let i = -5; i < 14; i++) { const x = 20 + i * 108 + (j % 2) * 54; const y = 10 + j * 140; if (x < V.l - 50 || x > V.r + 50) continue; n++; const e = clamp(k(0, rnd(n) * 1.4, 0.8, E.back)); const tip = k(1, 0.6 + rnd(n * 3) * 1.6, 0.8); group(c, { x, y, s: e * 0.92, r: tip * 1.9 }, () => { shapeOf(c, (q) => { q.moveTo(-32, -34); q.lineTo(32, -34); q.lineTo(20, 30); q.lineTo(-20, 30); q.closePath(); }, '#f08a24'); oval(c, 0, -34, 32, 8, tip < 0.5 ? '#3fb0e0' : '#c9631a'); }); }
  drop(c, 450, 690, 250 * (0.4 + 0.6 * g), '#1f86d0', null);
  if (g > 0.5) {
    c.save(); c.beginPath(); const r = 226 * (0.4 + 0.6 * g); c.moveTo(450, 690 - r * 1.86); c.bezierCurveTo(450 + r * 0.5, 690 - r, 450 + r, 690 - r * 0.5, 450 + r, 690); c.arc(450, 690, r, 0, Math.PI); c.bezierCurveTo(450 - r, 690 - r * 0.5, 450 - r * 0.5, 690 - r, 450, 690 - r * 1.86); c.clip();
    band(c, 200, 1000, '#8fdcf8'); for (let i = 0; i < 4; i++) mount(c, 260 + i * 130, 700, 210, 170 + (i % 2) * 60, 'loaf', ['#3fae7a', '#2f8f6a', '#7fd49a']);
    pattern.waves(c, ['#2f9fe8', '#1f86d0', '#1670b8'], { h: 46, amp: 12, y0: 690, t: t * 1.6 }); c.restore();
    oval(c, 336, 640, 24, 62, '#ffffff', 0.35, 0.85);
  }
}
// Shields from overhead: a black wall of them, and a few white ones that do not move.
function jalut(c, { t, k }) {
  const b = k(1, 0, 3);
  fill(c, '#e0563a');
  pattern.waves(c, ['#e0563a', '#d84e34'], { h: 70, amp: 10 });
  const S = (x, y, r, C, a = 1) => group(c, { x, y, a }, () => { disc(c, r * 0.2, r * 0.28, r, 'rgba(70,10,20,.35)'); disc(c, 0, 0, r, C[0]); disc(c, 0, 0, r * 0.76, C[1]); disc(c, 0, 0, r * 0.3, C[2]); line(c, [[-r * 0.76, 0], [r * 0.76, 0]], r * 0.12, C[0]); line(c, [[0, -r * 0.76], [0, r * 0.76]], r * 0.12, C[0]); });
  let n = 0;
  for (let j = 0; j < 8; j++) for (let i = -8; i < 18; i++) { const x = 30 + i * 84 + (j % 2) * 42; if (x < V.l - 50 || x > V.r + 50) continue; n++; const y = V.top + 60 + j * 78; const e = E.io(clamp(b * 2 - rnd(n) * 0.9)); const a = Math.atan2(y - 760, x - 450); S(x + Math.cos(a) * 900 * e, y + Math.sin(a) * 900 * e, 40, ['#2a1626', '#4a2038', '#f0a24a'], 1 - e * 0.4); }
  S(450 + b * 40, mix(520, 560, b), 100 * (1 - 0.35 * b), ['#170c18', '#33152a', '#ffb52e'], 1 - 0.75 * b);
  for (let i = 0; i < 10; i++) S(450 + ((i % 5) - 2) * 108, 890 + Math.floor(i / 5) * 104 - 60 * b, 44, ['#ffffff', '#d8f0ec', '#1f8f8a']);
}
// Every hill answers with its own ring of color, and the rings run into each other.
function psalms(c, { t, k }) {
  const s = k(1, 0, 4);
  fill(c, '#fff0dc');
  const H = [[450, 420, 300, ['#ff7a6b', '#ffa08f', '#ffc7b8', '#ffe2d6']], [90, 640, 290, ['#1f9f9a', '#4fc0b4', '#94dccf', '#cdf0e6']], [810, 640, 290, ['#f2a922', '#ffc452', '#ffdc92', '#ffefc8']], [450, 860, 310, ['#5a4fc8', '#8076e0', '#aca6f0', '#d8d4fa']], [50, 1080, 300, ['#ff7a6b', '#ffa08f', '#ffc7b8', '#ffe2d6']], [850, 1080, 300, ['#1f9f9a', '#4fc0b4', '#94dccf', '#cdf0e6']], [450, 1290, 310, ['#f2a922', '#ffc452', '#ffdc92', '#ffefc8']], [-420, 860, 310, ['#f2a922', '#ffc452', '#ffdc92', '#ffefc8']], [1320, 860, 310, ['#5a4fc8', '#8076e0', '#aca6f0', '#d8d4fa']], [-400, 420, 300, ['#5a4fc8', '#8076e0', '#aca6f0', '#d8d4fa']], [1300, 420, 300, ['#ff7a6b', '#ffa08f', '#ffc7b8', '#ffe2d6']], [-420, 1290, 310, ['#1f9f9a', '#4fc0b4', '#94dccf', '#cdf0e6']], [1320, 1290, 310, ['#ff7a6b', '#ffa08f', '#ffc7b8', '#ffe2d6']]];
  H.forEach(([x, y, r, C], q) => {
    for (let i = 7; i >= 0; i--) { const e = i < 2 ? 1 : clamp(s * 8 - i + 1); if (e <= 0) continue; const R = r * (0.3 + i * 0.1) * mix(0.9, 1, e) + Math.sin(t * 2.4 - i * 0.7 + q) * 6 * s; shapeOf(c, (g) => { g.moveTo(x - R, V.bot + 20); g.lineTo(x - R, y); g.arc(x, y, R, Math.PI, 0); g.lineTo(x + R, V.bot + 20); g.closePath(); }, C[Math.min(3, i >> 1)]); if (i % 2 === 0) { c.lineWidth = 6; c.strokeStyle = 'rgba(255,255,255,.65)'; c.beginPath(); c.arc(x, y, Math.max(1, R - 5), Math.PI, 0); c.stroke(); } }
  });
  for (let i = 0; i < 12; i++) { const a = i * 0.9 + t * 0.12; leafShape(c, 450 + Math.cos(a) * (180 + i * 22), 250 + Math.sin(a) * (110 + i * 10), 62 * s, 15 * s, a + 1.4, ['#5a4fc8', '#ff7a6b', '#1f9f9a'][i % 3], '#ffffff'); }
}
// Ring through ring through ring; the newest still glowing from the fire.
function iron(c, { t, k }) {
  const g = 0.3 + 0.7 * k(0, 0.4, 5, E.lin);
  fill(c, '#14203a');
  const s = 104;
  let last = null;
  for (let pass = 0; pass < 2; pass++) for (let j = 0; j < 17; j++) for (let i = -8; i < 17; i++) {
    const x = i * s + (j % 2 ? s / 2 : 0); const y = V.top + j * s * 0.86;
    if (x < V.l - 70 || x > V.r + 70) continue;
    const q = (y - V.top) / 1420 + rnd(i * 3 + j) * 0.05;
    const on = clamp((g - q) * 14);
    if (on <= 0) continue;
    const hot = 1 - clamp((g - q) * 5);
    const col = cmix('#8fa4c4', '#ff6a1f', hot); const hi = cmix('#dfe9f8', '#ffd86a', hot);
    c.lineWidth = 21; c.strokeStyle = '#0c1428'; c.beginPath(); c.arc(x + 3, y + 5, 64, pass ? 0 : Math.PI, pass ? Math.PI : TAU); c.stroke();
    c.lineWidth = 17; c.strokeStyle = col; c.beginPath(); c.arc(x, y, 64, pass ? 0 : Math.PI, pass ? Math.PI : TAU); c.stroke();
    c.lineWidth = 5; c.strokeStyle = hi; c.beginPath(); c.arc(x, y - 1, 67, pass ? 0.3 : Math.PI + 0.3, pass ? 1.4 : Math.PI * 1.6); c.stroke();
    if (hot > 0.4) last = [x, y];
  }
  if (last) motes(c, t, { n: 24, col: '#ffc46a', y0: V.top + 1420 * g - 260, y1: V.top + 1420 * g + 80, up: 70, r: 5 });
  const w = k(1, 0, 1.6, E.back);
  if (w > 0) group(c, { x: 450, y: 520, s: w }, () => { disc(c, 0, 0, 176, '#14203a'); disc(c, 0, 0, 158, '#ffb52e'); rr(c, -106, -76, 176, 76, 12, '#3a4a70'); rr(c, -106, -76, 176, 24, 12, '#6a7ca8'); line(c, [[-20, 0], [-20, 104]], 26, '#8a4a34'); });
}
// Ninety-nine, and one.
function disputants(c, { t, k }) {
  const g = k(1, 0, 3);
  const w = k(2, 0, 2);
  fill(c, '#2f9f5a');
  pattern.checks(c, '#2f9f5a', '#33a860', 180);
  // two came over the wall
  const v = 1 - k(1, 0, 1.2);
  if (v > 0) { c.save(); c.globalAlpha *= v; steps(c, [[290, V.top], [300, 300], [280, 640], [390, 1080]], k(0, 0, 3), { n: 18, s0: 1.7, s1: 1.7, col: '#0f5a34', a: 0.9 }); steps(c, [[620, V.top], [600, 300], [620, 640], [520, 1080]], k(0, 0.3, 3), { n: 18, s0: 1.7, s1: 1.7, col: '#0f5a34', a: 0.9 }); rr(c, V.l - 20, 402, V.r - V.l + 40, 130, 0, 'rgba(0,50,30,.35)'); rr(c, V.l - 20, 380, V.r - V.l + 40, 130, 0, '#f0e0c0'); for (let i = -6; i < 14; i++) { rr(c, i * 104 + 4, 386, 96, 56, 8, '#fff2d8'); rr(c, i * 104 + 56, 448, 96, 56, 8, '#e4cfa8'); } c.restore(); }
  const S = (x, y, s, col, d) => group(c, { x, y: y + Math.sin(t * 1.3 + d) * 2, s }, () => { oval(c, 4, 12, 27, 20, 'rgba(0,60,40,.28)'); for (let i = 0; i < 7; i++) disc(c, Math.cos((i / 7) * TAU) * 16, Math.sin((i / 7) * TAU) * 11, 11, col); disc(c, 0, 0, 15, col); disc(c, -5, -5, 6, '#ffffff'); });
  let n = 0;
  for (let j = 0; j < 11; j++) for (let i = 0; i < 9; i++) { n++; const e = clamp(g * 2.4 - rnd(n) * 1.3); S(74 + i * 94, 40 + j * 72, E.back(e) * 1.05, i % 4 === 2 && j % 3 === 1 ? '#efe6d4' : '#fffaf0', n); }
  const o = E.back(clamp(k(1, 1, 1.2)));
  disc(c, 450, 1000, 104 * o, '#ffd23c'); ring(c, 450, 1000, 104 * o, 8, '#ffffff');
  S(450, 994, 1.9 * o, '#ffffff', 3);
  if (w > 0) ripples(c, 450, 1000, t, '#ffffff', { n: 3, r: 280, sq: 1, w: 7, a: w });
}
// The field at night from above: straight rows, and a wide trampled wandering through the middle of them.
function fieldScene(c, { t, k }) {
  const g = k(0, 0, 3.6);
  const r = k(1, 0, 3.4);
  fill(c, '#10294a');
  const Q = curve([[V.l - 40, 180], [220, 260], [330, 480], [600, 470], [700, 700], [470, 850], [560, 1060], [V.r + 40, 1120]], 16);
  const m = Math.floor(Q.length * g);
  for (let i = -9; i < 18; i++) for (let j = 0; j < 26; j++) {
    const x = 30 + i * 74; const y = V.top + 20 + j * 60;
    if (x < V.l - 40 || x > V.r + 40) continue;
    let d = 999; for (let q = 0; q < m; q += 3) d = Math.min(d, Math.hypot(Q[q][0] - x, Q[q][1] - y));
    const down = clamp((118 - d) / 30) * (1 - r);
    const C = r > 0.5 && d < 118 ? '#b8f08a' : ['#2f8a7a', '#3fa48c', '#267468'][Math.abs(i * 3 + j) % 3];
    if (down < 0.5) for (const a of [-2.1, -1.57, -1.04]) leafShape(c, x, y + 20, 48, 11, a + Math.sin(t + i + j) * 0.05, C); else { leafShape(c, x - 20, y + 6, 46, 9, rnd(i * 7 + j) * 3, '#8a7a4a'); if ((i + j) % 2) for (const s of [-6, 6]) oval(c, x + s, y - 8, 5, 9, '#071830'); }
    if (r > 0.5 && d < 118) disc(c, x, y - 32, 6, '#ffe27a');
  }
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) rr(c, s < 0 ? V.l - 6 : V.r - 26, V.top + i * 220, 32, 180, 8, '#6a5a86');
  moon(c, 720, 170, 70, 0.7, 1);
}
// His ranks from above, three abreast: shields, flames, feathers, all in step.
function kingdom(c, { t, k }) {
  fill(c, '#2433b8');
  const W = 300;
  for (let q = -3; q < 6; q++) rr(c, q * W + 10, V.top - 20, W - 20, V.bot + 300, 0, ['#2b3cc8', '#3a1f8f', '#1f6fc8'][(((q % 3) + 3) % 3)]);
  const m = k(1, 0, 3);
  const wind = k(0, 0, 3);
  for (let j = 0; j < 14; j++) for (let q = -3; q < 6; q++) for (let i = 0; i < 2; i++) {
    const x = q * W + 90 + i * 120; if (x < V.l - 80 || x > V.r + 80) continue;
    const y = V.top + ((j * 146 + 2000 - t * 24) % (14 * 146)) - 60;
    const e = E.back(clamp(m * 2.2 - (y - V.top) / 1900 * 1.1)); if (e <= 0.02) continue;
    const kind = ((q % 3) + 3) % 3;
    group(c, { x, y, s: e }, () => { if (kind === 0) { disc(c, 6, 9, 42, 'rgba(0,0,60,.3)'); disc(c, 0, 0, 42, '#ffd257'); disc(c, 0, 0, 30, '#e2474c'); disc(c, 0, 0, 12, '#fff0c0'); } else if (kind === 1) flame(c, 0, 44, 100, t, FIRE, { seed: j + i }); else { leafShape(c, 0, 52, 112, 27, -Math.PI / 2, ['#7ff0d8', '#ffffff', '#ffb0c8'][(i + j) % 3], '#1f8a9a'); } });
  }
  if (m < 1) for (let j = 0; j < 8; j++) { const y = 150 + j * 120; const P = []; for (let i = 0; i <= 22; i++) { const x = V.l - 40 + ((V.r - V.l + 80) * i) / 22; P.push([x, y + Math.sin(x / 120 + j - t * 2) * 34]); } line(c, P, 20, '#bfe4ff', wind * (1 - m) * 0.9); }
}
// The ants' city, cut open: rooms, passages, stores. And very far above, a shadow about to step.
function ants(c, { t, k }) {
  const d = k(0, 0, 3);
  const s = k(1, 0, 2.4);
  fill(c, '#aee86a');
  for (let i = -3; i < 24; i++) leafShape(c, i * 62, 330, 420 + 120 * rnd(i), 30, -1.57 + (rnd(i * 3) - 0.5) * 0.5 + Math.sin(t * 0.8 + i) * 0.03, i % 2 ? '#5fc04a' : '#3f9f44');
  const sh = mix(-420, -170, d) - 360 * s;
  shapeOf(c, pRough(450, sh, 560, 250, 3, 0.04, 14), 'rgba(24,40,30,.82)');
  strata(c, [[330, '#a8522f', 12, 2], [620, '#97462c', 16, 4], [920, '#82392a', 18, 6]]);
  specks(c, 380, 1500, ['#c26a3f', '#6a2c24'], { n: 60, seed: 7, r: 15 });
  const R = [[450, 350, 0], [260, 500, 104], [650, 470, 92], [440, 660, 126], [170, 790, 92], [720, 760, 118], [430, 930, 100], [180, 1040, 84], [690, 1040, 96]];
  const L = [[0, 1], [0, 2], [1, 3], [2, 3], [1, 4], [2, 5], [3, 6], [4, 7], [5, 8], [6, 7], [6, 8]];
  L.forEach(([a, b], i) => line(c, curve([[R[a][0], R[a][1]], [(R[a][0] + R[b][0]) / 2 + (i % 2 ? 40 : -40), (R[a][1] + R[b][1]) / 2], [R[b][0], R[b][1]]], 10), 46, '#3a1420'));
  R.forEach(([x, y, r], i) => { if (!r) return; shapeOf(c, pRough(x, y, r * 1.15, r * 0.76, i + 3, 0.08, 12), '#3a1420'); for (let j = 0; j < 12; j++) disc(c, x - r * 0.7 + (j % 6) * r * 0.28, y + r * 0.44 - Math.floor(j / 6) * 18, 10, [['#ffd257', '#ffe9a0'], ['#8fe05a', '#c8f58a'], ['#ff9f6a', '#ffd0b0']][i % 3][j % 2]); });
  L.forEach(([a, b], i) => { for (let j = 0; j < 3; j++) { const q = (t * 0.22 * (0.6 + d) + j / 3 + i * 0.13) % 1; const C = curve([[R[a][0], R[a][1]], [(R[a][0] + R[b][0]) / 2 + (i % 2 ? 40 : -40), (R[a][1] + R[b][1]) / 2], [R[b][0], R[b][1]]], 10); const [x, y] = C[Math.floor(q * (C.length - 1))]; disc(c, x, y, 8, '#ffe9a0'); } });
}
// The hoopoe's crest, wide open like a sun; behind it, a sun that people were bowing to.
function hoopoe(c, { t, k }) {
  const o = k(0, 0, 2.2, E.back);
  const s = k(1, 0, 3);
  fill(c, cmix('#19b7c4', '#0c5f8a', s));
  if (s > 0) { rays(c, 450, 330, 26, [rgba('#ffd257', 0.24 * s), 'rgba(0,0,0,0)'], t * 0.03); disc(c, 450, 330, 190 * s, '#ffc83a'); disc(c, 450, 330, 160 * s, '#ffe27a'); for (let i = -8; i < 18; i++) house(c, 30 + i * 84, 640, 80, (70 + 90 * rnd(i * 3 + 30)) * s, MAT.dark, { roof: i % 3 ? 'step' : 'flat', win: 1, seed: i + 9 }); }
  const n = 9;
  const Y = mix(930, 1130, s);
  const z = mix(1.12, 0.92, s);
  for (let i = 0; i < n; i++) { const q = i - (n - 1) / 2; const a = -Math.PI / 2 + q * 0.27 * o + Math.sin(t * 0.8) * 0.01 * q; const l = (640 - Math.abs(q) * 34) * z; const tip = (d) => [450 + Math.cos(a) * l * d, Y + Math.sin(a) * l * d]; leafShape(c, 450, Y, l, 92 * z, a, i % 2 ? '#ff9a4a' : '#ffb06a', '#d8622e'); const [x, y] = tip(0.82); group(c, { x, y, r: a }, () => { oval(c, -52 * z, 0, 22 * z, 46 * z, '#ffffff'); shapeOf(c, (g) => { g.moveTo(-36 * z, -50 * z); g.bezierCurveTo(30 * z, -46 * z, 80 * z, -14 * z, 112 * z, 0); g.bezierCurveTo(80 * z, 14 * z, 30 * z, 46 * z, -36 * z, 50 * z); g.closePath(); }, '#1c1428'); }); }
  leafShape(c, 450, Y - 60 * z, 190 * z, 40 * z, Math.PI / 2, '#ffb06a', '#d8622e');
}
// The inside of the staff: galleries eaten through the wood; then it gives.
function termite(c, { t, k }) {
  const e = 0.35 + 0.65 * k(0, 0, 4);
  const b = k(1, 0.6, 1.2, E.out);
  fill(c, '#6a2348');
  pattern.dots(c, '#762a52', 90, 20);
  const part = (up) => {
    const y0 = up ? V.top - 40 : 640; const y1 = up ? 640 : V.bot + 40;
    const J = [[-150, 0], [-100, 34], [-54, -20], [0, 26], [50, -30], [96, 20], [150, -8]];
    const T = (g) => { g.moveTo(300, y0); if (up) { g.lineTo(600, y0); J.slice().reverse().forEach(([x, d]) => g.lineTo(450 + x, 640 + d)); } else { J.forEach(([x, d]) => g.lineTo(450 + x, 640 + d)); g.lineTo(600, y1); g.lineTo(300, y1); } g.closePath(); };
    shapeOf(c, up ? T : (g) => { g.moveTo(300, 640); J.forEach(([x, d]) => g.lineTo(450 + x, 640 + d)); g.lineTo(600, y1); g.lineTo(300, y1); g.closePath(); }, '#d9a062');
    inside(c, up ? T : (g) => { g.moveTo(300, 640); J.forEach(([x, d]) => g.lineTo(450 + x, 640 + d)); g.lineTo(600, y1); g.lineTo(300, y1); g.closePath(); }, () => {
      rr(c, 520, y0 - 60, 90, y1 - y0 + 120, 0, '#b8783f'); rr(c, 300, y0 - 60, 26, y1 - y0 + 120, 0, '#f0c48a');
      for (let i = 0; i < 6; i++) line(c, curve(Array.from({ length: 9 }, (_, j) => [330 + i * 42 + Math.sin(j + i) * 9, y0 + ((y1 - y0) * j) / 8]), 6), 4, '#c08648');
      for (let i = 0; i < 9; i++) { const y = 110 + i * 125; const q = clamp(e * 9 - Math.abs(i - 4.4) * 1.4); if (q <= 0) continue; const x = 380 + (i % 3) * 70; shapeOf(c, pRough(x, y + 40, 48 * clamp(q), 36 * clamp(q), i * 3, 0.22, 11), '#6f3a24'); shapeOf(c, pRough(x + 6, y + 48, 32 * clamp(q), 20 * clamp(q), i * 5, 0.22, 10), '#4a2214'); for (let m = 0; m < 3; m++) oval(c, x + (rnd(i * 7 + m) - 0.5) * 190, y + 20 + rnd(i * 9 + m) * 90, 13 * clamp(q), 10 * clamp(q), '#8a4c30', 0); }
    });
  };
  part(false);
  group(c, { x: 450, y: 640, r: 0.34 * b, ox: 0 }, () => { c.translate(-450 + 60 * b, -640 + 30 * b); part(true); });
  for (let i = 0; i < 26; i++) { const q = (t * 0.3 + rnd(i)) % 1; oval(c, 340 + rnd(i * 3) * 220, mix(660, 1300, q), 7, 5, rgba('#f0c48a', (1 - q) * e), i); }
}
export default {
  kifl,
  tabut,
  river,
  jalut,
  psalms,
  iron,
  disputants,
  field: fieldScene,
  kingdom,
  ants,
  hoopoe,
  saba,
  termite,
};
