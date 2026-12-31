// Chapter 12: Musa and Pharaoh. The court, the festival, the signs, the sea.
import { band, clamp, cloud, clouds, cmix, disc, dune, dust, E, EMBER, FIRE, flame, glow, group, LEAF, lg, line, lmix, mix, motes, oval, poly, rain, rgba, ring, rnd, rr, sky, sparkle, stars, TAU, tiles, tree, V, vg, water } from '../kit.js';
import { arch, banner, brazier, colonnade, field, house, lamp, MAT, moon, P, pmix, pyramid, rock, shade, staff, steps, sunDisc, town } from '../things.js';
import { chart, curve, front, nile, palace, snakeTrack, trail } from '../lands.js';
import { sign } from '../worlds.js';

const HUE = ['#2f9fb0', '#ffd06a', '#c2386a'];
/** Pharaoh's hall: rows of great lotus columns. */
const hall = (c, t, { y = 900, dark = 0, throne = 1, p = P.gold } = {}) => {
  const M = shade('sand', p, 0.3 + dark * 0.4);
  band(c, V.top - 20, y, vg(c, V.top, y, [cmix('#5a2458', '#1a0c40', dark), cmix('#b8586a', '#3a1a58', dark), cmix('#ffb07a', '#6a3a70', dark)]));
  for (const o of tiles()) { colonnade(c, [o + 250, o + 370, o + 530, o + 650], y - 40, 34, 440, cmixM(M, p, 0.3), { cap: 'lotus' }); }
  if (throne) {
    glow(c, 450, y - 230, 330, '#ffb060', 0.5 * (1 - dark));
    for (let i = 0; i < 6; i++) rr(c, 270 + i * 22, y - 34 - i * 22, 360 - i * 44, 26, 3, cmix(M.r, M.b, 0.1 + i * 0.08));
    rr(c, 392, y - 330, 116, 190, [58, 58, 4, 4], lg(c, 392, 0, 508, 0, ['#ffe08a', '#c8743a'])); rr(c, 408, y - 312, 84, 150, [42, 42, 3, 3], '#7a2454');
  }
  for (const o of tiles()) { colonnade(c, [o + 90, o + 810], y + 40, 92, 720, M, { cap: 'lotus' }); for (const x of [90, 810]) for (let i = 0; i < 6; i++) rr(c, o + x - 42, y - 560 + i * 30, 84, 15, 0, HUE[i % 3]); }
  band(c, 118, 190, vg(c, 118, 190, [M.r, M.a]));
  for (let x = Math.floor(V.l / 56) * 56; x < V.r; x += 56) rr(c, x + 6, 134, 34, 38, [17, 17, 0, 0], HUE[Math.abs(x / 56) % 3]);
  band(c, y, V.bot + 20, vg(c, y, y + 330, [cmix('#d8808a', '#4a2a68', dark), cmix('#6a2a5a', '#1a0c40', dark), '#1a0c40']));
  for (let i = -8; i < 9; i++) poly(c, [[450 + i * 80, y + 4], [450 + i * 80 + 5, y + 4], [450 + i * 290 + 20, V.bot], [450 + i * 290, V.bot]], 'rgba(255,220,190,.1)');
};
const cmixM = (M, p, a) => ({ a: cmix(M.a, p.sky[2], a), b: cmix(M.b, p.sky[1], a), r: cmix(M.r, p.sky[2], a), d: M.d, w: M.w });

