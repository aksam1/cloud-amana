// Whole places seen more than once: the heavens, the round earth, the high plain, the Garden.
import { TAU, V, E, clamp, mix, rnd, rgba, cmix, lg, sky, sprite, put, glow, disc, ring, sparkle, stars, cloud, hill, tree, flower, blob, mirror } from './kit.js';

// from the nearest heaven, with its lamps, up to the seventh
export const HEAVENS = [['#1b1c74', '#2a319f'], ['#2a41b4', '#345bce'], ['#3470db', '#4589e6'], ['#4a9fec', '#61b9f2'], ['#74cdf4', '#93dff6'], ['#a9e8f5', '#c4f1f4'], ['#dbf6ee', '#fbf3da']];

// smoke: banks of soft rounds that run together, one bank behind another, turning slowly round a middle
export function smoke(c, cx, cy, spread, t, a, cols, seed = 1) {
  if (a <= 0.01) return; c.save(); c.globalAlpha *= a;
  cols.forEach((col, L) => {
    const turn = t * (0.06 + 0.03 * L) + L * 0.9, sq = 0.6, P = [], fat = [1.5, 1.15, 0.8, 0.46][L], k0 = spread / 480 + 0.25;
    for (let arm = 0; arm < 3; arm++) for (let i = 0; i < 20; i++) { // curling arms: smooth inside, billowing outside
      const f = i / 19, s = seed * 90 + L * 31 + arm * 23 + i, th = turn + arm * TAU / 3 + f * 2.7, q = spread * (0.1 + f * 1.08), body = Math.sin(Math.PI * Math.min(1, 0.1 + f * 0.95));
      const r = (14 + 78 * body) * fat * k0; P.push([cx + Math.cos(th) * q, cy + Math.sin(th) * q * sq, r]);
      if (i % 3 === 1 && r > 34) P.push([cx + Math.cos(th) * (q + r * 0.62), cy + Math.sin(th) * (q + r * 0.62) * sq - r * 0.2, r * (0.62 + 0.3 * rnd(s))]);
    }
    const all = (dx, dy, k) => { c.beginPath(); P.forEach(([x, y, r]) => { c.moveTo(x + dx + r * k, y + dy); c.arc(x + dx, y + dy, r * k, 0, TAU); }); };
    all(0, 0, 1); c.fillStyle = col[2]; c.fill(); all(2, 6, 0.96); c.fillStyle = lg(c, 0, cy - spread * 0.8, 0, cy + spread * 0.8, [col[0], col[1]]); c.fill();
  });
  c.restore();
}

// layered domes: the heavens
export function domes(c, cx, cy, r0, step, n, prog, cols, t, { rim = '#ffffff', a = 1, lamps = 0 } = {}) {
  for (let i = n - 1; i >= 0; i--) {
    const p = prog(i); if (p <= 0) continue;
    const r = (r0 + step * i) * p, col = cols[i];
    c.save(); c.globalAlpha *= a * clamp(p * 1.4);
    c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.fillStyle = lg(c, 0, cy - r, 0, cy - r * 0.2, [col[0], col[1]]); c.fill();
    c.lineWidth = 5; c.strokeStyle = rgba(rim, 0.55); c.beginPath(); c.arc(cx, cy, Math.max(0.1, r - 2.5), Math.PI * 1.02, Math.PI * 1.98); c.stroke();
    c.lineWidth = 16; c.strokeStyle = rgba(rim, 0.1); c.beginPath(); c.arc(cx, cy, Math.max(0.1, r - 13), Math.PI, TAU); c.stroke();
    if (lamps && i === 0) for (let j = 0; j < 26; j++) { const th = Math.PI * (1.12 + 0.76 * rnd(j + 5)), q = r * (0.72 + 0.24 * rnd(j + 40)); disc(c, cx + Math.cos(th) * q, cy + Math.sin(th) * q, 1.5 + 2 * rnd(j), rgba('#fff6d8', lamps * (0.5 + 0.5 * Math.sin(t * 2 + j)))); }
    c.restore();
  }
}
// the planet: seas, land, cloud bands, a soft night side
const LANDS = [
  [[-0.7, -0.42], [-0.52, -0.6], [-0.34, -0.56], [-0.2, -0.7], [0.02, -0.6], [0.0, -0.44], [-0.14, -0.36], [-0.1, -0.2], [-0.28, -0.1], [-0.34, -0.24], [-0.52, -0.2]],
  [[-0.36, 0.06], [-0.16, 0.0], [0.02, 0.16], [-0.06, 0.32], [-0.18, 0.4], [-0.22, 0.62], [-0.32, 0.6], [-0.36, 0.36], [-0.48, 0.2]],
  [[0.3, -0.5], [0.52, -0.62], [0.8, -0.56], [1.02, -0.44], [0.94, -0.26], [0.76, -0.24], [0.7, -0.08], [0.56, -0.16], [0.44, -0.3]],
  [[0.36, 0.02], [0.56, -0.04], [0.74, 0.1], [0.68, 0.28], [0.56, 0.36], [0.52, 0.56], [0.42, 0.46], [0.4, 0.26], [0.26, 0.16]],
  [[1.2, -0.3], [1.4, -0.46], [1.62, -0.34], [1.56, -0.12], [1.36, 0.0], [1.26, -0.12]], [[1.1, 0.24], [1.3, 0.16], [1.46, 0.28], [1.4, 0.46], [1.2, 0.46]]];
