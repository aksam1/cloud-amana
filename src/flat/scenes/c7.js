// Chapter 7: Lut and the cities of the plain. Nothing shameful and no one is pictured.
import { band, clamp, cloud, clouds, cmix, disc, dust, E, EMBER, flame, glow, group, hill, LEAF, lg, line, mix, motes, oval, peak, poly, rgba, ring, rnd, rr, sky, stars, tiles, tree, V, vg } from '../kit.js';
import { arch, coins, house, jar, K, lamp, lantern, MAT, P, pmany, pmix, road, rock, sack, shade, steps, sunDisc, tent, town, wall } from '../things.js';
import { back, curve, front } from '../lands.js';

const CITIES = [[150, 800, 0.62], [450, 770, 0.5], [740, 806, 0.66]];
const plainAt = (c, t, p, { lit = 0, seed = 78, sun = null, y = 740 } = {}) => {
  back(c, t, p, { seed, y, peaks: 0.7, kind: 'flat', sun, cl: 3 });
};
const cityAt = (c, x, y, s, p, lit, seed = 1) => { oval(c, x, y + 6, 250 * s, 26 * s, rgba(p.near[1], 0.5)); town(c, { x0: x - 170 * s, x1: x + 110 * s, y: y - 20 * s, style: 'town', seed, s: s * 0.9, p, lit }); wall(c, { x0: x - 210 * s, x1: x + 210 * s, y, h: 58 * s, M: shade('mud', p, 0.4), cren: s > 0.5 }); arch(c, x, y, 40 * s, 46 * s, shade('mud', p, 0.4).d); };

function plain(c, { t, k }) {
  const eve = k(1, 0, 6, E.io);
  const lampK = k(2, 0.4, 3, E.back);
  const p = pmix('gold', 'ember', eve);
  plainAt(c, t, p, { sun: [230, 330 + eve * 150, 58, 1 - eve * 0.5] });
  CITIES.forEach(([x, y, s], i) => cityAt(c, x, y, s, p, eve, i * 9 + 3));
  // the road between them, and packs robbed on it
  road(c, 480, V.bot + 20, 520, 470, 780, 18, ['#ffd9a8', '#c8708a']);
  const rob = k(1, 0.8, 4, E.lin);
  [[330, 930, 1.9], [560, 960, -1.7], [440, 1020, 1.6], [640, 900, 1.8]].forEach(([x, y, r], i) => { const q = E.back(clamp(rob * 5 - i)); if (q > 0) { group(c, { x, y, r: r * q, s: 0.8 }, (g) => sack(g, 0, 40, 1, { open: 1, grain: i % 2 })); if (i % 2) coins(c, x + 50, y + 30, 0.7, 6); else for (let j = 0; j < 9; j++) disc(c, x - 40 + j * 12, y + 34 + (j % 3) * 6, 4, '#ffd98a'); } });
  // one house where a light is kept
  if (lampK > 0) { house(c, 800, 960, 150 * lampK, 120 * lampK, shade('lime', p, 0.3), { roof: 'dome', lit: 1, win: 1 }); glow(c, 790, 920, 220, '#ffe6a0', 0.6 * lampK); }
}

// Year after year; and a gate that is shut on him
function expel(c, { t, k }) {
  const yr = k(0, 0, 8, E.lin) * 3;
  const mock = k(1, 0.4, 7);
  const out = k(2, 0.6, 6, E.io);
  const p = out > 0 ? pmix('dawn', 'dusk', out) : pmany([['day', 0], ['gold', 1], ['ash', 2], ['dawn', 3]], yr);
  sky(c, p.sky, V.top, 860);
  sunDisc(c, 200 + ((yr * 500) % 500), 280, 52, p.sun, 1 - out * 0.4);
  clouds(c, t + yr * 40, p.cloud, { n: 3, y0: 160, y1: 340, s: 0.8 });
  const M = shade('mud', p, 0.35);
  town(c, { y: 700, style: 'town', seed: 19, s: 0.9, p, lit: out * 0.6 });
  wall(c, { y: 900, h: 260, M, gx: 450, gw: 210, open: 1 - out, light: 0.35 });
  // the one house above the wall that listened
  house(c, 730, 650, 120, 110, shade('lime', p, 0.3), { roof: 'dome', lit: 0.4 + 0.6 * k(0, 2, 3), win: 1 });
  band(c, 896, V.bot + 20, vg(c, 896, 1240, [p.near[0], p.near[1]]));
  // mockery: sharp waves out of the gate
  for (let i = 0; i < 5; i++) { const q = (t * 0.45 + i / 5) % 1; const L = []; for (let j = 0; j <= 16; j++) { const a = Math.PI * (0.12 + 0.76 * (j / 16)); const r = 90 + q * 420 + (j % 2 ? 16 : -16); L.push([450 + Math.cos(a) * r, 830 + Math.sin(a) * r * 0.5]); } line(c, L, 6, '#ff8a7a', mock * (1 - out) * Math.sin(q * Math.PI) * 0.8); }
  // their things put out beyond the gate
  [[350, 1010, 'sack'], [430, 1030, 'jar'], [500, 1016, 'sack'], [570, 1034, 'jar']].forEach(([x, y, w], i) => { const q = E.back(clamp(out * 3 - 0.8 - i * 0.25)); if (q > 0) (w === 'sack' ? sack : jar)(c, x, y, 0.8 * q); });
}

