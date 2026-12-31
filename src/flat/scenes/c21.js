// Chapter 21: the Day of Judgment, in the pictures the Quran uses, and no further.
import { band, clamp, cloud, clouds, cmix, disc, E, FIRE, flame, glow, group, hill, LEAF, lg, line, mix, oval, peak, rgba, ring, rnd, rr, sky, stars, TAU, tiles, tree, V, vg } from '../kit.js';
import { arch, archPath, balance, book, coins, cup, field, house, jar, K, lamp, MAT, P, pmix, road, rock, room, sack, scroll, shade, steps, sunDisc } from '../things.js';
import { cracks } from '../lands.js';

const lights = (c, t, n, fn) => { for (let i = 0; i < n; i++) { const v = fn(i); if (!v || v[2] <= 0) continue; const [x, y, a, s = 1] = v; glow(c, x, y, 46 * s, '#ffe0a0', 0.8 * a); disc(c, x, y, 5.5 * s, '#fff8e0', a); } };
// Hills beaten level; seams of light; then stillness
function earth(c, { t, k }) {
  const lev = k(0, 1, 9, E.io); const open = k(1, 0.4, 3, E.io) * (1 - k(1, 8, 2.6, E.io)); const rise = k(1, 2, 7, E.lin); const last = k(2, 0, 11, E.io); const p = pmix('dusk', 'ash', lev * 0.4); const sh = lev > 0 && lev < 1 ? Math.sin(t * 38) * 6 * Math.sin(lev * Math.PI) : 0;
  sky(c, p.sky, V.top, 860); stars(c, t, { a: 0.5, y1: 560 }); c.save(); c.translate(sh, 0); const q = 1 - lev; tiles().forEach((o) => [[70, 420, 300], [330, 380, 220], [600, 400, 260], [850, 440, 330]].forEach(([x, w, h], i) => { const e = clamp(q * 1.3 - i * 0.08); if (e > 0) peak(c, o + x, 830, w, h * e, K(p)); })); for (let i = 0; i < 4; i++) hill(c, { y: 820 + i * 46, amp: 40 * q, seed: 4 + i * 3, h: 420, top: cmix(p.mid[0], p.near[0], i / 3), bot: cmix(p.mid[1], p.near[1], i / 3), rim: p.rim, rimW: 5 * (0.3 + 0.7 * q) }); c.restore();
  if (lev > 0 && lev < 1) for (let i = 0; i < 9; i++) cloud(c, i * 112, 840 - (i % 2) * 30, 1, cmix('#ffe0d0', p.sky[2], 0.3), cmix('#a8788a', p.sky[1], 0.3), '#fff', i, Math.sin(lev * Math.PI) * 0.8);
  if (open > 0) { for (let r = 0; r < 4; r++) { const y = 880 + r * 50; const L = []; for (let x = V.l - 20; x <= V.r + 20; x += 34) L.push([x, y + 14 * (rnd(Math.round(x) + r * 7) - 0.5) * 2]); line(c, L, (10 + r * 5) * open, '#1c0830'); line(c, L, (4 + r * 2) * open, '#ffd98a'); glow(c, 450, y, 640, '#ffc870', 0.22 * open, 0.12); } }
  lights(c, t, 90, (i) => { const e = clamp(rise * 1.6 - rnd(i) * 0.6); const x = V.l + rnd(i + 1) * (V.r - V.l) + 12 * Math.sin(t * 0.8 + i); return [x, mix(880 + rnd(i + 2) * 150, 780 - rnd(i + 3) * 120, E.io(e)), clamp(e * 4) * (1 - last * 0.15), 0.7 + 0.5 * rnd(i + 4)]; });
}

