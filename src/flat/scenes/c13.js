// Chapter 13: Musa and the Children of Israel, in the desert.
import { band, clamp, clouds, cmix, disc, dune, E, FIRE, flame, glow, group, line, mesa, mix, oval, poly, rgba, ring, rnd, rr, sky, stars, TAU, tiles, V, vg } from '../kit.js';
import { banner, boat, chest, coins, house, jar, MAT, moon, P, pmix, rock, shade, staff, steps, sunDisc, tablets } from '../things.js';
import { cracks, curve, front, tuft } from '../lands.js';
import { above, bars, fill, inside, leafShape, pattern, pDisc, pDome, pRough, rays, ripples, shapeOf, specks, strata } from '../views.js';

const desert = (c, t, p, { y = 800, sun = null, mo = null, cl = 2, seed = 3 } = {}) => {
  sky(c, p.sky, V.top, y); stars(c, t, { a: p.star, n: 130, y1: y - 120 });
  if (sun) sunDisc(c, sun[0], sun[1], sun[2] || 56, p.sun, sun[3] == null ? 1 : sun[3]);
  if (mo) moon(c, ...mo);
  if (cl) clouds(c, t, p.cloud, { n: cl, y0: 150, y1: 320, s: 0.8, seed });
  dune(c, { y, amp: 24, seed, lit: p.far[0], dark: p.far[1], rim: p.rim });
};
// One rock, twelve springs
function springs(c, { t, k }) {
  const hit = k(0, 6.4, 0.9, E.out); const run = k(1, 0.4, 8, E.lin); const live = k(2, 0, 8, E.io);
  const p = pmix('sand', 'green', run * 0.35 + live * 0.35);
  desert(c, t, p, { y: 700, sun: [220, 270, 58] });
  tiles().forEach((o) => { mesa(c, o + 120, 720, 250, 170, { lit: '#ffb48a', dark: '#c8688a', rim: '#fff0c8' }); mesa(c, o + 800, 720, 280, 210, { lit: '#ffb48a', dark: '#c8688a', rim: '#fff0c8' }); });
  band(c, 716, V.bot + 20, vg(c, 716, 1240, [p.near[0], p.near[1]]));
  const COL = ['#ff6f7d', '#ffb03a', '#8fd07a', '#4fb8c8', '#8a7ae0', '#ff8ac0'];
  for (let i = 0; i < 12; i++) {
    const q = clamp(run * 13 - i); const a = (i - 5.5) / 5.5; const y1 = 1010 - Math.abs(a) * 190 + (i % 2) * 34; const x1 = 450 + a * 400;
    const L = curve([[450 + a * 80, 800], [450 + a * 190, mix(820, y1, 0.42)], [x1, y1]], 10);
    if (q > 0) for (let e = 0; e < 2; e++) for (let j = 1; j < L.length * q; j++) line(c, [L[j - 1], L[j]], (e ? 13 : 20) * mix(0.7, 1.2, j / L.length), e ? '#4fc6e6' : '#e0fffa');
    if (q >= 0.9) { const s = E.back(clamp((q - 0.9) * 10)); oval(c, x1, y1 + 5, 46 * s, 17 * s, '#e0fffa'); oval(c, x1, y1 + 6, 38 * s, 13 * s, '#3fb0dc'); banner(c, x1 + 30, y1 + 4, 74 * s, COL[i % 6], t + i); tuft(c, t, x1 - 40, y1 + 14, 0.8 * s, '#5fc07a', 5); jar(c, x1 - 22, y1 + 26, 0.42 * live, ['#f09a6a', '#a8486a']); }
  }
  rock(c, 450, 830, 330, 260, shade('red', p, 0.3), 4);
  for (let i = 0; i < 12; i++) { const a = (i - 5.5) / 5.5; const q = clamp(run * 13 - i); if (q > 0) { oval(c, 450 + a * 120, 780 + (1 - a * a) * 20, 9, 13, '#3a1a50'); line(c, [[450 + a * 120, 784 + (1 - a * a) * 20], [450 + a * 92, 812]], 13, '#8ff0f4', q); } }
  if (hit > 0) { cracks(c, 450, 690, 110, hit, '#4a1a48', 3, 0.9); if (hit < 1) for (let i = 0; i < 3; i++) ring(c, 450, 760, hit * (180 + i * 110), 12 * (1 - hit) + 1, '#ffffff', 1 - hit); }
  const st = k(0, 3, 2, E.back); if (st > 0) staff(c, 610 - 70 * Math.sin(Math.min(1, hit * 2) * Math.PI) * (hit < 0.5 ? 1 : 0), 870, 260 * st, -0.24);
}
// Looking up at the cloud that shades them, and small white food coming down out of it.
function manna(c, { t, k }) {
  fill(c, '#5fc8f5');
  rays(c, 450, 380, 20, ['#74d2f8', '#5fc8f5'], 0.1);
  const g = k(0, 0, 2.4, E.back);
  disc(c, 640, 180, 150, '#ffe27a');
  for (const [col, o, s] of [['#c4d8f5', 26, 1.04], ['#ffffff', 0, 1]]) for (const [x, y, r] of [[250, 400, 170], [450, 330, 220], [650, 400, 180], [130, 470, 110], [780, 470, 120], [360, 500, 130], [560, 500, 140]]) disc(c, 450 + (x - 450) * g, y + o, r * s * g, col);
  for (let i = 0; i < 54; i++) { const q = (t * (0.1 + 0.07 * rnd(i)) + rnd(i * 3)) % 1; const x = 100 + rnd(i * 5) * 700 + Math.sin(t + i) * 16; const y = mix(560, 1300, q); const r = 9 + 13 * rnd(i * 7); if (i % 7 === 0) leafShape(c, x, y, 62, 15, 1.2 + Math.sin(t + i) * 0.4, '#b0764a', '#6a3f2a'); else { disc(c, x, y, r, '#ffffff'); disc(c, x + r * 0.3, y + r * 0.3, r * 0.6, '#dfe9fb'); } }
  const o = k(1, 0.6, 1.6, E.back);
  strata(c, [[1080, '#ffd98a', 20, 3], [1180, '#f5b95e', 18, 6]]);
  if (o > 0) { group(c, { x: 210, y: 1090, s: o }, () => { shapeOf(c, pRough(0, -40, 58, 52, 3, 0.05), '#b8488a'); shapeOf(c, pRough(-12, -46, 30, 46, 3, 0.05), '#d878ae'); for (const a of [-1.9, -1.5, -1.1]) leafShape(c, 0, -84, 92, 11, a, '#4fae5a'); }); group(c, { x: 680, y: 1096, s: o }, () => { shapeOf(c, (q) => { q.moveTo(-86, -52); q.lineTo(86, -52); q.bezierCurveTo(80, 10, 40, 24, 0, 24); q.bezierCurveTo(-40, 24, -80, 10, -86, -52); }, '#c2573a'); oval(c, 0, -52, 86, 18, '#8a3a2a'); for (let i = 0; i < 16; i++) oval(c, -66 + (i % 8) * 19, -58 + (i >> 3) * 11, 10, 7, '#e8984a'); }); }
}
// The mountain comes apart into dust; what is left, close by, are the tablets.
function mountain(c, { t, k }) {
  const b = k(1, 0.6, 3);
  const g = k(2, 0, 2, E.back);
  fill(c, ['#f7d9f0', '#ffd0c0', '#ffb0a0']);
  const n = 30;
  // a mountain built of blocks, so it can fall
  for (let j = 0; j < 15; j++) for (let i = -j; i <= j; i++) {
    const s = rnd(i * 7 + j * 31);
    const x = 450 + i * 33 + (s - 0.5) * 16;
    const y = 120 + j * 58;
    const f = clamp(b * 1.8 - j * 0.04 - s * 0.3);
    const X = x + (i * 26 + (s - 0.5) * 340) * f;
    const Y = mix(y, 1000 + s * 90, E.soft(f));
    const r = mix(46, 13 + 14 * s, f);
    poly(c, [[X - r, Y + r * 0.7], [X - r * 0.2, Y - r], [X + r, Y - r * 0.1], [X + r * 0.7, Y + r]], i < 0 ? ['#a06ac8', '#8f58ba', '#b27ed6'][Math.floor(s * 3)] : ['#6a3a94', '#5a2f84', '#7a48a6'][Math.floor(s * 3)]);
  }
  if (b > 0) for (let i = 0; i < n; i++) { const a = rnd(i) * Math.PI; const r = 520 * b * (0.4 + 0.6 * rnd(i * 3)); disc(c, 450 + Math.cos(a) * r, 960 - Math.sin(a) * r * 0.5, 70 * b * (0.5 + rnd(i * 5)), rgba(i % 2 ? '#f0d8ee' : '#d8b4e0', 0.34 * (1 - g * 0.5))); }
  // the tablets: written slabs one behind another past the edge of the picture, since their number is not told
  if (g > 0) for (let i = 9; i >= 0; i--) {
    const x = 160 + i * 122; const y = 1010 - i * 58 + (1 - Math.min(1, g)) * 700; const h = 400;
    const S = (o) => [[x - 150 + o, y], [x - 158 + o, y - h + 30 * rnd(i)], [x - 60 + o, y - h - 34 * rnd(i + 3)], [x + 70 + o, y - h + 14], [x + 152 + o, y - h + 44 * rnd(i + 6)], [x + 146 + o, y - 20]];
    poly(c, S(22), '#b98a8e'); poly(c, S(0), i % 2 ? '#fff2dc' : '#f6e2c6');
    for (let j = 0; j < 7; j++) rr(c, x - 112, y - h + 74 + j * 44, 90 + 130 * rnd(i * 5 + j), 13, 6, '#b08a9a');
  }
  strata(c, [[1030, '#7a3f7a', 14, 3], [1150, '#5a2a66', 14, 5]]);
}
// Gold: rings, bangles, chains, all of them running down into one bright pool.
function calf(c, { t, k }) {
  const m = k(0, 0, 4);
  fill(c, '#2a0f3a');
  pattern.dots(c, '#341548', 76, 12);
  const y = mix(1160, 700, m);
  const B = pRough(450, y + 260, 520, 330, 6, 0.09, 15, t * 0.04);
  shapeOf(c, pRough(450, y + 260, 560, 366, 6, 0.09, 15, t * 0.04), '#ff7a1f'); shapeOf(c, B, '#ffb21f');
  shapeOf(c, pRough(430, y + 240, 400, 240, 8, 0.11, 13, -t * 0.05), '#ffd23c'); shapeOf(c, pRough(400, y + 200, 230, 120, 9, 0.12, 11, t * 0.06), '#ffee8a');
  for (let i = 0; i < 5; i++) { const q = (t * 0.4 + i / 5) % 1; ring(c, 200 + i * 130, y + 180 + (i % 2) * 120, 34 * q, 7, '#fff6c8', 1 - q); }
  for (let i = 0; i < 17; i++) {
    const s = clamp(m * 1.6 - rnd(i) * 0.6);
    const x = 70 + (i * 173) % 780;
    const yy = mix(90 + ((i * 97) % 520), y + 60, E.in ? E.in(s) : s * s);
    const a = 1 - clamp((s - 0.85) / 0.15);
    group(c, { x, y: yy, r: i + t * 0.2 * s, a }, () => { const G = ['#ffd257', '#ffe27a', '#f0b03a'][i % 3]; if (i % 4 === 0) { ring(c, 0, 0, 50, 21, G); ring(c, 0, 0, 55, 5, '#fff3c0'); } else if (i % 4 === 1) { ring(c, 0, 8, 25, 11, G); poly(c, [[-15, -20], [0, -44], [15, -20], [0, -8]], '#ff4f6a'); } else if (i % 4 === 2) for (let j = 0; j < 6; j++) ring(c, -60 + j * 25, Math.sin(j) * 11, 15, 8, G); else { poly(c, [[-26, -42], [26, -42], [40, 0], [0, 46], [-40, 0]], G); disc(c, 0, -4, 13, '#3fc4b8'); } });
  }
}
// Ash on the water: grey coming down over the sea and drifting apart.
function anger(c, { t, k }) {
  const a = k(2, 0, 3.4);
  fill(c, ['#f04a2e', '#ff8a4a']);
  const y0 = 560;
  disc(c, 450, y0, 210, '#ffd25a');
  const f = 1 - a;
  if (f > 0.02) for (let i = 0; i < 7; i++) flame(c, 210 + i * 80, y0 + 20, (260 + 90 * Math.sin(i * 2)) * f, t, FIRE, { seed: i });
  pattern.waves(c, ['#0f6a8a', '#14809c', '#0c567a', '#1a94a8'], { h: 84, amp: 17, y0, t: t * 1.2, len: 190 });
  if (f > 0.02) poly(c, [[120, y0 + 24], [780, y0 + 24], [720, y0 + 84], [180, y0 + 84]], rgba('#4a1f2a', f));
  for (let i = 0; i < 130; i++) { const s = rnd(i); const q = (t * 0.06 + s) % 1; const x = V.l + rnd(i * 3) * (V.r - V.l) + Math.sin(t * 0.6 + i) * 26; const y = mix(V.top, 1240, q); oval(c, x, y, 8 + 9 * rnd(i * 5), 5 + 4 * s, rgba(['#f4eee8', '#b8aeb4', '#6a5f6e'][i % 3], a), i + t * 0.4); }
  const p = k(1, 0, 1.4) * f; if (p > 0) ripples(c, 450, y0 + 200, t, '#ffffff', { n: 3, r: 400, sq: 0.3, w: 8, a: p });
  const tb = 1 - k(1, 0.4, 1.2);
  if (tb > 0) group(c, { x: 450, y: y0 - 40, a: tb }, () => tablets(c, 0, 0, 1.6, {}));
}
// From the camp, looking straight up: the underside of a mountain, filling the sky.
function liftedmount(c, { t, k }) {
  const u = k(1, 0, 3.4);
  fill(c, '#ffd86a');
  rays(c, 450, 500, 26, ['#ffe08a', '#ffd86a'], 0.1);
  const r = mix(240, 560, u);
  const M = (q, col, s, o = 0) => shapeOf(c, pRough(450, 480 + Math.sin(t * 0.8) * 6, r * q, r * q * 0.94, s, 0.15, 17, o), col);
  c.save(); c.translate(0, 34); M(1.03, 'rgba(120,60,20,.35)', 6); c.restore();
  M(1, '#4a3a6a', 6); M(0.86, '#5c4a80', 6, 0.05); M(0.68, '#6f5a96', 9, 0.4); M(0.48, '#8570ac', 12, 0.8); M(0.27, '#9f8ac4', 15, 0.2);
  for (let i = 0; i < 26; i++) { const a = i * 2.4; const q = r * 0.86 * Math.sqrt(rnd(i)); const x = 450 + Math.cos(a) * q; const y = 480 + Math.sin(a) * q * 0.9; const s = 12 + 20 * rnd(i * 3); poly(c, [[x - s, y - s * 0.4], [x + s * 0.7, y - s * 0.6], [x + s * 0.2, y + s]], i % 2 ? '#3a2c58' : '#b09cd0'); }
  for (let i = 0; i < 9; i++) { const q = (t * 0.3 + rnd(i)) % 1; disc(c, 250 + rnd(i * 5) * 400, 700 + q * 420, 8 + 5 * rnd(i), rgba('#5c4a80', u * (1 - q))); }
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + 0.26; const x = 450 + Math.cos(a) * 1000; const y = 520 + Math.sin(a) * 1000; const p = [450 + Math.cos(a) * (590 + 40 * (i % 2)), 520 + Math.sin(a) * (660 + 60 * (i % 2))]; const n = [-Math.sin(a) * 240, Math.cos(a) * 240]; poly(c, [p, [x + n[0], y + n[1]], [x - n[0], y - n[1]]], ['#d8433a', '#1f8fa0', '#f07a3a'][i % 3]); poly(c, [p, [x + n[0], y + n[1]], [x + n[0] * 0.2, y + n[1] * 0.2]], ['#b0302e', '#176f80', '#d0602a'][i % 3]); }
}
// Every question makes the herd's shadows fewer; in the end one bright yellow patch is left.
function cow(c, { t, k }) {
  const q = k(1, 0, 5, E.lin);
  const l = k(2, 0, 2);
  fill(c, '#7a5a44');
  let n = 0;
  const C = ['#5a3a2e', '#8a6a54', '#3f2a26', '#c9b8a4', '#a87a54', '#6a4a3a'];
  for (let j = 0; j < 11; j++) for (let i = -5; i < 10; i++) {
    const x = 62 + i * 194 + (j % 2) * 97; const y = 10 + j * 132;
    if (x < V.l - 120 || x > V.r + 120) continue;
    n++;
    const me = j === 4 && i === 2;
    const off = me ? 0 : E.io(clamp(q * 5 - Math.floor(rnd(n * 3) * 5)));
    // hide after hide, spread like tiles
    const col = cmix(C[n % 6], '#7f6049', off);
    shapeOf(c, pRough(x, y, 90, 62, n, 0.1, 10), me ? cmix('#a87a54', '#ffd81f', clamp(q * 1.4)) : col);
    if (n % 3 === 0 && !me) { shapeOf(c, pRough(x - 24, y - 8, 30, 20, n + 3, 0.2, 8), cmix('#efe4d4', '#7f6049', off)); shapeOf(c, pRough(x + 34, y + 14, 20, 15, n + 5, 0.2, 8), cmix('#efe4d4', '#7f6049', off)); }
  }
  const [x, y] = [62 + 2 * 194, 10 + 4 * 132];
  if (q > 0.7) { const e = E.back(clamp((q - 0.7) / 0.3)); shapeOf(c, pRough(x, y, 90 + 150 * e, 62 + 120 * e, 4, 0.08, 12), '#ffe04a'); shapeOf(c, pRough(x - 14, y - 16, 66 + 116 * e, 40 + 86 * e, 4, 0.08, 12), '#fff07a'); for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU; line(c, [[x + Math.cos(a) * 270, y + Math.sin(a) * 214], [x + Math.cos(a) * (270 + 60 * e), y + Math.sin(a) * (214 + 48 * e)]], 13, '#ffd81f', e); } }
  if (l > 0) for (const a of [-2.3, -1.57, -0.85]) leafShape(c, x, y + 90, 190 * l, 46 * l, a, '#3fa85a', '#1f7a4a');
}
// The house of gold going down through the ground, keys and all.
function qarun(c, { t, k }) {
  const d = k(2, 0, 4);
  fill(c, ['#c4f0ff', '#f0fbff']);
  bars(c, 170, 120, 0.8, '#ffffff'); bars(c, 720, 200, 0.7, '#ffffff');
  const y = mix(560, 1010, d);
  const g = k(0, 0, 2);
  const front = () => {
    shapeOf(c, (q) => { q.moveTo(V.l - 20, 560); q.lineTo(mix(450, 190, d), 560); q.lineTo(mix(450, 250, d), 760); q.lineTo(mix(450, 230, d), 940); q.lineTo(mix(450, 330, d), V.bot + 20); q.lineTo(V.l - 20, V.bot + 20); q.closePath(); }, '#7a4a3a');
    shapeOf(c, (q) => { q.moveTo(V.r + 20, 560); q.lineTo(mix(450, 710, d), 560); q.lineTo(mix(450, 650, d), 740); q.lineTo(mix(450, 680, d), 950); q.lineTo(mix(450, 570, d), V.bot + 20); q.lineTo(V.r + 20, V.bot + 20); q.closePath(); }, '#6a3f34');
    for (const s of [0, 1]) for (let j = 1; j < 5; j++) line(c, s ? [[mix(450, 700, d) + 20 * (j % 2), 560 + j * 120], [V.r + 20, 540 + j * 130]] : [[V.l - 20, 540 + j * 130], [mix(450, 200, d) - 20 * (j % 2), 560 + j * 120]], 13, s ? '#7f5040' : '#8f5a46');
    line(c, [[V.l - 20, 560], [mix(450, 190, d), 560]], 26, '#5fae5a'); line(c, [[mix(450, 710, d), 560], [V.r + 20, 560]], 26, '#5fae5a');
  };
  if (d > 0) shapeOf(c, (q) => { q.rect(mix(400, 180, d), 560, mix(100, 540, d), V.bot); }, '#1a0c1a');
  group(c, { x: 450, y, r: d * 0.14 }, () => { const w = 250; rr(c, -w, -330, w * 2, 330, 6, '#ffc83a'); rr(c, 60, -330, w - 60, 330, 6, '#e09a24'); for (let i = 0; i < 6; i++) { rr(c, -w + 24 + i * 82, -300, 30, 300, 6, '#ffe48a'); } rr(c, -w - 24, -362, w * 2 + 48, 40, 8, '#ffe48a'); shapeOf(c, pDome(0, -360, 220, 190), '#ffd24a'); shapeOf(c, (q) => { q.moveTo(10, -550); q.arc(0, -440, 110, -1.4, 0); q.lineTo(110, -360); q.lineTo(20, -360); q.closePath(); }, '#e8a82e'); shapeOf(c, pDome(0, 0, 100, 180), '#7a2a1f'); for (const q of [-1, 1]) { shapeOf(c, pDome(q * 210, -360, 80, 90), '#ffd24a'); } });
  front();
  for (let i = 0; i < 9; i++) { const e = k(0, 0.2 + i * 0.12, 0.8, E.back); const f = E.io(clamp(d * 1.5 - i * 0.05)); group(c, { x: mix(V.l + 40 + i * ((V.r - V.l - 80) / 8), 450 + (i - 4) * 26, f), y: mix(530, 1240, f), r: 0.4 * (i % 3) + f * 5, s: e * 1.05, a: 1 - clamp(f * 1.3 - 0.8) }, () => { ring(c, 0, -30, 21, 11, '#d99a2a'); line(c, [[0, -8], [0, 56]], 12, '#d99a2a'); rr(c, 0, 26, 26, 10, 2, '#d99a2a'); rr(c, 0, 44, 20, 10, 2, '#d99a2a'); }); }
}
// Two waters, side by side and never one; at the line between them a silver track slips away.
function twoseas(c, { t, k }) {
  const X = (y) => 450 + 70 * Math.sin(y / 170 + t * 0.12) + 26 * Math.sin(y / 60 - t * 0.3);
  const side = (s) => { c.beginPath(); const e = s < 0 ? V.l - 30 : V.r + 30; c.moveTo(e, V.top - 30); for (let y = V.top - 30; y <= V.bot + 30; y += 22) c.lineTo(X(y), y); c.lineTo(e, V.bot + 30); c.closePath(); };
  c.save(); side(-1); c.clip(); fill(c, '#2fd8c0'); pattern.scales(c, ['#2fd8c0', '#4fe4cc', '#7ff0dc'], 150, V.top - 40, V.bot + 40, t * 8); c.restore();
  c.save(); side(1); c.clip(); fill(c, '#1a2f8f'); pattern.scales(c, ['#1a2f8f', '#24409f', '#2f52b4'], 210, V.top - 40, V.bot + 40, -t * 8); c.restore();
  const L = []; for (let y = V.top - 30; y <= V.bot + 30; y += 22) L.push([X(y), y]);
  line(c, L, 30, '#ffffff'); line(c, L, 9, '#ffe27a');
  shapeOf(c, pRough(120, 930, 250, 230, 4, 0.1, 12), '#ffffff'); shapeOf(c, pRough(120, 930, 226, 208, 4, 0.1, 12), '#d8804a'); shapeOf(c, pRough(90, 900, 150, 134, 6, 0.1, 11), '#f0a868');
  const g = k(0, 0.6, 4);
  const Q = curve([[300, 830], [430, 740], [350, 620], [520, 520], [420, 380], [560, 260], [500, 60]], 14);
  const n = Math.floor(Q.length * g);
  for (let i = 1; i < n; i += 3) { oval(c, Q[i][0], Q[i][1], 19, 9, '#ffffff', Math.atan2(Q[i][1] - Q[i - 1][1], Q[i][0] - Q[i - 1][0])); }
  if (n > 1 && g < 1) ripples(c, Q[n - 1][0], Q[n - 1][1], t * 2, '#ffffff', { n: 3, r: 80, sq: 0.6, w: 5 });
  steps(c, [[-30, 1130], [80, 1010], [190, 860]], k(1, 0, 2), { n: 12, s0: 1.2, s1: 1.2, col: '#7a3a2a', a: 0.8 });
}
// Down in the hull: one plank broken out, and daylight and green water coming through it.
function boatwall(c, { t, k }) {
  const w = k(2, 0, 3);
  // first the boat, then the wall; the picture turns from one to the other
  const boatSide = () => {
    fill(c, '#7a3f22');
    for (let j = 0; j < 14; j++) { const y = V.top + j * 142; const P = curve([[V.l - 40, y], [450, y + 34], [V.r + 40, y]], 10); line(c, P, 130, ['#a8602f', '#97542a', '#b56a36'][j % 3], 1, 'butt'); line(c, P.map(([x, q]) => [x, q - 54]), 7, '#c98248', 1, 'butt'); }
    for (const x of [-340, -80, 180, 720, 980, 1240]) line(c, curve([[x - 40, V.top - 20], [x + 10, 500], [x - 40, V.bot]], 8), 54, '#5f2f1c');
    const h = k(0, 0.4, 1.2, E.back);
    const H = [[300, 470], [380, 400], [470, 440], [560, 390], [640, 480], [600, 560], [650, 630], [540, 650], [450, 700], [360, 640], [270, 610], [330, 540]].map(([x, y]) => [450 + (x - 450) * h, 545 + (y - 545) * h]);
    if (h > 0) { poly(c, H, '#d6fff0'); c.save(); c.beginPath(); H.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y)); c.closePath(); c.clip(); band(c, 390, 560, '#bff0ff'); disc(c, 560, 440, 34, '#ffe27a'); pattern.waves(c, ['#2fbfa8', '#1fa08f', '#17857c'], { h: 44, amp: 12, y0: 540, t: t * 2 }); c.restore(); for (let i = 0; i < 5; i++) line(c, curve([[380 + i * 36, 660], [370 + i * 38, 800], [360 + i * 42, 1010]], 6), 19, i % 2 ? '#8ff0dc' : '#2fbfa8', 0.95); pattern.waves(c, ['#2fbfa8', '#1fa08f'], { h: 90, amp: 14, y0: 1040, t: t * 2 }); }
  };
  const wallSide = () => {
    // the wall seen end on: a thin stack, leaning; then plumb
    fill(c, '#ffd86a'); rays(c, 450, 1010, 20, ['#ffe08a', '#ffd86a'], 0.08);
    const g = k(2, 0.8, 2.6, E.back);
    for (let i = -4; i < 12; i++) house(c, 40 + i * 104, 1012, 86, 70 + 60 * rnd(i * 3 + 9), MAT.mud, { roof: i % 2 ? 'flat' : 'dome', win: 1, seed: i + 5 });
    const n = 13;
    let x = 450; let y = 1010; let a = 0;
    oval(c, 450, 1016, 190, 24, 'rgba(120,50,20,.35)');
    for (let j = 0; j < n; j++) {
      a = (1 - g) * 0.032 * j;
      group(c, { x, y, r: a }, () => { rr(c, -88, -70, 176, 68, 10, ['#e2653f', '#d0532f', '#ef7a4f'][j % 3]); rr(c, 20, -70, 68, 68, 10, 'rgba(110,20,30,.28)'); rr(c, -76, -60, 90, 13, 6, 'rgba(255,240,210,.45)'); if (j % 2) rr(c, -4, -70, 7, 68, 2, '#a83a24'); });
      x += Math.sin(a) * 70; y -= Math.cos(a) * 70;
    }
    line(c, [[620, V.top - 20], [620, 1000]], 5, rgba('#7a2f2a', g > 0 ? 1 : 0)); if (g > 0) poly(c, [[602, 930], [638, 930], [620, 1000]], '#7a2f2a');
    band(c, 1010, V.bot + 20, '#c2502f');
  };
  if (w <= 0) boatSide(); else if (w >= 1) wallSide();
  else { boatSide(); c.save(); c.beginPath(); c.rect(V.l - 20, V.top - 20, (V.r - V.l + 40) * w, V.bot - V.top + 40); c.clip(); wallSide(); c.restore(); line(c, [[V.l - 20 + (V.r - V.l + 40) * w, V.top], [V.l - 20 + (V.r - V.l + 40) * w, V.bot]], 14, '#fff6e0'); }
}
// Beneath the wall, in the dark of the ground: a box waiting for two who are still small.
function reasons(c, { t, k }) {
  const g = k(2, 0, 3);
  fill(c, '#241a4a');
  strata(c, [[330, '#2f2260', 20, 2], [560, '#3a2a74', 26, 5], [800, '#46338a', 22, 8], [1040, '#543ea0', 24, 11]]);
  band(c, V.top - 20, 150, '#ffcf8a'); for (let j = 0; j < 3; j++) for (let i = -6; i < 12; i++) rr(c, i * 130 + (j % 2) * 65 + 4, V.top + 40 + j * 96 + (150 - V.top - 330) * 1, 122, 88, 10, ['#e2987a', '#d9836a'][(i + j + 20) % 2]);
  band(c, 146, 176, '#6ab85a');
  specks(c, 230, 1200, ['#5c46a8', '#1c1440', '#7a62c4'], { n: 44, seed: 5, r: 24 });
  // roots of two seedlings
  for (const [x, s] of [[300, 1], [600, -1]]) { const h = k(2, 1.4, 2.4); line(c, curve([[x, 160], [x + s * 30, 260], [x - s * 14, 360], [x + s * 60, 480]], 10), 11, '#c8a8f0', 0.9 * h); line(c, [[x, 160], [x, 160 - 130 * h]], 15, '#3f9e4c'); if (h > 0) { leafShape(c, x, 160 - 100 * h, 110 * h, 32 * h, -0.5, '#8fe05a', '#3f9e4c'); leafShape(c, x, 160 - 100 * h, 110 * h, 32 * h, -2.6, '#6fcf4f', '#3f9e4c'); } }
  shapeOf(c, pRough(450, 740, 300 * (0.5 + 0.5 * g), 220 * (0.5 + 0.5 * g), 7, 0.1, 13), '#140c2e');
  if (g > 0) { glow(c, 450, 720, 340, '#ffc83a', 0.6 * g); chest(c, 450, 850, 2.7 * g, { lid: 0 }); coins(c, 250, 880, 1.3 * g, 7); coins(c, 640, 884, 1.3 * g, 7); }
  // the boat stays with its owners
  const b = k(0, 0, 2) * (1 - k(2, 0, 1.2));
  if (b > 0) { c.save(); c.globalAlpha *= b; disc(c, 450, 700, 260, '#1fa0b8'); inside(c, pDisc(450, 700, 260), () => pattern.waves(c, ['#1f8aa8', '#176f8f'], { h: 60, amp: 10, y0: 750, t })); boat(c, 450, 770, 0.95, { sail: 0, hole: 1, t }); c.restore(); }
}
// Forty years of walking, as one line that never gets out of its own circles.
function forty(c, { t, k }) {
  const g = 0.12 + 0.88 * k(1, 0, 8, E.lin);
  fill(c, '#e8c9a0');
  pattern.waves(c, ['#e8c9a0', '#e2c094'], { h: 60, amp: 14, len: 210 });
  const n = 40;
  const P = [];
  for (let i = 0; i <= n * 26; i++) { const a = (i / 26) * TAU; const b = (i / 26 / n) * TAU; P.push([450 + Math.cos(b - 1.57) * 235 + Math.cos(a + b) * 165, 580 + Math.sin(b - 1.57) * 250 + Math.sin(a + b) * 165]); }
  const m = Math.floor(P.length * g);
  line(c, P.slice(0, Math.max(2, m)), 5, '#b5623f', 0.8);
  for (let i = 0; i <= n; i++) if (i * 26 < m) disc(c, ...P[i * 26], i % 10 === 0 ? 19 : 11, i % 10 === 0 ? '#7a2f3f' : '#d9583f');
  if (m > 1 && m < P.length) disc(c, ...P[m - 1], 13, '#7a2f3f');
  // the land they were brought to stays at the edge, green and closed
  shapeOf(c, pRough(760, -60, 330, 200, 4, 0.12, 13), '#8fc25a'); shapeOf(c, pRough(780, -80, 280, 160, 4, 0.12, 13), '#5fa84a');
  for (const [x, y] of [[640, 30], [740, 64], [850, 30]]) above.tree(c, x, y, 34, ['#2f7f4c', '#4fae5c', '#b8e87a']);
}
export default {
  manna,
  springs,
  mountain,
  calf,
  anger,
  liftedmount,
  cow,
  qarun,
  twoseas,
  boatwall,
  reasons,
  forty,
};
