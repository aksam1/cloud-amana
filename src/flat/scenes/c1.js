// Chapter 1: the beginning. No one is pictured: a story is told by its light, its land and its things.
import { band, bolt, clamp, cloud, clouds, cloudSea, cmix, disc, E, EMBER, FIRE, flame, flower, glow, group, hill, LEAF, leaf, lg, line, lmix, mix, motes, oval, peak, put, rain, rgba, ridgeY, ring, rnd, rr, sky, sprite, stars, strike, TAU, tiles, tree, V, vg, wind } from '../kit.js';
import { altar, house, mound, P, pmany, pmix, road, shade, steps } from '../things.js';
import { back, bloom, cracks, curve, front, globe, grove, pebbles, tuft } from '../lands.js';
import { clay, domes, eden, HEAVENS, plain, planet, sign, SIGNS, smoke } from '../worlds.js';

// the first ten were drawn in moments of their own: this lines those up with the scene's moments
const on = (map, fn) => (c, u) => fn(c, { ...u, k: (j, ...r) => u.k(map[j], ...r) });

// 1. the heavens and the earth
function heavens(c, u) {
  const { t, k } = u;
  const split = k(1, 0.3, 1.8, E.io), smk = k(2, 0, 2.2, E.soft), seven = (i) => k(3, 0.25 + i * 0.42, 1.5, E.back), land = k(4, 0, 2.4, E.io), rest = k(5, 0, 2.6, E.io);
  const warm = Math.max(k(3, 0, 3, E.soft) * 0.8, 0);
  sky(c, [cmix('#0b0630', '#241163', smk), cmix('#1c0c52', cmix('#5a2191', '#7a2f9e', warm), smk), cmix('#35127a', cmix('#b03a94', '#ff8f6b', land), smk)]);
  stars(c, t, { n: 110, seed: 3, a: 1 - land * 0.45, y1: 1200, dy: split * 60 });
  const cy = 560;
  // the joined body, two colours folded together in one round
  const one = 1 - k(1, 0.9, 1.0, E.soft);
  if (one > 0.01) {
    const g = k(0, 0, 2.4, E.back), r = 210 * g * (1 + 0.018 * Math.sin(t * 1.8));
    c.save(); c.globalAlpha = one;
    glow(c, 450, cy, r * 2.5, '#b36bff', 0.75); glow(c, 450, cy, r * 1.6, '#ffb36b', 0.5);
    for (const s of [0, 1]) {
      const dy = (s ? 1 : -1) * split * 330;
      c.save(); c.translate(450, cy + dy); c.rotate(-0.35 + 0.06 * Math.sin(t * 0.7)); c.beginPath();
      // an S-shaped seam: the sky's half and the earth's half fit exactly
      if (s) { c.arc(0, 0, r, 0, Math.PI); c.bezierCurveTo(-r * 0.4, -r * 0.62, r * 0.4, r * 0.62, r, 0); } else { c.arc(0, 0, r, Math.PI, TAU); c.bezierCurveTo(r * 0.4, r * 0.62, -r * 0.4, -r * 0.62, -r, 0); }
      c.closePath();
      c.fillStyle = s ? lg(c, -r, -r, r, r, ['#ffcf70', '#ff7d5c', '#c0397f']) : lg(c, -r, -r, r, r, ['#7ff0ff', '#4c8cf5', '#5b35c4']); c.fill(); c.save(); c.clip();
      for (let i = 1; i < 5; i++) { c.globalAlpha = 0.13; c.beginPath(); c.arc(-r * 0.2, -r * 0.25, r * (1.25 - i * 0.24), 0, TAU); c.fillStyle = '#ffffff'; c.fill(); }
      c.globalAlpha = 0.28; c.beginPath(); c.arc(0, 0, r * 1.02, 0, TAU); c.arc(-r * 0.24, -r * 0.24, r * 1.08, 0, TAU, true); c.fillStyle = '#2a0c5e'; c.fill('evenodd'); c.restore(); c.restore();
    }
    ring(c, 450, cy, r * 1.32 + 6 * Math.sin(t * 1.4), 3, '#d7b8ff', 0.35 * (1 - split)); ring(c, 450, cy, r * 1.62 + 8 * Math.sin(t * 1.1 + 1), 2, '#d7b8ff', 0.2 * (1 - split));
    c.restore();
  }
  // the parting: rings and sparks run outward
  const burst = k(1, 0.75, 2.2, E.out);
  if (burst > 0 && burst < 1) {
    for (let i = 0; i < 3; i++) ring(c, 450, cy, burst * (900 - i * 190), 26 * (1 - burst) + 2, ['#fff3cf', '#ff9db0', '#9d7bff'][i], (1 - burst) * 0.9);
    glow(c, 450, cy, 700, '#ffe2a8', (1 - burst) * 0.9);
    for (let i = 0; i < 46; i++) { const a = rnd(i) * TAU, q = burst * (240 + 560 * rnd(i + 0.4)); disc(c, 450 + Math.cos(a) * q, cy + Math.sin(a) * q, (3 + 9 * rnd(i + 0.8)) * (1 - burst), ['#fff3cf', '#ffb36b', '#8fe9ff', '#ff86a6'][i % 4]); }
  }
  // the heaven while it was smoke
  const sm = k(1, 1.0, 2.2, E.out) * (1 - k(3, 0, 1.4, E.soft));
  smoke(c, 450, 470 - split * 30, 190 + 300 * k(1, 1, 3, E.out) + 40 * smk, t, sm, [['#4a2f9e', '#2c1a74', '#7355cf'], ['#7a3fc4', '#4a2596', '#a877ee'], ['#a95fdc', '#6d37b0', '#cf9bf5'], ['#e59be8', '#a05ccb', '#fbd9f7']], 2);
  // seven heavens, one above another
  const lift = land * 250;
  domes(c, 450, 960 + lift, 250, 92, 7, seven, HEAVENS, t, { lamps: 1 });
  // the earth, spread out; its mountains go down like stakes
  const e = k(1, 1.2, 2.6, E.out), ey = 1180 - land * 330 + rest * 110;
  if (e > 0) {
    const y0 = mix(1900, ey, e), R = mix(900, 2600, land);
    glow(c, 450, y0 + 40, 700, '#ffb36b', 0.35 * e, 0.5);
    // far peaks
    const P = [[110, 300, 300], [300, 240, 230], [640, 330, 390], [820, 260, 270], [470, 250, 260]];
    const horizon = (x) => y0 + R - Math.sqrt(R * R - (x - 450) ** 2);
    P.forEach(([x, w, h], i) => { const m = k(4, 0.5 + i * 0.22, 1.3, E.back); if (m > 0) peak(c, x, horizon(x) + 30, w, h * m, { lit: '#ff9f7a', dark: '#8a2f86', cap: '#fff3e0', capD: '#d9b3e6', foot: '#c23c7a' }); });
    c.save(); c.beginPath(); c.arc(450, y0 + R, R, 0, TAU); c.clip();
    c.fillStyle = lg(c, 0, y0, 0, y0 + 620, [cmix('#e8735e', '#4fc98a', rest), cmix('#a63c74', '#1f8a86', rest), '#4a1f6e', '#2a1452']); c.fillRect(V.l - 60, y0 - 10, V.r - V.l + 120, 1400);
    // the stakes below ground
    P.forEach(([x, w, h], i) => { const m = k(4, 0.9 + i * 0.22, 1.5, E.out) * (1 - rest); if (m > 0) { const yy = horizon(x) + 26, d = h * 0.95 * m; c.globalAlpha = 0.95 * clamp(m * 2); c.beginPath(); c.moveTo(x - w * 0.36, yy); c.quadraticCurveTo(x - w * 0.1, yy + d * 0.7, x, yy + d); c.quadraticCurveTo(x + w * 0.1, yy + d * 0.7, x + w * 0.36, yy); c.closePath(); c.fillStyle = lg(c, 0, yy, 0, yy + d, ['#f08a72', '#7a2f86']); c.fill(); c.globalAlpha = 1; } });
    // the seas fill the low places
    const w8 = k(4, 2.0, 2.4, E.io);
    if (w8 > 0 && rest < 0.98) for (const [x, w, d] of [[215, 210, 90], [560, 170, 70]]) { const yy = horizon(x) - 4; c.save(); c.globalAlpha = clamp(w8 * 1.6) * (1 - rest); c.beginPath(); c.ellipse(x, yy + 8, (w / 1.5) * w8, d * w8, 0, 0, Math.PI); c.fillStyle = lg(c, 0, yy, 0, yy + d, ['#6df0e6', '#1f7fc2']); c.fill(); c.fillStyle = 'rgba(255,255,255,.65)'; for (let q = 0; q < 3; q++) { c.beginPath(); c.roundRect(x - w * 0.32 + q * w * 0.2 + Math.sin(t + q) * 10, yy + 16 + q * 13, w * 0.24, 4, 2); c.fill(); } c.restore(); }
    // layers of ground
    for (let i = 0; i < 4; i++) { c.globalAlpha = 0.18; c.beginPath(); c.arc(450, y0 + R + 150 + i * 90, R, 0, TAU); c.fillStyle = '#1c0d45'; c.fill(); }
    c.globalAlpha = 1; c.restore();
    c.save(); c.lineWidth = 7; c.strokeStyle = rgba(cmix('#ffd9a0', '#c8ffd0', rest), 0.85); c.beginPath(); c.arc(450, y0 + R, R - 3, Math.PI * 1.3, Math.PI * 1.7); c.stroke(); c.restore();
    if (rest > 0) {
      const G = ['#c4f58a', '#4fc07a', '#1d8074', '#7a3b5e', null], G2 = ['#8fe6a0', '#35a583', '#176a76', '#6b2f63', null];
      [['cyp', 70, 0.3], ['round', 130, 0.34], ['wide', 520, 0.36], ['cyp', 575, 0.3], ['round', 800, 0.36]].forEach(([kd, x, s], i) => { const g = k(5, 0.4 + i * 0.12, 1, E.back); if (g > 0) tree(c, kd, x, horizon(x) + 10, s * g, G2, t); });
      const sy = y0 + 66 + (1 - rest) * 500; // the sea
      c.save(); c.globalAlpha = rest; c.beginPath(); c.moveTo(V.l - 60, sy + 8); c.quadraticCurveTo(450, sy - 34, V.r + 60, sy + 8); c.lineTo(V.r + 60, V.bot + 20); c.lineTo(V.l - 60, V.bot + 20); c.closePath(); c.fillStyle = lg(c, 0, sy - 20, 0, sy + 260, ['#8ff7e2', '#37bfd0', '#1b6fb8']); c.fill();
      for (let i = 0; i < 16; i++) { const yy = sy + 14 + (i % 6) * 21, x = ((i * 173 + t * (12 + i % 4 * 5)) % 1040) - 70; c.fillStyle = `rgba(255,255,255,${0.5 - (i % 6) * 0.05})`; c.beginPath(); c.roundRect(x, yy, 44 + 70 * rnd(i), 5, 3); c.fill(); }
      c.restore();
      const hy = sy + 150; hill(c, { y: hy, amp: 46, seed: 2.2, top: '#5fd08a', bot: '#12635f', rim: '#d8ff9c', h: 380 });
      [['round', 60, 0.86], ['cyp', 176, 0.78], ['wide', 740, 0.94], ['palm', 860, 0.86], ['cyp', 640, 0.62]].forEach(([kd, x, s], i) => { const g = k(5, 0.9 + i * 0.16, 1.2, E.back); if (g > 0) tree(c, kd, x, ridgeY(x, hy, 46, 2.2) + 12, s * g, G, t); });
      for (let i = 0; i < 14; i++) { const g = k(5, 1.6 + i * 0.08, 0.8, E.back), x = 250 + ((i * 97) % 380); if (g > 0) { const yy = ridgeY(x, hy, 46, 2.2) + 14 + (i % 3) * 16; disc(c, x, yy, 7 * g, ['#ffd36b', '#ff8fa6', '#ffffff'][i % 3]); disc(c, x, yy, 2.6 * g, '#c23c7a'); } }
    }
  }
  const cl = k(4, 1.2, 3, E.soft);
  cloud(c, 160 + Math.sin(t * 0.2) * 30, 700, 0.8 * (0.6 + 0.4 * cl), '#ffe3cf', '#ff9fa0', '#fff8ee', 4, cl * 0.95); cloud(c, 760 - Math.sin(t * 0.17) * 34, 610, 0.95 * (0.6 + 0.4 * cl), '#ffd8cf', '#f5819c', '#fff8ee', 7, cl * 0.9, -1);
  motes(c, t, { a: 0.6, col: '#ffe6b8', n: 18, y0: 300, y1: 1100 });
}