// Mountains like carded wool; lights scattered like moths; scales
function moths(c, { t, k }) {
  const wool = k(0, 2, 8, E.io); const drift = k(1, 0, 11, E.io); const sc = k(1, 5, 4, E.back); const last = k(2, 0, 11, E.io); const p = pmix('dusk', 'dawn', 0.55 - last * 0.2);
  sky(c, p.sky, V.top, 860); stars(c, t, { a: 0.4, y1: 420 }); if (wool < 1) tiles().forEach((o) => [[90, 440, 360], [420, 420, 290], [780, 460, 390]].forEach(([x, w, h]) => group(c, { a: 1 - wool }, (g) => peak(g, o + x, 860, w, h, K(p)))));
  if (wool > 0) tiles().forEach((o) => [[90, 220, 340], [420, 210, 280], [780, 230, 370]].forEach(([x, w, h], m) => { for (let r = 0; r < 6; r++) for (let i = 0; i < 6 - r; i++) { const X = o + x + (i - (5 - r) / 2) * (w / 2.7) * (1 + drift * 0.24) + 10 * Math.sin(t * 0.6 + i + r); const Y = 850 - r * (h / 6) - drift * 46 * rnd(r * 7 + i) - 8 * Math.sin(t * 0.5 + r * 2 + i); cloud(c, X, Y, (0.52 + 0.1 * rnd(i + r)) * wool, ['#fff4ee', '#ffe0ea', '#efe4ff'][m], ['#e0a8b8', '#c898c8', '#b0a0d8'][m], '#ffffff', i + r * 6 + m, 0.96); } }));
  band(c, 866, V.bot + 20, vg(c, 866, 1240, [p.near[0], p.near[1]])); hill(c, { y: 872, amp: 5, seed: 3, top: p.near[0], bot: p.near[1], rim: p.rim });
  lights(c, t, 100, (i) => { const a = rnd(i) * TAU + t * (0.3 + 0.5 * rnd(i + 1)); const R = 40 + 90 * rnd(i + 2); const x = V.l + rnd(i + 3) * (V.r - V.l) + Math.cos(a) * R; const y = mix(960, 640, rnd(i + 4) * (0.35 + 0.65 * drift)) + Math.sin(a * 1.4) * R * 0.5; return [x, y, k(0, 0.6 + rnd(i) * 3, 2) * (sc > 0 && Math.abs(x - 450) < 170 && y > 600 ? 0.35 : 1), 0.62 + 0.4 * rnd(i + 5)]; });
  if (sc > 0) { glow(c, 450, 720, 330, '#fff0d0', 0.35 * sc); balance(c, 450, 960, 1.5 * sc, 0.07 * Math.sin(t * 0.7) * (1 - last)); }
}

// One grain each side
function atom(c, { t, k }) {
  const sh0 = k(0, 0.4, 6, E.lin); const sh = Math.sin(sh0 * Math.PI); const give = k(0, 3, 7, E.io); const zoom = k(1, 0, 3, E.io); const good = k(1, 3, 3, E.io); const evil = k(1, 6, 3, E.io); const last = k(2, 0, 11, E.io); const p = pmix('dusk', 'night', 0.4 + zoom * 0.4);
  if (zoom < 1) group(c, { a: 1 - zoom, x: Math.sin(t * 40) * 8 * sh }, (g) => { sky(g, p.sky, V.top, 800); stars(g, t, { a: 0.6, y1: 520 }); hill(g, { y: 740, amp: 30, seed: 4, top: p.far[0], bot: p.far[1], rim: p.rim }); band(g, 800, V.bot + 20, vg(g, 800, 1240, [p.near[0], p.near[1]])); cracks(g, 450, 900, 760, sh0, '#1a0630', 3, 0.3); cracks(g, 250, 980, 420, sh0, '#1a0630', 9, 0.3); cracks(g, 680, 980, 420, sh0, '#1a0630', 12, 0.3); for (let i = 0; i < 30; i++) { const e = clamp(give * 1.7 - rnd(i) * 0.7); if (e > 0) { const x = V.l + rnd(i + 1) * (V.r - V.l); const y = 850 + rnd(i + 2) * 180; group(g, { x, y: y - Math.sin(e * Math.PI) * (120 + 180 * rnd(i + 3)), r: e * 6 * (rnd(i) - 0.5) }, (h) => { if (i % 3 === 0) { oval(h, 0, 0, 15, 9, '#ffd76a'); oval(h, 0, -2, 10, 5, '#fff2b0'); } else rock(h, 0, 8, 26 + 20 * rnd(i), 20 + 12 * rnd(i), shade('grey', p, 0.3), i); }); } } lights(g, t, 46, (i) => { const e = clamp(give * 1.8 - 0.4 - rnd(i) * 0.5); return [450 + (rnd(i + 1) - 0.5) * mix(300, 1100, e), mix(980, 700 + rnd(i + 2) * 180, e), clamp(e * 4), 0.8]; }); });
  if (zoom > 0) group(c, { a: zoom }, (g) => { sky(g, ['#180c48', '#2f1a78', '#6a3a98', '#a85a98'], V.top, 1100); stars(g, t, { n: 120, a: 0.5, y1: 700 });  balance(g, 450, 950, 1.4, 0, {});
    // a mustard seed, a grain of dust: each seen, each lit
    const S = [[148, 690, good, '#ffc83a', '#fff2b0', '#ffe08a'], [752, 690, evil, '#5a3a78', '#a88ac8', '#8a9af0']]; S.forEach(([x, y0, e, col, hi, gl], i) => { if (e <= 0) return; const y = y0 - (1 - E.out(e)) * 220 + 4 * Math.sin(t + i); glow(g, x, y, 190 * e, gl, 0.75 * e); ring(g, x, y, 62 + 3 * Math.sin(t * 1.4), 3.5, '#ffffff', 0.7 * e); ring(g, x, y, 92, 2, '#ffffff', 0.35 * e); disc(g, x, y, 13, col); disc(g, x - 4, y - 5, 4.6, hi); for (let j = 0; j < 4; j++) { const a = j * (Math.PI / 2) + 0.785; line(g, [[x + Math.cos(a) * 70, y + Math.sin(a) * 70], [x + Math.cos(a) * 86, y + Math.sin(a) * 86]], 4, '#ffffff', 0.7 * e); } }); for (let i = 0; i < 60; i++) { const q = (t * 0.03 + rnd(i)) % 1; disc(g, V.l + rnd(i + 1) * (V.r - V.l) + 20 * Math.sin(t * 0.4 + i), 1000 - q * 760, 1.6 + 2 * rnd(i + 2), '#ffe6c0', 0.6 * Math.sin(q * Math.PI)); } void last; });
}

