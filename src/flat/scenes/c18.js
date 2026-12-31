// Chapter 18: the stories the Quran tells.
// From the back of the cave: a ragged mouth of daylight, and the sun going by it, again and again.
import { band, clamp, cmix, disc, dk, E, FIRE, flame, glow, group, line, lt, mix, oval, poly, rgba, ring, rnd, rr, sparkle, TAU, V } from '../kit.js';
import { basket, house, MAT, P, steps } from '../things.js';
import { curve } from '../lands.js';
import { above, contours, drop, fill, frame, inside, iso, isoHouse, leafShape, mount, onRim, pArch, pattern, pDisc, pRough, ripples, shapeOf, strata } from '../views.js';

function cave(c, { t, k }) {
  const y = k(1, 0, 7, E.lin);
  const n = k(1, 0, 2);
  const f = (y * 5) % 1;
  const day = n > 0 ? 0.5 + 0.5 * Math.sin(f * TAU - 1.57) : 0;
  fill(c, cmix('#8fd8f0', '#ffcf8a', day * 0.7));
  for (let i = 0; i < 11; i++) { const q = i / 10; const on = clamp(y * 12 - i) || (i === 3 ? 1 : 0); disc(c, 200 + q * 500, 640 - Math.sin(q * Math.PI) * 230, 34, rgba('#fff0a8', on * 0.95)); ring(c, 200 + q * 500, 640 - Math.sin(q * Math.PI) * 230, 45, 5, '#ffffff', on * 0.6); }
  mount(c, 330, 900, 420, 130, 'loaf', ['#7ac86a', '#58ac64', '#b4e88a']); mount(c, 640, 900, 460, 100, 'loaf', ['#62b86a', '#469c60', '#a0dc84']);
  band(c, 890, V.bot, '#e8c484');
  const M = (q, s) => (g) => { const J = [[150, 1000], [120, 800], [170, 620], [130, 460], [210, 330], [270, 230], [330, 280], [380, 150], [440, 240], [520, 130], [570, 260], [640, 190], [690, 320], [760, 420], [730, 600], [790, 780], [750, 1000]]; J.forEach(([x, yy], i) => { const X = 450 + (x - 450) * q; const Y = 640 + (yy - 640) * q + rnd(i + s) * 20; g[i ? 'lineTo' : 'moveTo'](X, Y); }); g.closePath(); };
  frame(c, M(0.86, 1), '#8a4a7a', { shade: 0.4 }); frame(c, M(1, 4), '#5f2f66', { shade: 0.4 }); frame(c, M(1.16, 7), '#3c1c4c', { shade: 0.4 });
  band(c, 1030, V.bot + 20, '#2a1238'); strata(c, [[1030, '#2a1238', 12, 4]]);
  // at the threshold, the marks of paws
  for (let i = 0; i < 5; i++) { const x = 250 + i * 100; const yy = 1080 + (i % 2) * 34; oval(c, x, yy, 21, 17, '#8a5a8a'); for (let j = -1; j < 2; j++) disc(c, x + j * 15, yy - 24 + Math.abs(j) * 5, 8, '#8a5a8a'); }
}
// One old silver coin, as big as the picture is wide.
function awakening(c, { t, k }) {
  const g = k(1, 0, 3);
  fill(c, '#c8253c');
  for (let i = -8; i < 24; i++) { rr(c, V.l - 20, V.top + i * 104, V.r - V.l + 40, 40, 0, '#d63248'); if (i % 2) for (let j = -6; j < 16; j++) poly(c, [[j * 90, V.top + i * 104 + 20], [j * 90 + 20, V.top + i * 104 + 4], [j * 90 + 40, V.top + i * 104 + 20], [j * 90 + 20, V.top + i * 104 + 36]], '#ffd257'); }
  const z = 0.75 + 0.25 * k(0, 0, 2, E.back);
  group(c, { x: 450, y: 550, s: z, r: 0.06 * Math.sin(t * 0.5) }, () => {
    disc(c, 22, 32, 368, 'rgba(80,0,20,.4)'); shapeOf(c, pRough(0, 0, 368, 368, 3, 0.02, 24), '#7f8aa6'); shapeOf(c, pRough(-6, -8, 354, 354, 3, 0.02, 24), '#cdd6e8'); shapeOf(c, pRough(0, 0, 300, 300, 5, 0.01, 24), '#b4bfd6'); shapeOf(c, pRough(8, 10, 292, 292, 5, 0.01, 24), '#dbe3f2');
    for (let i = 0; i < 36; i++) { const a = (i / 36) * TAU; disc(c, Math.cos(a) * 326, Math.sin(a) * 326, 10, i % 5 === 2 ? '#c0cade' : '#8f9ab6'); }
    for (let q = 0; q < 2; q++) group(c, { r: (q * Math.PI) / 4 }, () => { c.lineWidth = 20; c.strokeStyle = '#8f9ab6'; c.strokeRect(-128, -128, 256, 256); c.lineWidth = 6; c.strokeStyle = '#f4f8ff'; c.strokeRect(-136, -136, 256, 256); });
    disc(c, 0, 0, 62, '#8f9ab6'); disc(c, -5, -6, 50, '#eef3fb');
    // three centuries of wear, wiped off as it is recognised
    c.save(); c.globalAlpha *= 1 - 0.75 * g; shapeOf(c, pRough(120, 130, 190, 170, 9, 0.2, 11), 'rgba(90,110,90,.75)'); shapeOf(c, pRough(-190, -130, 120, 150, 12, 0.2, 11), 'rgba(90,110,90,.6)'); c.restore();
    line(c, curve([[-250, 90], [-150, 130], [-70, 100]], 6), 5, '#8f9ab6'); line(c, [[150, -220], [210, -150]], 5, '#8f9ab6');
    const q = (t * 0.22) % 1.6; if (q < 1) { c.save(); c.beginPath(); c.arc(-6, -8, 350, 0, TAU); c.clip(); poly(c, [[-420 + q * 900, -400], [-330 + q * 900, -400], [-530 + q * 900, 400], [-620 + q * 900, 400]], 'rgba(255,255,255,.4)'); c.restore(); }
  });
  if (g > 0) ripples(c, 450, 550, t, '#ffd257', { n: 3, r: 620, sq: 1, w: 9, a: g });
}
// From where the sun goes down to where it comes up: the whole road, over the back of the earth.
function qarnayn(c, { t, k }) {
  const e = k(1, 0, 4);
  fill(c, '#2a1a4a');
  const X = 450; const Y = 1160; const R = 620;
  // the two ends of the day
  c.save(); c.beginPath(); c.rect(V.l - 20, V.top - 20, 450 - V.l + 20, 3000); c.clip(); fill(c, '#e2482f'); for (let i = 5; i > 0; i--) disc(c, 40, 640, i * 110, ['#ff9a3c', '#ff8434', '#f86c30', '#f05a30', '#e84f2f'][i - 1]); disc(c, 40, 640 + 40 * k(0, 0, 2.4), 92, '#ffe08a'); c.restore();
  c.save(); c.beginPath(); c.rect(450, V.top - 20, V.r - 450 + 20, 3000); c.clip(); fill(c, cmix('#2a1a4a', '#7fc4ee', e)); if (e > 0) for (let i = 5; i > 0; i--) disc(c, 860, mix(900, 600, e), i * 104, rgba('#ffffff', 0.16 * e)); disc(c, 860, mix(900, 600, e), 84, rgba('#fff3b0', e)); c.restore();
  disc(c, X, Y, R, '#3a2060'); disc(c, X, Y, R - 26, '#523080'); 
  inside(c, pDisc(X, Y, R - 26), () => { contours(c, 300, 1000, 260, 190, ['#6a429c', '#7f55b4'], 4, 0.14); contours(c, 660, 1060, 230, 170, ['#6a429c', '#7f55b4'], 8, 0.14); shapeOf(c, pRough(70, 860, 190, 96, 5, 0.1), '#23142e'); shapeOf(c, pRough(70, 850, 150, 66, 5, 0.1), '#3a2434'); });
  const m = 0.12 + 0.88 * e;
  c.lineWidth = 15; c.strokeStyle = '#ffe3a0'; c.setLineDash([32, 22]); c.beginPath(); c.arc(X, Y, R + 4, -Math.PI / 2 - 0.72, -Math.PI / 2 - 0.72 + 1.5 * m); c.stroke(); c.setLineDash([]);
  const a = -0.72 + 1.5 * m;
  onRim(c, X, Y, R, a, () => { line(c, [[0, 0], [0, -118]], 9, '#fff0d0'); poly(c, [[4, -118], [96 + Math.sin(t * 3) * 5, -94], [4, -66]], '#ffc23f'); });
  for (const [q, s] of [[-0.3, 1], [0.05, 0.8], [0.36, 1.1]]) onRim(c, X, Y, R, q, () => (house(c, 0, 4, 70 * s, 62 * s, MAT.lime, { roof: 'dome', win: 1 }), house(c, 62 * s, 4, 50 * s, 44 * s, MAT.mud, { win: 1 })));
}
// Block on block of iron, white hot; and copper poured down the face of it.
function ironwall(c, { t, k }) {
  const b = k(1, 0, 2.6);
  const h = k(1, 2.4, 3);
  const cu = k(2, 0, 3.6);
  fill(c, '#1a0f16');
  // the two mountains and the gap between them, before there is a wall
  if (b < 1) { c.save(); c.globalAlpha *= 1 - b; fill(c, ['#ff7a4a', '#ffc27a']); poly(c, [[V.l - 60, V.bot], [V.l - 60, 120], [120, 60], [230, 300], [300, 520], [350, 1040], [350, V.bot]], '#5a2440'); poly(c, [[V.r + 60, V.bot], [V.r + 60, 60], [800, 20], [690, 260], [610, 500], [560, 1040], [560, V.bot]], '#45183a'); poly(c, [[120, 60], [230, 300], [300, 520], [350, 1040], [230, 1040], [180, 420]], '#7a3450'); for (let i = 0; i < 5; i++) house(c, 400 + (i % 3) * 55, 1060 + i * 26, 48, 44, MAT.mud, { win: 1, seed: i }); c.restore(); }
  for (let i = 0; i < 9; i++) flame(c, 40 + i * 104, 1230, 330 * h, t, FIRE, { seed: i, a: 0.9 * (1 - cu * 0.7) });
  const s = 150;
  for (let j = 0; j < 9; j++) for (let i = -7; i < 13; i++) {
    const x = i * s; if (x < V.l - s || x > V.r) continue; const y = 1040 - (j + 1) * s * 0.86;
    const e = E.back(clamp(b * 2.6 - j * 0.2 - rnd(i * 3 + j) * 0.2)); if (e <= 0) continue;
    const q = rnd(i * 7 + j * 3);
    const col = cmix(['#4a4458', '#56506a', '#3f3a4e'][Math.floor(q * 3)], ['#ff6a1f', '#ff8f2e', '#ffb84a'][Math.floor(q * 3)], h * (1 - cu * 0.35));
    group(c, { x: x + s / 2, y: y + s * 0.43, s: e }, () => { rr(c, -s / 2 + 5, -s * 0.43 + 5, s - 10, s * 0.86 - 10, 8, col); rr(c, -s / 2 + 5, -s * 0.43 + 5, s - 10, 17, 8, lt(col, 0.4)); for (const a of [-1, 1]) for (const d of [-1, 1]) disc(c, a * 52, d * 40, 7, dk(col, 0.35)); });
  }
  if (cu > 0) for (let i = -8; i < 20; i++) { const x = i * 58 + 14; if (x < V.l - 40 || x > V.r + 40) continue; const l = clamp(cu * 1.5 - rnd(i * 3 + 30) * 0.5); const y = mix(V.top, 260 + 660 * rnd(i * 5 + 50), l); line(c, [[x, V.top - 40], [x, y]], 50, '#d8743a'); line(c, [[x - 11, V.top - 40], [x - 11, y - 6]], 12, '#ffc09a'); disc(c, x, y + 6, 31, '#d8743a'); disc(c, x - 10, y, 9, '#ffc09a'); }
  band(c, 1040, V.bot + 20, '#0f090e');
}
// Two vineyards side by side from above, ringed with palms, a river between; and then what was left.
function gardens(c, { t, k }) {
  const d = k(2, 0, 3.6);
  fill(c, cmix('#e8c66a', '#b89a7a', d));
  above.road(c, [[450, V.top - 40], [430, 300], [470, 620], [430, 940], [460, V.bot + 40]], 116, cmix('#2fa4e0', '#7a8a94', d), cmix('#bff0ff', '#a09a94', d));
  for (const q of [-1, 1]) {
    const x0 = q < 0 ? 26 : 560; const w = 314;
    rr(c, x0, 60, w, 980, 20, cmix('#4f9f3a', '#6a4a3a', d));
    for (let r = 0; r < 9; r++) { const y = 110 + r * 108; group(c, { x: x0 + w / 2, y, r: d * (rnd(r * 3 + q) - 0.5) * 0.7 }, () => { rr(c, -w / 2 + 34, -9, w - 68, 13, 5, cmix('#a8743f', '#4a3028', d)); for (let i = 0; i < 6; i++) { const x = -w / 2 + 52 + i * 42; const m = cmix('#7fd05a', '#8a6a4a', d); leafShape(c, x, 0, 44 * (1 - d * 0.4), 17, -0.8 + (i % 2) * 0.4, m); leafShape(c, x, 0, 44 * (1 - d * 0.4), 17, 2.4, m); if (d < 0.7) for (let g = 0; g < 5; g++) disc(c, x + [-9, 0, 9, -5, 5][g], 18 + [0, 0, 0, 10, 10][g], 7.5 * (1 - d), '#6a2a9a'); } }); }
    for (let i = 0; i < 9; i++) { above.palm(c, x0 + (q < 0 ? 4 : w - 4), 90 + i * 116, 48, [cmix('#1f8a5a', '#7a5a44', d), cmix('#35a86a', '#94704f', d)], t); }
  }
  if (k(1) > 0 && d < 1) for (let i = 0; i < 4; i++) sparkle(c, [120, 260, 640, 790][i], [240, 700, 480, 900][i], 32 * k(1, i * 0.3, 1, E.back) * (1 - d), '#ffffff', 1, t * 0.2);
}
// Black branches across a yellow dawn. Nothing hangs on them.
function harvest(c, { t, k }) {
  const b = k(1, 0, 3.4);
  const m = k(2, 0, 2.4);
  fill(c, cmix(cmix('#1f3f6a', '#141a3a', b), '#ffcf2e', m));
  disc(c, 450, 560, 340, cmix('#2a5288', '#ffe27a', m));
  const limb = (x, y, a, l, w, d, s) => { const X = x + Math.cos(a) * l; const Y = y + Math.sin(a) * l; line(c, [[x, y], [X, Y]], w, '#120d16'); if (d) { const n = 2 + (d % 2); for (let i = 0; i < n; i++) limb(X, Y, a + (i - (n - 1) / 2) * 0.72 + (rnd(s * 7 + i * 3) - 0.5) * 0.5 + Math.sin(t * 0.5 + d) * 0.01, l * (0.66 + 0.14 * rnd(s + i)), w * 0.62, d - 1, s * 2 + i + 1); } else if (b < 1) { const f = 1 - b; for (let i = 0; i < 3; i++) leafShape(c, X, Y, 62 * f, 20 * f, a + (i - 1) * 0.9, i % 2 ? '#5fc06a' : '#3f9f5a'); disc(c, X, Y + 20, 21 * f, '#ff7a4a'); } };
  limb(V.l - 30, 900, -0.62, 280, 78, 4, 3); limb(V.r + 30, 640, Math.PI + 0.5, 260, 66, 4, 11); limb(V.l + 60, V.top - 30, 0.9, 200, 44, 3, 23);
  if (b > 0 && b < 1) for (let i = 0; i < 40; i++) { const q = rnd(i); disc(c, V.l + ((q * 900 + b * 1400) % (V.r - V.l)), rnd(i * 3) * 1100, 10 + 20 * rnd(i * 5), rgba('#0c0814', 0.6)); }
  // baskets that came for nothing
  band(c, 1150, V.bot + 20, '#120d16');
  if (m > 0) for (let i = 0; i < 4; i++) basket(c, 150 + i * 200, 1156, 1.25 * E.back(clamp(m * 2 - i * 0.2)), {});
}
// The dam from below, at the second it lets go.
function dam(c, { t, k }) {
  const b = k(2, 0, 2.6);
  const e = k(3, 0, 3);
  fill(c, '#bfe8f0');
  const s = Math.sin(t * 38) * 4 * b * (1 - e);
  rr(c, V.l - 30, 1120, V.r - V.l + 60, V.bot, 0, '#a98a5c'); rr(c, V.l - 30, 1120, V.r - V.l + 60, 30, 0, '#8fa83a');
  c.save(); c.translate(s, 0);
  for (let j = 0; j < 9; j++) { const y = 60 + j * 122; for (let i = -6; i < 12; i++) { const x = i * 172 + (j % 2) * 86; const mid = Math.abs(x + 86 - 450) < 170 + (j < 5 ? 60 : 0) && j > 0; const out = mid ? b : 0; if (out >= 1) continue; group(c, { x: x + 86 + (x > 380 ? 1 : -1) * out * 200, y: y + 61 + out * 700 * (0.6 + rnd(i + j)), r: out * (rnd(i * 3 + j) - 0.5) * 4 }, () => { rr(c, -83, -58, 166, 116, 10, ['#d9b58a', '#cba478', '#e4c49c'][Math.abs(i * 2 + j) % 3]); rr(c, -83, 34, 166, 24, 10, 'rgba(110,60,40,.28)'); }); } }
  for (let i = 0; i < 5; i++) line(c, [[450, 420], [450 + Math.cos(i * 1.3 + 0.3) * 260, 420 + Math.sin(i * 1.3 + 0.3) * 260]], 11, '#7a4a3a', k(1, 0.4, 2) * (1 - b));
  c.restore();
  if (b > 0) {
    const W = mix(20, 330, b) * (1 - 0.62 * e);
    c.beginPath(); c.moveTo(450 - W * 0.8, 170); c.bezierCurveTo(450 - W, 500, 450 - W * 1.5, 800, mix(V.l - 60, 200, e), 1050); c.lineTo(V.l - 60, V.bot + 20); c.lineTo(V.r + 60, V.bot + 20); c.lineTo(mix(V.r + 60, 700, e), 1050); c.bezierCurveTo(450 + W * 1.5, 800, 450 + W, 500, 450 + W * 0.8, 170); c.closePath(); c.fillStyle = cmix('#0f7fb8', '#8a7a5a', e); c.fill();
    for (let i = 0; i < 9; i++) { const u = (i - 4) / 4; line(c, curve([[450 + u * W * 0.7, 180], [450 + u * W * 0.9, 460], [450 + u * W * 1.4, 760], [450 + u * W * 3, 1120]], 10), 22, i % 2 ? cmix('#3fb0e4', '#a89674', e) : cmix('#d6f4ff', '#c4b490', e)); }
    for (let i = 0; i < 26; i++) { const q = (t * 0.7 + rnd(i)) % 1; disc(c, 450 + (rnd(i * 3) - 0.5) * 1300, 1060 - Math.sin(q * Math.PI) * 130, 34 * (1 - q) + 9, rgba('#ffffff', 0.85 * (1 - e))); }
  }
  if (e > 0) { band(c, mix(V.bot, 1010, e), V.bot + 20, '#9a7f56'); for (let i = 0; i < 4; i++) { const x = 130 + i * 210; line(c, [[x, 1040], [x + 10, 1040 - 190 * e]], 13, '#5a3a2a'); for (const a of [-2.3, -1.9, -1.2, -0.8]) line(c, [[x + 6, 1040 - 110 * e], [x + 6 + Math.cos(a) * 110 * e, 1040 - 110 * e + Math.sin(a) * 110 * e]], 7, '#5a3a2a'); for (let j = 0; j < 7; j++) disc(c, x + (rnd(i * 9 + j) - 0.5) * 170, 900 + rnd(i * 5 + j) * 70, 8 * e, '#8fa83a'); } }
}
// A hundred years scratched on a wall, five and five and five; and a bowl of fruit as fresh as that morning.
function hundred(c, { t, k }) {
  const n = 5 + 95 * k(1, 0, 6, E.lin);
  const f = k(2, 0, 2, E.back);
  fill(c, '#4a5560');
  for (let i = 0; i < 26; i++) shapeOf(c, pRough(V.l + rnd(i) * (V.r - V.l), V.top + rnd(i * 3) * 1500, 90 + 120 * rnd(i * 5), 60 + 60 * rnd(i * 7), i, 0.18, 9), i % 2 ? '#525e6a' : '#434d58');
  let m = 0;
  for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) for (let q = 0; q < 5; q++) { m++; if (m > n) break; const x = 86 + i * 200; const y = 60 + j * 150; const w = (rnd(m) - 0.5) * 9; if (q < 4) line(c, [[x + q * 34 + w, y], [x + q * 34 - w, y + 100]], 11, '#e8dcc4'); else line(c, [[x - 20, y + 84], [x + 124, y + 18]], 11, '#ff9a5c'); }
  if (f > 0 || k(0) > 0) { const s = 0.4 + 0.6 * Math.max(f, k(0, 0.6, 1.2, E.back) * 1); group(c, { x: 450, y: 1030, s: s * 1.05 }, () => { for (let i = 0; i < 9; i++) { const r = i < 5 ? 0 : i < 8 ? 1 : 2; const p = i < 5 ? i - 2 : i < 8 ? i - 6 : 0; const col = ['#7a3fa0', '#e2404a', '#ffb52e', '#8fcf4a', '#ff7a3c'][(i * 2) % 5]; disc(c, p * 74, -70 - r * 60, 45, col); disc(c, p * 74 - 14, -86 - r * 60, 11, '#ffffff'); if (i % 2) leafShape(c, p * 74, -110 - r * 60, 44, 13, -0.6, '#4fae5a'); } shapeOf(c, (g) => { g.moveTo(-220, -66); g.lineTo(220, -66); g.bezierCurveTo(200, 60, 110, 84, 0, 84); g.bezierCurveTo(-110, 84, -200, 60, -220, -66); g.closePath(); }, '#ffd9a0'); shapeOf(c, (g) => { g.moveTo(60, -66); g.lineTo(220, -66); g.bezierCurveTo(200, 60, 110, 84, 30, 84); g.closePath(); }, '#e8b070'); }); }
}
// A whole town from one corner, white on blue; and one line of steps, running down through the middle of it.
function yasin(c, { t, k }) {
  const g = k(0, 1, 4, E.lin);
  const q = k(2, 0, 2.4);
  fill(c, cmix('#1f6fc4', '#3a4460', q));
  const P = iso(450, -330, 118);
  for (let x = -4; x < 14; x++) for (let y = -4; y < 14; y++) {
    if (x === y || x === y + 1) continue; // the street
    const [a, b] = P(x, y); if (a < V.l - 130 || a > V.r + 130 || b < V.top - 160 || b > V.bot + 100) continue;
    const h = 0.35 + 0.75 * rnd(x * 7 + y * 13);
    const W = [['#ffffff', '#cfe0f4', '#9fbce0'], ['#fff2dc', '#f0cfa8', '#d8a888'], ['#e4f0ff', '#b8d0ee', '#8aa8d8']][Math.abs(x * 3 + y) % 3].map((z) => cmix(z, '#59627c', q * 0.8));
    isoHouse(c, P, x + 0.08, y + 0.08, 0.84, 0.84, h, W, { roof: rnd(x + y * 9) > 0.72 ? 'dome' : 'flat', win: 1, lit: q > 0.5 ? '#2a3148' : '#ffb52e' });
  }
  const R = []; for (let i = 0; i < 12; i++) R.push(P(i * 1.1 + 0.98, i * 1.1 + 0.5));
  if (g > 0) steps(c, R, g, { n: 44, s0: 1.5, s1: 1.5, col: '#ff5a3c', a: 0.95 });
  const e = k(1, 0, 2, E.back); if (e > 0 && q < 1) { const [x, y] = R[8]; for (let i = 0; i < 9; i++) leafShape(c, x, y, 130 * e, 34 * e, (i / 9) * TAU + t * 0.04, i % 2 ? '#8ff0a8' : '#ffffff', '#3fae6a'); disc(c, x, y, 27 * e, '#ffd257'); }
}
// A stone sliced and polished: band inside band inside band, and right at the middle, one mustard seed.
function luqman(c, { t, k }) {
  const g = k(2, 0, 4);
  const z = mix(1, 1.5, g);
  fill(c, '#241f3a');
  const C = ['#5a4a6a', '#8a6a7a', '#e8d8c8', '#2f8f94', '#8fd0c4', '#f4efe0', '#c9607a', '#5a2a5a', '#f0a888', '#fff4e0', '#2f6f8a', '#1f3f5a', '#c8e4e0', '#ffffff'];
  C.forEach((col, i) => { const r = 470 * (1 - (i / C.length) ** 0.9) * z + 26; const [a, b] = [r * 1.02, r * 1.12]; shapeOf(c, pRough(450, 540, a, b, 21, 0.13, 13, i * 0.02), col); });
  for (let i = 0; i < 10; i++) shapeOf(c, pRough(450 + (rnd(i) - 0.5) * 60, 540 + (rnd(i * 3) - 0.5) * 60, 10 + 6 * rnd(i), 6, i, 0.2, 7), 'rgba(140,200,210,.6)');
  const s = Math.max(0.6, g * 1.5);
  if (g > 0) for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; line(c, [[450 + Math.cos(a) * 44, 540 + Math.sin(a) * 44], [450 + Math.cos(a) * (44 + 46 * g), 540 + Math.sin(a) * (44 + 46 * g)]], 7, '#ffb52e', g); }
  disc(c, 450, 540, 14 * s, '#e09a1f'); disc(c, 447, 537, 9 * s, '#ffd257');
}
// A week as seven strips of sea. Six lie still. On one of them the water is alive.
function sabbath(c, { t, k }) {
  const g = k(0, 0.4, 2.6);
  const C = ['#7fd0d8', '#62bfce', '#48acc4', '#ffd46a', '#3298b8', '#2184a8', '#146f96'];
  for (let i = 0; i < 7; i++) {
    const y0 = i ? -20 + i * 160 : V.top - 20; const y1 = i === 6 ? V.bot + 20 : 140 + i * 160;
    band(c, y0, y1 + 2, C[i]);
    const on = i === 3;
    if (!on) for (let j = 0; j < 3; j++) line(c, [[V.l - 20, 30 + i * 160 + j * 40], [V.r + 20, 30 + i * 160 + j * 40]], 4, 'rgba(255,255,255,.22)');
    else { for (let j = 0; j < 4; j++) { const P = []; for (let x = V.l - 20; x <= V.r + 30; x += 15) P.push([x, 486 + j * 34 + Math.sin(x / 34 + j * 2 - t * 3) * 10 * g]); line(c, P, 6, '#ffffff', 0.8); } for (let j = 0; j < 14; j++) { const x = V.l + ((j * 137 + 40) % (V.r - V.l)); const q = (t * 0.9 + rnd(j)) % 1; for (const s of [-1, 0, 1]) drop(c, x + s * 30 * q, 540 - Math.sin(q * Math.PI) * 74 * g + Math.abs(s) * 14, 10 * g * (1 - q * 0.4), '#ffffff', null); ripples(c, x, 556, t + rnd(j), '#ffffff', { n: 2, r: 46 * g, sq: 0.35, w: 4, sp: 0.6 }); } }
  }
  const w = k(1, 0, 2); if (w > 0) for (let i = 0; i < 7; i++) if (i !== 3) disc(c, V.r > 1000 ? 850 : 844, 60 + i * 160, 13 * w, 'rgba(255,255,255,.7)');
}
// A warning flag, blown straight out, as near and as loud as it can be made.
function warned(c, { t, k }) {
  const g = k(1, 0, 2.4);
  fill(c, ['#12263a', '#1d4258', '#2a6070']);
  for (let i = 0; i < 6; i++) { const P = []; for (let x = V.l - 40; x <= V.r + 40; x += 30) P.push([x, 90 + i * 60 + Math.sin(x / 150 + i * 2 - t) * 26]); line(c, P, 20, 'rgba(140,200,210,.12)'); }
  pattern.waves(c, ['#0f3a4a', '#0c3040', '#144a5c'], { h: 78, amp: 28, y0: 930, t: t * 2.4, len: 120 });
  line(c, [[150, V.bot], [150, 90]], 34, '#e8d4b0'); line(c, [[160, V.bot], [160, 90]], 10, '#b8925f'); disc(c, 150, 80, 32, '#ffd257');
  const T = []; const B = []; const n = 24; const amp = 24 + 26 * g;
  for (let i = 0; i <= n; i++) { const u = i / n; const x = 166 + u * 660; const w = Math.sin(u * 8 - t * 4.2) * amp * u; T.push([x, 150 + w + u * 40]); B.push([x - 24 * Math.sin(u * 5), 620 + w * 1.1 - u * 30]); }
  poly(c, [...T, [760, 390 + Math.sin(8 - t * 4.2) * amp], ...B.slice().reverse()], '#e2283a');
  for (let i = 0; i < n; i += 1) { const sh = Math.cos((i / n) * 8 - t * 4.2); if (sh > 0) poly(c, [T[i], T[i + 1], B[i + 1], B[i]], rgba('#7a0f24', 0.42 * sh)); else poly(c, [T[i], T[i + 1], B[i + 1], B[i]], rgba('#ff8a8a', -0.3 * sh)); }
  if (g > 0) for (let i = 0; i < 5; i++) { const y = 700 + i * 44; line(c, [[250, y], [mix(250, 640 - i * 60, g), y]], 13, '#fff0d8', 0.85 * g); }
}
// Two rows of doors. Above, open, and steps going out of them. Below, shut.
function aftermath(c, { t, k }) {
  const g = k(0, 0, 3);
  fill(c, '#e8b23a');
  pattern.bricks(c, '#e2a92f', { w: 150, h: 76, gap: 7, cols: ['#e2a92f', '#ecbb4a', '#dba028'], seed: 21, r: 8 });
  for (let j = 0; j < 2; j++) for (let i = -3; i < 7; i++) {
    const x = 165 + i * 285; if (x < V.l - 140 || x > V.r + 140) continue; const y = 470 + j * 560;
    shapeOf(c, pArch(x, y + 8, 226, 420), j ? '#5a1f34' : '#fff6e0'); shapeOf(c, pArch(x, y, 186, 380), j ? '#33101f' : '#8fe8e0');
    inside(c, pArch(x, y, 186, 380), () => { if (!j) { band(c, y - 380, y, '#a4ecf0'); disc(c, x + 40, y - 250, 32, '#fff6b8'); band(c, y - 90, y, '#7fd06a'); } else { rr(c, x - 93, y - 400, 90, 400, 0, '#7a2f44'); rr(c, x + 3, y - 400, 90, 400, 0, '#6a273a'); } });
    if (!j) { for (const s of [-1, 1]) { const w = mix(93, 34, g); poly(c, [[x + s * 93, y - 300], [x + s * (93 + (93 - w) * 0.7), y - 270], [x + s * (93 + (93 - w) * 0.7), y + 34], [x + s * 93, y]], '#1f8f8a'); if (g < 1) rr(c, s < 0 ? x - 93 : x + 93 - w, y - 320, w, 320, 0, rgba('#1f8f8a', 1 - g)); } steps(c, [[x, y - 20], [x + 10, y + 60], [x - 6, y + 150]], g, { n: 6, s0: 0.9, s1: 1.3, col: '#7a3a1f', a: 0.85 }); }
    else { const e = E.back(clamp(g * 2 - 0.4 - i * 0.06)); for (const r of [-0.5, 0.5]) group(c, { x, y: y - 160, r, s: Math.max(0, e) }, () => { rr(c, -128, -21, 256, 42, 6, '#c98a4a'); rr(c, -128, -21, 256, 12, 6, '#e4ae70'); for (const s of [-108, 108]) disc(c, s, 0, 7, '#5a2a1a'); }); }
  }
}
// The sky of the great stars, set out like a chart: gold on green, turning.
function boy(c, { t, k }) {
  const g = k(1, 0, 4, E.lin);
  fill(c, '#0f3f38');
  const X = 450; const Y = 540; const G = '#e8c46a';
  for (let i = 0; i < 60; i++) disc(c, V.l + rnd(i) * (V.r - V.l), V.top + rnd(i * 3) * 1500, 2 + 3 * rnd(i * 5), 'rgba(232,196,106,.6)');
  for (const [r, w] of [[430, 6], [404, 2.5], [290, 4], [150, 4], [136, 2]]) ring(c, X, Y, r, w, G);
  c.save(); c.translate(X, Y); c.rotate(t * 0.02);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; line(c, [[Math.cos(a) * 290, Math.sin(a) * 290], [Math.cos(a) * 404, Math.sin(a) * 404]], 2.5, G); for (let j = 1; j < 6; j++) line(c, [[Math.cos(a + j * 0.0873) * 404, Math.sin(a + j * 0.0873) * 404], [Math.cos(a + j * 0.0873) * 424, Math.sin(a + j * 0.0873) * 424]], 2, G); const P = Array.from({ length: 4 + (i % 3) }, (_, j) => { const b = a + 0.07 + (j / 5) * 0.4; const r = 312 + 78 * rnd(i * 7 + j); return [Math.cos(b) * r, Math.sin(b) * r]; }); line(c, P, 2, G, 0.8); P.forEach(([x, y], j) => disc(c, x, y, 5 + 4 * rnd(i + j), '#fff4cc')); }
  c.rotate(-t * 0.05);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; const e = i % 2 ? 1 : 0.3 + 0.7 * g; poly(c, [[Math.cos(a - 0.1) * 156, Math.sin(a - 0.1) * 156], [Math.cos(a) * mix(160, 278, e), Math.sin(a) * mix(160, 278, e)], [Math.cos(a + 0.1) * 156, Math.sin(a + 0.1) * 156]], i % 2 ? G : '#f0855a'); }
  c.restore();
  disc(c, X, Y, 120, '#145048');
  // when the hadith begins, green leaves in the middle: healed, by God's leave
  if (g > 0) for (const a of [-2.2, -1.57, -0.94]) leafShape(c, X, Y + 56, 116 * g, 32 * g, a, '#7fe08a', '#2f8a4a'); else sparkle(c, X, Y, 70, '#fff4cc', 1, t * 0.1);
}
// Every lamp on the plain, seen from above. One goes out at the center; then all of them are alight.
function lordScene(c, { t, k }) {
  const o = k(1, 0, 1.2);
  const l = k(1, 1.4, 3);
  fill(c, '#33172a');
  const n = V.r > 1000 ? 1050 : 800;
  for (let i = n; i >= 1; i--) {
    const a = i * 2.39996; const r = 33 * Math.sqrt(i); const x = 450 + Math.cos(a) * r; const y = 540 + Math.sin(a) * r;
    if (x < V.l - 20 || x > V.r + 20 || y > V.bot || y < V.top - 20) continue;
    const e = E.back(clamp(l * 2.6 - (r / 900) * 1.6)); const s = 13 + 2 * Math.sin(t * 3 + i);
    disc(c, x, y, 15, '#5a2c46'); if (e > 0) { disc(c, x, y, s * 1.25 * e, rgba('#ff7a2e', 0.55)); disc(c, x, y, s * 0.86 * e, '#ffc23f'); disc(c, x, y, s * 0.42 * e, '#fff6cc'); } else disc(c, x, y, 5, '#8a4a5a');
  }
  const m = 1 - o;
  disc(c, 450, 540, 46, '#33172a'); if (m > 0) { glow(c, 450, 540, 210, '#ffd98a', 0.7 * m); disc(c, 450, 540, 36 * m, '#ffc23f'); disc(c, 450, 540, 19 * m, '#fff6cc'); } else ring(c, 450, 540, 34, 5, '#8a4a5a');
}
// The trench from above, a red wound across black ground; along its edge, footprints that do not step back.
function trench(c, { t, k }) {
  const g = k(0, 0, 3.4);
  fill(c, '#17130f');
  pattern.waves(c, ['#17130f', '#1d1813', '#211b15'], { h: 88, amp: 20, len: 200 });
  const Q = curve([[V.l - 80, 120], [140, 260], [330, 210], [470, 430], [640, 470], [600, 700], [760, 860], [V.r + 100, 930]], 16);
  const m = Math.max(2, Math.floor(Q.length * g)); const P = Q.slice(0, m);
  const jag = (w, s) => { const A = []; const B = []; P.forEach(([x, y], i) => { const [a, b] = [P[Math.max(0, i - 1)], P[Math.min(P.length - 1, i + 1)]]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; const n = [-(b[1] - a[1]) / L, (b[0] - a[0]) / L]; const j = w * (0.8 + 0.4 * Math.sin(t * 3 + i * 1.7 + s)) + (i % 2 ? w * 0.18 : 0); A.push([x + n[0] * j, y + n[1] * j]); B.unshift([x - n[0] * j, y - n[1] * j]); }); return [...A, ...B]; };
  line(c, P, 250, '#2e1712'); line(c, P, 214, '#4a1a12');
  poly(c, jag(92, 0), '#c22a1a'); poly(c, jag(68, 2), '#f05a1f'); poly(c, jag(42, 4), '#ffa02e'); poly(c, jag(19, 6), '#ffe27a');
  for (let i = 0; i < 26; i++) { const [x, y] = P[Math.floor(rnd(i) * (P.length - 1))]; const q = (t * 0.5 + rnd(i * 3)) % 1; disc(c, x + (rnd(i * 5) - 0.5) * 160 + q * 60, y - q * 150, 7 * (1 - q) + 1, rgba('#ffb84a', 1 - q)); }
  const s = k(0, 2, 2);
  for (let i = 4; i < Q.length - 6; i += 4) { const [a, b] = [Q[i - 1], Q[i + 1]]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]); const x = Q[i][0] - ((b[1] - a[1]) / L) * 176; const y = Q[i][1] + ((b[0] - a[0]) / L) * 176; const e = clamp(s * 2 - i / Q.length); if (e <= 0 || Q.some(([p, q]) => Math.hypot(p - x, q - y) < 160)) continue; const r = Math.atan2(b[1] - a[1], b[0] - a[0]); group(c, { x, y, r, s: e }, () => { for (const d of [-1, 1]) { oval(c, d * 17, 4, 11, 19, '#fff0c0', 0); oval(c, d * 17, 30, 9, 9, '#fff0c0', 0); } }); }
  const w = k(2, 0, 2); if (w > 0) { const x = 300, y = 800; ripples(c, x, y, t, '#fff0c0', { n: 4, r: 330, sq: 1, w: 7, a: w }); group(c, { x, y, s: 1.3 * w }, () => { rr(c, -62, -46, 124, 82, 34, '#fff6dc'); poly(c, [[-18, 30], [14, 30], [-24, 66]], '#fff6dc'); for (const d of [-28, 0, 28]) disc(c, d, -5, 8, '#f05a1f'); }); }
}
export default {
  cave,
  awakening,
  qarnayn,
  ironwall,
  gardens,
  harvest,
  dam,
  hundred,
  yasin,
  luqman,
  sabbath,
  warned,
  aftermath,
  boy,
  lord: lordScene,
  trench,
};