// 2. the jinn: a flame without smoke
function jinn(c, u) {
  const { t, k } = u; const far = k(1, 0, 2.6, E.io);
  sky(c, ['#1a0838', '#4a0f55', '#a51f56', '#f0583f', '#ffa24d'], V.top, 1120);
  stars(c, t, { n: 70, seed: 8, y1: 620, col: '#ffe0c8' });
  glow(c, 450, 1010, 760, '#ffb04d', 0.75);
  for (let i = 0; i < 4; i++) ring(c, 450, 1010, 260 + i * 130 + 10 * Math.sin(t * 0.8 + i), 2 + i, '#ffd9a0', 0.16 - i * 0.03);
  const z = 1 - far * 0.1;
  tiles().forEach((o) => [[90, 330, 330], [300, 260, 230], [620, 300, 280], [840, 360, 400]].forEach(([x, w, h]) => peak(c, o + 450 + (x - 450) * z, 1010, w, h * z, { lit: '#d8366a', dark: '#6d1758', foot: '#ff7a4d' })));
  hill(c, { y: 985, amp: 34, seed: 2, top: '#8e1c5c', bot: '#3d0c46', rim: '#ff9a5c', dx: t * 4 });
  // small flames far over the land
  for (let i = 0; i < 22; i++) { const g = k(1, 0.4 + rnd(i) * 2.0, 1.2, E.back); if (g <= 0) continue; const x = 30 + ((i * 137) % 850), y = 1000 + 60 * rnd(i + 0.3); flame(c, x, y, (30 + 46 * rnd(i + 0.6)) * g, t * 1.1, FIRE.slice(0, 3), { seed: i, halo: '#ff8a3a' }); }
  hill(c, { y: 1085, amp: 30, seed: 5, top: '#6a1455', bot: '#26083a', rim: '#ff7a4d', dx: t * 8 });
  const g = k(0, 0.2, 2.0, E.back), h = mix(760, 470, far) * g, y = mix(1120, 1090, far) + Math.sin(t * 1.1) * 8;
  glow(c, 450, y - h * 0.4, h * 1.3, '#ff7a3a', 0.65); glow(c, 450, y - h * 0.3, h * 0.7, '#ffe08a', 0.6);
  flame(c, 306, y - h * 0.14, h * 0.42, t, FIRE.slice(0, 3), { seed: 3, lean: -0.1, w: 0.36, a: g }); flame(c, 604, y - h * 0.18, h * 0.46, t, FIRE.slice(0, 3), { seed: 5, lean: 0.1, w: 0.36, a: g });
  flame(c, 450, y, h, t, FIRE, { seed: 1, w: 0.36 });
  for (let i = 0; i < 5; i++) { const p = (t * 0.42 + i / 5) % 1, q = Math.sin(p * Math.PI) * g; flame(c, 450 + Math.sin(i * 2.4 + p * 3) * 90 * (0.5 + p), y - h * (0.78 + p * 0.42), 92 * q, t * 1.4, FIRE.slice(0, 2), { seed: i + 20, a: q, w: 0.34 }); } // tongues that break free
  for (let i = 0; i < 34; i++) { const p = ((t * (0.16 + 0.14 * rnd(i)) + rnd(i + 0.5)) % 1), x = 450 + (rnd(i + 0.2) - 0.5) * 420 * (0.4 + p) + Math.sin(t * 2 + i) * 14, yy = y - 60 - p * 820; const q = Math.sin(p * Math.PI) * g; glow(c, x, yy, 24 * q, '#ffb04d', 0.7 * q); disc(c, x, yy, 5.5 * q * (0.5 + rnd(i + 0.9)), i % 3 ? '#ffd27f' : '#fff3c8'); }
  hill(c, { y: 1190, amp: 22, seed: 9, top: '#32093f', bot: '#14041f', rim: '#b82a5e', dx: t * 14 });
}