// Line after line, written into the ground
function keepers(c, { t, k }) {
  const w = k(0, 0.6, 10, E.lin) * 0.45 + k(1, 0, 11, E.lin) * 0.45 + k(2, 0, 11, E.lin) * 0.1; const p = pmix('night', 'eve', 0.18);
  sky(c, p.sky, V.top, 620); stars(c, t, { n: 160, a: 1, y1: 560 }); hill(c, { y: 600, amp: 16, seed: 4, top: p.far[0], bot: p.far[1], rim: p.rim }); band(c, 640, V.bot + 20, vg(c, 640, 1240, ['#a86a88', '#6a3a78', '#1a0c40'])); band(c, 640, 646, 'rgba(255,220,200,.5)');
  // marks scored across the plain, row on row toward us; none is left out
  const rows = 11; for (let r = 0; r < rows; r++) { const z = r / (rows - 1); const y = 672 + r * 20 + z * z * 170; const s = mix(0.34, 1.2, z); const n = 24; for (let i = 0; i < n; i++) { const e = clamp(w * rows * n * 1.04 - (r * n + i)); if (e <= 0) continue; const x = V.l + 14 + ((i + 0.5) * (V.r - V.l - 28)) / n; const h = (12 + 9 * rnd(r * 31 + i)) * s; const kd = Math.floor(rnd(r * 17 + i * 3) * 4); const col = '#ffe6c8'; if (kd === 0) line(c, [[x, y], [x, y - h * e]], 4 * s, col, 0.9); else if (kd === 1) { line(c, [[x - 6 * s, y], [x + 6 * s, y - h * e]], 4 * s, col, 0.9); } else if (kd === 2) { line(c, [[x - 7 * s, y - h * 0.4], [x + 7 * s, y - h * 0.4]], 4 * s, col, 0.9); disc(c, x, y - h, 2.6 * s, col); } else { line(c, [[x - 6 * s, y], [x - 6 * s, y - h * e]], 3.6 * s, col, 0.9); line(c, [[x + 5 * s, y], [x + 5 * s, y - h * 0.7 * e]], 3.6 * s, col, 0.9); } } }
  const tot = clamp(w * 1.04) * rows; const r = Math.min(rows - 1, Math.floor(tot)); const z = r / (rows - 1); const y = 672 + r * 20 + z * z * 170; const x = V.l + 14 + (tot % 1) * (V.r - V.l - 28); glow(c, x, y - 10, 70 + 70 * z, '#fff2c0', 0.8);
  lamp(c, 640, 640, 0.55, t * 0.5, 1); glow(c, 655, 616, 150, '#ffdf9a', 0.7);
}