// Two messengers in a hall of columns; and the form given to each thing
function court(c, { t, k }) {
  const come = k(0, 0.6, 7, E.lin);
  const scoff = k(1, 0.4, 3) * (1 - k(2, 0, 2));
  const form = k(2, 0.6, 9, E.lin);
  hall(c, t, { dark: form > 0 ? 0.55 * E.io(clamp(form * 4)) : 0 });
  for (const d of [0, 1]) steps(c, [[380 + d * 90, 1220], [400 + d * 70, 1080], [420 + d * 50, 960]], come, { n: 9, s0: 1.4, s1: 0.8, col: '#fff0d8', a: 0.85 });
  const st = E.back(k(0, 6, 1.6));
  if (st > 0) { staff(c, 400, 1000, 260 * st, 0.03); staff(c, 500, 1004, 240 * st, -0.03); }
  for (let i = 0; i < 4; i++) { const q = (t * 0.4 + i / 4) % 1; const L = []; for (let j = 0; j < 9; j++) L.push([450 + (j - 4) * (30 + q * 60) , 640 + q * 260 + (j % 2 ? 16 : -16)]); line(c, L, 6, '#ff8a7a', scoff * Math.sin(q * Math.PI)); }
  // every thing in its own form
  ['sun', 'leaf', 'drop', 'peak', 'star', 'wheat', 'sea', 'tree', 'moon', 'fruit'].forEach((n, i) => { const q = E.back(clamp(form * 11 - i)); if (q <= 0) return; const a = (i / 10) * TAU - 0.6 + t * 0.05; const x = 450 + Math.cos(a) * 300; const y = 480 + Math.sin(a) * 210; glow(c, x, y, 110, '#fff0c0', 0.45 * q); sign(c, n, x, y + 6 * Math.sin(t + i), 0.95 * q, 1, [['#5b46d6', '#342089'], ['#2f9fd0', '#1d4f9e'], ['#e85c96', '#9a2f7c'], ['#ff8f6b', '#c4466f']][i % 4]); });
}

// The staff in the hall; then every road in Egypt runs to the palace
function sorcery(c, { t, k }) {
  const drop = k(0, 1.4, 1, E.in);
  const run = k(0, 2.8, 5, E.io);
  const white = k(0, 7, 3, E.io) * (1 - k(1, 0, 2));
  const map = k(1, 1.6, 3, E.io);
  const call2 = k(1, 3, 7, E.lin);
  const back2 = k(2, 0, 3, E.io);
  const m = map * (1 - back2);
  if (m < 1) group(c, { a: 1 - m }, (g) => {
    hall(g, t, { dark: 0.2 });
    snakeTrack(g, [[330, 960], [450, 990], [560, 955], [690, 1010], [620, 1070], [430, 1060], [280, 1090]], Math.max(run, back2), { col: '#3a1448', a: 0.8, w: 19 });
    if (run > 0 && run < 1) dust(g, t, { a: 0.8, n: 30, y0: 930, y1: 1060, v: 40, r: 7 });
    if (run <= 0.01) group(g, { x: 330, y: mix(900, 966, drop), r: mix(0.1, 1.45, drop) }, (h) => staff(h, 0, 0, 260, 0));
    const w = Math.max(white, back2);
    band(g, 560, 1060, vg(g, 560, 1060, [rgba('#ffffff', 0), rgba('#ffffff', 0.34 * w), rgba('#ffffff', 0)]));
    for (let i = 0; i < 16; i++) sparkle(g, V.l + rnd(i) * (V.r - V.l), 600 + rnd(i + 3) * 380, 18 * (0.5 + 0.5 * Math.sin(t * 2 + i)), '#ffffff', w);
  });
  if (m > 0) group(c, { a: m }, (g) => {
    chart(g, t, { sea: ['#2a94c8', '#174f9a'], land: ['#ffdf9f', '#e8a070'], dunes: 1, seed: 31, shapes: [[[-200, 330], [200, 300], [420, 250], [700, 300], [900, 280], [1050, 420], [900, 620], [820, 900], [900, 1200], [-200, 1200]]] });
    const N = curve([[450, 300], [470, 420], [430, 560], [500, 700], [450, 860], [560, 1080]]); for (let i = 1; i < N.length; i++) line(g, [N[i - 1], N[i]], 46, '#8fd07a'); for (let i = 1; i < N.length; i++) line(g, [N[i - 1], N[i]], 22, '#3fa8d8');
    palace(g, t, P.sand, 540, 610, 0.26, {});
    [[120, 420], [160, 640], [130, 880], [330, 980], [730, 960], [780, 720], [740, 420], [330, 380], [620, 330]].forEach(([x, y], i) => { const e = clamp(call2 * 2 - i * 0.1); trail(g, curve([[x, y], [(x + 540) / 2 + 30, (y + 600) / 2], [540, 612]]), e, { col: ['#c2386a', '#7a3fb0', '#2f8fa8'][i % 3], w: 8, gap: 20 }); if (e > 0) banner(g, x, y + 20, 60 * E.back(clamp(e * 4)), ['#c2386a', '#7a3fb0', '#2f8fa8'][i % 3], t); });
  });
}