// 3. a khalifah upon the earth
function khalifah(c, u) {
  const { t, k } = u; const near = k(1, 0, 3.2, E.io), dark = k(2, 0.4, 3.2, E.soft) * (1 - k(3, 0, 1.8, E.soft)), life = k(3, 0.5, 3.4, E.io);
  sky(c, [cmix('#2b1a86', '#130a45', dark), cmix('#7d3fd1', '#3a1a78', dark), cmix('#ff9bb0', '#84407f', dark), cmix('#ffd9a0', '#b3607a', dark)], V.top, 1300);
  stars(c, t, { n: 80, seed: 12, y1: 700 });
  // the heavens as wide arcs overhead; a slow ripple of light runs through them
  for (let i = 6; i >= 0; i--) {
    const r = 470 + i * 96 + near * 30, p = k(0, i * 0.14, 1.6, E.out), run = Math.sin(t * 1.5 - i * 0.85) * 0.5 + 0.5;
    c.save(); c.globalAlpha = p * 0.34; disc(c, 450, 640, r, lg(c, 0, 640 - r, 0, 640, [rgba(HEAVENS[i][0], 0.95), rgba(HEAVENS[i][1], 0.0)])); c.restore();
    ring(c, 450, 640, r, 4 + 5 * run, '#fff2cf', p * (0.18 + 0.4 * run));
  }
  for (let row = 0; row < 3; row++) {
    const y = 930 + row * 86, base = cmix(['#ffb7a8', '#f58ba5', '#c76bc0'][row], '#5a2f86', dark), sc = 0.95 + row * 0.24;
    for (let j = 0; j < 5; j++) { const x = ((j * 262 + row * 97 + t * (7 + row * 5)) % 1310) - 200; cloud(c, x, y - 60, sc, cmix('#fff1dc', '#a87bc0', dark), base, cmix('#ffffff', '#d3b6e8', dark), 10 + j + row * 3, 1, j % 2 ? 1 : -1); }
    c.fillStyle = base; c.fillRect(V.l - 20, y - 60 + 48 * sc, V.r - V.l + 40, V.bot);
  }
  const r = mix(150, 262, near) * k(0, 0.3, 1.8, E.back), py = mix(650, 600, near) + Math.sin(t * 0.8) * 8;
  glow(c, 450, py, r * 2.2, dark > 0.5 ? '#ff5a6b' : '#8ff3ff', 0.35);
  planet(c, 450, py, r, t + 6, { dark: dark * 0.55, lamps: life, spin: 0.03, strife: dark });
  if (life > 0) { ring(c, 450, py, r * (1 + life * 1.1), 8 * (1 - life) + 1, '#ffe6a0', (1 - life) * 0.9); glow(c, 450, py, r * 1.9, '#ffd873', life * 0.4); }
  c.fillStyle = lg(c, 0, 1060, 0, 1400, [rgba(cmix('#e58aa8', '#4a2780', dark), 0), cmix('#c9648f', '#371b68', dark), cmix('#a0457f', '#241050', dark)]); c.fillRect(V.l - 20, 1060, V.r - V.l + 40, V.bot - 1040);
  for (let i = 0; i < 6; i++) { const x = ((i * 233 - t * (16 + i * 2)) % 1300 + 1300) % 1300 - 190; cloud(c, x, 1100 + (i % 2) * 90, 1.35, cmix('#ffe0d0', '#7b4a9e', dark), cmix('#e0709f', '#3c1f6e', dark), cmix('#fff7ee', '#b795d6', dark), 30 + i, 1); }
  motes(c, t, { n: 30, a: 0.8 * (1 - dark * 0.6), y0: 200, y1: 1150 });
}

const EARTH = [['#e8925a', '#a8485a'], ['#f0a870', '#b85a5a'], ['#d67a50', '#8f3a58']];
// 4. Adam is created: told by the clay, the place and the names
function adam(c, u) {
  const { t, k } = u; const form = k(1, 0, 3.2, E.io), warm = k(2, 0.6, 3.4, E.io), names = k(3, 0, 1.6, E.io);
  sky(c, [cmix('#231058', '#3a1c8a', warm), cmix('#6a2f8f', '#a44fc0', warm), cmix('#e0707f', '#ff9a86', warm), '#ffd08a'], V.top, 1000);
  stars(c, t, { n: 80, seed: 21, y1: 760, a: 1 - warm * 0.35 });
  domes(c, 450, 1080, 520, 120, 5, (i) => k(0, i * 0.1, 1.4, E.out), HEAVENS.slice(1), t, { a: 0.32 });
  const y = 960; plain(c, t, y, { a: cmix('#c9577f', '#ff9f78', warm), b: '#4a1b66', rim: '#ffe3b0', mist: '#fff1cf' });
  // the clay drawing together
  const run = k(0, 0.3, 2.4, E.out), stop = 1 - k(1, 1.4, 1.8, E.soft), my = 800 - names * 0, cx = 450;
  if (stop > 0) for (let i = 0; i < 4; i++) {
    const sx = [-90, 990, -90, 990][i], sy = [330, 260, 700, 640][i], n = 84;
    for (let j = 0; j < n; j++) {
      const p = (j / n + t * 0.12) % 1; if (p > run * 1.2) continue; const e = p * p * (3 - 2 * p), bend = Math.sin(p * Math.PI) * (i < 2 ? -130 : 90);
      const x = mix(sx, cx, e) + Math.sin(t * 2 + j) * 6 * (1 - p), yy = mix(sy, mix(620, y - 60, form), e) + bend + (rnd(j + i * 60) - 0.5) * 120 * (1 - e * 0.7), r = (10 + 16 * rnd(j + 7 * i)) * (1 - 0.35 * p) * stop;
      const E1 = EARTH[(i + j) % 3]; disc(c, x + 2, yy + 4, r, E1[1]); disc(c, x, yy, r * 0.94, E1[0]);
    }
  }
  // Iblis went round it and looked: a low red flame, always at a distance, passing behind and before
  const ib = k(1, 0.6, 1.4, E.soft) * (1 - k(2, 0, 1.2, E.soft)), th = t * 0.75, round = () => { if (ib > 0) { const d = Math.sin(th); flame(c, cx + Math.cos(th) * 350, y + 34 + d * 54, (130 + d * 30) * ib, t, EMBER, { a: ib, halo: '#ff3b4a', w: 0.4 }); } };
  if (Math.sin(th) < 0) round();
  clay(c, cx, y + 14, mix(70, 190, form), t, k(0, 1.2, 1.6, E.back) * (1 - k(2, 1.4, 2.6, E.io)), warm); // the clay is gone from sight before he lives
  if (warm > 0) { glow(c, cx, y + 10, 760, '#ffe2a0', warm * 0.8, 0.42); for (let i = 0; i < 18; i++) { const g = k(2, 1.6 + i * 0.09, 1, E.back), x = 40 + ((i * 151) % 830); if (g > 0) { const s = 0.24 + 0.1 * rnd(i); tree(c, ['round', 'cyp', 'wide'][i % 3], x, y + 26 + 30 * rnd(i + 3), s * g, ['#ffe9a0', '#ffb36b', '#d9667a', '#7a3b5e', null], t); } } }
  if (Math.sin(th) >= 0) round();
  // the place itself fills with warm light
  if (warm > 0) { c.save(); c.translate(cx, y + 30); c.scale(1, 0.2); for (let i = 0; i < 3; i++) { const p = (t * 0.22 + i / 3) % 1; ring(c, 0, 0, 200 + p * 620, 10 * (1 - p), '#fff1c4', warm * (1 - p) * 0.7); } c.restore(); motes(c, t, { n: 34, a: warm, y0: 260, y1: 980, up: 46, col: '#ffe7a8' }); }
  // the names: signs of all things
  const T = [['#5b46d6', '#342089'], ['#e85c96', '#9a2f7c'], ['#2f9fd0', '#1d4f9e'], ['#8a4fd6', '#4d2796'], ['#ff8f6b', '#c4466f']];
  SIGNS.forEach((n, i) => { const g = k(3, 0.3 + i * 0.17, 1.0, E.back); if (g <= 0) return; const inner = i % 2, a = (i / SIGNS.length) * TAU + t * 0.09 * (inner ? 1 : -1) * 0 + t * 0.07, R = inner ? 225 : 372, x = cx + Math.cos(a) * R * mix(0.2, 1, g), yy = 470 + Math.sin(a) * R * 0.86 * mix(0.2, 1, g) + Math.sin(t * 1.3 + i) * 7; glow(c, x, yy, 110 * g, '#fff0c0', 0.35); sign(c, n, x, yy, (inner ? 0.84 : 1.02) * g, clamp(g), T[i % 5]); });
}