export function planet(c, x, y, r, t, { sea = ['#35d0d8', '#1673b8'], land = ['#8fe07a', '#2fa678'], air = '#6fe6ff', dark = 0, lamps = 0, bloom = 0, clouds = 1, spin = 0.02, shade = '#1b1257', strife = 0 } = {}) {
  glow(c, x, y, r * 1.55, air, 0.55);
  c.save(); c.translate(x, y); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fillStyle = lg(c, -r, -r, r, r, sea); c.fill(); c.clip();
  c.globalAlpha = 0.16; [0.86, 0.68].forEach((k) => disc(c, -r * 0.18, -r * 0.2, r * k, '#ffffff')); c.globalAlpha = 1;
  const off = ((t * spin) % 2.4 + 2.4) % 2.4;
  for (const w of [0, -2.4]) LANDS.forEach((L, li) => {
    const P = L.map(([a, b]) => [(a + off + w) * r, b * r]);
    c.beginPath(); blob(c, P.map(([a, b]) => [a + r * 0.02, b + r * 0.035])); c.fillStyle = cmix(land[1], '#0b4d6b', 0.35); c.fill();
    c.beginPath(); blob(c, P); c.fillStyle = lg(c, 0, -r, 0, r, land); c.fill();
    if (strife > 0) { c.save(); c.beginPath(); blob(c, P); c.clip(); const cx = P.reduce((s, q) => s + q[0], 0) / P.length, cy = P.reduce((s, q) => s + q[1], 0) / P.length; c.globalAlpha = strife * 0.8; c.fillStyle = '#7a1f52'; c.fillRect(cx - r, cy - r, 2 * r, 2 * r); c.globalAlpha = 1; glow(c, cx + r * 0.1 * Math.sin(t + li), cy, r * 0.42, '#ff3b4a', strife * (0.75 + 0.25 * Math.sin(t * 2.4 + li))); c.restore(); }
    if (bloom > 0 || lamps > 0) for (let j = 0; j < 11; j++) {
      const a = rnd(li * 50 + j), b = rnd(li * 50 + j + 0.4), cx = P.reduce((s, q) => s + q[0], 0) / P.length, cy = P.reduce((s, q) => s + q[1], 0) / P.length;
      const px = cx + (a - 0.5) * r * 0.46, py = cy + (b - 0.5) * r * 0.62, k = clamp(lamps * 2.2 - rnd(j + li * 9) * 1.2);
      if (k > 0) { glow(c, px, py, r * 0.13 * k, '#ffd873', 0.9 * k); disc(c, px, py, r * 0.013 * k, '#fffbe6'); }
    }
  });
  if (clouds) for (let i = 0; i < 5; i++) { const cy = (-0.6 + i * 0.3) * r, cx = ((rnd(i + 3) * 3 + t * (spin * 1.7)) % 3 - 1.4) * r; c.globalAlpha = 0.6 * clouds; c.fillStyle = '#ffffff'; c.beginPath(); c.roundRect(cx, cy, r * 0.46, r * 0.055, r * 0.03); c.roundRect(cx + r * 0.12, cy - r * 0.045, r * 0.26, r * 0.055, r * 0.03); c.fill(); }
  c.globalAlpha = 0.42; c.beginPath(); c.arc(0, 0, r * 1.02, 0, TAU); c.arc(-r * 0.32, -r * 0.3, r * 1.12, 0, TAU, true); c.fillStyle = shade; c.fill('evenodd');
  if (dark > 0) { c.globalAlpha = dark; c.fillStyle = '#1a0a35'; c.fillRect(-r, -r, 2 * r, 2 * r); }
  c.globalAlpha = 1; c.restore();
  c.save(); c.lineWidth = Math.max(2, r * 0.02); c.strokeStyle = rgba('#ffffff', 0.55); c.beginPath(); c.arc(x, y, r * 0.985, Math.PI * 0.95, Math.PI * 1.65); c.stroke(); c.restore();
}

