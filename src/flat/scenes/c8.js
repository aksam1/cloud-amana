// Chapter 8: Ismail, Ishaq and Yaqub. The House, a threshold, and the trees of one garden.
import { band, clamp, cmix, disc, E, flower, glow, group, hill, LEAF, leaf, lg, line, lmix, mix, motes, oval, poly, rgba, ridgeY, rnd, rr, TAU, tiles, tree, V, vg } from '../kit.js';
import { arch, archPath, house, jar, kaaba, lamp, lantern, pmix, shade, steps, tent } from '../things.js';
import { back, bloom, chart, cracks, curve, front, trail } from '../lands.js';

const houseLand = (c, t, p, { y = 700, sun = [690, 290, 56], seed = 69 } = {}) => {
  const q = { ...p, peak: [cmix('#c89a8a', p.peak[0], 0.5), cmix('#6a4668', p.peak[1], 0.5), cmix('#b88a80', p.peak[2], 0.5), null, null], mid: [cmix('#d8a888', p.mid[0], 0.4), cmix('#8a5a70', p.mid[1], 0.4)], near: [cmix('#c08a78', p.near[0], 0.4), cmix('#4a2a4e', p.near[1], 0.5)] };
  back(c, t, q, { seed, y, peaks: 1, sun, cl: 2, cy: [160, 300], amp: 14 });
  return q;
};
// The green hills of Canaan, in terraces
const canaan = (c, t, p, { sun = [220, 300, 56], y = 640, seed = 88 } = {}) => {
  back(c, t, p, { seed, y, peaks: 0.6, sun, cl: 3, cy: [160, 320] });
  for (let i = 0; i < 4; i++) { const yy = y + 50 + i * 58; const g = ridge(c, yy, 24, seed + i * 2, cmix(p.mid[0], p.near[0], i / 3), cmix(p.mid[1], p.near[1], i / 3), p.rim); for (const o of tiles()) for (let j = 0; j < 5; j++) tree(c, 'round', o + 40 + j * 190 + (i % 2) * 90, g(o + 40 + j * 190 + (i % 2) * 90) + 12, 0.24 + i * 0.05, lmix(LEAF.olive, p.leaf, 0.4), t); }
};
const ridge = (c, y, amp, seed, top, bot, rim) => { hill(c, { y, amp, seed, top, bot, rim, h: 420 }); return (x) => ridgeY(x, y, amp, seed); };

// A promise kept: the lamp lit in the same doorway, evening after evening
function promise(c, { t, k }) {
  const d = k(1, 0.4, 9.4, E.lin) * 3;
  const settle = k(2, 0, 7, E.io);
  const n = d > 0 && d < 3 ? 0.5 - 0.5 * Math.cos(d * TAU) : 0;
  const p = pmix(settle > 0 ? 'dawn' : 'gold', 'night', n);
  const q = houseLand(c, t, p, { sun: n < 0.9 ? [mix(170, 740, d % 1), 340, 52, 1 - n] : null });
  front(c, t, q, { y: 830, amp: 10, seed: 6 });
  kaaba(c, 440, 850, 0.6, { M: shade('grey', p, 0.4) });
  [['palm', 640, 0.62], ['palm', 700, 0.74], ['palm', 90, 0.6]].forEach(([kd, x, s]) => tree(c, kd, x, 880, s, p.leaf, t));
  [[180, 900, 0.56], [80, 940, 0.62], [790, 910, 0.6]].forEach(([x, y, s], i) => tent(c, x, y, s * E.back(k(0, 0.6 + i * 0.6, 1.4)), { col: [['#a8486a', '#5a2458', '#ffb0a0'], ['#3f8a9a', '#1f4a78', '#9fe0d8'], ['#c8804a', '#7a3a4a', '#ffd6a0']][i], lit: n }));
  house(c, 640, 1010, 210, 150, shade('mud', p, 0.4), { roof: 'flat', door: 0, win: 0 });
  arch(c, 610, 1010, 66, 108, cmix('#3a1a48', '#ffdf9a', Math.max(n, settle * 0.5)));
  lantern(c, 690, 960, 0.9, t, Math.max(n, 0.3), 10);
  glow(c, 640, 950, 240, '#ffc56b', 0.6 * n);
  // each evening it is lit, one more knot is tied in the cord
  line(c, [[90, 1040], [420, 1040]], 9, '#ffe0a8');
  for (let i = 0; i < 6; i++) { const e = E.back(clamp(d * 2 - i)); if (e > 0) { disc(c, 130 + i * 50, 1040, 15 * e, '#e8a05a'); disc(c, 127 + i * 50, 1036, 8 * e, '#ffe6b0'); } }
}

