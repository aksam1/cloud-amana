// Chapter 15: Ilyas, Al-Yasa' and Yunus.
import { band, bolt, clamp, cloud, clouds, cmix, disc, E, FIRE, flame, glow, group, hill, LEAF, line, mix, motes, oval, rain, rgba, ring, rnd, rr, sky, stars, strike, tree, V, vg, water } from '../kit.js';
import { arch, boat, brazier, column, idol, jar, lamp, P, pmany, pmix, road, sack, shade, steps, sunDisc, town, wall } from '../things.js';
import { back, beams, curve, tuft } from '../lands.js';

// Grey smoke round a stone, and rain that comes from somewhere else
function baal(c, { t, k }) {
  const look = k(1, 0.6, 9, E.io); const last = k(2, 0, 10, E.io); const p = pmany([['ash', 0], ['gold', 0.6], ['green', 1]], look * 0.6 + last * 0.4);
  back(c, t, p, { seed: 162, y: 640, peaks: 1, sun: [220, 280, 56], cl: 4 }); hill(c, { y: 700, amp: 20, seed: 5, top: p.mid[0], bot: p.mid[1], rim: p.rim });
  // on the right the stone they called to
  const s = 1 - last * 0.35; group(c, { x: 640, y: 900, s, a: 1 }, (g) => { for (let i = 0; i < 4; i++) rr(g, -170 - i * 26, -30 + i * 24, 340 + i * 52, 26, 4, cmix('#d8c8e0', p.near[1], 0.2 + i * 0.16)); for (const x of [-130, 130]) column(g, x, -28, 40, 250, shade('grey', p, 0.3), {}); idol(g, 0, -28, 130, 290, shade('grey', p, 0.3), { gild: 1 - last }); for (const x of [-190, 190]) brazier(g, x, 10, 0.8, t + x, 1 - last * 0.8); for (let i = 0; i < 7; i++) cloud(g, -60 + i * 20 + Math.sin(t + i) * 14, -300 - i * 40 - ((t * 20) % 40), 0.3 + i * 0.07, '#b8a8c0', '#7a6a90', '#d8c8e0', i, 0.6 * (1 - last)); });
  band(c, 960, V.bot + 20, vg(c, 960, 1240, [p.near[0], p.near[1]])); hill(c, { y: 960, amp: 10, seed: 8, top: p.near[0], bot: p.near[1], rim: p.rim });
  // on the left what the best of creators made: rain, seed, fruit
  if (look > 0) { cloud(c, 210, 420, 1.1, '#ffffff', '#a8b8e8', '#ffffff', 4, look); c.save(); c.beginPath(); c.rect(90, 440, 250, 480); c.clip(); rain(c, t, { a: look * 0.9, n: 60, slant: 0, y0: 440, y1: 940, v: 700, col: '#ffffff' }); c.restore(); tree(c, 'round', 210, 980, 1.3 * E.back(look), LEAF.green, t); for (let i = 0; i < 8; i++) disc(c, 210 + (rnd(i) - 0.5) * 190, 760 + rnd(i + 3) * 110, 12 * clamp(look * 2 - 1), '#ff8a5a'); for (let i = 0; i < 9; i++) tuft(c, t, 60 + i * 38, 990 + (i % 3) * 20, 0.9 * look, '#5fc07a'); glow(c, 210, 800, 340, '#fff2c0', 0.4 * look); }
}