// 5. Iblis refuses
function refusal(c, u) {
  const { t, k } = u; const low = k(1, 0.3, 3.0, E.io), ask = k(2, 0, 2.2, E.io), pride = k(3, 0, 2.4, E.io), chill = Math.max(ask * 0.7, pride);
  sky(c, [cmix('#3b2ab8', '#1c0f4c', chill), cmix('#8a5be0', '#4a1a66', chill), cmix('#ffb0a0', '#a02a5c', chill), cmix('#ffe6b0', '#ff7a58', chill)], V.top, 1000);
  stars(c, t, { n: 70, seed: 31, y1: 700, a: 0.5 + 0.5 * chill });
  domes(c, 450, 1050, 430, 110, 6, (i) => k(0, i * 0.12, 1.5, E.out), HEAVENS.slice(1), t, { a: 0.36 * (1 - chill * 0.75) });
  // evenly lit from edge to edge, with no middle to it; then all of that light sinks to the ground at once
  const top = mix(V.top, 900, low), la = 0.34 * k(0, 0, 1.6, E.out) * (1 - chill * 0.8); c.fillStyle = lg(c, 0, top - 120, 0, 985, [[0, 'rgba(255,243,206,0)'], [mix(0.2, 0.5, low), `rgba(255,243,206,${la * mix(0.7, 1.4, low)})`], [1, `rgba(255,243,206,${la * mix(0.9, 2.4, low)})`]]); c.fillRect(V.l - 20, top - 120, V.r - V.l + 40, 985 - top + 120);
  const y = 960; plain(c, t, y, { a: cmix('#ffb58a', '#8a2a5c', chill), b: cmix('#8a3f86', '#26093c', chill), rim: cmix('#fff3d0', '#ff8f6b', chill), mist: '#ffffff' });
  const w = k(1, 0.8, 2.6, E.out); if (w > 0 && w < 1) { c.save(); c.translate(450, y + 40); c.scale(1, 0.18); for (let i = 0; i < 3; i++) ring(c, 0, 0, w * (980 - i * 160), 30 * (1 - w) + 3, '#fff6d6', 1 - w); c.restore(); }
  // one red flame stays upright, apart from the light
  const f = k(1, 1.0, 1.8, E.back), h = mix(mix(250, 430, ask), 520, pride) * f, x = mix(mix(690, 450, ask), 270, pride);
  if (f > 0) { glow(c, x, y - h * 0.3, h * 1.3, '#ff2f4a', 0.55 + 0.25 * chill); c.save(); c.translate(x, y + 40); c.scale(1, 0.14); disc(c, 0, 0, h * 0.4, rgba('#ff5a4d', 0.35)); c.restore(); flame(c, x, y + 44, h, t, pride > 0.5 ? [...EMBER, ['#ffb45a', '#ff6a45']] : EMBER, { seed: 2, w: 0.4, lean: 0.02 }); }
  // fire and clay, side by side
  clay(c, mix(1150, 662, pride), y + 62, 150, t, pride > 0 ? 1 : 0, 0.25 * pride);
  if (pride > 0) { c.save(); c.globalAlpha = pride * 0.8; c.fillStyle = lg(c, 0, 300, 0, 960, ['rgba(255,240,210,0)', 'rgba(255,240,210,.8)', 'rgba(255,240,210,0)']); c.fillRect(464, 300, 4, 660); c.restore(); }
  motes(c, t, { n: 24, a: 0.8 * (1 - chill) + 0.3, col: chill > 0.5 ? '#ff8a6b' : '#fff2c8', y0: 300, y1: 980, up: 34 });
}

// 6. Iblis is banished
function banished(c, u) {
  const { t, k } = u; const fall = k(0, 0, 7.5, E.io), road = k(1, 0, 2.6, E.io), four = (i) => k(2, 0.3 + i * 0.75, 1.3, E.back);
  if (road < 1) {
    // down and out, past one layer of sky after another
    const cam = fall * 2300; sky(c, [cmix('#ffd9a0', '#1c0f4c', fall), cmix('#ff9f8a', '#2f1263', fall), cmix('#c0579f', '#4a1557', fall)]);
    stars(c, t, { n: 90, seed: 41, a: fall, y1: 1600, dy: -cam * 0.12 });
    for (let L = 0; L < 7; L++) {
      const yy = 420 + L * 400 - cam * 1.05, col = HEAVENS[6 - L]; if (yy > V.bot + 200 || yy < V.top - 900) continue;
      c.save(); c.globalAlpha = 0.9; c.beginPath(); c.arc(450, yy + 1500, 1500, 0, TAU); c.fillStyle = lg(c, 0, yy, 0, yy + 520, [col[1], col[0]]); c.fill(); c.lineWidth = 8; c.strokeStyle = rgba('#ffffff', 0.7); c.stroke(); c.restore();
      for (let j = 0; j < 3; j++) cloud(c, (j * 380 + L * 170 + t * 12) % 1200 - 140, yy + 70 + (j % 2) * 70, 0.8 + 0.3 * rnd(L + j), cmix('#ffffff', col[1], 0.25), cmix(col[1], col[0], 0.55), '#ffffff', L + j, 0.95, j % 2 ? 1 : -1);
    }
    const sh = Math.sin(t * 9) * 3 * fall, x = 450 + Math.sin(t * 0.9) * 40, y = mix(420, 640, fall) + sh, h = 250 * k(0, 0, 0.8, E.out);
    for (let i = 0; i < 26; i++) { const p = (t * 1.1 + rnd(i)) % 1; const q = (1 - p) * fall; disc(c, x + (rnd(i + 3) - 0.5) * 130 * (1 + p), y - h * 0.7 - p * 560, 13 * q * rnd(i + 5), ['#ff8a4d', '#ef4a3a', '#ffc15a'][i % 3]); }
    for (const d of [-88, -46, 52, 94]) { c.globalAlpha = 0.35 * fall; c.fillStyle = lg(c, 0, y - 720, 0, y - 100, ['rgba(255,255,255,0)', 'rgba(255,230,200,.9)']); c.beginPath(); c.roundRect(x + d, y - 720 - Math.abs(d) * 2, 7, 560, 4); c.fill(); } c.globalAlpha = 1;
    glow(c, x, y - 60, 300, '#ff3b4a', 0.8); flame(c, x, y + 30, h + 90 * fall, t * 1.6, [...EMBER, ['#ffb45a', '#ff6a45']], { seed: 6, w: 0.4 });
    glow(c, 450, V.bot - 200, 900, '#2a0a4a', 0.6 * fall, 1, 'multiply');
  }
  if (road > 0) {
    c.save(); c.globalAlpha = road;
    sky(c, ['#160a40', '#3b1470', '#8e2a72', '#f0725e'], V.top, 760); stars(c, t, { n: 90, seed: 44, y1: 560 }); glow(c, 450, 740, 640, '#ffb36b', 0.8);
    tiles().forEach((o) => [[100, 260, 170], [290, 220, 130], [640, 240, 150], [830, 300, 210]].forEach(([x, w, h]) => peak(c, o + x, 760, w, h, { lit: '#c23c7a', dark: '#5a1a66', foot: '#e8607a' })));
    c.fillStyle = lg(c, 0, 740, 0, 1500, ['#7a2470', '#2c0f52', '#170a38']); c.fillRect(V.l - 20, 745, V.r - V.l + 40, V.bot); c.fillStyle = rgba('#ffb080', 0.8); c.fillRect(V.l - 20, 743, V.r - V.l + 40, 5);
    // the straight path
    const g = k(1, 0.5, 2.6, E.io), fy = V.bot + 60, ny = mix(fy, 748, g);
    const w = (y) => mix(5, 330, (y - 748) / (fy - 748)); c.save(); c.beginPath(); c.moveTo(450 - w(fy), fy); c.lineTo(450 - w(ny), ny); c.lineTo(450 + w(ny), ny); c.lineTo(450 + w(fy), fy); c.closePath(); c.fillStyle = lg(c, 0, 748, 0, 1500, ['#fff4cf', '#ffd98a', '#f0a15e']); c.fill(); c.clip(); for (let i = 0; i < 14; i++) { const p = ((i / 14 + t * 0.05) % 1) ** 2.4, y = 748 + p * (fy - 748); c.fillStyle = 'rgba(190,90,80,.28)'; c.fillRect(0, y, 900, 2 + 9 * p); } c.restore();
    glow(c, 450, 770, 260, '#fff0c0', 0.9 * g, 0.4);
    // red flames lie in wait beside it: first one, then on every side
    const S = [[250, 1010, 150, 1], [450, 838, 74, 0], [470, 1290, 0, 0], [664, 1010, 150, 0], [236, 1010, 0, 0]];
    const w0 = k(1, 1.6, 1.4, E.back); flame(c, 246, 1010, 165 * w0, t, EMBER, { a: clamp(w0), seed: 1, halo: '#ff3b4a' });
    [[560, 800, 70], [330, 806, 76], [668, 1016, 165], [160, 880, 96], [752, 872, 92]].forEach(([x, y, h], i) => { const q = four(i * 0.8); if (q > 0) flame(c, x, y, h * q, t, EMBER, { a: clamp(q), seed: i + 3, halo: '#ff3b4a' }); });
    c.restore();
  }
}