// A road behind, a barrier across it
function returnwish(c, { t, k }) {
  const walk = k(0, 0, 4, E.lin); const bar = k(0, 5, 5, E.io); const show = k(1, 0.6, 10, E.lin); const last = k(2, 0, 11, E.io); const p = pmix('dusk', 'night', bar * 0.4 + last * 0.1);
  // the far side: the garden and the fields he left, still in daylight
  sky(c, P.green.sky, V.top, 700); sunDisc(c, 670, 300, 52, P.green.sun); clouds(c, t, P.green.cloud, { n: 3, y0: 170, y1: 320, s: 0.7 }); hill(c, { y: 600, amp: 24, seed: 4, top: P.green.far[0], bot: P.green.far[1], rim: P.green.rim }); for (const [x, s] of [[110, 0.6], [250, 0.44], [640, 0.42], [800, 0.6]]) tree(c, 'round', x, 660, s, LEAF.green, t); house(c, 390, 670, 100, 74, MAT.lime, { roof: 'dome', lit: 1 }); field(c, t, 700, { x0: V.l, x1: V.r, n: 70, h: 46, dry: 0.5, rows: 2 });
  const M = shade('grey', p, 0.45); const up = bar; band(c, 716, V.bot + 20, vg(c, 716, 1240, [p.near[0], p.near[1]])); road(c, 450, 716, 60, 450, 1900, 900, [cmix(p.near[0], '#fff0d0', 0.35), p.near[0]], {}); for (const d of [0, 1]) steps(c, [[438 + d * 24, 730], [430 + d * 40, 840], [420 + d * 60, 980]], walk, { n: 9, s0: 0.5, s1: 1.2, col: '#ffe6c0', a: 0.85 });
  if (up > 0) { const h = 560 * up; c.save(); c.beginPath(); c.rect(V.l - 20, 730 - h, V.r - V.l + 40, h); c.clip(); band(c, 170, 730, vg(c, 170, 730, [M.r, M.a, M.b])); for (let r = 0; r < 12; r++) for (let i = -8; i < 18; i++) rr(c, i * 92 + (r % 2) * 46, 174 + r * 47, 88, 43, 5, cmix(M.a, M.b, 0.5 * rnd(r * 13 + i + 20))); c.restore(); band(c, 724 - h, 738 - h, M.r); if (up < 1) for (let i = 0; i < 8; i++) cloud(c, 60 + i * 112, 740, 0.7, '#e8d0d8', '#8a6a90', '#fff', i, 1 - up); }
  // on this side, what he sent ahead: laid out plainly, and he can see it himself
  const T = [(g) => coins(g, 0, 0, 0.8, 5), (g) => jar(g, 0, 0, 0.8), (g) => book(g, 0, -10, 0.6, {}), (g) => sack(g, 0, 0, 0.7, {}), (g) => scroll(g, 0, -40, 60, 70, 1), (g) => lamp(g, -14, 0, 0.8, t, 1)]; T.forEach((fn, i) => { const e = E.back(clamp(show * 7 - i)); if (e > 0) { const x = 120 + i * 132; const y = 940 + (i % 2) * 54; glow(c, x, y - 20, 90, '#ffe6b0', 0.4); group(c, { x, y, s: e }, fn); } });
}