// A threshold, close up
function threshold(c, { t, k }) {
  const say = k(0, 0, 5);
  const change = k(1, 3, 5, E.io);
  const warm = k(2, 0.6, 6, E.io);
  const bless = k(3, 0, 8, E.io);
  const p = pmix('sand', 'gold', warm * 0.7);
  const M = shade('mud', p, 0.2);
  band(c, V.top - 20, 984, vg(c, V.top, 940, [cmix(M.b, '#3a1a50', 0.3), M.a]));
  for (let r = 0; r < 17; r++) for (let i = -9; i < 16; i++) rr(c, i * 112 + (r % 2) * 56, V.top + 24 + r * 66, 100, 54, 8, rgba(M.b, 0.13));
  arch(c, 450, 930, 420, 690, M.r);
  arch(c, 450, 930, 366, 652, '#3a1748');
  c.save(); c.beginPath(); archPath(c, 450, 930, 366, 652); c.clip();
  // the room behind: bare, then warm and full
  band(c, 200, 940, vg(c, 260, 930, [cmix('#3a1a50', '#a8506a', warm), cmix('#5a2a58', '#ffb07a', warm)]));
  band(c, 850, 940, cmix('#2a1040', '#a8486a', warm));
  lantern(c, 450, 520, 1.1, t, 0.25 + 0.75 * warm, 120);
  const e = 1 - warm;
  if (e > 0) { jar(c, 350, 890, 0.6 * e, ['#8a7090', '#4a3358']); rr(c, 480, 850, 90 * e, 12, 4, '#6a4a70'); }
  if (warm > 0) { rr(c, 330, 820, 240, 18, 6, '#c8703f'); for (const x of [350, 540]) rr(c, x, 836, 12, 60, 3, '#7a3550'); group(c, { x: 420, y: 820, s: 0.42 * E.back(warm) }, (g) => { oval(g, 0, 0, 130, 26, '#ffd98a'); g.beginPath(); g.moveTo(-104, -4); g.bezierCurveTo(-100, -90, 100, -90, 104, -4); g.fillStyle = '#e8a04a'; g.fill(); }); jar(c, 520, 822, 0.62 * E.back(warm), ['#7fd8e8', '#2a7ab0']); }
  c.restore();
  // the door leaf, standing open
  poly(c, [[633, 300], [740, 250], [740, 1000], [633, 930]], lg(c, 633, 0, 740, 0, ['#8a4058', '#d98a5a']));
  for (const y of [430, 640, 850]) line(c, [[640, y], [734, y + 22 * ((y - 600) / 300)]], 12, '#5a2448');
  // the sill itself: the old one is lifted away, a new one set
  const old = change;
  group(c, { x: 450, y: 950 + old * 40, r: old * -0.3, ox: -240, a: 1 - clamp(old * 2 - 0.9) }, (g) => { rr(g, -230, -26, 460, 58, 6, lg(g, -230, 0, 230, 0, ['#b8a4b0', '#7a6484'])); cracks(g, 40, 0, 150, 1, '#3a2048', 3, 0.3); poly(g, [[-20, -26], [30, 4], [70, -26]], '#5a2a50'); });
  const nw = clamp(old * 2 - 1);
  if (nw > 0) { rr(c, 220, 924 - (1 - E.out(nw)) * 180, 460, 58, 6, lg(c, 220, 0, 680, 0, ['#fff2d8', '#ffd0a0', '#d98a7a'])); glow(c, 450, 950, 320, '#ffe6a0', 0.4 * nw + 0.3 * warm, 0.4); }
  band(c, 980, V.bot + 20, vg(c, 980, 1260, [p.near[0], p.near[1]]));
  steps(c, curve([[250, 1240], [330, 1120], [430, 1030]]), say, { n: 8, s0: 1.4, s1: 0.8, a: 0.5 * (1 - warm) });
  motes(c, t, { n: 24, a: bless, y0: 300, y1: 980 });
}