// One lamp lights another
function yasa(c, { t, k }) {
  const run = k(0, 0.6, 9, E.lin); const near = k(1, 0, 8, E.io); const last = k(2, 0, 9, E.io); const p = pmix('night', 'dawn', near * 0.35 + last * 0.5);
  sky(c, p.sky, V.top, 900); stars(c, t, { n: 150, a: Math.max(0.3, p.star), y1: 640 });
  const Rg = [[560, 40, 3], [660, 36, 6], [770, 30, 9], [900, 22, 12]]; Rg.forEach(([y, amp, sd], i) => hill(c, { y, amp, seed: sd, h: 460, top: cmix(p.far[0], p.near[0], i / 3), bot: cmix(p.far[1], p.near[1], i / 3), rim: p.rim }));
  const L = [[80, 560, 0.4], [230, 575, 0.44], [390, 540, 0.48], [560, 565, 0.5], [730, 590, 0.54], [840, 672, 0.62], [660, 690, 0.68], [470, 668, 0.74], [290, 690, 0.8], [130, 790, 0.94], [340, 800, 1], [560, 770, 1.1], [760, 800, 1.2], [600, 930, 1.45], [330, 940, 1.6]];
  L.forEach(([x, y, s], i) => { const q = clamp(run * L.length - i); line(c, [[x, y + 12], [x, y - 54 * s]], 7 * s, '#4a2458'); const e = E.back(q); if (q > 0) { glow(c, x, y - 62 * s, 130 * s, '#ffd07a', 0.8 * q); flame(c, x, y - 48 * s, 48 * s * e, t, FIRE.slice(1), { seed: i }); } oval(c, x, y - 48 * s, 17 * s, 7 * s, '#c8784a'); if (i && q > 0 && q < 1) { const a = L[i - 1]; disc(c, mix(a[0], x, q), mix(a[1], y, q) - 60 * s - Math.sin(q * Math.PI) * 60, 6 * s, '#fff2b8'); } });
  [330, 600].forEach((x, i) => glow(c, x, 860, 260, '#ffe6a0', 0.5 * near * (i ? 0.7 : 1))); motes(c, t, { n: 26, a: last, y0: 300, y1: 1000 });
}

// Out of the gate, down to the harbour
function leaving(c, { t, k }) {
  const out = k(0, 5, 5, E.lin); const m = k(1, 0, 2.4, E.io); const sail = k(1, 4, 7, E.io) * 0.5 + k(2, 0, 11, E.io) * 0.5; const p = pmix('gold', 'dusk', m * 0.5 + sail * 0.5);
  if (m < 1) group(c, { a: 1 - m }, (g) => { back(g, t, p, { seed: 164, y: 640, peaks: 0.6, sun: [690, 300, 58] }); town(g, { y: 720, style: 'city', seed: 14, s: 0.9, p, lit: 0.3 }); wall(g, { y: 880, h: 220, M: shade('red', p, 0.3), gx: 450, gw: 150, towers: 5, open: 1 }); for (let i = 0; i < 14; i++) arch(g, 40 + i * 62, 700, 26, 40, cmix('#3a1040', '#ffc56b', i % 3 ? 0 : 0.8)); band(g, 876, V.bot + 20, vg(g, 876, 1240, [p.near[0], p.near[1]])); road(g, 450, 880, 110, 340, 1900, 900, [cmix(p.near[0], '#fff0d0', 0.5), p.near[0]], {}); for (const d of [0, 1]) steps(g, curve([[440 + d * 26, 890], [430 + d * 36, 980], [380 + d * 50, 1090], [300 + d * 60, 1230]]), out, { n: 12, s0: 0.6, s1: 1.4 }); });
  if (m > 0) group(c, { a: m }, (g) => { sky(g, p.sky, V.top, 640); sunDisc(g, 300, 500, 62, p.sun); clouds(g, t, p.cloud, { n: 4, y0: 160, y1: 330, s: 0.9 }); water(g, t, 640, p.water, { wave: 5, h: 420, lines: 34, rim: '#ffffff' }); const x = mix(500, 690, sail); const s = mix(2, 0.95, sail); const y = mix(900, 720, sail); boat(g, x, y, s, { t, cloth: ['#fff4dc', '#e8a8a0'] }); for (let i = 0; i < 5; i++) sack(g, x + (i - 2) * 40 * s, y - (16 + (i % 2) * 14) * s, 0.42 * s); const q = 1 - sail; if (q > 0.02) { group(g, { x: -q * 0 - sail * 340 }, (h) => { rr(h, -60, 960, 400, 34, 4, '#c98a5a'); for (let i = 0; i < 6; i++) rr(h, -40 + i * 70, 980, 20, 190, 3, '#7a3b58'); jar(h, 60, 962, 0.9); sack(h, 150, 962, 0.9); for (const d of [0, 1]) steps(h, [[-40, 938 + d * 16], [160, 938 + d * 16], [320, 938 + d * 16]], k(1, 0.4, 4, E.lin), { n: 9, s0: 0.7, s1: 0.7 }); }); } });
}