const RO = [[120, 930, 300, 0.1], [250, 1010, 330, -0.12], [90, 1075, 260, 0.04], [420, 1080, 300, 0.1]];
const rope = (c, t, x, y, L, r, wig, a, col) => { if (a <= 0.01) return; group(c, { x, y, r, a }, (g) => { const Q = []; for (let i = 0; i <= 26; i++) Q.push([-L / 2 + (L * i) / 26, Math.sin(i * 0.62 + t * 4 * wig) * 15 * (0.25 + wig)]); line(g, Q, 14, col); for (let i = 1; i < 26; i += 2) line(g, [[Q[i][0] - 4, Q[i][1] - 6], [Q[i][0] + 5, Q[i][1] + 6]], 3, 'rgba(60,20,50,.5)'); }); };
const arena = (c, t, p) => {
  sky(c, p.sky, V.top, 620); sunDisc(c, 690, 280, 56, p.sun); clouds(c, t, p.cloud, { n: 3, y0: 150, y1: 280, s: 0.7 });
  palace(c, t, p, 450, 640, 0.52, {});
  // the crowd is only its banners, tier on tier
  for (let r = 0; r < 4; r++) { const y = 640 + r * 48; band(c, y, y + 60, cmix(cmix('#ffe0b0', '#c8708a', r / 4), p.near[0], 0.2)); band(c, y, y + 5, 'rgba(255,255,255,.4)'); for (let i = 0; i < Math.round((V.r - V.l) / 54); i++) { const x = V.l + i * 54 + (r % 2) * 27; banner(c, x, y + 8 + 4 * Math.abs(Math.sin(t * 2 + i + r)), 44, ['#e8506a', '#ffb03a', '#4fb8c8', '#8a5ad0'][(i + r) % 4], t); } }
  band(c, 832, V.bot + 20, vg(c, 832, 1240, ['#ffe0ae', '#d8906a', '#4a2258']));
};
function festival(c, { t, k }) {
  const thr = k(0, 3, 6, E.lin);
  const mine = k(1, 2.6, 1, E.in);
  const run = k(1, 3.6, 6, E.lin);
  const p = pmix('day', 'gold', k(1, 0, 10));
  arena(c, t, p);
  const Ls = [...RO, [560, 960, 280, -0.1], [700, 1050, 300, 0.12], [640, 1105, 260, -0.05], [800, 950, 240, 0.08]];
  Ls.forEach(([x, y, L, r], i) => { const q = clamp(thr * 9 - i); const eaten = clamp(run * 9 - i * 0.95 - 0.6); rope(c, t + i, x, mix(y - 300, y, E.in(q)), L * (1 - eaten), r, 1 - eaten, q * (1 - eaten), ['#c8804a', '#8a4a6a', '#b8903a'][i % 3]); });
  if (mine > 0 && run <= 0.01) group(c, { x: 450, y: mix(760, 1000, mine), r: mix(0.1, 1.45, mine) }, (g) => { glow(g, 0, -120, 170, '#fff2c0', 0.6); staff(g, 0, 0, 260, 0); });
  if (run > 0) { const e = snakeTrack(c, [[330, 1000], [130, 950], [220, 1010], [90, 1090], [420, 1090], [560, 960], [700, 1050], [640, 1110], [820, 950]], run, { col: '#5a2448', a: 0.85, w: 22 }); glow(c, e[0], e[1], 190, '#fff2c0', 0.8 * (1 - k(2, 1, 3))); if (run < 1) for (let i = 0; i < 16; i++) disc(c, e[0] + (rnd(i) - 0.5) * 120, e[1] - rnd(i + 2) * 70, 7 * rnd(i + 4), '#fff0d0'); }
}