// Guests at evening
function visitors(c, { t, k }) {
  const come = k(0, 0.6, 8, E.lin);
  const meet = k(1, 0.4, 6, E.io);
  const dark = k(2, 0, 10, E.io);
  const p = pmix('dusk', 'night', dark * 0.7);
  back(c, t, p, { seed: 80, y: 700, peaks: 0.6, sun: [650, 610, 60, 1 - dark] });
  wall(c, { y: 800, h: 150, M: shade('mud', p, 0.4), gx: 300, gw: 120, open: 1 });
  band(c, 796, V.bot + 20, vg(c, 796, 1240, [p.near[0], p.near[1]]));
  house(c, 700, 930, 280, 230, shade('lime', p, 0.35), { roof: 'flat', door: 0, win: 2, lit: 0.8 });
  arch(c, 660, 930, 88, 150, cmix('#3a1a48', '#ffdf9a', 0.3 + 0.7 * meet));
  if (meet > 0) { glow(c, 660, 860, 220, '#ffc56b', 0.6 * meet); poly(c, [[616, 930], [704, 930], [760, 1080], [520, 1080]], rgba('#ffdf9a', 0.2 * meet)); }
  lantern(c, 560, 830, 0.9, t, 1, 16);
  const L = curve([[-60, 1160], [140, 1120], [330, 1060], [480, 1010], [600, 960]]);
  for (let d = 0; d < 4; d++) steps(c, L.map(([x, y], i) => [x, y + (d - 1.5) * 30 * (1.2 - i / L.length)]), clamp(come * 1.1 - d * 0.03), { n: 16, s0: 1.1, s1: 0.6, col: '#ffe6d0', a: 0.75 });
  // the town's eyes: windows lighting up one by one
  for (let i = 0; i < 12; i++) { const q = clamp(dark * 13 - i); if (q > 0) { const x = 40 + ((i * 137) % 480); const y = 660 + ((i * 53) % 70); rr(c, x, y, 14, 20, [7, 7, 2, 2], rgba('#ff8a5a', q)); glow(c, x + 7, y + 10, 40, '#ff6a4a', 0.6 * q); } }
}

// The crowd at the door is only its torches; then they see nothing
function door(c, { t, k }) {
  const rush = k(0, 0.4, 5, E.lin);
  const plead = k(1, 0.4, 3);
  const blind = k(2, 2.4, 5, E.io);
  const p = pmix('night', 'ash', blind * 0.6);
  sky(c, p.sky, V.top, 800);
  stars(c, t, { a: 1 - blind, y1: 500 });
  const M = shade('lime', P.night, 0.4);
  rr(c, 170, 330, 560, 640, 6, vg(c, 330, 970, [M.a, M.b]));
  rr(c, 150, 310, 600, 30, 6, M.r);
  for (let r = 0; r < 14; r++) for (let i = 0; i < 6; i++) rr(c, 190 + i * 92 + (r % 2) * 30, 364 + r * 42, 58, 5, 2, rgba(M.d, 0.16));
  arch(c, 450, 970, 250, 430, M.r);
  arch(c, 450, 970, 214, 400, '#7a3a50');
  for (let i = 0; i < 5; i++) rr(c, 352 + i * 40, 640, 34, 330, 2, lg(c, 352 + i * 40, 0, 386 + i * 40, 0, ['#c8804a', '#8a4058']));
  for (const y of [690, 900]) rr(c, 344, y, 212, 22, 4, '#5a2448');
  for (const y of [701, 911]) for (let i = 0; i < 5; i++) disc(c, 368 + i * 40, y, 5, '#ffd98a');
  ring(c, 520, 810, 18, 7, '#ffd98a');
  glow(c, 450, 800, 330, '#ffe6a0', 0.35 + 0.3 * plead);
  rr(c, 446, 612, 7, 360, 0, rgba('#ffe6a0', 0.7));
  lantern(c, 250, 620, 1.1, t, 1, 60);
  band(c, 966, V.bot + 20, vg(c, 966, 1240, ['#3a3f9a', '#120f48']));
  for (let i = 0; i < 17; i++) {
    const q = E.back(clamp(rush * 9 - i * 0.45)) * (1 - clamp(blind * 2 - rnd(i)));
    if (q <= 0) continue;
    const x = i % 2 ? mix(-60, 40 + i * 20, clamp(rush * 2)) : mix(960, 860 - i * 20, clamp(rush * 2));
    const y = 1000 + ((i * 37) % 90) + 8 * Math.sin(t * 5 + i);
    line(c, [[x, y + 80], [x, y - 50]], 9, '#2a1044');
    flame(c, x, y - 44, 74 * q, t, EMBER, { halo: '#ff3b4a', seed: i });
  }
  if (blind > 0) for (let i = 0; i < 12; i++) cloud(c, V.l + ((i * 130 + t * 12) % (V.r - V.l + 260)) - 130, 960 + (i % 3) * 50, 1.2, '#ffffff', '#c8c4e8', '#ffffff', i, blind * 0.85, i % 2 ? 1 : -1);
}