// 7. the Garden
function garden(c, u) {
  const { t, k } = u; eden(c, t, { apart: k(1, 0, 2.8, E.io), grow: (d) => k(0, d, 1.3, E.back) });
  motes(c, t, { n: 34, a: 0.9, col: '#fffbd0', y0: 260, y1: 1100 });
}
// 8. the whisper
function whisper(c, u) {
  const { t, k } = u; const near = k(0, 0, 3, E.io), ate = k(1, 0.4, 2.6, E.io), lv = k(2, 0, 3, E.soft), call = k(3, 0, 2.6, E.io);
  const night = clamp(0.12 + near * 0.3 + ate * 0.22 + lv * 0.16 + call * 0.2);
  eden(c, t, { apart: mix(0.35, 1, near), night, open: 1 - lv * 0.55 });
  // the whisper is only sound: thin rings passing through the trees
  const w = near * (1 - k(1, 0, 1.4, E.soft)); if (w > 0) { for (let i = 0; i < 7; i++) { const p = (t * 0.16 + i / 7) % 1; c.save(); c.globalAlpha = w * Math.sin(p * Math.PI) * 0.8; c.lineWidth = 9 * (1 - p) + 2; c.strokeStyle = i % 2 ? '#e09bff' : '#ff8fa8'; c.beginPath(); c.arc(930, 560, 80 + p * 820, Math.PI * 0.72, Math.PI * 1.28); c.stroke(); c.restore(); } glow(c, V.r - V.l + 40, 560, 300, '#d02a78', 0.5 * w); }
  // the tree is touched: a pulse, and leaves begin to come down
  if (ate > 0 && ate < 1) ring(c, 600, 770, ate * 900, 20 * (1 - ate) + 1, '#ffffff', 1 - ate);
  const fall = Math.max(ate * 0.5, lv); if (fall > 0) for (let i = 0; i < 40; i++) {
    const s = 1 - call * 0.7, p = (t * (0.07 + 0.05 * rnd(i)) + rnd(i + 0.3)) % 1; if (rnd(i + 0.77) > fall) continue; const x = rnd(i + 0.1) * 980 - 40 + Math.sin(t * 1.2 + i) * 46, y = 140 + p * 960;
    leaf(c, x, y, 0.7 + 0.75 * rnd(i + 0.6), ['#8fe08a', '#4fc08a', '#b8a4ff', '#ffc46b', '#7fb8f0'][i % 5], t * (0.7 + rnd(i)) + i, Math.sin(p * Math.PI) * s);
  }
  c.save(); c.globalAlpha = call * 0.34; c.fillStyle = '#12083a'; c.fillRect(V.l - 20, V.top, V.r - V.l + 40, V.bot); c.restore();
  motes(c, t, { n: 20, a: 0.7 * (1 - call), col: '#e6d8ff', y0: 260, y1: 1100 });
}
// 9. they turn back, and are forgiven
function repentance(c, u) {
  const { t, k } = u; const m = k(1, 0.2, 4.2, E.io), f = k(2, 0, 3, E.io);
  const night = 1 - m * 0.72 - f * 0.28, dawn = Math.sin(Math.PI * clamp(m * 0.62)) * (1 - f);
  eden(c, t, { night, dawn: clamp(dawn), open: 0.45 + 0.55 * Math.max(m, f), apart: 0 });
  // words of return: small lights rise from the grass
  motes(c, t, { n: 44, a: 1, col: '#fff0b8', y0: 180, y1: 1080, up: 40 + 20 * f, r: 5 });
  if (f > 0) for (let i = 0; i < 26; i++) { const p = (t * 0.1 + rnd(i)) % 1, x = rnd(i + 0.4) * 920 + Math.sin(t + i) * 30, y = 1080 - p * 820; flower(c, x, y, 0.5 + 0.5 * rnd(i + 0.8), ['#ffffff', '#ff9fc0', '#ffd27f', '#d6b8ff'][i % 4], t, f * Math.sin(p * Math.PI)); }
}
// 10. down to the earth
function descent(c, u) {
  const { t, k } = u; const go = k(0, 0, 5.2, E.io), low = k(1, 0, 5.4, E.io), home = k(2, 0, 5, E.io), light = k(2, 3, 5, E.io);
  if (low < 1) {
    sky(c, [cmix('#59c9d6', '#120a40', go), cmix('#ffd9a0', '#3a1f86', go), cmix('#ffb39a', '#8a4fc0', go)]); stars(c, t, { n: 110, seed: 71, a: go, y1: 1600, dy: -go * 260 });
    for (let L = 0; L < 6; L++) { const y = 700 + L * 330 - go * 2700, col = HEAVENS[5 - L]; if (y < V.top - 700 || y > V.bot + 100) continue; c.save(); c.globalAlpha = 0.85; c.beginPath(); c.arc(450, y + 1400, 1400, 0, TAU); c.fillStyle = lg(c, 0, y, 0, y + 460, [rgba(col[1], 1), rgba(col[0], 0)]); c.fill(); c.lineWidth = 7; c.strokeStyle = 'rgba(255,255,255,.7)'; c.stroke(); c.restore(); }
    const r = mix(mix(30, 235, go), 2300, E.in(low)), py = mix(mix(1500, 580, go), 2900, E.in(low));
    planet(c, 450, py, r, t + 9, { spin: 0.02, clouds: 1 - low });
    for (let i = 0; i < 12; i++) { const z = (i * 197 + go * 1900 * (1 + (i % 3) * 0.2)) % 2300, y = V.bot + 200 - z, s = 1 + (i % 3) * 0.4; cloud(c, ((i * 263) % 1000) - 40 + Math.sin(t * 0.3 + i) * 20, y, s, '#fff4e6', cmix('#ffb8a8', '#b78be8', go), '#ffffff', i, (1 - go * 0.75) * (1 - low), i % 2 ? 1 : -1); }
    const v = clamp(Math.sin(Math.PI * clamp(low * 1.1)) * 1.9); for (let i = 0; i < 8; i++) cloud(c, i % 2 ? mix(450, -260, low) + i * 30 : mix(450, 1160, low) - i * 30, mix(1700, -200, clamp(low * 1.5 - i * 0.07)), 1.6 + low * 2.4, '#ffffff', '#ffd0c4', '#ffffff', i, v, 1);
  }
  const land = clamp((low - 0.62) / 0.38); if (land > 0) {
    c.save(); c.globalAlpha = E.soft(land); const rise = (1 - E.out(land)) * 260 ;
    const sunUp = home;
    sky(c, [cmix('#2a1a7a', '#3f9fd8', sunUp), cmix('#8a3f9f', '#9fe0e0', sunUp), cmix('#ff8a78', '#ffe6a8', sunUp), '#ffd08a'], V.top, 860); stars(c, t, { n: 70, seed: 75, a: 1 - sunUp, y1: 620 });
    const sy = mix(860, 420, home), sx = 640; glow(c, sx, sy, 520, '#fff0b0', 0.85); disc(c, sx, sy, 92, rgba('#fff6d0', 0.35)); disc(c, sx, sy, 68, '#fff3c0');
    c.translate(0, rise);
    [[90, 380, 330], [330, 330, 250], [560, 300, 210], [830, 440, 380]].forEach(([x, w, h]) => peak(c, x, 850, w, h, { lit: cmix('#d8569a', '#ffa58a', home), dark: cmix('#5a2a86', '#a8508f', home), cap: '#fff6e8', capD: '#d9c3f0', foot: cmix('#a03f90', '#f5b48f', home) }));
    c.fillStyle = lg(c, 0, 780, 0, 900, ['rgba(255,236,200,0)', 'rgba(255,236,200,.75)']); c.fillRect(V.l - 20, 780, V.r - V.l + 40, 120);
    hill(c, { y: 850, amp: 34, seed: 1.4, top: cmix('#4a5aa8', '#8fe08e', home), bot: cmix('#26306f', '#2f9a80', home), rim: cmix('#ffb0a0', '#f0ffb8', home), h: 260 });
    // a river winding out of the hills through an empty valley
    c.save(); c.beginPath(); c.moveTo(556, 848); c.bezierCurveTo(660, 900, 420, 930, 560, 1000); c.bezierCurveTo(720, 1080, 300, 1160, 420, V.bot + 40); c.lineTo(-20, V.bot + 40); c.bezierCurveTo(120, 1200, 420, 1080, 380, 1000); c.bezierCurveTo(330, 930, 560, 900, 530, 848); c.closePath(); c.fillStyle = lg(c, 0, 850, 0, 1250, [cmix('#ffc0b0', '#e6fff6', home), cmix('#7a6fd0', '#5fd6de', home), cmix('#2f3f8f', '#2a8fc4', home)]); c.fill(); c.clip(); for (let i = 0; i < 18; i++) { const p = (rnd(i) + t * 0.05) % 1; c.fillStyle = `rgba(255,255,255,${0.6 * Math.sin(p * Math.PI)})`; c.beginPath(); c.roundRect(250 + rnd(i + 0.4) * 330, 860 + p * 380, 30 + 50 * p, 5, 3); c.fill(); } c.restore();
    const C = [cmix('#7f8fd8', '#c9f58a', home), cmix('#4f62b0', '#52c07c', home), cmix('#2c3a7c', '#1f867a', home), '#6b3560', null];
    [['cyp', 60, 872, 0.36], ['round', 180, 866, 0.38], ['wide', 760, 872, 0.42], ['cyp', 850, 880, 0.4], ['wide', 110, 1050, 0.86], ['palm', 880, 960, 0.6]].forEach(([kd, x, y, s], i) => tree(c, kd, x, y, s, C, t));
    // guidance: a line of light goes on ahead over the hills
    if (light > 0) { c.save(); c.lineCap = 'round'; const L = []; for (let i = 0; i <= 60; i++) { const p = i / 60; L.push([mix(800, 596, p) + Math.sin(p * 6) * 70 * (1 - p), mix(1020, 838, p), mix(34, 5, p)]); } const n = Math.floor(light * 60); for (let i = 0; i < n; i++) { const [x, y, w] = L[i]; glow(c, x, y, w * 3, '#ffd873', 0.35); } for (let i = 0; i < n; i++) { const [x, y, w] = L[i], [x2, y2] = L[i + 1]; c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.lineWidth = w; c.strokeStyle = '#fff3c4'; c.stroke(); } c.restore(); glow(c, 596, 838, 220 * light, '#fff0b8', 0.8 * light); }
    for (let i = 0; i < 3; i++) cloud(c, ((i * 390 + t * 10) % 1240) - 160, 430 + i * 70 - (i % 2) * 120, 0.7 + i * 0.12, '#ffffff', cmix('#e88fb0', '#ffd8c0', home), '#ffffff', 50 + i, 0.95);
    c.restore();
  }
  motes(c, t, { n: 24, a: 0.7, y0: 200, y1: 1100 });
}