// Their wands laid down all one way
function believe(c, { t, k }) {
  const down = k(0, 0.4, 8, E.lin);
  const threat = k(1, 0.4, 5, E.io);
  const calm = k(1, 4, 6, E.io) * 0.6 + k(2, 0, 8) * 0.4;
  const p = pmix('gold', 'ember', threat * (1 - calm * 0.5));
  arena(c, t, p);
  c.fillStyle = rgba('#3a0a3a', 0.35 * threat * (1 - calm * 0.6));
  c.fillRect(V.l - 10, V.top - 10, V.r - V.l + 20, 850 - V.top);
  for (let r = 0; r < 4; r++) for (let i = 0; i < 8; i++) { const q = clamp(down * 14 - (r * 2 + ((i * 5) % 8) * 0.9)); const x = V.l < -10 ? 60 + i * 112 : 60 + i * 112; const y = 900 + r * 52; if (q > 0) { group(c, { x: x + (r % 2) * 40, y, r: mix(-0.9, 1.3, E.io(q)) }, (g) => rr(g, -5, -92, 10, 110, 5, ['#c8804a', '#a8586a', '#b8903a'][(i + r) % 3])); if (calm > 0) glow(c, x + 40, y, 60, '#ffe6a0', 0.45 * calm); } }
  for (const x of [40, 220, 680, 860]) brazier(c, x, 900, 1.1, t + x, threat, EMBER);
  band(c, 860, 1120, vg(c, 860, 1120, [rgba('#fff0c0', 0), rgba('#fff0c0', 0.28 * calm), rgba('#fff0c0', 0)]));
}

// A tower that never comes any nearer
function towerScene(c, { t, k }) {
  const b = k(0, 0.6, 9, E.lin) * 0.35 + k(1, 0, 9, E.lin) * 0.65;
  const up = k(1, 1, 8, E.io);
  const small = k(2, 0, 4, E.io);
  const p = pmix('gold', 'night', up);
  const cam = up * 900;
  if (small < 1) group(c, { a: 1 - small }, (g) => {
    sky(g, p.sky, V.top, 1000); stars(g, t, { n: 200, a: Math.max(p.star, up * 0.4), y1: 1100, big: 14 });
    sunDisc(g, 200, 360 + cam * 0.5, 58, p.sun, 1 - up);
    if (up > 0.2) moon(g, 690, 230, 52, 0.7, clamp(up * 1.4 - 0.3));
    clouds(g, t, p.cloud, { n: 4, y0: 260 + cam * 0.6, y1: 560 + cam * 0.6, s: 0.9 });
    g.translate(0, cam);
    nile2(g, t, p);
    const H = 240 + b * 1330; const n = Math.floor(H / 40);
    for (let i = 0; i < n; i++) { const w = 300 - i * 5.4; const y = 960 - i * 40; const row = Math.floor(i / 6); rr(g, 450 - w / 2, y - 39, w, 38, 3, vg(g, y - 39, y, [cmix('#ff9a6a', p.far[0], 0.2 + up * 0.25), cmix('#c8586a', p.near[0], 0.2 + up * 0.2)])); for (let j = 0; j < 7; j++) rr(g, 450 - w / 2 + ((j + (i % 2) * 0.5) * w) / 7 + 2, y - 36, w / 7 - 5, 32, 3, rgba(j % 2 ? '#ffd0a0' : '#8a2a58', 0.16)); if (i % 6 === 5) rr(g, 450 - w / 2 - 12, y - 48, w + 24, 14, 3, row % 2 ? '#ffd9a8' : '#ffe6c0'); rr(g, 450 + w * 0.28, y - 39, w * 0.22, 38, 0, 'rgba(60,10,60,.2)'); }
    const ty = 960 - n * 40; for (const d of [-1, 1]) { line(g, [[450 + d * 70, ty], [450 + d * 70, ty - 100]], 9, '#8a4a5a'); } line(g, [[360, ty - 96], [540, ty - 96]], 9, '#8a4a5a'); line(g, [[450, ty - 94], [450, ty - 40 + 20 * Math.sin(t)]], 4, '#ffe0b0'); rr(g, 432, ty - 42 + 20 * Math.sin(t), 36, 22, 3, '#ff9a6a');
    // the kilns
    for (const x of [120, 780]) { g.beginPath(); g.moveTo(x - 70, 980); g.bezierCurveTo(x - 70, 860, x + 70, 860, x + 70, 980); g.fillStyle = '#a8485a'; g.fill(); arch(g, x, 980, 50, 50, '#ffb04d'); flame(g, x, 978, 44, t, FIRE.slice(1), {}); }
  });
  if (small > 0) group(c, { a: small }, (g) => {
    // in the hall, one voice
    hall(g, t, { dark: 0.7 });
    const say = k(2, 2, 7, E.io) * 0.7 + k(3, 0, 6) * 0.3;
    lamp(g, 420, 1020, 1.3, t, 0.3 + 0.7 * say); glow(g, 480, 940, 640 * say, '#ffd98a', 0.6 * say);
    for (let i = 0; i < 4; i++) { const q = (t * 0.22 + i / 4) % 1; ring(g, 480, 960, 40 + q * 420, 7 * (1 - q) + 1, '#fff2c4', say * (1 - q) * 0.7, 0.5); }
  });
}
const nile2 = (c, t, p) => { dune(c, { y: 850, amp: 20, seed: 4, lit: p.far[0], dark: p.far[1], rim: p.rim }); pyramid(c, 110, 880, 220, 160, shade('sand', p, 0.5)); town(c, { x0: 600, y: 880, style: 'city', seed: 5, s: 0.5, p }); band(c, 876, V.bot + 20, vg(c, 876, 1240, [p.near[0], p.near[1]])); };