// From the House outward, and down the ages
function lineage(c, { t, k }) {
  const go = k(0, 0.6, 9, E.lin);
  const zoom = k(1, 0, 3, E.io);
  const ages = k(1, 1, 9, E.lin);
  const far = k(2, 0, 8, E.io);
  const pray = k(3, 0, 8);
  if (zoom < 1) group(c, { x: 450, y: 620, s: 1 + zoom * 1.6, a: 1 - clamp(zoom * 1.8 - 0.7) }, (g) => {
    g.translate(-450, -620);
    chart(g, t, { land: ['#ffe0a0', '#e8a878'], sea: ['#2a94c8', '#174f9a'], dunes: 1, seed: 12, shapes: [[[150, 170], [470, 130], [700, 220], [800, 420], [880, 660], [760, 860], [560, 1010], [380, 1080], [300, 860], [230, 640], [140, 420]]], hills: [[300, 560, 0.8], [350, 660, 0.8], [400, 760, 0.8], [450, 900, 0.9]] });
    kaaba(g, 380, 640, 0.24, {});
    for (let i = 0; i < 12; i++) { const a = -1.9 + (i / 11) * 3.7; const L = 170 + 170 * rnd(i); const x = 400 + Math.cos(a) * L; const y = 620 + Math.sin(a) * L * 0.95; const e = clamp(go * 3 - i * 0.16); trail(g, curve([[385, 625], [(385 + x) / 2 + 20, (625 + y) / 2 - 16], [x, y]]), e, { w: 7, gap: 20 }); if (e >= 1) { tent(g, x, y + 10, 0.22, { col: [['#a8486a', '#5a2458', '#ffb0a0'], ['#3f8a9a', '#1f4a78', '#9fe0d8'], ['#6a5ab8', '#3a2a78', '#c8b8ff']][i % 3] }); } }
  });
  if (zoom > 0) group(c, { a: clamp(zoom * 1.8 - 0.7) }, (g) => {
    const n = far > 0 ? 1 - far : 0.5 - 0.5 * Math.cos(ages * 5 * TAU);
    const p = far > 0 ? pmix('night', 'dawn', 0) : pmix('sand', 'night', n);
    const P2 = far > 0 ? pmix('night', 'dawn', far * 0.8) : p;
    const q = houseLand(g, t, P2, { sun: far > 0 ? null : [mix(100, 820, (ages * 5) % 1), 330, 50, 1 - n] });
    front(g, t, q, { y: 800, amp: 8, seed: 6 });
    [[90, 0.6], [200, 0.5], [690, 0.55], [820, 0.62], [270, 0.44], [620, 0.46]].forEach(([x, s], i) => { const e = E.back(clamp(ages * 8 - i)); if (e > 0) house(g, x, 830 + s * 90, 170 * s, 130 * s * e, shade('sand', P2, 0.4), { roof: i % 2 ? 'dome' : 'flat', lit: Math.max(n, 1 - far) * 0.9, win: 1 }); });
    kaaba(g, 440, 880, 0.82, { M: shade('grey', P2, 0.4), robe: 0 });
    // a road of lamps leads on, one for each age
    for (let i = 0; i < 9; i++) { const e = E.back(clamp(far * 11 - i)); if (e > 0) lamp(g, 60 + i * 96, 1010 + 24 * Math.sin(i * 0.8), 0.5 + 0.03 * i, t + i, e); }
    motes(g, t, { n: 26, a: pray, y0: 280, y1: 1000 });
  });
}

// An old tree flowers
function isaac(c, { t, k }) {
  const bloomK = k(0, 1.4, 7, E.io);
  const two = k(1, 0.6, 7, E.back);
  const glad = k(2, 0, 8, E.io);
  const p = pmix('dawn', 'green', bloomK * 0.5 + glad * 0.3);
  canaan(c, t, p, {});
  front(c, t, p, { y: 900, amp: 14, seed: 4 });
  tent(c, 160, 960, 0.94, { col: ['#a8486a', '#5a2458', '#ffb0a0'], lit: 0.6 });
  tree(c, 'bare', 560, 1000, 1.7, ['', '', '', '#7a4a68', null], t * 0.4);
  for (let i = 0; i < 90; i++) { const a = -Math.PI * (0.04 + 0.92 * rnd(i)); const r = 90 + 180 * Math.sqrt(rnd(i + 4)); const q = E.back(clamp(bloomK * 2.2 - rnd(i + 8))); const x = 560 + Math.cos(a) * r; const y = 640 + Math.sin(a) * r * 0.72 + 40; if (q > 0) (i % 3 ? flower(c, x, y, 0.6, ['#ffffff', '#ffc0d4', '#ff9fc0'][i % 3], t, q) : leaf(c, x, y, 0.8 * q, '#7fd07a', i)); }
  // the elder son's tree, far off in the south, and now a second beside this one
  if (two > 0) { tree(c, 'round', 360, 1010, 0.4 * two, LEAF.green, t); oval(c, 360, 1012, 50 * two, 9, rgba(p.near[1], 0.5)); }
  for (let i = 0; i < 16; i++) { const q = (t * 0.08 + rnd(i)) % 1; leaf(c, 400 + rnd(i + 3) * 380 + Math.sin(t + i) * 30, 560 + q * 480, 0.4, '#ffd0dc', t + i, glad * Math.sin(q * Math.PI)); }
  bloom(c, t, () => 980, { n: 16, d: 80, k: glad, s: 0.45 });
}