// The last part of the night
function night(c, { t, k }) {
  const go = k(0, 0.8, 8, E.lin) * 0.6 + k(1, 0, 9, E.lin) * 0.25 + k(2, 0, 10, E.lin) * 0.15;
  const stop = k(1, 1, 5, E.io);
  const late = k(2, 0, 11, E.io);
  const p = pmix('night', 'dusk', late * 0.3);
  back(c, t, p, { seed: 82, y: 660, peaks: 0.8, moonAt: [mix(560, 700, late), mix(260, 480, late), 46, 0.22] });
  hill(c, { y: 700, amp: 12, seed: 3, top: p.mid[0], bot: p.mid[1], rim: p.rim });
  cityAt(c, 230, 760, 0.86, p, 0.7, 19);
  front(c, t, p, { y: 800, amp: 26, seed: 8, h: 520 });
  const L = curve([[250, 830], [360, 870], [330, 940], [480, 990], [620, 1040], [760, 1130], [900, 1230]]);
  for (const d of [0, 1, 2]) steps(c, L.map(([x, y], i) => [x + d * 30 * (0.4 + i / L.length), y - d * 5]), clamp(go * 1.15 - d * 0.04), { n: 26, s0: 0.45, s1: 1.3, col: '#cfd8ff', a: 0.85 });
  const j = Math.min(L.length - 1, Math.floor(go * (L.length - 1)));
  lantern(c, L[j][0] + 20, L[j][1] - 30, mix(0.4, 1.2, go), t, 1, 0);
  // one pair of steps goes no farther
  steps(c, curve([[230, 830], [320, 890], [270, 950]]), k(0, 1.4, 5, E.lin), { n: 8, s0: 0.5, s1: 0.7, col: '#cfd8ff', a: 0.85 });
  if (stop > 0) { steps(c, curve([[270, 950], [210, 900], [190, 836]]), stop, { n: 6, s0: 0.7, s1: 0.45, col: '#ff9a9a', a: 0.9 }); lamp(c, 280, 976, 0.5, t, 1 - stop); }
}