// One window in a dark palace; what she asked for
function asiyaprayer(c, { t, k }) {
  const lit = k(0, 1, 6, E.io);
  const ask = k(1, 1.6, 8, E.io);
  const see = k(2, 0, 9, E.io);
  const p = pmix('ember', 'night', 0.35 + lit * 0.65);
  sky(c, [p.sky[0], cmix(p.sky[1], '#6a4ac8', ask * 0.6), cmix(p.sky[2], '#c88ae0', ask * 0.6), cmix(p.sky[3], '#ffc8b8', ask * 0.6)], V.top, 900);
  stars(c, t, { n: 140, y1: 640 });
  // far above, over clouds, a small house in a garden
  if (ask > 0) {
    const q = E.back(clamp(ask * 1.1));
    group(c, { x: 450, y: 330 + 8 * Math.sin(t * 0.7), s: 0.86 * q, a: clamp(ask * 1.6) * (0.75 + 0.25 * see) }, (g) => {
      for (let i = 0; i < 5; i++) cloud(g, -260 + i * 130, 90 + (i % 2) * 22, 0.9, '#ffffff', '#ffc8d8', '#ffffff', i, 1);
      oval(g, 0, 50, 260, 40, '#8fe08a'); oval(g, 0, 58, 260, 36, '#3fae88');
      house(g, 0, 46, 150, 120, { a: '#fff4dc', b: '#ffc8c0', r: '#ffffff', d: '#c8688a', w: '#ffe08a' }, { roof: 'dome', lit: 1, win: 2 });
      for (const [x, s, C] of [[-170, 0.46, LEAF.blossom], [-110, 0.34, LEAF.green], [120, 0.38, LEAF.green], [185, 0.48, LEAF.gold]]) tree(g, 'round', x, 56, s, C, t);
      for (let i = 0; i < 5; i++) cloud(g, -230 + i * 120, 140 + (i % 2) * 18, 0.8, '#fff4f0', '#f0a8d0', '#ffffff', i + 7, 1, -1);
    });
  }
  for (let i = 0; i < 20; i++) { const q = (t * 0.07 + rnd(i)) % 1; const x = 640 + (rnd(i + 0.3) - 0.5) * 60 - q * 190 + Math.sin(t + i) * 10; disc(c, x, 800 - q * 340, 4.4 * Math.sin(q * Math.PI) * ask, '#fff2d0'); }
  palace(c, t, pmix('ember', 'night', 0.6), 450, 1010, 1.1, { lit: 0 });
  rr(c, 610, 770, 56, 80, [28, 28, 4, 4], cmix('#2a1040', '#ffe6a0', lit)); glow(c, 638, 810, 230, '#ffdf9a', 0.75 * lit);
  band(c, 1006, V.bot + 20, vg(c, 1006, 1240, ['#3a1a58', '#140a38']));
  for (const x of [80, 820]) brazier(c, x, 1010, 1, t + x, 1 - ask * 0.4, EMBER);
}