// 11. The covenant: every soul to come, as countless small equal lights
function covenant(c, { t, k }) {
  const out = k(0, 0.3, 7, E.soft);
  const say = k(1, 0.5, 2, E.io);
  const rest = k(2, 0, 4, E.io);
  const p = pmix('night', 'dusk', 0.35);
  back(c, t, p, { seed: 11, y: 930, peaks: 0.7, cl: 2, cy: [160, 300] });
  band(c, 880, V.bot, vg(c, 880, 1200, [rgba('#ffcf8a', 0), rgba('#ffcf8a', 0.25 * out)]));
  const n = Math.round((420 * (V.r - V.l)) / 900);
  for (let i = 0; i < n; i++) {
    const q = clamp(out * 1.7 - rnd(i) * 0.7);
    if (q <= 0) continue;
    const row = i % 14;
    const x1 = V.l - 20 + rnd(i + 0.2) * (V.r - V.l + 40);
    const y1 = 190 + row * 52 + Math.sin(x1 * 0.008 + row * 0.5 + t * 0.35) * 26 * (1 - rest * 0.4);
    const x = mix(450 + (x1 - 450) * 0.5, x1, E.out(q));
    const y = mix(1010, y1, E.out(q));
    // each one answers, a wave passing over them all
    const w = say * (0.5 + 0.5 * Math.sin(t * 2.2 - row * 0.45 - x * 0.004));
    const r = 2.2 + row * 0.22 + w * 2.4;
    glow(c, x, y, r * 7, ['#ffe3a0', '#ffd0b8', '#cfe0ff'][i % 3], (0.35 + 0.5 * w) * q);
    disc(c, x, y, r, '#fffaf0');
  }
  front(c, t, P.night, { y: 1040, seed: 6 });
}

// 12. The first home
function firstHome(c, { t, k }) {
  const come = k(0, 0.4, 4, E.io);
  const go = k(1, 0, 6, E.lin);
  const brook = k(1, 1, 5, E.io);
  const grow = k(2, 0, 5, E.lin) * 0.5 + k(3, 0, 5, E.lin) * 0.5;
  const gold = k(4, 0, 5, E.io);
  const p = gold > 0 ? pmix('green', 'gold', gold * 0.8) : pmix('dawn', 'green', clamp(come * 0.6 + go * 0.5));
  const g = back(c, t, p, { seed: 2.6, y: 800, peaks: 1.05, sun: [660, mix(560, 380, come) + gold * 110, 56] });
  grove(c, t, g, p.leaf, [['cyp', 80, 0.34], ['round', 190, 0.4], ['wide', 830, 0.44], ['cyp', 730, 0.32]]);
  front(c, t, p, { y: 930, amp: 22, seed: 7, h: 460 });
  // a stream finds its way down the empty valley
  const W = curve([[560, 806], [610, 850], [540, 905], [640, 965], [560, 1040], [700, 1180], [660, 1500], [640, 1900]], 12);
  for (let e = 0; e < 2; e++) for (let i = 1; i < W.length * brook; i++) { const w = mix(12, 74, i / W.length); line(c, [W[i - 1], W[i]], e ? w * 0.72 : w, e ? p.water[1] : p.rim); }
  for (let i = 0; i < 12; i++) { const q = (t * 0.12 + i / 12) % 1; const z = Math.floor(q * (W.length - 2)); if (z < W.length * brook) line(c, [W[z], W[z + 1]], 4, '#ffffff', 0.7); }
  steps(c, [[-30, 1100], [120, 1040], [260, 1000], [400, 985]], come * 0.4 + go * 0.6, { n: 18, s0: 1.1, s1: 0.8 });
  steps(c, [[-30, 1140], [130, 1080], [280, 1036], [420, 1012]], come * 0.4 + go * 0.6, { n: 18, s0: 1.1, s1: 0.8 });
  // what the valley gives: fruit trees, one after another
  [[90, 960, 0.8], [250, 925, 0.62], [390, 910, 0.5], [760, 930, 0.7], [860, 985, 0.9], [160, 1050, 1]].forEach(([x, y, s], i) => { const q = E.back(clamp(grow * 5 - i * 0.7)); if (q > 0) { tree(c, 'round', x, y, s * q, p.leaf, t); for (let j = 0; j < 7; j++) disc(c, x + (rnd(i * 9 + j) - 0.5) * 130 * s, y - (120 + rnd(i * 7 + j) * 110) * s * q, 9 * s * E.back(clamp(gold * 1.6 - j * 0.08)), ['#ff6f7d', '#ffb03a'][j % 2]); } });
  bloom(c, t, () => 985, { n: 22, d: 90, k: grow, s: 0.5 });
  motes(c, t, { n: 18, a: 0.7, y0: 300, y1: 1000 });
}

// 13. From two, many: tracks spread through the valley, season after season
function children(c, { t, k }) {
  const grow = k(1, 0.2, 7, E.lin) * 0.4 + k(2, 0, 3) * 0.1 + k(3, 0, 3) * 0.1 + k(4, 0, 3) * 0.1 + k(5, 0, 3) * 0.1 + k(8, 0, 6) * 0.2;
  const yr = k(2, 0, 3, E.lin) + k(3, 0, 3, E.lin) + k(4, 0, 3, E.lin) + k(5, 0, 3, E.lin);
  const two = k(6, 0, 4.6, E.lin);
  const night = k(7, 0, 3, E.io);
  const p = night > 0 ? pmix('green', 'night', night) : pmany([['green', 0], ['gold', 1], ['ash', 2], ['dawn', 3], ['green', 4]], yr);
  const g = back(c, t, p, { seed: 2.6, y: 780, peaks: 1.05, sun: night < 1 ? [mix(200, 720, (yr % 1) || 0.8), 420, 54, 1 - night] : null, moonAt: night > 0 ? [690, 330, 50, 0.6, night] : null });
  const snow = clamp(1 - Math.abs(yr - 2) * 1.6);
  if (snow > 0) for (let i = 0; i < 60; i++) disc(c, V.l + rnd(i) * (V.r - V.l) + Math.sin(t + i) * 20, 200 + ((rnd(i + 0.4) * 900 + t * 90) % 900), 5 * snow, '#ffffff');
  grove(c, t, g, p.leaf, [['cyp', 60, 0.3], ['round', 210, 0.34], ['wide', 830, 0.4], ['cyp', 500, 0.28], ['round', 690, 0.32]]);
  const land = [[846, 24, 4, 0.55], [930, 22, 7, 0.8], [1030, 18, 11, 1]];
  const base = [450, 1090];
  const paths = [[[340, 1000], [180, 940]], [[560, 1000], [740, 950]], [[420, 960], [400, 850]], [[300, 960], [60, 900]], [[520, 940], [620, 846]], [[640, 1010], [900, 960]], [[380, 920], [250, 840]], [[500, 900], [500, 822]], [[700, 960], [860, 850]], [[240, 1010], [-10, 1000]]];
  land.forEach(([y, amp, seed], i) => hill(c, { y, amp, seed, h: 460, top: cmix(p.mid[0], p.near[0], i / 2), bot: cmix(p.mid[1], p.near[1], i / 2), rim: p.rim }));
  [[70, 1000, 0.7], [830, 1010, 0.8], [600, 900, 0.44], [330, 890, 0.4], [150, 880, 0.44], [760, 890, 0.5]].forEach(([x, y, s], i) => tree(c, ['round', 'wide', 'cyp'][i % 3], x, y, s, p.leaf, t));
  paths.forEach((L, i) => { const q = clamp(grow * paths.length * 1.05 - i); if (q <= 0) return; const Q = curve([base, ...L], 12); for (const o of [-1, 1]) steps(c, Q.map(([x, y]) => [x + o * 13, y]), q, { n: 15, s0: 0.95, s1: 0.42, col: night > 0.5 ? '#ffd98a' : '#fff6dc', a: 0.8 }); const [x, y] = L[1]; if (q >= 1) glow(c, x, y, 60, '#ffe6a0', 0.35 + 0.45 * night); });
  // two of them, walking apart
  for (const d of [-1, 1]) { const Q = curve([[450 + d * 14, 1110], [450 + d * 60, 1050], [450 + d * 190, 1020], [450 + d * 330, 1040]], 12); steps(c, Q, two, { n: 13, s0: 1.3, s1: 1.1, col: d < 0 ? '#ffd257' : '#ff8f8f', a: 0.95 }); }
}