const bigSea = (c, t, y, amp, C, a = 1) => { for (let r = 0; r < 4; r++) { c.save(); c.globalAlpha *= a; c.beginPath(); c.moveTo(V.l - 30, V.bot + 20); for (let x = V.l - 30; x <= V.r + 40; x += 18) c.lineTo(x, y + r * 78 + amp * Math.sin(x * 0.0085 + t * (0.9 + r * 0.15) + r * 1.7) - amp * 0.4 * Math.abs(Math.sin(x * 0.0042 + t * 0.5 + r))); c.lineTo(V.r + 40, V.bot + 20); c.closePath(); c.fillStyle = vg(c, y + r * 78 - amp, y + r * 78 + 300, [cmix(C[0], C[1], r / 4), cmix(C[1], C[2], r / 3)]); c.fill(); c.lineWidth = 6; c.strokeStyle = 'rgba(255,255,255,.55)'; c.stroke(); c.restore(); } };
// A storm, a drawn lot; then down
function lots(c, { t, k }) {
  const draw = k(0, 3, 5, E.lin); const down = k(1, 0.4, 4, E.io); const shut = k(1, 5, 5, E.io); const last = k(2, 0, 10); const p = P.storm; const y0 = mix(0, 1500, down);
  group(c, { y: -y0 }, (g) => { sky(g, p.sky, V.top, 800); for (let i = 0; i < 9; i++) cloud(g, V.l + ((i * 151 + t * 30) % (V.r - V.l + 300)) - 100, 200 + (i % 3) * 70, 1.3, cmix(p.cloud[0], '#8a90c0', 0.3), p.cloud[1], p.cloud[2], i, 1); const f = strike(t, 3.4); if (f > 0) { c.fillStyle = `rgba(220,230,255,${0.3 * f})`; c.fillRect(V.l - 20, V.top - 20, V.r - V.l + 40, 3000); bolt(g, 700, 220, 640, f, Math.floor(t / 3.4)); } rain(g, t, { n: 120 }); });
  if (down < 1) group(c, { y: -y0 }, (g) => { const by = 760 + 40 * Math.sin(t * 1.1); group(g, { x: 450, y: by, r: 0.13 * Math.sin(t * 1.1 + 0.8) }, (h) => { boat(h, 0, 0, 1.7, { t, bob: 0, cloth: ['#d8d8f0', '#8a8ab8'] }); });
    // tokens tossed; one comes out red
    for (let i = 0; i < 7; i++) { const q = clamp(draw * 7 - i * 0.7); if (q > 0) { const x = 190 + i * 87; const y = 470 - Math.sin(Math.min(1, q) * Math.PI) * 90; group(g, { x, y, r: (1 - Math.min(1, q)) * 6 }, (h) => { rr(h, -24, -34, 48, 68, 12, i === 4 && draw >= 0.9 ? '#ff5a5a' : '#fff0d8'); rr(h, -24, 22, 48, 12, [0, 0, 12, 12], 'rgba(60,20,70,.2)'); disc(h, 0, -6, 7, 'rgba(60,20,70,.5)'); }); } }
    bigSea(g, t, 800, 46, ['#6a9ac8', '#2f5a98', '#14205a']); });
  if (down > 0) { const U = mix(1500, 0, down); group(c, { y: U }, (g) => { band(g, V.top - 40, V.bot + 20, vg(g, V.top, 1100, [cmix('#3f8ac8', '#0a0c30', shut), cmix('#1f3f90', '#060620', shut), '#080420'])); if (shut < 1) beams(g, t, { x: 450, y: V.top - 20, n: 5, a: 0.22 * (1 - shut), col: '#bfe8ff' }); for (let i = 0; i < 40; i++) { const q = (t * 0.18 + rnd(i)) % 1; ring(g, 450 + (rnd(i + 2) - 0.5) * 360 * (0.4 + q), 1000 - q * 800, 5 + 11 * rnd(i + 4), 3, '#dff6ff', (1 - q) * (1 - shut * 0.7)); }
    // the dark closes round, one curve and then the other
    if (shut > 0) for (const d of [-1, 1]) { g.beginPath(); const yy = 600 + d * mix(900, 0, shut); g.moveTo(V.l - 40, yy + d * 60); g.quadraticCurveTo(450, yy - d * 140 * (1 - shut) + d * 20, V.r + 40, yy + d * 60); g.lineTo(V.r + 40, d < 0 ? V.top - 60 : V.bot + 60); g.lineTo(V.l - 40, d < 0 ? V.top - 60 : V.bot + 60); g.closePath(); g.fillStyle = d < 0 ? '#0a0a38' : '#060524'; g.fill(); } glow(g, 450, 760, 260 + 24 * Math.sin(t), '#6ab8ff', 0.6 * shut * (0.7 + 0.3 * last)); for (let i = 0; i < 4; i++) { const q = (t * 0.1 + i / 4) % 1; ring(g, 450, 760, 60 + q * 420, 4, '#5a9ae0', shut * (1 - q) * 0.4); } }); }
}