// Sign after sign
function plagues(c, { t, k }) {
  const flood = k(0, 1, 6, E.io) * (1 - k(1, 0, 3, E.io));
  const swarm = k(1, 0.6, 3, E.io) * (1 - k(2, 0, 2.6, E.io));
  const eat = k(1, 1, 7, E.lin);
  const red = k(2, 0.8, 5, E.io);
  const p = red > 0 ? pmix('ash', 'ember', red * 0.75) : flood > 0 && eat === 0 ? pmix('green', 'storm', flood * 0.8) : pmix('green', 'ash', eat);
  nile(c, t, p, { y: 600, near: 0, sun: [230, 290, 54, 1 - flood], s: 0.56 });
  band(c, 800, V.bot + 20, vg(c, 800, 1240, [p.near[0], p.near[1]]));
  if (red > 0) water(c, t, 640, ['#ff8a7a', '#c8283f', '#6a0f34'], { wave: 3, h: 200, bot: 802, lines: 24, a: red });
  field(c, t, 860, { n: 78, h: 150 * (1 - eat * 0.55), dry: 0.3 + eat * 0.7, rows: 3 });
  for (const [x, s] of [[60, 0.8], [850, 0.86]]) tree(c, eat > 0.6 ? 'bare' : 'round', x, 900, s, lmix(LEAF.green, LEAF.dry, eat), t);
  if (flood > 0) { water(c, t, mix(1060, 790, flood), ['#8fc0d8', '#3f7ab0', '#1a2a6a'], { wave: 14, h: 300, rim: '#e0f4ff', a: Math.min(1, flood * 3) }); rain(c, t, { a: flood, n: 110 }); for (let i = 0; i < 4; i++) house(c, 150 + i * 200, mix(1000, 850, 0), 120, 90, shade('mud', p, 0.4), { roof: 'flat', win: 1 }); water(c, t + 3, mix(1100, 830, flood), ['#6aa0c8', '#2f5a98', '#121a58'], { wave: 16, h: 280, rim: '#cfe8ff', a: Math.min(1, flood * 3) }); }
  // a swarm: thousands of specks, turning as one
  if (swarm > 0) for (let i = 0; i < 520; i++) { const a = t * 0.8 + rnd(i) * TAU; const R = 130 + 340 * rnd(i + 0.3); const x = 450 + Math.cos(a + rnd(i + 2)) * R * 1.35 + Math.sin(t * 2 + i) * 16; const y = 520 + Math.sin(a * 1.3 + rnd(i + 4) * 3) * R * 0.62 + Math.cos(t * 3 + i) * 10; oval(c, x, y, 6 * swarm, 2.6 * swarm, i % 3 ? '#3a1f4a' : '#7a5a3a', a); }
  // begging, then breaking his word: a seal pressed, and cracked
  const s = k(2, 5, 1.2, E.back);
  if (s > 0) { const cr = k(2, 7.4, 0.8); group(c, { x: 450, y: 1010, s }, (g) => { disc(g, 0, 0, 62, '#7a1f3f'); disc(g, 0, -3, 56, '#d8485a'); ring(g, 0, -3, 42, 5, '#ffb0a0'); sparkle(g, 0, -3, 30, '#ffd0c0'); if (cr > 0) line(g, [[-20, -58], [6, -20], [-12, 6], [14, 30], [0, 56]], 9 * cr, '#2a0c30'); }); }
}