// the four clays of the earth
export const CLAY = [['#f0785a', '#b83a4c'], ['#fff0dc', '#e3b9a2'], ['#4d3560', '#2a1a44'], ['#f5b45e', '#c8743a']];
// a smooth round of clay, banded in all its colours: a heap of earth, no form of a person
export function clay(c, x, y, r, t, g, warm = 0) {
  if (g <= 0) return; const R = r * g;
  glow(c, x, y - R * 0.3, R * 2.2, '#ffc56b', 0.25 + 0.55 * warm);
  c.save(); c.translate(x, y); c.beginPath(); c.moveTo(-R * 1.25, 0); c.bezierCurveTo(-R * 1.1, -R * 0.75, -R * 0.55, -R * 1.02, 0, -R * 1.02); c.bezierCurveTo(R * 0.55, -R * 1.02, R * 1.1, -R * 0.75, R * 1.25, 0); c.closePath();
  c.fillStyle = CLAY[2][1]; c.fill(); c.save(); c.clip();
  for (let i = 0; i < 9; i++) { const col = CLAY[[0, 1, 3, 2, 0, 3, 1, 2, 0][i]], yy = -R * 1.05 + i * R * 0.135; c.beginPath(); c.moveTo(-R * 1.4, yy + R * 0.1); for (let q = -14; q <= 14; q++) c.lineTo((q / 10) * R, yy + Math.sin(q * 0.52 + i * 1.3) * R * 0.045); c.lineTo(R * 1.4, 10); c.lineTo(-R * 1.4, 10); c.closePath(); c.fillStyle = lg(c, -R, 0, R, 0, [col[0], col[1]]); c.fill(); c.lineWidth = 2.5; c.strokeStyle = 'rgba(255,255,255,.16)'; c.stroke(); }
  c.globalAlpha = 0.3; c.beginPath(); c.moveTo(R * 0.25, -R * 1.1); c.bezierCurveTo(R * 0.75, -R * 0.8, R * 0.72, -R * 0.3, R * 0.5, 20); c.lineTo(R * 1.5, 20); c.lineTo(R * 1.5, -R * 1.2); c.closePath(); c.fillStyle = '#22104a'; c.fill();
  if (warm > 0) { c.globalAlpha = 1; glow(c, 0, -R * 0.35, R * 1.2, '#ffe6a0', warm * 0.85); }
  c.restore(); c.lineWidth = 5; c.strokeStyle = rgba('#fff2d0', 0.75); c.beginPath(); c.moveTo(-R * 1.1, -R * 0.36); c.bezierCurveTo(-R * 0.95, -R * 0.8, -R * 0.5, -R * 1.0, 0, -R * 1.0); c.stroke(); c.restore();
}
// a high plain above the clouds, wide and empty
export function plain(c, t, y, { a, b, rim, mist }) {
  c.fillStyle = lg(c, 0, y - 10, 0, y + 560, [a, b]); c.beginPath(); c.moveTo(V.l - 60, y + 26); c.quadraticCurveTo(450, y - 26, V.r + 60, y + 26); c.lineTo(V.r + 60, V.bot + 20); c.lineTo(V.l - 60, V.bot + 20); c.closePath(); c.fill();
  c.lineWidth = 6; c.strokeStyle = rim; c.beginPath(); c.moveTo(V.l - 60, y + 28); c.quadraticCurveTo(450, y - 24, V.r + 60, y + 28); c.stroke();
  for (let i = 0; i < 5; i++) { c.save(); c.translate(450, y + 40 + i * 46); c.scale(1, 0.16); c.globalAlpha = 0.16 - i * 0.02; c.lineWidth = 8; c.strokeStyle = mist; c.beginPath(); c.arc(0, 0, 240 + i * 170 + 8 * Math.sin(t + i), 0, TAU); c.stroke(); c.restore(); }
}
// small signs for the names: none of them is a creature
const SIGN = {
  sun: (c) => { for (let i = 0; i < 8; i++) { c.save(); c.rotate((i * TAU) / 8); c.beginPath(); c.moveTo(-7, -30); c.lineTo(0, -46); c.lineTo(7, -30); c.fillStyle = '#ffb14a'; c.fill(); c.restore(); } disc(c, 0, 0, 25, '#ffd764'); disc(c, -6, -6, 12, '#fff0b0'); },
  moon: (c) => { c.beginPath(); c.arc(0, 0, 34, 0.6, TAU - 1.1); c.arc(12, -8, 27, TAU - 1.3, 0.75, true); c.closePath(); c.fillStyle = '#ffeec2'; c.fill(); },
  star: (c) => { sparkle(c, 0, 0, 42, '#fff3c4'); sparkle(c, 24, -22, 13, '#ffffff'); },
  peak: (c) => { c.beginPath(); c.moveTo(-42, 30); c.lineTo(-8, -32); c.lineTo(10, 0); c.lineTo(20, -14); c.lineTo(42, 30); c.fillStyle = '#ff8a78'; c.fill(); c.beginPath(); c.moveTo(-8, -32); c.lineTo(6, 30); c.lineTo(42, 30); c.lineTo(20, -14); c.lineTo(10, 0); c.fillStyle = '#b2467f'; c.fill(); c.beginPath(); c.moveTo(-18, -14); c.lineTo(-8, -32); c.lineTo(1, -16); c.lineTo(-7, -9); c.fillStyle = '#fff6e8'; c.fill(); },
  sea: (c) => { for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-40, -12 + i * 17); for (let q = 0; q < 4; q++) c.quadraticCurveTo(-30 + q * 20, -26 + i * 17, -20 + q * 20, -12 + i * 17); c.lineWidth = 8; c.lineCap = 'round'; c.strokeStyle = ['#a8f7ee', '#4fd0dc', '#2f8fd0'][i]; c.stroke(); } },
  tree: (c) => { c.fillStyle = '#7a3b5e'; c.fillRect(-5, 8, 10, 30); disc(c, 0, -10, 27, '#2fa873'); disc(c, -8, -17, 17, '#8fe87c'); },
  leaf: (c) => { c.rotate(0.6); c.beginPath(); c.moveTo(0, 40); c.bezierCurveTo(-34, 12, -26, -26, 0, -42); c.bezierCurveTo(26, -26, 34, 12, 0, 40); c.fillStyle = '#5fd08a'; c.fill(); c.beginPath(); c.moveTo(0, 40); c.bezierCurveTo(34, 12, 26, -26, 0, -42); c.fillStyle = '#259272'; c.fill(); },
  cloud: (c) => { [[-20, 6, 18], [2, -8, 24], [24, 6, 17]].forEach(([x, y, r]) => disc(c, x, y, r, '#ffffff')); c.fillStyle = '#ffffff'; c.beginPath(); c.roundRect(-38, 4, 79, 21, 10); c.fill(); c.globalAlpha = 0.5; c.fillStyle = '#ffb3c4'; c.beginPath(); c.roundRect(-30, 14, 64, 11, 6); c.fill(); c.globalAlpha = 1; },
  fruit: (c) => { disc(c, 0, 6, 27, '#ff6d6a'); disc(c, -8, -3, 10, '#ffb0a0'); c.beginPath(); c.moveTo(0, -20); c.quadraticCurveTo(20, -44, 32, -30); c.quadraticCurveTo(20, -14, 0, -20); c.fillStyle = '#6fd88a'; c.fill(); },
  drop: (c) => { c.beginPath(); c.moveTo(0, -42); c.bezierCurveTo(34, -2, 30, 34, 0, 34); c.bezierCurveTo(-30, 34, -34, -2, 0, -42); c.fillStyle = '#4fc8ea'; c.fill(); c.beginPath(); c.ellipse(-10, 8, 6, 13, 0.4, 0, TAU); c.fillStyle = '#d8fbff'; c.fill(); },
  wheat: (c) => { c.strokeStyle = '#d9983a'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 42); c.lineTo(0, -20); c.stroke(); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { c.save(); c.translate(0, 8 - i * 14); c.rotate(s * 0.6); c.beginPath(); c.ellipse(0, -12, 6, 13, 0, 0, TAU); c.fillStyle = s < 0 ? '#ffd66b' : '#f5ac42'; c.fill(); c.restore(); } },
  stone: (c) => { c.beginPath(); c.moveTo(-36, 26); c.lineTo(-28, -12); c.lineTo(-4, -28); c.lineTo(26, -14); c.lineTo(38, 26); c.closePath(); c.fillStyle = '#b99be8'; c.fill(); c.beginPath(); c.moveTo(-4, -28); c.lineTo(6, 26); c.lineTo(38, 26); c.lineTo(26, -14); c.closePath(); c.fillStyle = '#7a5cc4'; c.fill(); },
};
export const SIGNS = Object.keys(SIGN);
export const sign = (c, name, x, y, s, a, tint) => put(c, sprite('sg' + name, 150, 150, (g) => { disc(g, 75, 75, 72, rgba('#ffffff', 0.9)); disc(g, 75, 75, 67, lg(g, 0, 0, 0, 150, tint)); g.save(); g.beginPath(); g.arc(75, 75, 67, 0, TAU); g.clip(); disc(g, 60, 55, 62, 'rgba(255,255,255,.12)'); g.restore(); g.translate(75, 75); SIGN[name](g); }, 1.2), x, y, s, 0, a);