// Father, son and grandson: three trees, three ages
function grandson(c, { t, k }) {
  const g2 = k(0, 0.6, 8, E.io);
  const g3 = k(1, 0.8, 8, E.back);
  const eve = k(2, 0, 9, E.io);
  const p = pmix('green', 'gold', eve * 0.8);
  canaan(c, t, p, { seed: 91, sun: [680, 290 + eve * 80, 56] });
  front(c, t, p, { y: 900, amp: 12, seed: 7 });
  const spots = [[210, 1.45, 'wide', lmix(LEAF.green, LEAF.gold, 0.3 + eve * 0.5)], [510, 1.12 * (0.4 + 0.6 * g2), 'round', LEAF.green], [720, 0.66 * g3, 'round', LEAF.blossom]];
  // one spring waters all three
  c.save(); c.lineCap = 'round';
  const W = curve([[V.l - 20, 1080], [140, 1040], [360, 1070], [600, 1036], [V.r + 20, 1080]]);
  for (let i = 1; i < W.length; i++) line(c, [W[i - 1], W[i]], 40, '#eafff6');
  for (let i = 1; i < W.length; i++) line(c, [W[i - 1], W[i]], 28, p.water[1]);
  for (let i = 0; i < 12; i++) { const w = W[Math.floor(((rnd(i) + t * 0.05) % 1) * (W.length - 1))]; rr(c, w[0], w[1] - 4 + rnd(i + 2) * 8, 36, 4, 2, 'rgba(255,255,255,.8)'); }
  c.restore();
  spots.forEach(([x, s, kd, C], i) => { if (s > 0.02) { oval(c, x, 1010, 90 * s, 14 * s, rgba(p.near[1], 0.5)); tree(c, kd, x, 1012, s, C, t + i); } });
  bloom(c, t, () => 960, { n: 14, d: 60, k: g3, s: 0.42 });
  motes(c, t, { n: 26, a: 0.4 + eve * 0.6, y0: 300, y1: 1000 });
}

// Two lands, one light
function servants(c, { t, k }) {
  const open = k(0, 0.4, 4, E.io);
  const link = k(1, 0.6, 8, E.io);
  const day = k(2, 0, 9, E.io);
  const p = pmix('dusk', 'dawn', 0.3 + link * 0.3 + day * 0.4);
  const mid = 450;
  c.save(); c.beginPath(); c.rect(V.l - 20, V.top - 20, mid - V.l + 20, V.bot - V.top + 40); c.clip();
  group(c, { x: mix(-120, 0, open) }, (g) => {
    const q = houseLand(g, t, p, { y: 700, sun: null });
    front(g, t, q, { y: 820, amp: 8, seed: 6 });
    kaaba(g, 200, 880, 0.62, { M: shade('grey', p, 0.35) });
    for (const [x, s] of [[60, 0.5], [350, 0.56]]) tree(g, 'palm', x, 890, s, p.leaf, t);
    tent(g, 350, 930, 0.44, { lit: 0.7 });
  });
  c.restore();
  c.save(); c.beginPath(); c.rect(mid, V.top - 20, V.r - mid + 20, V.bot - V.top + 40); c.clip();
  group(c, { x: mix(120, 0, open) }, (g) => { canaan(g, t, { ...p, mid: ['#8fd08a', '#3f9a88'], near: ['#5fb87a', '#1f5a68'] }, { sun: null, seed: 95 }); hill(g, { y: 860, amp: 10, seed: 3, top: '#6fc87e', bot: '#1f5a62', rim: p.rim }); tent(g, 690, 940, 0.6, { col: ['#3f8a9a', '#1f4a78', '#9fe0d8'], lit: 0.7 }); });
  c.restore();
  // the same dawn over both
  band(c, 560, 760, vg(c, 560, 760, [rgba('#ffe6b0', 0), rgba('#ffe6b0', 0.5 * day), rgba('#ffe6b0', 0)]));
  rr(c, mid - 4, V.top, 8, 960 - V.top, 0, rgba('#fff2d8', 0.75 * (1 - day * 0.8)));
  // one trunk stands across the line, its branches over both
  tree(c, 'wide', mid, 1030, 1.5, lmix(LEAF.gold, LEAF.green, 0.4), t);
  oval(c, mid, 1030, 150, 20, rgba('#2a1048', 0.4));
  for (const d of [-1, 1]) for (let i = 0; i < 9; i++) { const q = clamp(link * 10 - i); if (q > 0) lamp(c, mid + d * (90 + i * 44) - 6, 1064 - i * 8, 0.42 - i * 0.02, t + i, q); }
  motes(c, t, { n: 30, a: day, y0: 260, y1: 1000 });
}

export default { promise, threshold, lineage, isaac, grandson, servants };