// Travel by night: a river of lamps
function exodus(c, { t, k }) {
  const go = k(0, 2, 8, E.lin) * 0.3 + k(1, 0, 11, E.lin) * 0.6 + k(2, 0, 10, E.lin) * 0.1;
  const p = P.night;
  sky(c, p.sky, V.top, 700); stars(c, t, { n: 150, y1: 600 }); moon(c, 700, 230, 46, 0.35);
  clouds(c, t, p.cloud, { n: 2, y0: 200, y1: 300, s: 0.7 });
  dune(c, { y: 660, amp: 24, seed: 4, lit: p.far[0], dark: p.far[1], rim: p.rim });
  pyramid(c, 190, 676, 210, 150, shade('sand', p, 0.6)); palace(c, t, p, 390, 690, 0.32, { lit: 1 }); town(c, { x0: 470, x1: 700, y: 690, style: 'city', seed: 5, s: 0.36, p, lit: 0.4 });
  dune(c, { y: 730, amp: 30, seed: 7, lit: p.mid[0], dark: p.mid[1], rim: p.rim });
  dune(c, { y: 880, amp: 46, seed: 10, lit: p.near[0], dark: p.near[1], rim: p.rim, step: 620 });
  const L = curve([[560, 700], [500, 760], [640, 820], [420, 890], [560, 980], [300, 1060], [420, 1160], [200, 1280]], 14);
  const n = L.length;
  for (let i = 0; i < 190; i++) { const f = i / 190; if (f > go) continue; const m = (f * (n - 1) + t * 0.12) % (n - 1); const j = Math.floor(m); if (j / n > go) continue; const [x, y] = L[j]; const s = mix(0.24, 1.3, j / n); const dx = (rnd(i) - 0.5) * 120 * s; const yy = y + (rnd(i + 3) - 0.5) * 40 * s; glow(c, x + dx, yy, 40 * s, '#ffc56b', 0.75); disc(c, x + dx, yy, 4.4 * s, '#fff2c8'); }
}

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

// The waters come back
function closes(c, { t, k }) {
  const inn = k(0, 0.6, 8, E.lin);
  const shut = k(1, 0.6, 5, E.io);
  const sink = k(2, 0.4, 9, E.io);
  const calm = k(3, 0, 9, E.io);
  const p = pmix('dawn', calm > 0 ? 'dawn' : 'storm', shut * (1 - calm) * 0.7);
  sky(c, p.sky, V.top, 700); sunDisc(c, 450, 560, 60, p.sun, 1 - shut * 0.6); clouds(c, t, p.cloud, { n: 4, y0: 150, y1: 320, s: 0.9 });
  dune(c, { y: 690, amp: 14, seed: 4, lit: p.far[0], dark: p.far[1], rim: p.rim });
  for (let i = 0; i < 9; i++) { glow(c, 390 + i * 15, 690, 26, '#ffd98a', 0.8); disc(c, 390 + i * 15, 690, 2.6, '#fff6d0'); }
  if (sink <= 0) {
    poly(c, [[330, 696], [570, 696], [1240, V.bot + 20], [-340, V.bot + 20]], vg(c, 700, 1240, ['#ffe6c0', '#e8a888', '#6a3a70']));
    // wheel ruts and spears going in
    for (const d of [-1, 1]) for (const e of [0, 1]) line(c, [[450 + d * (150 + e * 120), 1240], [450 + d * (40 + e * 20), mix(1240, 780, inn)]], 9, 'rgba(90,30,80,.4)');
    for (let i = 0; i < 24; i++) { const q = clamp(inn * 1.5 - (i % 6) * 0.08); const s = mix(1.2, 0.4, q); const x = 450 + ((i % 8) - 3.5) * 74 * s; const y = mix(1240, 850, q) + Math.floor(i / 8) * 40 * s; banner(c, x, y + 50 * s, 110 * s, i % 4 ? null : '#c2284f', t); glow(c, x, y - 20 * s, 40 * s, '#ff8a4a', 0.5 * (1 - shut)); }
    dust(c, t, { a: inn * (1 - shut), n: 40, y0: 880, y1: 1100, r: 9 });
    splitWalls(c, t, 1, { fall: E.in(shut) });
  }
  if (shut > 0.55) water(c, t, mix(1000, 700, clamp(shut * 2.2 - 1.2)), ['#a8d8f0', '#3f7ac0', '#141a5a'].map((q, i) => cmix(q, ['#ffd9c0', '#6fa8e0', '#2a3f98'][i], calm)), { wave: 26 * (1 - sink * 0.8) + 3, h: 360, lines: 30, rim: '#ffffff' });
  if (sink > 0) { const y = mix(820, 1060, sink); group(c, { x: 450, y, r: sink * 0.5, a: 1 - clamp(sink * 1.5 - 0.7) }, (g) => { for (let i = 0; i < 5; i++) poly(g, [[-56 + i * 24, -40], [-44 + i * 24, -84 - (i === 2 ? 16 : 0)], [-32 + i * 24, -40]], '#ffd76a'); rr(g, -62, -46, 124, 30, 5, '#ffd76a'); rr(g, -62, -30, 124, 9, 0, '#c8783a'); disc(g, 0, -34, 8, '#e8506a'); }); for (let i = 0; i < 12; i++) { const q = (t * 0.5 + rnd(i)) % 1; ring(c, 450 + (rnd(i + 2) - 0.5) * 130, y - 60 - q * 200, 6 + 8 * rnd(i), 2.5, '#ffffff', (1 - q) * (1 - sink)); } for (let i = 0; i < 3; i++) { const q = (t * 0.2 + i / 3) % 1; ring(c, 450, 780, 40 + q * 330, 5 * (1 - q) + 1, '#ffffff', (1 - q) * 0.7, 0.18); } }
}