// A flame that thins, and goes out
function soul(c, { t, k }) {
  const thin = k(0, 0, 11, E.lin) * 0.45 + k(1, 0, 8, E.lin) * 0.55; const out = k(1, 7.6, 2.4, E.io); const last = k(2, 0, 11, E.io); const p = pmix('eve', 'night', 0.45 + thin * 0.55);
  room(c, t, { M: shade('mud', p, 0.4), y: 900, floor: ['#6a3a68', '#1a0c40'], dark: 0.15 + 0.4 * thin, win: null }); const wx = 660; arch(c, wx, 640, 180, 300, shade('lime', p, 0.4).r); c.save(); archPath(c, wx, 632, 150, 278); c.clip(); band(c, 330, 640, vg(c, 340, 640, [cmix('#5a3aa8', '#120a40', thin), cmix('#ff9a8a', '#3a2a88', thin)])); stars(c, t, { n: 90, a: thin, y0: 340, y1: 620, big: 6 }); for (let i = 0; i < 4; i++) disc(c, wx, 640 - 0 + mix(-90, 60, thin), 34 - i * 5, i ? '#ffe6a0' : '#ffb06a', 1 - thin); c.restore();
  for (let i = 0; i < 6; i++) { const b = 8 * Math.sin(t * 0.7 + i); c.beginPath(); c.moveTo(wx + 74 + i * 9, 350); c.quadraticCurveTo(wx + 60 + i * 9 + b, 500, wx + 78 + i * 9 + b, 650); c.lineTo(wx + 92 + i * 9 + b, 650); c.quadraticCurveTo(wx + 74 + i * 9 + b, 500, wx + 84 + i * 9, 350); c.closePath(); c.fillStyle = i % 2 ? '#c87aa8' : '#a85a98'; c.fill(); }
  // a cup of medicine no longer needed; a folded cloth
  rr(c, 210, 880, 330, 26, 6, '#c98a5a'); for (const x of [232, 500]) rr(c, x, 902, 18, 110, 4, '#7a3b58'); cup(c, 470, 880, 0.8, ['#c8e8f0', '#5a8ab8']); for (let i = 0; i < 3; i++) rr(c, 236, 862 - i * 15, 110 - i * 6, 18, 7, ['#c8d4f4', '#e4ecff', '#ffffff'][i]);
  const h = mix(150, 26, thin) * (1 - out); oval(c, 400, 880, 40, 11, '#e8b06a'); rr(c, 386, mix(770, 846, thin), 28, 880 - mix(770, 846, thin), 6, lg(c, 386, 0, 414, 0, ['#fff6e4', '#e8c8c8'])); const top = mix(770, 846, thin); line(c, [[400, top], [400, top - 14]], 4, '#4a2048'); if (h > 1) { glow(c, 400, top - 50, 130 + 430 * (1 - thin), '#ffdf9a', 0.8 * (1 - out)); flame(c, 400, top - 10, h, t * (1 - thin * 0.5), FIRE, { w: 0.34 }); } if (out > 0) for (let i = 0; i < 26; i++) { const q = clamp(out * 0.4 + last * 1.1 - i * 0.025); if (q > 0) disc(c, 400 + 16 * Math.sin(i * 0.4 + t * 0.9), top - 24 - i * 13, 7 + i * 0.5, '#d8d0f0', 0.22 * q * (1 - i / 26)); }
}

// The edge of the world; each light alone
function sovereign(c, { t, k }) {
  const row = k(0, 0.4, 7, E.lin); const alone = k(0, 6, 5, E.io); const still2 = k(1, 0, 11, E.io); const last = k(2, 0, 11, E.io); const p = pmix('night', 'dawn', still2 * 0.35 + last * 0.25);
  sky(c, p.sky, V.top, 760); stars(c, t * (1 - still2 * 0.8), { n: 170, a: Math.max(0.35, p.star), y1: 600 }); for (let i = 0; i < 6; i++) band(c, 600 + i * 26, 604 + i * 26, rgba(p.sky[3] || '#ffd0b0', 0.16)); band(c, 756, V.bot + 20, vg(c, 756, 1240, [p.near[0], p.near[1], '#140a38'])); band(c, 754, 760, rgba(p.rim, 0.9));
  // each stands by itself, with a clear space round it
  const G = []; for (let r = 0; r < 5; r++) { const n = 9 - r; for (let i = 0; i < n; i++) G.push([V.l + ((i + 0.5) * (V.r - V.l)) / n, 790 + r * 34 + r * r * 10, 0.36 + r * 0.17]); } G.forEach(([x, y, s], i) => { const e = E.back(clamp(row * G.length * 1.05 - i)); if (e <= 0) return; oval(c, x, y + 4, 34 * s, 9 * s, rgba('#0e0630', 0.5)); line(c, [[x, y], [x, y - 40 * s]], 8 * s, '#4a2458'); flame(c, x, y - 34 * s, 48 * s * e, t * (1 - still2 * 0.75) + i, FIRE.slice(1), { seed: still2 > 0.9 ? 1 : i }); glow(c, x, y - 52 * s, 90 * s, '#ffd98a', 0.75); ring(c, x, y + 4, (46 + 34 * alone) * s, 3 * s, '#fff2d0', alone * 0.6, 0.26); });
}

export default { earth, moths, atom, keepers, returnwish, soul, sovereign };