export const falls = (c, x, y, w, h, t, a = 1) => { c.save(); c.globalAlpha *= a; c.beginPath(); c.roundRect(x - w / 2, y, w, h, w / 3); c.fillStyle = lg(c, x - w / 2, 0, x + w / 2, 0, ['#e9fffb', '#8feef0', '#4cc3e0']); c.fill(); c.clip(); for (let i = 0; i < 9; i++) { const p = (t * 0.7 + rnd(i)) % 1; c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.roundRect(x - w / 2 + rnd(i + 4) * w * 0.9, y - 60 + p * (h + 80), 4, 46, 2); c.fill(); } c.restore(); for (let i = 0; i < 4; i++) disc(c, x - w * 0.5 + i * w * 0.34, y + h, w * (0.2 + 0.06 * Math.sin(t * 3 + i)), rgba('#ffffff', 0.8 * a)); };
// One garden, painted once; the hour of it changes from scene to scene.
// night 0 full light, 1 the darkened hour; drift slides the view; apart brings the one tree near
function edenOne(c, t, { night = 0, open = 1, apart = 0, grow = () => 1, dawn = 0, side = false }) {
  const N = (d, n) => cmix(d, n, night);
  sky(c, [cmix(N('#27b3c9', '#120c40'), '#4a3aa8', dawn), cmix(N('#7fe3d0', '#1e2468'), '#c06ac0', dawn), cmix(N('#ffe6a6', '#2c4a8a'), '#ffb58f', dawn)], V.top, 900);
  if (night > 0.02) stars(c, t, { n: 90, seed: 61, a: night * (1 - dawn * 0.8), y1: 640 });
  glow(c, 450, 780, 720, N('#fff3b8', '#4f7fd0'), mix(0.8, 0.4, night)); if (dawn > 0) glow(c, 450, 800, 760, '#ffc58a', dawn);
  const z = 1 + apart * 0.16; c.save(); c.translate(450, 700); c.scale(z, z); c.translate(-450, -700 + apart * 14);
  // far terraces with water running down them
  const far = [N('#8fe9c4', '#2f4f96'), N('#4cc0a4', '#23327a')];
  const lite = N('#c9f7dc', '#3a5fae');
  for (const [x, y, w] of [[250, 372, 400], [690, 316, 420]]) { c.beginPath(); c.moveTo(x - w * 0.62, 960); c.lineTo(x - w * 0.44, y + 36); c.quadraticCurveTo(x - w * 0.42, y, x - w * 0.24, y); c.lineTo(x + w * 0.24, y); c.quadraticCurveTo(x + w * 0.42, y, x + w * 0.44, y + 36); c.lineTo(x + w * 0.62, 960); c.closePath(); c.fillStyle = lg(c, 0, y, 0, 820, [lite, N('#7fdcc0', '#2a4590')]); c.fill(); c.lineWidth = 5; c.strokeStyle = N('#ffffff', '#7f9fe8'); c.beginPath(); c.moveTo(x - w * 0.42, y + 14); c.quadraticCurveTo(x - w * 0.38, y + 2, x - w * 0.24, y + 2); c.lineTo(x + w * 0.24, y + 2); c.quadraticCurveTo(x + w * 0.38, y + 2, x + w * 0.42, y + 14); c.stroke(); }
  falls(c, 318, 378, 26, 300, t, 0.85 - night * 0.4); falls(c, 640, 322, 30, 300, t, 0.85 - night * 0.4);
  [['round', 170, 376, 0.3, 1], ['cyp', 220, 376, 0.28, 0], ['wide', 740, 320, 0.32, 0], ['cyp', 800, 324, 0.3, 0], ['round', 580, 320, 0.28, 2]].forEach(([kd, x, y, s, q], i) => { const g = grow(0.1 + i * 0.08); if (g > 0) tree(c, kd, x, y + 6, s * g, [[N('#dcf7a8', '#5a86c8'), N('#7fd69a', '#3a62a8'), N('#46a890', '#263f82'), N('#8a5a7a', '#2c2260'), null], [N('#ffe0ea', '#8482d4'), N('#ffaac4', '#605cb2'), N('#dd7fae', '#403686'), N('#8a5a7a', '#2c2260'), null], [N('#fff4c0', '#7a98cc'), N('#ffd487', '#5870aa'), N('#f0a86e', '#384a8a'), N('#8a5a7a', '#2c2260'), null]][q], t); });
  for (let i = 0; i < 3; i++) cloud(c, ((i * 430 + t * 9) % 1300) - 180, 210 + (i % 2) * 90, 0.7 + 0.14 * i, N('#ffffff', '#5a6fc0'), N('#c9f5ee', '#33459a'), N('#ffffff', '#8fa6ee'), 80 + i, 0.92, i % 2 ? 1 : -1);
  [[130, 560, 360, 250], [770, 520, 420, 300], [450, 640, 380, 170]].forEach(([x, y, w, h], i) => { c.beginPath(); c.moveTo(x - w / 2, 960); c.lineTo(x - w * 0.4, y + 40); c.quadraticCurveTo(x - w * 0.38, y, x - w * 0.2, y); c.lineTo(x + w * 0.2, y); c.quadraticCurveTo(x + w * 0.38, y, x + w * 0.4, y + 40); c.lineTo(x + w / 2, 960); c.closePath(); c.fillStyle = lg(c, 0, y, 0, 900, [far[0], far[1]]); c.fill(); c.lineWidth = 6; c.strokeStyle = N('#eaffd0', '#6a8fe0'); c.beginPath(); c.moveTo(x - w * 0.38, y + 16); c.quadraticCurveTo(x - w * 0.34, y + 2, x - w * 0.2, y + 2); c.lineTo(x + w * 0.2, y + 2); c.quadraticCurveTo(x + w * 0.34, y + 2, x + w * 0.38, y + 16); c.stroke(); });
  falls(c, 150, 566, 40, 330, t, 1 - night * 0.45); falls(c, 744, 526, 52, 370, t, 1 - night * 0.45);
  const C1 = [N('#c9f58a', '#4f7fc0'), N('#55c47c', '#2d5596'), N('#1f8a78', '#1c2f6e'), N('#7a3b5e', '#241a52'), null], C2 = [N('#ffd1e0', '#7a78d0'), N('#ff8fb0', '#5552a8'), N('#c74f8f', '#332a7a'), N('#7a3b5e', '#241a52'), null], C3 = [N('#fff0a0', '#6a8fc8'), N('#ffc35a', '#48609f'), N('#ea8a4a', '#2c3a7c'), N('#7a3b5e', '#241a52'), null];
  [['cyp', 40, 600, 0.42, C1], ['round', 236, 590, 0.46, C2], ['cyp', 300, 720, 0.4, C1], ['round', 470, 664, 0.44, C3], ['cyp', 660, 556, 0.46, C1], ['round', 850, 552, 0.52, C2], ['wide', 372, 668, 0.4, C1]].forEach(([kd, x, y, s, C], i) => { const g = grow(0.2 + i * 0.1); if (g > 0) tree(c, kd, x, y + 8, s * g, C, t); });
  // the river
  hill(c, { y: 850, amp: 30, seed: 3.4, top: N('#7be08e', '#2c5a94'), bot: N('#1f8f78', '#17245f'), rim: N('#e8ffb0', '#7fa8f0'), h: 420 });
  c.save(); c.beginPath(); c.moveTo(110, 842); c.bezierCurveTo(260, 900, 90, 980, 330, 1050); c.bezierCurveTo(520, 1110, 420, 1240, 640, V.bot + 40); c.lineTo(-80, V.bot + 40); c.bezierCurveTo(150, 1230, 110, 1130, 40, 1050); c.bezierCurveTo(-40, 960, 90, 900, 60, 842); c.closePath(); c.fillStyle = lg(c, 0, 850, 0, 1300, [N('#d6fff6', '#6f9fe6'), N('#5fdbe0', '#34559f'), N('#2a93c8', '#1b2c70')]); c.fill(); c.clip(); for (let i = 0; i < 22; i++) { const p = (rnd(i) + t * 0.05) % 1, y = 860 + p * 420; c.fillStyle = `rgba(255,255,255,${0.55 * Math.sin(p * Math.PI)})`; c.beginPath(); c.roundRect(20 + rnd(i + 0.4) * 420 + p * 60, y, 40 + 60 * p, 5, 3); c.fill(); } c.restore();
  // near trees with fruit
  const F = [...C1.slice(0, 4), N('#ff7a6b', '#5a6fc4')], F2 = [...C1.slice(0, 4), N('#ffc24d', '#6a86d0')];
  const near = 1 - apart * 0.0; [['wide', 60, 1010, 1.12, F], ['palm', 236, V.r - V.l + 40, 0.8, F2], ['round', 838, 960, 0.92, F2]].forEach(([kd, x, y, s, C], i) => { const g = grow(0.8 + i * 0.16) * near; if (g > 0) tree(c, kd, x + (i === 2 ? apart * 130 : -apart * 60), y, s * g, C, t); });
  // one tree stands apart on its own rise of ground
  const tg = grow(1.2); c.save(); c.translate(585, 965); c.beginPath(); c.ellipse(0, 6, 170, 38, 0, Math.PI, TAU); c.fillStyle = N('#a8f09a', '#4676b4'); c.fill(); c.beginPath(); c.ellipse(0, 6, 170, 30, 0, 0, Math.PI); c.fillStyle = N('#38a884', '#1f3a7a'); c.fill(); c.restore();
  if (apart > 0 && !side) { c.save(); c.translate(585, 962); c.scale(1, 0.2); for (let i = 0; i < 2; i++) { const p = (t * 0.2 + i / 2) % 1; ring(c, 0, 0, 150 + p * 130, 10 * (1 - p), '#ffffff', apart * (1 - p) * 0.8); } c.restore(); glow(c, 585, 780, 300, N('#fff6c8', '#8f9ff0'), 0.6 * apart); }
  if (!side) tree(c, 'round', 585, 968, 1.12 * tg, [N('#b9a4ff', '#6a68c8'), N('#7a6be0', '#4a46a0'), N('#4a3ab0', '#2a2672'), N('#5a3a78', '#221a54'), null], t);
  // flowers in the grass
  for (let i = 0; i < 24; i++) { const x = 400 + rnd(i * 3.7) * 500, y = 1004 + rnd(i * 5.3 + 2) * 130; flower(c, x, y, 0.5 + (y - 1000) / 220, N(['#ffffff', '#ff9fc0', '#ffb45a', '#d6b8ff'][i % 4], ['#8fa8f0', '#7a78d8', '#6f8fd8', '#8a80e0'][i % 4]), t, open * grow(1.4 + i * 0.05)); }
  c.restore();
}

export const eden = (c, t, o) => mirror(c, (side) => edenOne(c, t, { ...o, side }));