// 14. Two bare altars on a hilltop
function offerings(c, { t, k }) {
  const near = k(0, 0, 5, E.io);
  const hush = k(2, 0, 3, E.io) * (1 - k(3, 0, 2, E.io));
  const ans = k(3, 0.6, 4.4, E.io);
  const red = k(4, 0, 5, E.io);
  const p = red > 0 ? pmix('gold', 'ember', red * 0.8) : hush > 0 ? pmix('gold', 'dusk', hush) : P.gold;
  back(c, t, p, { seed: 5, y: 980, peaks: 0.9, py: 1010, sun: [450, mix(620, 700, near), 60, 1 - red * 0.6], cl: 4 });
  cloudSea(c, t, 960, [p.cloud[0], p.cloud[1], p.cloud[2], p.mid[1]], 2, 0.9);
  // the bare hilltop
  c.beginPath();
  c.moveTo(V.l - 40, V.bot + 20);
  c.lineTo(V.l - 40, 1080);
  c.bezierCurveTo(60, 1040, 130, 900, 300, 884);
  c.lineTo(620, 880);
  c.bezierCurveTo(790, 900, 860, 1050, V.r + 40, 1090);
  c.lineTo(V.r + 40, V.bot + 20);
  c.fillStyle = vg(c, 880, 1400, [p.near[0], p.near[1]]);
  c.fill();
  line(c, [[V.l - 40, 1080], [80, 1010], [160, 940], [240, 896], [300, 884], [620, 880], [690, 896], [770, 960], [840, 1040], [V.r + 40, 1090]], 5, p.rim, 0.8);
  // one is accepted: the ground round it turns green; round the other it stays bare
  if (ans > 0) {
    glow(c, 290, 900, 240 * ans, '#c8ffb0', 0.5 * ans * (1 - red * 0.6), 0.5);
    for (let i = 0; i < 26; i++) {
      const x = 160 + rnd(i) * 260;
      const q = E.back(clamp(ans * 2.4 - Math.abs(x - 290) / 160 - rnd(i + 3) * 0.4));
      if (q > 0) { tuft(c, t, x, 900 + rnd(i + 5) * 60, 0.5 * q, i % 2 ? '#8fe07a' : '#3fae78', 4); if (i % 3 === 0) flower(c, x + 14, 890 + rnd(i + 5) * 60, 0.5, ['#ffffff', '#ff9fc0', '#ffd257'][i % 3], t, q); }
    }
    cracks(c, 620, 926, 220, ans, p.near[1], 4);
  }
  altar(c, 262, 892, 1.15, shade('grey', p, 0.25));
  altar(c, 640, 892, 1.15, shade('grey', p, 0.25 + red * 0.3));
  if (red > 0) glow(c, 640, 860, 420, '#ff3b4a', 0.45 * red);
  wind(c, t, { a: 0.5 * k(1, 0, 2) + red * 0.4, n: 9, y0: 400, y1: 900 });
}

