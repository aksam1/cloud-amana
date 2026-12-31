// Chapter 11: Musa. The river, the desert, the mountain. The serpent and the shining hand are told, not drawn.
// Egypt as Pharaoh drew it: himself at the point, everyone else holding it up.
import { band, clamp, cmix, disc, E, FIRE, flame, group, line, mix, oval, poly, rgba, ring, rnd, rr, stars, TAU, V } from '../kit.js';
import { P, staff, steps } from '../things.js';
import { back, curve } from '../lands.js';
import { above, drop, fill, inside, leafShape, pattern, pRough, rays, ripples, shapeOf, strata } from '../views.js';

function pharaoh(c, { t, k }) {
  // one huge gold block, raised on the backs of the rest, and the rest split into factions
  const g = 0.35 + 0.65 * k(0, 0, 3.4);
  const d = k(1, 0, 3);
  fill(c, '#d8291f');
  rays(c, 450, 330, 28, ['#e23a28', '#d8291f'], 0.05);
  const y = mix(300, 130, g);
  for (let j = 0; j < 9; j++) for (let i = -8; i < 17; i++) { const f = Math.floor((i + 8) / 3); const x = 24 + i * 96 + (f - 4) * 26 * g; const yy = 716 + j * 62; if (x < V.l - 100 || x > V.r + 40) continue; const col = cmix(['#c98a5a', '#a8623f', '#8a4a3a'][(f + 9) % 3], '#1c0f1e', (rnd(i * 7 + j * 3) > 0.6 ? 0.85 * d : 0) + j * 0.05); rr(c, x + 4, yy + 4, 86, 54, 6, col); }
  poly(c, [[110, y + 590], [790, y + 590], [860, 712], [40, 712]], 'rgba(60,8,20,.35)');
  poly(c, [[130, y], [770, y], [770, 700], [130, 700]], '#ffc83a'); poly(c, [[560, y], [770, y], [770, 700], [560, 700]], '#e8982a');
  poly(c, [[130, y], [770, y], [710, y - 74], [190, y - 74]], '#ffe58a');
  for (let i = 0; i < 4; i++) { const yy = y + 60 + i * 128; if (yy + 50 < 690) { rr(c, 170, yy, 350, 50, 6, '#ffdc6a'); rr(c, 600, yy, 130, 50, 6, '#d18420'); } }
  rr(c, 100, 676, 700, 36, 6, '#8a1a2a');
  if (d > 0) for (let i = 0; i < 6; i++) line(c, [[130 + i * 128, 712], [120 + i * 128 + 20 * (rnd(i) - 0.5), 712 + 90 * d], [140 + i * 128, 712 + 170 * d]], 8, '#1c0f1e');
}
// The river at night from above, reeds on either bank, and one small chest going with the water.
function basketScene(c, { t, k }) {
  fill(c, '#0c4a3e');
  for (let i = 0; i < 90; i++) { const s = i % 2 ? 1 : -1; const x = 450 + s * (300 + rnd(i) * (V.r - 440)); const y = V.top + rnd(i * 3) * (V.bot - V.top); leafShape(c, x, y, 130, 13, (s > 0 ? 0 : Math.PI) + (rnd(i * 7) - 0.5) * 1.6 + Math.sin(t * 0.8 + i) * 0.05, ['#1f7a5a', '#2f9a68', '#155f4c'][i % 3]); }
  const Q = [[420, V.top - 60], [540, 150], [380, 420], [520, 700], [400, 980], [500, V.bot + 60]];
  above.road(c, Q, 330, '#12618a', '#2a8fb0');
  above.road(c, Q, 230, '#1a76a4');
  for (let i = 0; i < 12; i++) { const q = (t * 0.07 + i / 12) % 1; const C = curve(Q, 14); const [x, y] = C[Math.floor(q * (C.length - 1))]; line(c, [[x - 70 + (i % 3) * 60, y], [x - 60 + (i % 3) * 60, y + 54]], 7, '#7fd4f0', 0.7); }
  for (let i = 0; i < 16; i++) { const s = i % 2 ? 1 : -1; const y = V.top + 60 + i * 116; const x = 450 + s * (190 + 40 * rnd(i)) + Math.sin(y / 180) * 60; disc(c, x, y, 34, '#2f9a68'); poly(c, [[x, y], [x + 40, y - 10], [x + 40, y + 10]], '#1a76a4'); }
  const g = k(1, 0, 4);
  const C = curve(Q, 14);
  const [x, y] = C[Math.floor(mix(10, 40, g) + Math.sin(t * 0.3) * 0.5)];
  ripples(c, x, y, t, '#bfeeff', { n: 3, r: 170, sq: 1, w: 5 });
  group(c, { x, y, r: 0.3 + Math.sin(t * 0.9) * 0.12, s: 1.15 }, () => { rr(c, -52, -78, 120, 172, 16, 'rgba(0,20,40,.4)'); rr(c, -62, -90, 120, 172, 16, '#8a4a2f'); rr(c, -52, -80, 100, 152, 12, '#c9824a'); for (const q of [-46, 36]) rr(c, -62, q, 120, 18, 4, '#ffd257'); line(c, [[-2, -78], [-2, 70]], 5, '#8a4a2f'); disc(c, -2, -4, 12, '#ffd257'); });
}
// The chest opened, looking straight in: white linen, warm light, water lilies pressed round it.
function asiya(c, { t, k }) {
  fill(c, '#ff9fc0');
  for (let i = 0; i < 34; i++) { const a = i * 2.4; const r = 330 + (i % 6) * 110; const x = 450 + Math.cos(a) * r; const y = 540 + Math.sin(a) * r * 1.2; const s = 84 + 40 * rnd(i); disc(c, x + 6, y + 9, s, 'rgba(150,30,90,.18)'); disc(c, x, y, s, i % 2 ? '#2f9a72' : '#45b384'); poly(c, [[x, y], [x + s * 1.02, y - 18], [x + s * 1.02, y + 18]], '#ff9fc0'); if (i % 3 === 0) { const e = k(1, rnd(i) * 1.4, 1.2, E.back) * 0.6 + 0.4; for (let j = 0; j < 9; j++) leafShape(c, x, y, 62 * e, 18 * e, (j / 9) * TAU + i, '#fff0f6', '#ff7fae'); disc(c, x, y, 15 * e, '#ffd257'); } }
  const o = k(0, 0.3, 2.2);
  group(c, { x: 450, y: 550 }, () => {
    rr(c, -206, -276, 440, 590, 40, 'rgba(120,20,80,.28)');
    rr(c, -220, -295, 440, 590, 40, '#a85a34'); rr(c, -200, -275, 400, 550, 30, '#d9904f'); rr(c, -170, -245, 340, 490, 24, '#6a2f3a');
    rr(c, -156, -231, 312, 462, 20, '#ffe9b8');
    for (let i = 0; i < 6; i++) shapeOf(c, pRough(-50 + (i % 2) * 100, -170 + i * 70, 120, 66, i + 2, 0.12, 10), ['#ffffff', '#f3f0fb', '#e6e4f5'][i % 3]);
    group(c, { x: 0, y: 40, r: -0.12 }, () => { rr(c, -104, -116, 216, 244, 14, 'rgba(70,60,140,.2)'); rr(c, -112, -126, 216, 244, 14, '#8fc8f5'); rr(c, -112, -126, 216, 120, 14, '#b4dcfa'); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) disc(c, -84 + i * 54, -96 + j * 60, 8, '#ffffff'); });
    if (o < 1) group(c, { x: -210 - 640 * o, y: 0, r: -0.3 * o }, () => { rr(c, 0, -285, 430, 570, 34, '#c9783f'); for (const q of [-160, 110]) rr(c, 0, q, 430, 46, 4, '#ffd257'); });
  });
}
// A cradle of patterned cloth, swinging again in his mother's house.
function nursed(c, { t, k }) {
  const h = k(2, 0, 2.4);
  fill(c, cmix('#c98a5a', '#ffb347', h));
  for (let i = -6; i < 14; i++) rr(c, i * 116, V.top - 20, 58, V.bot, 0, 'rgba(255,240,200,.14)');
  disc(c, 450, 640, 400, rgba('#fff0c4', 0.35 * h)); disc(c, 450, 640, 280, rgba('#fff0c4', 0.4 * h));
  const a = Math.sin(t * 1.2) * 0.1 * (0.3 + 0.7 * h);
  for (const x of [90, 810]) { rr(c, x - 24, 120, 48, 900, 12, '#7a3f34'); rr(c, x + 4, 120, 20, 900, 10, '#5a2c2c'); }
  rr(c, 40, 100, 820, 44, 16, '#8f4c3a');
  group(c, { x: 450, y: 120, r: a }, () => {
    for (const q of [-1, 1]) line(c, [[q * 40, 20], [q * 260, 480]], 13, '#fff0d4');
    shapeOf(c, (g) => { g.moveTo(-270, 470); g.bezierCurveTo(-240, 760, 240, 760, 270, 470); g.bezierCurveTo(150, 560, -150, 560, -270, 470); g.closePath(); }, '#1f7f8f');
    inside(c, (g) => { g.moveTo(-270, 470); g.bezierCurveTo(-240, 760, 240, 760, 270, 470); g.bezierCurveTo(150, 560, -150, 560, -270, 470); g.closePath(); }, () => { for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) poly(c, [[-260 + i * 64, 520 + j * 52], [-236 + i * 64, 494 + j * 52], [-212 + i * 64, 520 + j * 52], [-236 + i * 64, 546 + j * 52]], (i + j) % 2 ? '#ffd257' : '#ff7a5c'); });
    if (h > 0) shapeOf(c, pRough(0, 524, 150, 40 * h, 3, 0.06), '#fff6e8');
    for (let i = 0; i < 9; i++) line(c, [[-190 + i * 47, 660 - Math.abs(i - 4) ** 2 * 5], [-190 + i * 47, 706 - Math.abs(i - 4) ** 2 * 5]], 7, '#ffd257');
  });
  band(c, 1020, V.bot + 20, '#a8452f');
  for (let i = -4; i < 12; i++) poly(c, [[i * 110, 1070], [55 + i * 110, 1036], [110 + i * 110, 1070], [55 + i * 110, 1104]], '#c9603f');
  const f = k(0, 0, 2.6) * (1 - h * 0.6);
  steps(c, [[V.l + 20, 1120], [450, 1130], [V.r - 20, 1110]], f, { n: 16, s0: 1.2, s1: 1.2, col: '#fff0d4', a: 0.8 });
}
// A lane between two roofs at noon, one stripe of light; and in it a staff thrown down.
function blow(c, { t, k }) {
  const h = k(1, 0, 0.7, E.out);
  const g = k(2, 0, 3);
  fill(c, '#ffe14a');
  const s = Math.sin(t * 40) * 5 * h * (1 - k(1, 0.5, 1));
  c.translate(s, 0);
  if (h > 0) { for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU + 0.3; const P = [[450, 560]]; for (let j = 1; j < 6; j++) P.push([450 + Math.cos(a + (rnd(i * 7 + j) - 0.5) * 0.5) * j * 74 * h, 560 + Math.sin(a + (rnd(i * 7 + j) - 0.5) * 0.5) * j * 100 * h]); line(c, P, 15, '#e0a01f'); } ring(c, 450, 560, 130 * h, 12, '#ff6a2e', 1 - k(1, 0.7, 2)); }
  steps(c, [[450, V.top], [440, 300], [430, 470]], k(1, 0, 0.8) , { n: 9, s0: 1.3, s1: 1.3, col: '#c98a1f', a: 0.8 });
  const roof = (q) => {
    const x = q < 0 ? V.l - 40 : 650; const w = q < 0 ? 250 - V.l + 40 : V.r - 650 + 40;
    c.fillStyle = 'rgba(120,70,0,.32)'; c.fillRect(q < 0 ? x : x - 0, V.top - 20, w + (q < 0 ? 60 : 0), V.bot + 300);
    c.fillStyle = q < 0 ? '#4a2a9a' : '#5a34b4'; c.fillRect(x, V.top - 20, w, V.bot + 300);
    c.fillStyle = q < 0 ? '#6a45c4' : '#7a55d8'; c.fillRect(q < 0 ? 226 : 650, V.top - 20, 24, V.bot + 300);
    for (let j = 0; j < 7; j++) { const cx = q < 0 ? 100 : 790; const y = 20 + j * 200; if (j % 3 === 0) { rr(c, cx - 66, y, 132, 110, 6, '#341a78'); rr(c, cx - 56, y + 10, 112, 90, 4, '#22104f'); } else if (j % 3 === 1) { disc(c, cx, y + 50, 58, '#8a68e0'); disc(c, cx - 10, y + 40, 44, '#a88af0'); disc(c, cx - 20, y + 28, 14, '#e0d0ff'); } else for (let i = 0; i < 4; i++) rr(c, cx - 70 + i * 38, y, 26, 100, 5, ['#ff7a5c', '#ffd257', '#4fc4b4'][i % 3]); }
  };
  roof(-1); roof(1);
  for (let i = 0; i < 6 * g; i++) disc(c, 330 + rnd(i) * 240, 900 + rnd(i * 3) * 200, 11, '#4aa8e0');
}
// One dune, one edge between light and dark, and the steps of someone running along it.
function flight(c, { t, k }) {
  fill(c, '#ffd6c9');
  disc(c, 690, 210, 96, '#ff8f7a');
  const R = curve([[V.l - 60, 420], [160, 360], [420, 520], [520, 720], [420, 900], [560, 1120], [900, 1260], [V.r + 80, 1300]], 14);
  poly(c, [...R, [V.r + 80, V.bot + 40], [V.l - 60, V.bot + 40]], '#1f1030');
  poly(c, [...R, [V.r + 80, 1300], [V.r + 80, 640], [780, 560], [500, 440], [300, 330], [160, 360]], '#f7705c');
  shapeOf(c, (g) => { g.moveTo(V.r + 80, 700); g.bezierCurveTo(760, 660, 640, 760, 600, 900); g.bezierCurveTo(620, 1040, 760, 1150, V.r + 80, 1210); g.closePath(); }, '#ff8f74');
  line(c, R, 8, '#ffe9dc');
  const g = k(1, 0, 5, E.lin);
  const Q = R.slice(6, 78).reverse();
  steps(c, Q.map(([x, y]) => [x + 26, y - 14]), 0.15 + 0.85 * g, { n: 40, s0: 1.35, s1: 0.5, col: '#5a1438', a: 0.95 });
  for (let i = 0; i < 9; i++) line(c, curve([[80 + i * 60, 760 + i * 70], [160 + i * 60, 744 + i * 70], [250 + i * 60, 770 + i * 70]], 6), 6, '#33203f');
}
// The bucket coming up over the rim, spilling; beyond it only sky.
function shepherds(c, { t, k }) {
  const u = k(0, 0, 2.4) * 0.5 + k(1, 0, 2.4) * 0.5;
  fill(c, '#2fa8f0');
  disc(c, 450, 560, 380, '#4fb8f5'); disc(c, 450, 560, 260, '#74c9f9');
  const sw = Math.sin(t * 1.1) * 0.05;
  for (const [x0, x1] of [[60, 210], [840, 690]]) line(c, [[x0, V.bot], [x1, 40]], 50, '#7a4030');
  rr(c, 130, 20, 640, 54, 18, '#8f4c36');
  ring(c, 450, 130, 84, 34, '#c98a4a'); disc(c, 450, 130, 58, '#7a4030'); for (let i = 0; i < 6; i++) line(c, [[450, 130], [450 + Math.cos(i * 1.047 + t * 0.6 * (1 - u)) * 70, 130 + Math.sin(i * 1.047 + t * 0.6 * (1 - u)) * 70]], 12, '#e0a45a'); disc(c, 450, 130, 16, '#ffd257');
  const y = mix(1080, 560, u);
  group(c, { x: 450, y: 130, r: sw }, () => {
    line(c, [[84, 0], [0, y - 330]], 0.1, '#fff');
    line(c, [[0, 60], [0, y - 300]], 19, '#e8cf9a'); for (let i = 0; i < 20; i++) if (70 + i * 26 < y - 300) line(c, [[-8, 80 + i * 26], [8, 70 + i * 26]], 5, '#b8904a');
    const Y = y - 130;
    c.lineWidth = 15; c.strokeStyle = '#8a93a8'; c.beginPath(); c.arc(0, Y - 40, 128, Math.PI, 0); c.stroke();
    poly(c, [[-150, Y - 40], [150, Y - 40], [116, Y + 220], [-116, Y + 220]], '#c9763f'); poly(c, [[20, Y - 40], [150, Y - 40], [116, Y + 220], [16, Y + 220]], '#a8572f');
    for (let i = 0; i < 6; i++) line(c, [[-100 + i * 42, Y - 34], [-78 + i * 32, Y + 214]], 4, '#8a4428');
    for (const q of [10, 160]) { const w = 146 - q * 0.13; rr(c, -w, Y + q, w * 2, 28, 6, '#5a6480'); }
    oval(c, 0, Y - 40, 150, 34, '#5a6480'); oval(c, 0, Y - 38, 134, 26, '#d6f7ff');
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const q = (t * 0.9 + i / 3) % 1; line(c, curve([[s * 140, Y - 34], [s * (170 + i * 8), Y - 20], [s * (184 + i * 10), Y + 130]], 8), 13, '#d6f7ff', u); drop(c, s * (186 + i * 12), Y + 130 + q * 420, 12, '#ffffff'); }
  });
  band(c, 1050, V.bot + 20, '#8d93a8'); for (let i = -4; i < 10; i++) rr(c, i * 150 + 6, 1056, 138, 80, 16, i % 2 ? '#a5abc0' : '#989eb4');
}
// Ten years, ten hills, one behind another, and the same small flock of prints on every one.
function hired(c, { t, k }) {
  fill(c, '#fff6d8');
  const C = ['#ffcf5a', '#2f8fa8', '#f7a84a', '#5a4a94', '#e8794a', '#1f9a8a', '#c9524f', '#a8cc4a', '#8f4470', '#4fb56a'];
  const g = 0.2 + 0.8 * k(1, 0, 6, E.lin);
  // the hills run on past the bottom of the picture: the years are not counted here
  C.concat(C.slice(0, 5)).forEach((col, i) => {
    const e = E.out(clamp(g * 15 - i + 0.01));
    if (e <= 0) return;
    const y = 90 + i * 108 + (1 - e) * 400;
    const x0 = i % 2 ? 640 : 230;
    c.beginPath(); c.moveTo(V.l - 20, V.bot + 20); for (let x = V.l - 20; x <= V.r + 30; x += 25) c.lineTo(x, y + 60 - 66 * Math.exp(-(((x - x0) / 260) ** 2)) + 12 * Math.sin(x / 120 + i)); c.lineTo(V.r + 30, V.bot + 20); c.closePath(); c.fillStyle = col; c.fill();
    for (let j = 0; j < 12; j++) { const x = x0 - 170 + j * 32; const yy = y + 34 + rnd(i * 13 + j) * 36 + 20 * Math.abs(j - 5.5) / 5; oval(c, x, yy, 4, 7, 'rgba(255,250,230,.85)', 0.3); oval(c, x + 9, yy, 4, 7, 'rgba(255,250,230,.85)', -0.3); }
    staff(c, x0 + 210, y + 78, 92, 0.12);
  });
}
// The whole mountain is black; one point of fire on its side. At its foot, a pair of sandals, taken off.
function tuwa(c, { t, k }) {
  const n = k(2, 0, 2.4);
  fill(c, ['#12344a', '#2f7a7f', '#8fc4a8']);
  stars(c, t, { n: 46, y1: 600, a: 0.8 });
  poly(c, [[V.l - 200, 960], [200, 470], [340, 330], [470, 120], [560, 250], [700, 380], [V.r + 260, 960]], '#0a1820');
  poly(c, [[470, 120], [560, 250], [700, 380], [V.r + 260, 960], [560, 960], [500, 640], [540, 400]], '#10242e');
  const [x, y] = [610, 610];
  for (const [r, a] of [[120, 0.12], [70, 0.2]]) disc(c, x, y - 14, r, rgba('#ffb04a', a * (1 - n * 0.5)));
  flame(c, x, y + 10, 62, t, FIRE, { seed: 3 });
  band(c, 950, V.bot + 20, '#0a1820');
  strata(c, [[930, '#1f5a4a', 18, 3], [1000, '#2a7a5a', 14, 6]]);
  const g = k(1, 0, 3);
  steps(c, [[150, 1100], [260, 1010], [420, 930], [540, 760], [596, 660]], g * (1 - n), { n: 20, s0: 1.2, s1: 0.4, col: '#fff0c4', a: 0.7 });
  if (n > 0) for (const q of [-1, 1]) group(c, { x: 330 + q * 74, y: 1070, r: q * 0.12, s: n * 1.05 }, () => { shapeOf(c, pRough(8, 14, 52, 104, 3, 0.03, 14), 'rgba(0,20,20,.4)'); shapeOf(c, pRough(0, 0, 52, 104, 3, 0.03, 14), '#c9824a'); shapeOf(c, pRough(0, 0, 40, 92, 3, 0.03, 14), '#e8a868'); line(c, curve([[-40, 24], [0, -44], [40, 24]], 8), 14, '#8a3f34'); line(c, [[0, -44], [0, -70]], 12, '#8a3f34'); });
}
// Bright sand, a staff across it; then a long winding track; then the staff again.
function signs(c, { t, k }) {
  const m = k(1, 0, 3.4) ;
  const back = k(2, 0, 1.2);
  fill(c, '#7ee0c0');
  pattern.waves(c, ['#7ee0c0', '#8fe8ca', '#70d6b4'], { h: 84, amp: 22, len: 170 });
  const P = curve([[120, 1090], [330, 960], [170, 760], [470, 690], [330, 470], [650, 420], [560, 210], [800, 90]], 16);
  if (m > 0) { const n = Math.floor(P.length * m); const Q = P.slice(0, Math.max(2, n)); line(c, Q.map(([x, y]) => [x + 5, y + 9]), 62, '#3fa88f'); line(c, Q, 62, '#55bfa4'); line(c, Q, 40, '#49b096'); for (let i = 2; i < Q.length; i += 2) line(c, [[Q[i][0] - 20, Q[i][1] - 8], [Q[i][0] + 20, Q[i][1] + 8]], 6, '#7ee0c0'); }
  const a = Math.max(1 - k(1, 0, 0.8), back);
  if (a > 0) { line(c, [[232, 1010], [712, 170]], 48, 'rgba(10,80,70,.28)', a); line(c, [[214, 984], [694, 144]], 46, '#7a3f2f', a); line(c, [[204, 978], [684, 138]], 17, '#c07a4a', a); line(c, curve([[694, 144], [740, 70], [660, 20], [600, 70]], 10), 46, '#7a3f2f', a); line(c, curve([[686, 140], [728, 72], [660, 32], [610, 72]], 10), 15, '#c07a4a', a); for (let i = 0; i < 5; i++) disc(c, 260 + i * 96, 900 - i * 168, 11, rgba('#5a2c26', a)); }
  if (back > 0) for (let i = 0; i < 10; i++) { const q = (i / 10) * TAU; line(c, [[250 + Math.cos(q) * 70, 330 + Math.sin(q) * 70], [250 + Math.cos(q) * 118 * back, 330 + Math.sin(q) * 118 * back]], 12, '#ffffff', back); }
  if (back > 0) disc(c, 250, 330, 48 * back, '#ffffff');
}
export default {
  pharaoh,
  basket: basketScene,
  asiya,
  nursed,
  blow,
  flight,
  shepherds,
  hired,
  tuwa,
  signs,
};