// Night, inside the sea, inside the dark: one small light
function darkness(c, { t, k }) {
  const call = k(1, 0.6, 8, E.io); const last = k(2, 0, 10, E.io);
  band(c, V.top - 20, V.bot + 20, vg(c, V.top, 1200, ['#101a58', '#0a0c38', '#060420']));
  for (let i = 5; i >= 0; i--) { const r = 230 + i * 125 + 12 * Math.sin(t * 0.6 + i); oval(c, 450, 700, r * 1.12, r, ['#0c0a34', '#100e42', '#141250', '#181a62', '#1c2474', '#203088'][i]); ring(c, 450, 700, r, 3, '#4f7ad0', 0.18); }
  for (let i = 0; i < 9; i++) { const a = Math.PI + (i / 8) * Math.PI; c.lineWidth = 15; c.strokeStyle = 'rgba(60,80,170,.28)'; c.beginPath(); c.arc(450, 760, 330, a, a + 0.12); c.stroke(); }
  for (let i = 0; i < 40; i++) { const q = (t * 0.05 + rnd(i)) % 1; disc(c, V.l + rnd(i + 1) * (V.r - V.l), 1200 - q * 1200, 2 + 4 * rnd(i + 5), '#8ad0ff', 0.4 * Math.sin(q * Math.PI)); }
  const L = 0.45 + 0.55 * call; glow(c, 450, 800, 180 + 330 * call, '#ffe0a0', 0.55 + 0.35 * call); lamp(c, 430, 860, 1.05, t * 0.8, L);
  for (let i = 0; i < 6; i++) { const q = (t * 0.12 + i / 6) % 1; ring(c, 470, 800 - q * 190, 40 + q * 520, 7 * (1 - q) + 1, '#fff2c4', call * (1 - q) * 0.75); }
  if (last > 0) { stars(c, t, { a: last * 0.8, y1: 420, n: 60 }); beams(c, t, { x: 450, y: V.top - 40, n: 5, a: 0.14 * last, col: '#bfe0ff' }); }
}

// A bare beach, and a vine
function gourd(c, { t, k }) {
  const calm = k(0, 0, 8, E.io); const grow = k(1, 0.4, 8.6, E.lin); const last = k(2, 0, 10, E.io); const p = pmix('sand', 'green', grow * 0.5 + last * 0.4);
  sky(c, p.sky, V.top, 600); sunDisc(c, 680, 250, 60, p.sun); clouds(c, t, p.cloud, { n: 2, y0: 170, y1: 300, s: 0.8 }); water(c, t, 600, p.water, { wave: 4, h: 200, lines: 26, rim: '#ffffff' });
  c.beginPath(); c.moveTo(V.l - 30, V.bot + 20); c.lineTo(V.l - 30, 740); c.bezierCurveTo(200, 700, 480, 800, V.r + 30, 730); c.lineTo(V.r + 30, V.bot + 20); c.closePath(); c.fillStyle = vg(c, 730, 1240, [P.sand.mid[0], P.sand.near[1]]); c.fill(); for (let i = 0; i < 2; i++) { c.lineWidth = 14 - i * 8; c.strokeStyle = i ? '#fff' : 'rgba(255,255,255,.45)'; c.beginPath(); c.moveTo(V.l - 30, 740 + 6 * Math.sin(t)); c.bezierCurveTo(200, 700 + 6 * Math.sin(t), 480, 800 + 6 * Math.sin(t + 1), V.r + 30, 730 + 6 * Math.sin(t)); c.stroke(); }
  // the long mark where the sea gave him up
  for (let i = 0; i < 9; i++) oval(c, 300 + i * 22, 790 + i * 22, 60 - i * 2, 13, 'rgba(120,60,90,.22)', 0.5, calm);
  const S = [[120, 1010], [210, 900], [330, 790], [470, 720], [620, 740], [740, 830], [790, 950], [720, 1040]]; const W = curve(S, 14); const n = Math.floor(W.length * grow); for (let i = 1; i < n; i++) line(c, [W[i - 1], W[i]], mix(20, 7, i / W.length), '#2f9a68');
  oval(c, 470, 1030, 300 * grow, 40 * grow, 'rgba(50,20,80,.28)');
  for (let i = 0; i < 26; i++) { const z = Math.floor(((i + 0.5) / 26) * (W.length - 1)); const q = E.back(clamp((n - z) / 9)); if (q <= 0) continue; const [x, y] = W[z]; const s = (0.9 + 0.5 * rnd(i)) * q; group(c, { x: x + (i % 2 ? 26 : -20), y: y + (i % 3 ? -26 : 22), s, r: Math.sin(t * 0.9 + i) * 0.08 + (i % 2 ? 0.5 : -0.5) }, (g) => { for (const [a, b, r] of [[-24, 0, 27], [24, 0, 27], [0, -22, 30], [0, 14, 26]]) disc(g, a, b, r, ['#4fbf7a', '#7ad87a', '#3aa878'][i % 3]); line(g, [[0, 30], [0, -36]], 4, 'rgba(255,255,220,.5)'); line(g, [[0, 6], [-30, -8]], 3, 'rgba(255,255,220,.4)'); line(g, [[0, 6], [30, -8]], 3, 'rgba(255,255,220,.4)'); }); }
  [[330, 850], [560, 800], [710, 930]].forEach(([x, y], i) => { const q = E.back(clamp(grow * 3 - 2 + i * 0.1 + last)); if (q > 0) { group(c, { x, y, s: q, r: Math.sin(t + i) * 0.05 }, (g) => { line(g, [[0, -40], [0, -10]], 6, '#2f9a68'); disc(g, 0, 8, 24, '#ffc257'); disc(g, 0, 46, 36, '#ffb03a'); disc(g, -10, 40, 13, 'rgba(255,255,255,.4)'); }); } });
  glow(c, 470, 960, 300, '#fff2c0', 0.4 * last);
}