// one tree in the red, one in the green: what one brother said, what the other answered
const twoTrees = (c, t, { red, gust, fall = 0, dark = 0 }) => {
  const p = pmix(red > 0.5 ? 'dusk' : 'gold', 'ember', clamp(red));
  const q = dark ? pmix('dusk', 'storm', dark) : p;
  back(c, t, q, { seed: 8, y: 860, peaks: 0.8, cl: 0 });
  clouds(c, t * (1 + gust * 3), q.cloud, { n: 5, y0: 150, y1: 440, s: 1.2, seed: 9 });
  front(c, t, q, { y: 930, amp: 18, seed: 3, h: 460 });
  cracks(c, 640, 1010, 420 * red, red, q.near[1], 7);
  // the thorn tree, bare, straining forward
  c.save();
  c.translate(680, 960);
  c.transform(1, 0, -0.16 * gust * (1 + 0.1 * Math.sin(t * 5)), 1, 0, 0);
  glow(c, 0, -200, 330, '#ff3b4a', 0.5 * red * (1 - dark));
  tree(c, 'bare', 0, 0, 1.35, ['', '', '', cmix(cmix('#8a3a58', '#c2284f', red), '#2a1a3e', dark * 0.8), null], t);
  c.restore();
};
// 15. The threat and the answer
function threat(c, { t, k }) {
  const red = k(0, 0, 4, E.io);
  const gust = k(1, 0, 2, E.io) * 0.5 + k(3, 0, 2, E.io) * 0.5;
  const calm = k(2, 0, 3, E.io);
  twoTrees(c, t, { red, gust });
  glow(c, 230, 760, 320, '#c8ffb0', 0.25 + 0.4 * calm);
  tree(c, 'round', 230, 965, 1.15, LEAF.green, t * 0.6);
  for (let i = 0; i < 12; i++) tuft(c, t, 90 + rnd(i) * 290, 965 + rnd(i + 4) * 50, 0.5, i % 2 ? '#8fe07a' : '#3fae78', 4);
  wind(c, t, { a: gust, n: 18, y0: 260, y1: 980, col: '#ffb8a0', v: -620 });
  for (let i = 0; i < 18; i++) { const q = (t * 0.35 + rnd(i)) % 1; leaf(c, 720 - q * 620, 520 + rnd(i + 2) * 420 + Math.sin(t * 2 + i) * 30, 0.5, '#d8486a', t * 3 + i, gust * Math.sin(q * Math.PI)); }
}
// 16. The first murder: told by the storm, and by what is no longer standing
function firstMurder(c, { t, k }) {
  const dark = k(0, 0, 4, E.io) * 0.5 + k(1, 0, 2.4) * 0.5;
  const down = k(2, 1.2, 1.6, E.in);
  const wet = k(3, 0, 3, E.io);
  const f = k(1, 0, 0.4) * (1 - k(3, 0, 2)) * strike(t, 2.7);
  twoTrees(c, t, { red: 1 - wet, gust: 1 - wet * 0.8, dark });
  bolt(c, 640, V.top, 620, f, 5);
  const lie = down;
  put(c, sprite('stump', 90, 60, (g) => { rr(g, 28, 14, 34, 46, 6, '#6a3556'); oval(g, 45, 15, 17, 6, '#e8b890'); }), 230, 940, 1, 0, lie);
  c.save();
  c.translate(230, 948);
  c.rotate(1.44 * down);
  tree(c, 'round', 0, 14, 1.15, lmix(LEAF.green, LEAF.night, clamp(dark * 0.4 + wet * 0.5)), t * 0.3);
  c.restore();
  if (down > 0) for (let i = 0; i < 20; i++) leaf(c, 330 + rnd(i) * 330, 960 + rnd(i + 3) * 90, 0.6, ['#4fa88a', '#3a7f92', '#7fc09a'][i % 3], i * 2, down);
  c.fillStyle = rgba('#dfe8ff', 0.5 * f);
  c.fillRect(V.l - 10, V.top - 10, V.r - V.l + 20, V.bot - V.top + 20);
  rain(c, t, { a: k(1, 1, 2) * 0.4 + wet * 0.6, n: 120 });
  if (wet > 0) for (let i = 0; i < 12; i++) { const q = (t * 0.8 + rnd(i)) % 1; ring(c, V.l + rnd(i + 0.4) * (V.r - V.l), 990 + rnd(i + 0.9) * 90, 34 * q, 3, '#cfe0ff', (1 - q) * wet, 0.3); }
}
// 17. The crow: its feather, its tracks, the ground it scratched
function crow(c, { t, k }) {
  const land = k(1, 0.2, 4, E.io);
  const dig = k(2, 0.4, 3.4, E.io);
  const shut = k(2, 4.4, 2.6, E.io);
  const dawn = k(4, 0, 6, E.io);
  const p = pmix('dusk', 'dawn', dawn);
  back(c, t, p, { seed: 14, y: 760, peaks: 0.8, sun: [450, mix(790, 640, dawn), 60, 0.4 + 0.6 * dawn], cl: 3 });
  tree(c, 'bare', 800, 790, 0.9, ['', '', '', cmix('#3d1a4e', '#6a3a6e', dawn), null], t);
  front(c, t, p, { y: 800, amp: 16, seed: 2, h: 560 });
  pebbles(c, () => 860, { n: 12, d: 200 });
  // tracks: three toes and one behind
  for (let i = 0; i < 9; i++) {
    const q = clamp(land * 11 - i - 1.5);
    if (q <= 0) continue;
    group(c, { x: 770 - i * 38, y: 880 + Math.sin(i) * 16 + i * 6, r: -1.4 + (i % 2 ? 0.2 : -0.2), a: q * 0.85 }, (g) => { for (const a of [-0.6, 0, 0.6, Math.PI]) line(g, [[0, 0], [Math.sin(a) * 22, -Math.cos(a) * (a > 2 ? 14 : 24)]], 5, '#2a1040'); });
  }
  // the hollow, dug and covered again
  const w = 170 * dig;
  if (dig > 0) {
    oval(c, 370, 975, w, 40 * dig, '#1f0b38');
    oval(c, 370, 982, w * 0.88, 32 * dig, '#12062a');
    for (let i = 0; i < 26; i++) { const q = (t * 1.3 + rnd(i)) % 1; const live = k(2, 0.4, 0.6) * (1 - k(2, 3.8, 0.8)); disc(c, 370 + (rnd(i + 0.4) - 0.5) * 420 * q, 970 - Math.sin(q * Math.PI) * 120, 8 * live * (1 - q * 0.5), i % 2 ? '#c98a6a' : '#8a4a62'); }
    for (let i = 0; i < 5; i++) line(c, [[250 + i * 60, 1022], [230 + i * 60, 1064]], 7, '#2a1040', dig * 0.7);
  }
  if (shut > 0) mound(c, 370, 1004, 390, 74 * shut, [p.mid[0], p.near[1]], p.rim);
  // one black feather
  const fy = mix(180, 930, land);
  const sw = Math.sin(t * 1.1) * 70 * (1 - land);
  group(c, { x: mix(640, 610, land) + sw, y: fy, r: mix(0.5, 1.25, land) + Math.sin(t * 1.1 + 0.8) * 0.4 * (1 - land), s: 1.25, a: k(1, 0, 0.6) }, (g) => {
    g.beginPath();
    g.moveTo(0, 74);
    g.bezierCurveTo(-34, 30, -30, -50, 4, -92);
    g.bezierCurveTo(32, -50, 28, 30, 0, 74);
    g.fillStyle = lg(g, -28, 0, 28, 0, ['#4a4590', '#1b1440']);
    g.fill();
    line(g, [[2, -84], [0, 104]], 4, '#a8a0e0');
    for (let i = 0; i < 4; i++) line(g, [[0, 40 - i * 28], [20, 18 - i * 28]], 2.4, 'rgba(190,180,255,.45)');
  });
  if (dawn > 0) bloom(c, t, () => 1000, { n: 9, seed: 4, d: 60, k: dawn, s: 0.45 });
}
// 18. The worth of one life
function lesson(c, { t, k }) {
  const up = k(1, 0, 6, E.io);
  const on2 = k(2, 0.3, 7, E.soft);
  const off = k(3, 0.6, 3.6, E.io);
  const save = k(4, 0.4, 5, E.io);
  sky(c, ['#0b0736', '#1c1460', '#3f2f96', '#8a5ac0'], V.top, 1000);
  stars(c, t, { n: 150, seed: 18, y1: 1300, dy: up * 260 });
  if (up < 1) group(c, { x: 450, y: 960, s: mix(1, 0.24, up), a: 1 - clamp(up * 1.6 - 0.6) }, (g) => {
    g.translate(-450, -960);
    const gy = front(g, t, P.night, { y: 900, amp: 26, seed: 5, h: 500 });
    tree(g, 'round', 690, gy(690) + 14, 0.95, LEAF.night, t);
    mound(g, 400, 940, 330, 76, ['#5a58b8', '#2a2874'], '#aab4ff');
  });
  if (up > 0) {
    const a = clamp(up * 1.8 - 0.8);
    group(c, { a }, () => { globe(c, t, { y: mix(1100, 560, E.out(up)), lights: on2, dark: Math.max(0, off - save), seed: 5, n: 210 }); });
    if (up < 1) for (let i = 0; i < 9; i++) cloud(c, V.l + ((i * 263) % (V.r - V.l + 200)) - 60, mix(-300, 1500, clamp(up * 1.5 - 0.1 * (i % 4))), 1.5, '#8f9aea', '#4448a4', '#c4ccff', i, Math.sin(up * Math.PI));
    // one lamp, close to us: it goes out, and one like it is kept alight
    const h = clamp(on2 * 2) * (1 - off) + save;
    if (h > 0) { glow(c, 450, 720, 190 * h + 40 * save, '#ffd873', 0.9 * Math.min(1, h)); disc(c, 450, 720, 15 * Math.min(1, h), '#fffbe6'); }
    if (off > 0 && off < 1) ring(c, 450, 720, off * 1100, 60 * (1 - off) + 2, '#0b0736', 1 - off, 0.5);
    if (save > 0) for (let i = 0; i < 3; i++) { const q = clamp(save * 1.4 - i * 0.15); if (q < 1) ring(c, 450, 720, q * 1100, 12 * (1 - q) + 2, '#ffe6a0', 1 - q, 0.5); }
  }
}
// 19. Adam's final days
function shith(c, { t, k }) {
  const far = k(1, 0, 6, E.io);
  const quiet = k(3, 0, 4, E.io);
  const eve = k(4, 0, 5, E.io);
  const night = k(5, 0, 4, E.io);
  const p = night > 0 ? pmix('dusk', 'night', night) : eve > 0 ? pmix('gold', 'dusk', eve) : pmix('green', 'gold', quiet);
  const g = back(c, t, p, { seed: 19, y: 720, peaks: 0.9, sun: night < 1 ? [250, mix(360, 690, clamp(quiet * 0.5 + eve * 0.6)), 56, 1 - night] : null, moonAt: night > 0 ? [660, 320, 48, 0.35, night] : null });
  // roads run out from the first valley to homes on every side
  hill(c, { y: 800, amp: 24, seed: 6, top: p.near[0], bot: p.near[1], rim: p.rim, h: 480 });
  const L = [[60, 760], [220, 742], [400, 738], [560, 742], [730, 750], [860, 766], [130, 860], [330, 830], [600, 836], [800, 870]];
  L.forEach(([x, y], i) => { const q = clamp(far * 3 - i * 0.2); if (q > 0) line(c, [[450, 1010], [mix(450, (x + 450) / 2 + 30, q), mix(1010, (y + 1010) / 2 - 10, q)], [mix(450, x, q), mix(1010, y + 26, q)]], 9, rgba(p.rim, 0.7)); });
  const lit = Math.max(eve * 0.8, night);
  L.forEach(([x, y], i) => { const q = E.back(clamp(far * 4 - i * 0.25 - 0.8)); if (q <= 0) return; const s = mix(0.4, 0.8, (y - 730) / 140); for (let j = 0; j < 3; j++) house(c, x + (j - 1) * 64 * s, y + 34 + (j % 2) * 8, 92 * s, 66 * s * q, shade('reed', p, 0.35), { roof: 'reed', win: 0, lit, seed: i + j }); if (lit) glow(c, x, y + 20, 90 * s, '#ffc56b', 0.5 * lit); });
  // the old tree by the first home lets its last gold leaves go
  tree(c, 'wide', 450, 1030, 1.05, lmix(LEAF.green, LEAF.gold, Math.max(quiet, eve)), t);
  const fall = Math.max(quiet * 0.5, eve);
  for (let i = 0; i < 26; i++) { const q = (t * 0.09 + rnd(i)) % 1; if (rnd(i + 0.7) < fall) leaf(c, 330 + rnd(i + 0.2) * 260 + Math.sin(t + i) * 40, 760 + q * 330, 0.55, ['#ffd27f', '#ffb36b', '#e0708a'][i % 3], t + i, Math.sin(q * Math.PI)); }
  motes(c, t, { n: 16, a: 0.6 });
}

export default {
  heavens: on([0, 2, 3, 4, 6, 7], heavens),
  jinn: on([0, 2], jinn),
  khalifah,
  adam,
  refusal,
  banished: on([0, 3, 4], banished),
  garden: on([0, 2], garden),
  whisper: on([0, 2, 3, 4], whisper),
  repentance: on([0, 1, 3], repentance),
  descent,
  covenant,
  'first-home': firstHome,
  children,
  offerings,
  threat,
  'first-murder': firstMurder,
  crow,
  lesson,
  shith,
};