// Its highest part its lowest
function morning(c, { t, k }) {
  const lift = k(1, 0.4, 3.4, E.io);
  const turn = k(1, 2.4, 3.2, E.io);
  const fall = k(1, 5.4, 1.4, E.in);
  const hail = k(2, 0, 3) * (1 - k(3, 4, 6) * 0.8);
  const rest = k(3, 0, 10, E.io);
  const p = pmix('dawn', rest > 0 ? 'ash' : 'ember', k(1, 0, 4) * (1 - rest) + rest * 0.7);
  const sh = (k(1, 0.4, 0.4) - k(1, 7.4, 1.5)) * 9;
  c.translate(Math.sin(t * 45) * sh, Math.cos(t * 37) * sh);
  sky(c, p.sky, V.top, 800);
  sunDisc(c, 660, 600, 62, p.sun, 1 - k(1, 0, 4) * 0.7);
  clouds(c, t * 3, p.cloud, { n: 6, y0: 130, y1: 330, s: 1.2 });
  tiles().forEach((o) => [[90, 260, 120], [340, 300, 150], [800, 320, 150]].forEach(([x, w, h]) => peak(c, o + x, 800, w, h, K(p))));
  band(c, 780, V.bot + 20, vg(c, 780, 1240, [p.near[0], p.near[1]]));
  const down = fall;
  oval(c, 450, 880, 330 * lift, 62 * lift, '#1f0b30');
  const y = mix(mix(880, 520, lift), 960, down);
  if (rest < 1) group(c, { x: 450, y, r: Math.PI * turn, a: 1 - k(1, 7, 1) * 0.0 }, (g) => {
    // the slab of ground the city stood on
    if (down >= 1) { g.beginPath(); g.rect(-500, 0, 1000, 400); g.clip(); }
    poly(g, [[-300, 0], [300, 0], [240, 70], [120, 130], [-40, 160], [-190, 110], [-270, 60]], vg(g, 0, 150, [shade('mud', p, 0.4).b, '#3a1438']));
    town(g, { x0: -290, x1: 230, y: 2, style: 'town', seed: 19, s: 0.8, p, lit: 1 - k(1, 1, 3), key: 'm' });
  });
  if (hail > 0 || rest > 0) {
    for (let i = 0; i < 54; i++) { const s = 0.5 + rnd(i) * 1.1; const q = (t * (0.7 + 0.4 * rnd(i + 2)) + rnd(i + 0.5)) % 1; const x = V.l + rnd(i + 0.8) * (V.r - V.l) - q * 90; const yy = V.top - 60 + q * (980 - V.top); if (rnd(i + 9) < hail) { line(c, [[x + 14, yy - 60 * s], [x, yy]], 12 * s, '#ffb07a', 0.4); rock(c, x, yy + 16 * s, 34 * s, 30 * s, MAT.red, i); } }
    const pile = Math.max(k(2, 0.6, 8), rest);
    for (let r = 0; r < 5; r++) for (let i = 0; i < 13; i++) { const q = clamp(pile * 6 - r - rnd(i) * 0.6); if (q > 0) rock(c, 150 + i * 50 + (r % 2) * 24, 1010 - r * 30, 60 * q, 40 * q, shade(r % 2 ? 'red' : 'mud', p, 0.35), r * 13 + i); }
  }
  dust(c, t, { a: lift * (1 - rest), n: 60, y0: 780, y1: 1020, v: 60, r: 9 });
}

// What the road still passes
function sign(c, { t, k }) {
  const travel = k(1, 0.2, 9, E.lin);
  const safe = k(2, 0, 8, E.io);
  const p = pmix('ash', 'gold', safe * 0.9);
  sky(c, p.sky, V.top, 720);
  sunDisc(c, 680, 340, 56, p.sun);
  clouds(c, t, p.cloud, { n: 3, y0: 170, y1: 330, s: 0.8 });
  tiles().forEach((o) => [[110, 300, 180], [390, 320, 130], [760, 360, 220]].forEach(([x, w, h]) => peak(c, o + x, 720, w, h, K(p))));
  band(c, 700, V.bot + 20, vg(c, 700, 1200, ['#d8b8a8', '#8a5a70', '#2a1440'].map((q, i) => cmix(q, [p.mid[0], p.mid[1], p.near[1]][i], 0.35))));
  // beds of baked stone lying where the walls were
  for (let r = 0; r < 4; r++) for (let i = 0; i < 9 - r; i++) rock(c, 110 + i * 62 + r * 34, 850 - r * 32, 74, 42, shade(r % 2 ? 'red' : 'mud', p, 0.4), r * 9 + i);
  for (let i = 0; i < 16; i++) rock(c, V.l + rnd(i) * (V.r - V.l), 880 + rnd(i + 2) * 40, 30, 20, shade('red', p, 0.45), i);
  for (let i = 0; i < 6; i++) line(c, [[V.l, 742 + i * 14], [V.r, 738 + i * 14]], 3, 'rgba(255,255,255,.16)');
  // the road beside it, age after age
  c.beginPath();
  c.moveTo(V.l - 20, 960); c.quadraticCurveTo(450, 930, V.r + 20, 985); c.lineTo(V.r + 20, 1080); c.quadraticCurveTo(450, 1010, V.l - 20, 1050); c.closePath();
  c.fillStyle = vg(c, 940, 1080, ['#ffe6c0', '#e0a088']);
  c.fill();
  for (let r = 0; r < 3; r++) steps(c, [[V.l - 20, 985 + r * 22], [450, 958 + r * 20], [V.r + 20, 1008 + r * 22]], clamp(travel * 2 - r * 0.4), { n: Math.round((26 * (V.r - V.l)) / 900), s0: 0.7, s1: 0.7, a: 0.5 });
  if (safe > 0) { c.save(); c.globalAlpha = safe; for (const [x, s] of [[70, 0.42], [150, 0.36], [235, 0.3]]) tree(c, 'round', x, 716, s, LEAF.green, t); tent(c, 160, 726, 0.32, { lit: 0.7 }); c.restore(); motes(c, t, { n: 18, a: safe, y0: 400, y1: 900 }); }
}

export default { plain, expel, visitors, door, night, morning, sign };
