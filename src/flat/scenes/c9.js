// Chapter 9: Yaqub and Yusuf. A dream, a well, a shirt, seven ears of grain.
// Yaqub's camp from one corner: ten tents on one side, two close beside the great one.
import { band, clamp, cmix, disc, E, FIRE, flame, glow, group, line, mix, oval, poly, rgba, ring, rnd, rr, sparkle, TAU, V } from '../kit.js';
import { P, shirt } from '../things.js';
import { curve } from '../lands.js';
import { bars, drop, fill, inside, iso, isoFace, leafShape, onRim, paper, pattern, pDisc, pDome, pRough, rays, shapeOf } from '../views.js';

function household(c, { t, k }) {
  fill(c, '#a8d85a');
  const P = iso(450, 130, 112);
  for (let i = -8; i < 16; i++) for (let j = -8; j < 16; j++) if ((i + j) % 2 === 0) isoFace(c, P, [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], '#b4e068');
  const far = k(1, 0, 2.4);
  const T = (x, y, s, C, e) => { const [X, Y] = P(x, y); const u = 112 * s * e; if (u < 1) return; oval(c, X + u * 0.2, Y + u * 0.1, u * 1.05, u * 0.4, 'rgba(90,30,60,.22)'); for (let i = 0; i < 6; i++) poly(c, [[X - u + (i * u) / 3, Y + Math.sin((i / 6) * Math.PI) * u * 0.34], [X, Y - u * 1.1], [X - u + ((i + 1) * u) / 3, Y + Math.sin(((i + 1) / 6) * Math.PI) * u * 0.34]], i % 2 ? C[0] : C[1]); poly(c, [[X - u * 0.17, Y + u * 0.33], [X, Y - u * 0.35], [X + u * 0.17, Y + u * 0.33]], C[2]); line(c, [[X, Y - u * 1.1], [X, Y - u * 1.3]], 5, '#7a3a4a'); };
  const L = [];
  for (let i = 0; i < 10; i++) { const a = 2.55 + (i / 9) * 2.9; L.push([3.2 + Math.cos(a) * mix(1.9, 2.55, far), 3.2 + Math.sin(a) * mix(1.9, 2.55, far), 0.5, i % 2 ? ['#3f8ad8', '#e8f2ff', '#1f3f7a'] : ['#2fa38a', '#e6fff4', '#0f5a52'], 0.2 + i * 0.12]); }
  L.push([3.2, 3.2, 1.05, ['#e2474c', '#fff0d8', '#6a1a34'], 0]);
  L.push([4.6, 3.5, 0.52, ['#ffb52e', '#fff8e0', '#8a4a1f'], 1.5], [3.7, 4.7, 0.52, ['#ffb52e', '#fff8e0', '#8a4a1f'], 1.7]);
  L.sort((a, b) => a[0] + a[1] - b[0] - b[1]).forEach(([x, y, s, C, d]) => T(x, y, s, C, k(0, d, 0.9, E.back)));
  for (const [x, y] of [[4.3, 3.45], [3.6, 4.2]]) { const [X, Y] = P(x, y); disc(c, X, Y + 8, 9 * far, '#e2474c'); }
}
// Eleven stars, a sun and a moon on long threads of gold, each of them tipping over toward the ground.
function stars11(c, { t, k }) {
  const b = k(2, 0, 2.6);
  fill(c, '#101a5c');
  for (let i = 6; i > 0; i--) disc(c, 450, 1180, i * 210, i % 2 ? '#16237a' : '#101a5c');
  for (let i = 0; i < 70; i++) sparkle(c, V.l + rnd(i) * (V.r - V.l), V.top + rnd(i * 3) * 1500, 7 + 8 * rnd(i * 5), '#8f9fe8', 0.35 + 0.35 * Math.sin(t * 1.4 + i) * k(0));
  const hang = (x, y, a, d, fn) => { if (!k(1)) return; const e = k(1, d, 1.2, E.back); const Y = mix(-200, y, e) + b * 70; const w = Math.sin(t * 0.9 + x) * 0.03; line(c, [[x, V.top - 20], [x + w * 200, Y - 60]], 4, '#d9b45a'); group(c, { x: x + w * 200, y: Y, r: w + b * a }, fn); };
  for (let i = 0; i < 11; i++) {
    const u = (i - 5) / 5;
    hang(450 + u * 400, 270 + (1 - u * u) * 170 + (i % 2) * 110, -u * 0.5 + 0.2, i * 0.13, () => { const P = []; for (let j = 0; j < 10; j++) { const a = (j / 10) * TAU - Math.PI / 2; const r = j % 2 ? 22 : 52; P.push([Math.cos(a) * r, Math.sin(a) * r]); } poly(c, P, '#ffd257'); poly(c, [P[0], [0, 0], P[9], P[0]], '#fff0b0'); poly(c, [P[2], [0, 0], P[3], P[2]], '#e8a83a'); poly(c, [P[4], [0, 0], P[5], P[4]], '#e8a83a'); });
  }
  hang(250, 760, 0.45, 1.5, () => { disc(c, 0, 0, 104, '#ff8f2e'); disc(c, 0, 0, 86, '#ffb84a'); for (let i = 0; i < 14; i++) onRim(c, 0, 0, 108, (i / 14) * TAU, () => poly(c, [[-13, 0], [0, -40], [13, 0]], '#ff8f2e')); });
  hang(650, 760, -0.45, 1.8, () => { disc(c, 0, 0, 98, '#dfe6ff'); disc(c, 38, -18, 80, '#16237a'); });
}
// From the bottom of the well: rings of stone, and one round piece of sky a long way up.
function wellScene(c, { t, k }) {
  const d = k(1, 0, 3);
  const n = k(2, 0, 3);
  fill(c, '#0a1420');
  const X = 450;
  const Y = 440;
  for (let r = 13; r >= 0; r--) {
    const R = 150 + r * r * 7.2 + r * 14;
    const R2 = 150 + (r - 1) * (r - 1) * 7.2 + (r - 1) * 14;
    const m = Math.round(12 + r * 0.6);
    const q = clamp(1 - r / 12) * (1 - d * 0.35);
    for (let i = 0; i < m; i++) {
      const a0 = ((i + (r % 2) * 0.5) / m) * TAU + 0.016;
      const a1 = ((i + 1 + (r % 2) * 0.5) / m) * TAU - 0.016;
      c.beginPath();
      c.arc(X, Y, R - 3, a0, a1);
      c.arc(X, Y, Math.max(1, r ? R2 + 3 : 0), a1, a0, true);
      c.closePath();
      c.fillStyle = cmix('#131f30', ['#6f8fa0', '#5f7f94', '#7d9ba8'][Math.floor(rnd(i + r * 9) * 3)], q * 0.9 + 0.05);
      c.fill();
    }
  }
  disc(c, X, Y, 152, '#d8e8ec');
  inside(c, pDisc(X, Y, 138), () => {
    c.fillStyle = cmix('#6fd8f5', '#251a5a', n);
    c.fillRect(X - 150, Y - 150, 300, 300);
    bars(c, X - 30 + ((t * 8) % 120), Y - 40, 0.5, '#ffffff', 1 - n);
    if (n > 0) { for (let i = 0; i < 9; i++) sparkle(c, X - 100 + rnd(i) * 200, Y - 100 + rnd(i + 9) * 200, 7 + 6 * rnd(i), '#ffffff', n); shirt(c, X + 8, Y + 6 * Math.sin(t), 0.52 * n, { sway: Math.sin(t) }); }
  });
  // the light that reaches him
  poly(c, [[X - 100, Y + 60], [X + 100, Y + 60], [X + 260, V.bot], [X - 260, V.bot]], rgba('#bfeaf5', 0.1 + 0.12 * k(1, 1, 2)));
  oval(c, X, 1120, 230, 60, rgba('#bfeaf5', 0.16 + 0.2 * k(1, 1, 2)));
}
// Counting it out: a few thin coins on a merchant's bright cloth, and the rope and bucket beside them.
function caravan(c, { t, k }) {
  fill(c, '#12b5b0');
  for (let i = -8; i < 16; i++) { line(c, [[V.l - 40, i * 130], [V.r + 40, i * 130 + 260]], 16, '#0f9f9c'); line(c, [[V.l - 40, i * 130 + 30], [V.r + 40, i * 130 + 290]], 5, '#ffd257'); }
  const b = k(0, 0, 2) * (1 - k(2, 0, 1.6) * 0.0);
  line(c, curve([[620, V.top - 20], [700, 160], [560, 250], [700, 350], [600, 420]], 12), 26, '#8a5a34');
  line(c, curve([[620, V.top - 20], [700, 160], [560, 250], [700, 350], [600, 420]], 12), 16, '#d9a25a');
  group(c, { x: 640, y: 330, s: b }, () => { disc(c, 12, 16, 176, 'rgba(0,70,80,.3)'); disc(c, 0, 0, 176, '#7a4030'); disc(c, 0, 0, 156, '#a85a3c'); disc(c, 0, 0, 132, '#3a1f34'); ring(c, 0, 0, 166, 8, '#e0a45a'); if (k(1) < 0.5) disc(c, 0, 0, 118, '#2f8ad0'); line(c, curve([[-150, 40], [0, 90], [150, 40]], 8), 14, '#e0a45a'); });
  const L = [[210, 620], [360, 560], [300, 760], [470, 720], [170, 830], [430, 900], [590, 830], [330, 990]];
  L.forEach(([x, y], i) => { const e = k(2, 0.2 + i * 0.3, 0.7, E.back); if (e <= 0) return; group(c, { x, y: y - (1 - e) * 120, r: i, s: 0.6 + 0.4 * e, a: e * 2 }, () => { disc(c, 7, 9, 66, 'rgba(0,70,80,.35)'); disc(c, 0, 0, 66, '#a9b6c8'); disc(c, -2, -3, 60, '#e6edf6'); ring(c, 0, 0, 46, 5, '#a9b6c8'); for (let j = 0; j < 8; j++) rr(c, -3 + Math.cos(j * 0.785) * 28, -3 + Math.sin(j * 0.785) * 28, 7, 7, 2, '#8a98b0'); rr(c, -14, -14, 28, 28, 4, '#a9b6c8'); }); });
}
// The Aziz's house: painted lotus pillars, wall to wall.
function aziz(c, { t, k }) {
  fill(c, '#fbe8b8');
  for (let i = 0; i < 7; i++) rr(c, V.l + ((V.r - V.l) * i) / 7 + 6, 330, (V.r - V.l) / 7 - 12, 610, 6, i % 2 ? '#f5dc9c' : '#fdf0cc');
  const g = k(0, 0, 2.6);
  const C = ['#d8433a', '#1c8f8f', '#2456a8', '#f0a62e'];
  for (const x of [-450, -150, 150, 450, 750, 1050, 1350]) {
    if (x < V.l - 200 || x > V.r + 200) continue;
    const h = mix(300, 900, g);
    rr(c, x - 72, 990 - h + 60, 144, h - 60, 10, '#fff6e0');
    rr(c, x + 24, 990 - h + 60, 48, h - 60, 10, '#ecd0a0');
    for (let j = 0; j < 9; j++) { const y = 950 - j * 88; if (y < 990 - h + 90) break; rr(c, x - 76, y - 60, 152, 44, 4, C[j % 4]); if (j % 2) for (let q = 0; q < 5; q++) poly(c, [[x - 66 + q * 30, y - 20], [x - 54 + q * 30, y - 56], [x - 42 + q * 30, y - 20]], '#fff6e0'); else for (let q = 0; q < 5; q++) disc(c, x - 54 + q * 27, y - 38, 9, '#fff6e0'); }
    const y0 = 990 - h + 70;
    for (let q = -3; q <= 3; q++) leafShape(c, x, y0 + 40, 190 - Math.abs(q) * 14, 34, -Math.PI / 2 + q * 0.27, q % 2 ? '#1c8f8f' : '#46bfa8', '#0c5f66');
    rr(c, x - 60, y0 + 24, 120, 26, 8, '#d8433a');
  }
  band(c, V.top - 20, 70, '#2456a8');
  for (let i = -8; i < 18; i++) { const x = 40 + i * 82; disc(c, x, 6, 27, '#f0a62e'); disc(c, x, 6, 16, '#d8433a'); }
  band(c, 70, 92, '#f0a62e');
  band(c, 990, V.bot + 20, '#d9a45c');
  band(c, 990, 1012, '#d8433a');
  const p = k(1, 0, 2.4, E.back);
  if (p > 0) for (const x of [-300, 0, 300, 600, 900, 1200]) for (let i = 0; i < 5; i++) { const s = (i - 2) * 0.22; line(c, [[x, 1010], [x + s * 160 * p, 1010 - 300 * p]], 9, '#2f8f5a'); leafShape(c, x + s * 160 * p, 1010 - 290 * p, 76 * p, 24 * p, -1.57 + s, '#ff8fb0', '#d8436f'); leafShape(c, x + s * 160 * p, 1010 - 290 * p, 70 * p, 18 * p, -1.57 + s + 0.4, '#ffc4d4', '#d8436f'); }
}
// The cloth itself, so near that the tear runs from the top of the picture to the bottom.
function torn(c, { t, k }) {
  const r = k(1, 0, 2.2);
  fill(c, '#ffb52e');
  rays(c, 450, 560, 20, ['#ffc452', '#ffb52e'], t * 0.02);
  const E1 = (q) => { const P = []; for (let i = 0; i <= 26; i++) { const y = V.top - 40 + (i / 26) * (V.bot - V.top + 80); const w = r * (150 * Math.sin((i / 26) * Math.PI * 0.86 + 0.25)); P.push([450 + q * (4 + Math.max(0, w)) + (i % 2 ? 18 : -14) * (0.25 + 0.75 * r) + rnd(i) * 16, y]); } return P; };
  for (const q of [-1, 1]) {
    const P = E1(q);
    const X = q < 0 ? V.l - 40 : V.r + 40;
    poly(c, [...P.map(([x, y]) => [x - q * 14, y + 16]), [X, V.bot + 60], [X, V.top - 60]], 'rgba(120,50,20,.3)');
    poly(c, [...P, [X, V.bot + 60], [X, V.top - 60]], q < 0 ? '#ffffff' : '#f0f3fb');
    for (let i = 1; i < 6; i++) { const x = 450 + q * (90 + i * 74); poly(c, [[x, V.top - 20], [x + q * 34, V.top - 20], [x + q * (60 + Math.sin(t * 0.8 + i) * 8), V.bot], [x + q * 40, V.bot]], '#dbe1f0'); }
    for (let i = 0; i < 26; i++) { const [x, y] = P[i]; if (i % 2) line(c, [[x, y], [x - q * (22 + 20 * rnd(i)) * r, y + 14]], 4, '#e6eaf6'); }
    for (let i = 0; i < 24; i++) line(c, [[450 + q * 420, V.top + i * 84], [450 + q * 420, V.top + i * 84 + 44]], 7, '#b4bfdc');
  }
}
// The banquet table from above: a fruit and a knife at every place.
function banquet(c, { t, k }) {
  const h = k(2, 0, 2.6);
  fill(c, '#7ad8c8');
  pattern.checks(c, '#7ad8c8', '#8ce2d4', 90);
  disc(c, 466, 566, 400, 'rgba(10,90,100,.25)');
  disc(c, 450, 540, 400, '#fff4e4');
  ring(c, 450, 540, 372, 7, '#ff8f7a');
  disc(c, 450, 540, 120, '#ff8f7a');
  for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU; disc(c, 450 + Math.cos(a) * 70, 540 + Math.sin(a) * 70, 24, i % 2 ? '#8f3fa8' : '#a85ac4'); disc(c, 450 + Math.cos(a) * 34, 540 + Math.sin(a) * 34, 24, i % 2 ? '#a85ac4' : '#8f3fa8'); }
  const n = 7;
  const s = k(1, 0.6, 1);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + 0.2;
    const e = k(0, 0.2 + i * 0.16, 0.8, E.back);
    group(c, { x: 450 + Math.cos(a) * 262, y: 540 + Math.sin(a) * 262, r: a + Math.PI / 2, s: e }, () => {
      disc(c, 0, 0, 82, '#2456a8'); disc(c, 0, 0, 70, '#ffffff'); disc(c, 0, 0, 52, '#e6edf8');
      disc(c, -6, 4, 38, '#ff9a2e'); disc(c, -14, -6, 14, '#ffc46a');
      if (i % 2) { disc(c, -6, 4, 32, '#ffd88a'); for (let j = 0; j < 8; j++) line(c, [[-6, 4], [-6 + Math.cos(j * 0.785) * 30, 4 + Math.sin(j * 0.785) * 30]], 4, '#ff9a2e'); }
      group(c, { x: 70 + s * (20 + rnd(i) * 40), y: 10 + s * rnd(i + 5) * 50, r: s * (rnd(i + 2) - 0.5) * 3 }, () => { rr(c, -9, 6, 18, 60, 8, '#7a3a44'); poly(c, [[-9, 6], [9, 6], [9, -66], [-2, -80], [-9, -60]], '#9fb0cc'); poly(c, [[2, 6], [9, 6], [9, -66], [2, -74]], '#dfe8f6'); });
    });
  }
  if (h > 0) for (let i = 0; i < (V.r - V.l) / 170 + 2; i++) poly(c, [[V.l + i * 170 - 60, V.top - 20], [V.l + i * 170 + 10, V.top - 20], [V.l + i * 170 + 210, V.bot + 20], [V.l + i * 170 + 140, V.bot + 20]], rgba('#0f2a4a', 0.5 * h));
}
// Two dreams, one over the other: grapes over a cup, and a tray of bread with crumbs scattered from it.
function prison(c, { t, k }) {
  fill(c, '#3f4a1f');
  pattern.bricks(c, '#4a5726', { w: 200, h: 100, gap: 10, cols: ['#4a5726', '#55632c', '#434f22'], seed: 12, r: 10 });
  const a = k(1, 0, 1.4, E.back);
  const b = k(1, 1.4, 1.4, E.back);
  const bob = Math.sin(t) * 8;
  if (a > 0) group(c, { x: 330, y: 320 + bob, s: a }, () => {
    disc(c, 0, 0, 270, '#f4ecd0'); disc(c, 0, 0, 248, '#b58ae8');
    [[0, -150], [-46, -120], [46, -120], [-70, -70], [0, -74], [70, -70], [-38, -24], [38, -24], [0, 20]].forEach(([x, y], i) => { disc(c, x, y, 38, i % 2 ? '#5a2a9a' : '#6f3ab4'); disc(c, x - 12, y - 13, 10, '#c4a0f0'); });
    leafShape(c, 0, -178, 110, 34, -0.4, '#7ac04a', '#4a8a34'); line(c, [[0, -180], [-20, -226]], 11, '#6a4a2a');
    for (let i = 0; i < 3; i++) { const q = (t * 0.6 + i / 3) % 1; drop(c, 0, mix(60, 140, q), 13, '#8f3fb8'); }
    shapeOf(c, (g) => { g.moveTo(-74, 120); g.lineTo(74, 120); g.bezierCurveTo(70, 200, 34, 214, 0, 214); g.bezierCurveTo(-34, 214, -70, 200, -74, 120); g.closePath(); }, '#ffd257'); oval(c, 0, 122, 72, 16, '#8f3fb8');
  });
  if (b > 0) group(c, { x: 580, y: 800 - bob, s: b }, () => {
    disc(c, 0, 0, 270, '#f4ecd0'); disc(c, 0, 0, 248, '#f08a4a');
    oval(c, 8, 84, 206, 74, 'rgba(110,40,20,.3)'); oval(c, 0, 60, 206, 74, '#8a4a34'); oval(c, 0, 50, 190, 62, '#c97f4a');
    [[-96, 34], [96, 34], [0, 54], [-50, -6], [52, -6], [0, -46]].forEach(([x, y]) => { oval(c, x, y, 72, 46, '#d98f3f'); oval(c, x - 4, y - 8, 62, 34, '#ffc46a'); for (let j = -1; j < 2; j++) line(c, [[x - 10 + j * 26, y - 24], [x - 20 + j * 26, y + 4]], 6, '#e0963f'); });
    for (let i = 0; i < 9; i++) { const q = (t * 0.35 + rnd(i)) % 1; group(c, { x: (rnd(i * 3) - 0.5) * 330 + q * 40, y: mix(-10, -210, q), r: i + t, a: 1 - q }, () => rr(c, -10, -7, 20, 14, 5, '#fff0d0')); }
  });
  const w0 = 1 - k(1, 0, 1.4);
  if (w0 > 0) { c.save(); c.globalAlpha *= w0; glow(c, 450, 380, 420, '#ffe9a0', 0.5); poly(c, [[300, 540], [600, 540], [780, 1300], [120, 1300]], 'rgba(255,240,180,.12)'); rr(c, 274, 204, 352, 352, 14, '#2a3214'); rr(c, 300, 230, 300, 300, 6, '#8fd8f0'); disc(c, 520, 310, 34, '#fff3b0'); c.restore(); }
  const g = 1 - k(1, 0, 2) * 0.55;
  for (const x of [120, 340, 560, 780]) { c.globalAlpha = g; rr(c, x - 16, V.top - 20, 32, V.bot + 200, 6, '#1a2010'); c.globalAlpha = 1; }
}
// Seven green ears and seven dry ones, standing round like the hours.
function cows(c, { t, k }) {
  const dry = k(2, 0, 3);
  fill(c, '#5a3fd8');
  disc(c, 450, 540, 520, '#6648e4');
  disc(c, 450, 540, 170, '#7a5cf0');
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * TAU + Math.PI / 14;
    const right = i < 7;
    const e = right ? k(0, 0.2 + i * 0.12, 1, E.back) : Math.max(0.0, k(2, (i - 7) * 0.16, 1, E.back));
    if (e <= 0.02) continue;
    const C = right ? ['#8fe04a', '#4fae34', '#c8f58a'] : ['#e0a45a', '#a8683a', '#f5d0a0'];
    group(c, { x: 450 + Math.sin(a) * 176, y: 540 - Math.cos(a) * 176, r: a + Math.sin(t * 0.9 + i) * 0.02 + (right ? 0 : 0.12), s: e }, () => {
      line(c, [[0, 0], [0, -110]], 11, C[1]);
      for (let j = 0; j < 6; j++) for (const s of [-1, 1]) { leafShape(c, 0, -96 - j * 30, right ? 60 : 44, right ? 19 : 10, -Math.PI / 2 + s * 0.52, s < 0 ? C[0] : C[1]); line(c, [[s * 26, -140 - j * 30], [s * 54, -190 - j * 30]], 3, C[2]); }
      leafShape(c, 0, -276, 62, right ? 19 : 11, -Math.PI / 2, C[0]);
      if (right) leafShape(c, 0, -30, 80, 13, -0.6, C[0]);
    });
  }
  // seven fat tracks and seven thin ones
  const m = k(1, 0, 2);
  for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU; for (const q of [-1, 1]) { oval(c, 450 + Math.cos(a) * 96 + q * 9, 540 + Math.sin(a) * 96, mix(0, 10, m), mix(0, 17, m), '#d6c8ff'); oval(c, 450 + Math.cos(a + 0.45) * 52 + q * 5, 540 + Math.sin(a + 0.45) * 52, mix(0, 4, m), mix(0, 13, m), '#ffb0a0'); } }
}
// The chain, open.
function innocence(c, { t, k }) {
  const o = k(1, 0, 1.6, E.back);
  fill(c, ['#ffffff', '#d6f3f0']);
  rays(c, 450, 500, 24, ['rgba(80,200,190,.13)', 'rgba(255,255,255,0)'], t * 0.02);
  const link = (x, y, r, C = ['#4a5a7a', '#6f82a8']) => group(c, { x, y, r }, () => { for (const [d, col, w] of [[10, 'rgba(40,80,100,.18)', 46], [0, C[0], 46], [-6, C[1], 22]]) { c.beginPath(); c.roundRect(-104, -58 + d, 208, 116, 58); c.lineWidth = w; c.strokeStyle = col; c.stroke(); } });
  const d = o * 130;
  link(-20 - d * 0.3, 260 - d * 0.2, 0.55); link(140 - d * 0.5, 390 - d * 0.1, 0.75);
  link(930 + d * 0.3, 760 + d * 0.3, 0.55); link(780 + d * 0.5, 660 + d * 0.3, 0.8);
  if (V.r > 1000) for (let i = 1; i < 6; i++) { link(-20 - d * 0.3 - i * 160, 260 - i * 110, i % 2 ? 0.75 : 0.55); link(930 + d * 0.3 + i * 160, 760 + d * 0.3 + i * 100, i % 2 ? 0.8 : 0.55); }
  // the middle ring has come apart
  for (const s of [-1, 1]) group(c, { x: 450 + s * d * 0.9, y: 520 + s * d * 0.5, r: 0.62 + s * o * 0.25 }, () => { for (const [q, col, w] of [[12, 'rgba(40,80,100,.18)', 60], [0, '#e0962e', 60], [-8, '#ffc95a', 28]]) { c.beginPath(); c.arc(0, q, 118, s < 0 ? Math.PI * 0.52 : -Math.PI * 0.48, s < 0 ? Math.PI * 1.48 : Math.PI * 0.48); c.lineWidth = w; c.lineCap = 'butt'; c.strokeStyle = col; c.stroke(); } });
  if (o > 0) for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; line(c, [[450 + Math.cos(a) * 60 * o, 520 + Math.sin(a) * 60 * o], [450 + Math.cos(a) * 110 * o, 520 + Math.sin(a) * 110 * o]], 10, '#2fb5a8', o); }
  const g = k(1, 1.4, 1.6, E.back);
  if (g > 0) shirt(c, 450, 960, 0.9 * g, { sway: Math.sin(t) });
}
// Four granaries cut open from top to bottom, and the grain rising in them; then going down.
function storehouses(c, { t, k }) {
  const up = k(1, 0, 4, E.lin);
  const dn = k(2, 0, 4, E.lin);
  fill(c, '#2f9fe8');
  bars(c, 160, 90, 0.8, '#7fcaf5'); bars(c, 700, 150, 0.9, '#7fcaf5');
  const W = 232;
  for (let i = -5; i < 9; i++) {
    const x = 105 + i * W;
    if (x < V.l - W || x > V.r + W) continue;
    shapeOf(c, (g) => { g.moveTo(x - 112, V.bot + 20); g.lineTo(x - 112, 430); g.bezierCurveTo(x - 108, 260, x - 40, 200, x, 200); g.bezierCurveTo(x + 40, 200, x + 108, 260, x + 112, 430); g.lineTo(x + 112, V.bot + 20); g.closePath(); }, '#fff0d4');
    const I = (g) => { g.moveTo(x - 88, 1030); g.lineTo(x - 88, 440); g.bezierCurveTo(x - 84, 290, x - 30, 236, x, 236); g.bezierCurveTo(x + 30, 236, x + 84, 290, x + 88, 440); g.lineTo(x + 88, 1030); g.closePath(); };
    shapeOf(c, I, '#8a3f34');
    inside(c, I, () => {
      const f = clamp(up * 1.5 - ((i + 5) % 4) * 0.14) * (1 - 0.82 * clamp(dn * 1.4 - ((i + 5) % 4) * 0.12));
      const y = mix(1030, 330, f);
      rr(c, x - 90, y, 180, 1100, 0, '#ffb82e');
      for (let j = 0; j < 60; j++) { const yy = y + 14 + Math.floor(j / 5) * 58 + (j % 2) * 16; if (yy < 1030) leafShape(c, x - 84 + (j % 5) * 38, yy, 48, 12, -0.9 + rnd(j) * 0.7, j % 3 ? '#ffd86a' : '#e0902a'); }
      if (up > 0.02 && up < 0.98) for (let j = 0; j < 7; j++) { const q = (t * 1.4 + j / 7) % 1; oval(c, x - 14 + rnd(j) * 28, mix(230, y, q), 6, 11, '#ffd86a'); }
    });
    rr(c, x - 26, 176, 52, 34, 10, '#c9583f');
    rr(c, x - 116, 1030, 232, 26, 4, '#e8c99a');
  }
  band(c, 1080, V.bot + 20, '#e8a24a');
}
// The mouth of a sack, pulled open; and in the grain, the king's cup.
function cupScene(c, { t, k }) {
  const o = k(2, 0, 2.6);
  fill(c, '#6a3a24');
  pattern.checks(c, '#6a3a24', '#733f28', 40);
  shapeOf(c, pRough(462, 580, 470, 520, 6, 0.06, 18), 'rgba(40,15,10,.4)');
  shapeOf(c, pRough(450, 550, 470, 520, 6, 0.06, 18), '#d9b27a');
  for (let i = 0; i < 26; i++) { const a = (i / 26) * TAU; line(c, [[450 + Math.cos(a) * 330, 550 + Math.sin(a) * 370], [450 + Math.cos(a + 0.05) * 455, 550 + Math.sin(a + 0.05) * 505]], 10, i % 2 ? '#c09258' : '#e8c894'); }
  shapeOf(c, pRough(450, 550, 340, 380, 8, 0.05, 18), '#8a5a34');
  inside(c, pRough(450, 550, 322, 360, 8, 0.05, 18), () => {
    fill(c, '#e8a83a');
    for (let i = 0; i < 260; i++) oval(c, 110 + rnd(i) * 680, 170 + rnd(i * 3 + 1) * 760, 19, 9, ['#ffcf6a', '#f5bb4a', '#d9922a'][i % 3], rnd(i * 5) * 3);
    if (o > 0) group(c, { x: 450, y: 560, s: 0.5 + 0.5 * o, a: o * 2, r: -0.35 }, () => {
      oval(c, 14, 30, 150, 190, 'rgba(120,60,10,.4)');
      shapeOf(c, (g) => { g.moveTo(-130, -190); g.lineTo(130, -190); g.bezierCurveTo(126, -30, 70, 40, 26, 60); g.lineTo(26, 150); g.lineTo(86, 190); g.lineTo(-86, 190); g.lineTo(-26, 150); g.lineTo(-26, 60); g.bezierCurveTo(-70, 40, -126, -30, -130, -190); g.closePath(); }, '#fff2b0');
      shapeOf(c, (g) => { g.moveTo(20, -190); g.lineTo(130, -190); g.bezierCurveTo(126, -30, 70, 40, 26, 60); g.lineTo(26, 150); g.lineTo(86, 190); g.lineTo(10, 190); g.closePath(); }, '#e8b84a');
      oval(c, 0, -190, 130, 30, '#c98a2a'); oval(c, 0, -186, 112, 20, '#8a5a1f');
      for (let i = 0; i < 4; i++) { const x = -84 + i * 56; disc(c, x, -96, 19, i % 2 ? '#d8334a' : '#1c9f9a'); disc(c, x - 5, -102, 6, '#ffffff'); }
    });
  });
  if (o > 0.6) for (let i = 0; i < 5; i++) sparkle(c, 330 + rnd(i) * 260, 350 + rnd(i + 4) * 200, 24 * (0.5 + 0.5 * Math.sin(t * 2 + i)), '#ffffff', o);
}
// White on white on white; one small light that he never let go out.
function grief(c, { t, k }) {
  const w = k(1, 0, 4);
  const C = ['#ffffff', '#f4f3f2', '#e8e6e6', '#dad7d9', '#c9c5ca', '#b4afb8', '#9b95a2'];
  paper(c, C, { x: 450 + Math.sin(t * 0.2) * 8, y: 580, rx: 640, ry: 700, step: mix(0.86, 0.72, w), seed: 33, amp: 0.05, n: 16 });
  const s = mix(1, 0.62, w);
  glow(c, 450, 590, 240 * s, '#ffc46a', 0.7);
  disc(c, 450, 600, 78 * s, '#ffe2b0');
  flame(c, 450, 648, 150 * s + 6 * Math.sin(t * 3), t, FIRE, { seed: 5 });
  oval(c, 450, 654, 46 * s, 10 * s, '#6a5f70');
  for (let i = 0; i < 6; i++) { const q = (t * 0.1 + i / 6) % 1; drop(c, 250 + (i * 83) % 420, mix(700, 1200, q), 9, rgba('#a9b8c8', w * (1 - q)), null); }
}
// The stairs of the throne, straight on: a star on every step, sun and moon at either hand.
function reunion(c, { t, k }) {
  const g = k(2, 0, 4, E.lin);
  fill(c, '#a8184f');
  for (const q of [-1, 1]) for (let i = 0; i < 5; i++) poly(c, [[450 + q * (170 + i * 90), V.top - 20], [450 + q * (250 + i * 90), V.top - 20], [450 + q * (330 + i * 90 + Math.sin(t * 0.7 + i) * 6), 900], [450 + q * (270 + i * 90), 900]], i % 2 ? '#8a1040' : '#c22a60');
  const n = 11;
  for (let i = 0; i < n; i++) {
    const w = 420 + i * 44;
    const y = 470 + i * 56;
    rr(c, 450 - w / 2, y, w, 60, 3, i % 2 ? '#ffd98a' : '#ffe9b4');
    rr(c, 450 - w / 2, y + 40, w, 18, 3, i % 2 ? '#d99a4a' : '#e8b060');
    const s = E.back(clamp(g * 14 - (n - i)));
    if (s > 0) sparkle(c, 450, y + 22, 40 * s, '#a8184f', 1, 0);
  }
  band(c, 470 + n * 56, V.bot + 20, '#6a0c36');
  // two seats for his parents, and his own between them
  for (const q of [-1, 1, 0]) { const x = 450 + q * 128; const C = q ? ['#ffe2a0', '#7a1a8a'] : ['#fff6dc', '#1f7f8f']; const h = q ? 170 : 200; rr(c, x - 56, 470 - h, 112, h, 6, C[0]); poly(c, [[x - 56, 470 - h], [x, 420 - h], [x + 56, 470 - h]], C[0]); rr(c, x - 38, 488 - h, 76, h - 62, 4, C[1]); rr(c, x - 62, 412, 124, 26, 4, C[1]); rr(c, x - 66, 380, 18, 92, 4, '#e8b060'); rr(c, x + 48, 380, 18, 92, 4, '#e8b060'); }
  const m = k(2, 1, 1.6, E.back);
  if (m > 0) { group(c, { x: 170, y: 300, s: m, r: t * 0.1 }, () => { for (let i = 0; i < 12; i++) onRim(c, 0, 0, 74, (i / 12) * TAU, () => poly(c, [[-14, 0], [0, -36], [14, 0]], '#ffc23f')); disc(c, 0, 0, 74, '#ffc23f'); disc(c, 0, 0, 56, '#ffe27a'); }); group(c, { x: 730, y: 300, s: m }, () => { disc(c, 0, 0, 82, '#f4ecff'); disc(c, 32, -14, 66, '#a8184f'); }); }
  const w = k(1, 0, 1.6, E.back) * (1 - k(2, 0, 1));
  if (w > 0) shirt(c, 450, 250, 0.9 * w, { sway: Math.sin(t) });
}
// Twelve doors on the water, and the same twelve again underneath; then a shadow falls over both.
function lastwords(c, { t, k }) {
  const d = k(2, 0, 4);
  fill(c, cmix('#ffb98a', '#8a5a7a', d));
  band(c, 600, V.bot + 20, cmix('#f08a5f', '#5f3a66', d));
  const row = (f) => { for (let i = -6; i < 18; i++) { const x = 37 + i * 75; if (x < V.l - 60 || x > V.r + 60) continue; const h = 170 + (i % 3) * 38; const col = ['#fff0d0', '#ffd98a', '#ff8f6a'][((i % 3) + 3) % 3]; rr(c, x - 36, 600 - h, 72, h, 3, f ? cmix(col, '#d9704f', 0.45) : cmix(col, '#6a3a5a', d * 0.45)); shapeOf(c, pDome(x, 600, 34, 80), f ? '#a84a4a' : cmix('#7a2f4a', '#ffd257', k(0, 0.2 + ((i + 6) % 12) * 0.16, 0.8) * (1 - d * 0.6))); rr(c, x - 40, 592 - h, 80, 14, 4, f ? '#d9704f' : '#c9503f'); } };
  row(0);
  c.save(); c.translate(0, 1200); c.scale(1, -1); c.globalAlpha = 0.75; row(1); c.restore();
  for (let i = 0; i < 16; i++) { const y = 620 + i * 26; const w = 120 + 90 * rnd(i); rr(c, V.l + ((rnd(i * 3) * (V.r - V.l) + t * 14 * (i % 2 ? 1 : -1) + 4000) % (V.r - V.l + 200)) - 100, y, w, 9, 4, cmix('#f08a5f', '#5f3a66', d)); }
  band(c, 594, 606, '#fff6e0');
  if (k(1) > 0) { const y = mix(330, 180, k(1, 0, 2)); disc(c, 450, y, 74, '#fff6d8'); ring(c, 450, y, 110, 6, '#fff6d8', k(1)); }
  if (d > 0) for (let i = 0; i < 5; i++) poly(c, [[V.r + 40, V.top - 40 + i * 330], [V.r + 40, V.top + 130 + i * 330], [mix(V.r + 40, V.l - 60, d), V.top + 420 + i * 330], [mix(V.r + 40, V.l - 60, d), V.top + 260 + i * 330]], 'rgba(40,10,50,.42)');
}
export default {
  household,
  stars: stars11,
  well: wellScene,
  caravan,
  aziz,
  torn,
  banquet,
  prison,
  cows,
  innocence,
  storehouses,
  cup: cupScene,
  grief,
  reunion,
  lastwords,
};