function shore(c, { t, k }) {
  const day = k(0, 0, 9) * 0.5 + k(1, 0, 9) * 0.3 + k(2, 0, 9) * 0.2;
  const free = k(1, 0.6, 8, E.lin);
  const p = pmix('dawn', 'green', day);
  sky(c, p.sky, V.top, 640); sunDisc(c, 450, 520 - day * 190, 62, p.sun); clouds(c, t, p.cloud, { n: 3, y0: 160, y1: 300, s: 0.8 });
  water(c, t, 640, p.water, { wave: 3, h: 280, lines: 36, rim: '#ffffff' });
  c.beginPath(); c.moveTo(V.l - 30, V.bot + 10); c.lineTo(V.l - 30, 880); c.bezierCurveTo(200, 850, 420, 930, 640, 890); c.bezierCurveTo(760, 868, 860, 880, V.r + 30, 860); c.lineTo(V.r + 30, V.bot + 10); c.fillStyle = vg(c, 860, 1240, [P.sand.mid[0], P.sand.near[1]]); c.fill();
  for (let i = 0; i < 2; i++) { c.lineWidth = 12 - i * 6; c.strokeStyle = i ? '#ffffff' : 'rgba(255,255,255,.4)'; c.beginPath(); c.moveTo(V.l - 30, 880 + 5 * Math.sin(t)); c.bezierCurveTo(200, 850 + 5 * Math.sin(t), 420, 930 + 5 * Math.sin(t + 1), 640, 890 + 5 * Math.sin(t)); c.bezierCurveTo(760, 868, 860, 880, V.r + 30, 860); c.stroke(); }
  for (const [x, s] of [[70, 1], [150, 0.8], [830, 1.05]]) tree(c, 'palm', x, 960, s, [...p.leaf.slice(0, 4), '#ffb03a'], t);
  staff(c, 450, 1010, 230, 0.05);
  // chains and a yoke, left on the sand behind them
  const L = E.back(free); if (L > 0) { for (let i = 0; i < 7; i++) ring(c, 240 + i * 24, 1030 + (i % 2) * 7, 13 * L, 6, i % 2 ? '#8a7aa0' : '#b8a8c8', 1, 0.7); ring(c, 215, 1026, 24 * L, 9, '#8a7aa0', 1, 0.8); poly(c, [[400, 1012], [412, 1030], [396, 1044], [420, 1036]], '#b8a8c8'); }
  for (let r = 0; r < 4; r++) steps(c, curve([[300 + r * 90, 930], [380 + r * 90, 980], [500 + r * 90, 1010], [760 + r * 60, 1000]]), clamp(free * 1.4 - r * 0.1), { n: 14, s0: 0.6, s1: 0.8, a: 0.4 });
  motes(c, t, { n: 24, a: day, y0: 320, y1: 960 });
}

export default { court, sorcery, festival, believe, tower: towerScene, asiyaprayer, plagues, exodus, sea, closes, shore };