// A cloud drawn back from a whole city
function believed(c, { t, k }) {
  const near = k(0, 0, 3.4, E.io); const back2 = k(0, 4, 6, E.io); const lit = k(1, 0, 9.4, E.lin); const last = k(2, 0, 10, E.io); const p = pmany([['storm', 0], ['dusk', 0.5], ['dawn', 0.8], ['green', 1]], back2 * 0.6 + lit * 0.2 + last * 0.2);
  sky(c, p.sky, V.top, 800); stars(c, t, { a: p.star, y1: 500 }); sunDisc(c, 230, 420, 58, p.sun, back2);
  hill(c, { y: 660, amp: 20, seed: 4, top: p.far[0], bot: p.far[1], rim: p.rim }); town(c, { y: 730, style: 'city', seed: 14, s: 0.62, p, lit: 1 }); town(c, { y: 800, style: 'city', seed: 21, s: 0.8, p, lit: 1 }); wall(c, { y: 900, h: 130, M: shade('red', p, 0.3), gx: 450, gw: 120, towers: 5, open: 1, light: lit });
  const n = 120; for (let i = 0; i < n; i++) { const q = clamp((lit + back2 * 0.35) * n * 1.1 - i); if (q <= 0) continue; const x = V.l + rnd(i * 1.7) * (V.r - V.l); const y = 640 + rnd(i + 0.6) * 200; glow(c, x, y, 36, '#ffd07a', 0.85 * q); disc(c, x, y, 4, '#fff6d0'); }
  band(c, 896, V.bot + 20, vg(c, 896, 1240, [p.near[0], p.near[1]])); road(c, 450, 900, 90, 470, 1900, 900, [cmix(p.near[0], '#fff0d0', 0.5), p.near[0]], {}); for (const d of [0, 1]) steps(c, curve([[330 + d * 60, 1230], [420 + d * 44, 1090], [440 + d * 34, 990], [438 + d * 22, 915]]), k(1, 0, 6, E.lin), { n: 13, s0: 1.4, s1: 0.6 });
  // the dark cloud over the roofs, then lifted off them
  if (back2 < 1) for (let r = 2; r >= 0; r--) for (let i = 0; i < 8; i++) cloud(c, V.l - 60 + (i * (V.r - V.l + 120)) / 7 + 10 * Math.sin(t * 0.5 + i) + back2 * 900, mix(60, 470, near) - r * 110 - back2 * 420, 1.5, '#6a5a88', '#2a1a4a', '#a88ab8', i + r * 8, 1 - back2 * 0.3);
  motes(c, t, { n: 30, a: last, y0: 300, y1: 1000 });
}

export default { baal, yasa, leaving, lots, darkness, gourd, believed };
