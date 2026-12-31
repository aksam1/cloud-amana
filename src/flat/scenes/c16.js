// Chapter 16: Maryam, Zakariya and Yahya. Told by rooms, light and growing things.
import { band, clamp, clouds, cmix, disc, dune, E, flower, glow, group, hill, LEAF, leaf, lg, line, lmix, mix, motes, oval, peak, poly, rgba, ring, rnd, rr, sky, sparkle, stars, tiles, tree, V, vg, water } from '../kit.js';
import { arch, book, column, house, jar, K, lamp, moon, P, pmix, rock, shade, shaft, steps, sunDisc, town } from '../things.js';
import { back, bloom, curve, front, grove, tuft } from '../lands.js';

/** A stone prayer room: a high niche, a lamp, a floor. */
const chamber = (c, t, p, { M = shade('lime', p, 0.35), y = 890, lit = 1, niche = 1, winA = 0, win = '#bfe0ff' } = {}) => {
  band(c, V.top - 20, y, vg(c, V.top, y, [cmix(M.b, p.sky[0], 0.5), cmix(M.a, p.sky[1], 0.25), M.a]));
  for (let r = 0; r < 14; r++) for (let i = 0; i < 9; i++) { const x = Math.floor(V.l / 130) * 130 + i * 130 + (r % 2) * 65; if (rnd(r * 9 + i) > 0.62) rr(c, x + 4, y - 60 - r * 58, 122, 50, 6, rgba(rnd(r + i) > 0.5 ? '#ffffff' : '#5a2a70', 0.07)); }
  if (niche) { for (let i = 0; i < 3; i++) arch(c, 450, y, 330 - i * 44, 560 - i * 40, [M.r, cmix(M.a, M.b, 0.5), cmix(M.b, '#3a1a68', 0.45)][i]); for (const d of [-1, 1]) column(c, 450 + d * 178, y, 26, 420, M, {}); glow(c, 450, y - 190, 260, '#ffd98a', 0.6 * lit); }
  if (winA > 0) for (const o of tiles()) for (const x of [110, 790]) { arch(c, o + x, y - 260, 100, 200, M.r); arch(c, o + x, y - 266, 80, 180, win); }
  band(c, y - 4, V.bot + 20, vg(c, y, y + 340, [cmix(M.a, '#a86a8a', 0.4), cmix(M.b, '#3a1a50', 0.55), '#1a0c40']));
  for (let i = -7; i < 8; i++) line(c, [[450 + i * 70, y], [450 + i * 250, y + 420]], 3, 'rgba(255,240,220,.12)');
};
const dates = (c, x, y, s, k = 1) => { for (let i = 0; i < 11; i++) { const e = clamp(k * 2 - i * 0.08); if (e > 0) oval(c, x + ((i % 5) - 2) * 15 * s, y + Math.floor(i / 5) * 18 * s + Math.abs((i % 5) - 2) * -4 * s, 9 * s * e, 13 * s * e, i % 3 ? '#a8482f' : '#c86a3a', 0.2 * ((i % 5) - 2)); } };

// A promise over a sleeping town
function vow(c, { t, k }) {
  const pray = k(0, 0.6, 8, E.io); const girl = k(1, 0.4, 8, E.io); const last = k(2, 0, 10, E.io); const p = pmix('night', 'dawn', girl * 0.4 + last * 0.4);
  back(c, t, p, { seed: 169, y: 700, peaks: 0.7, moonAt: [690, 250, 48, 0.7, 1 - last * 0.6] }); town(c, { y: 800, style: 'town', seed: 33, s: 0.7, p, lit: 0.35 });
  front(c, t, p, { y: 850, amp: 14, seed: 6 }); house(c, 420, 950, 360, 230, shade('lime', p, 0.4), { roof: 'flat', door: 0, win: 0 }); const M = shade('lime', p, 0.4); void M;
  arch(c, 420, 912, 120, 160, cmix('#ffe6a0', '#ffcf8a', 0.5 + 0.5 * Math.sin(t))); lamp(c, 408, 906, 0.7, t, 1); glow(c, 420, 850, 330 + 130 * pray, '#ffdf9a', 0.55 + 0.25 * pray);
  for (let i = 0; i < 22; i++) { const q = (t * 0.06 + rnd(i)) % 1; disc(c, 420 + (rnd(i + 2) - 0.5) * 110 * (1 + q), 780 - q * 460, 5 * Math.sin(q * Math.PI), '#fff2c4', pray); }
  // round the house, a hedge that shuts out harm
  for (let i = 0; i < 9; i++) { const q = E.back(clamp(girl * 3 - i * 0.18)); if (q > 0) { const x = 170 + i * 62; tree(c, i % 2 ? 'bush' : 'round', x, 1010 + Math.sin((i / 8) * Math.PI) * 34, 0.42 * q, LEAF.blossom, t); } }
  bloom(c, t, () => 990, { n: 20, d: 60, k: last, s: 0.5 });
}

// Pens cast for a trust; a table never empty
function mihrab(c, { t, k }) {
  const cast = k(0, 0.6, 3.4, E.lin); const inn = k(0, 4.4, 2, E.io); const food = k(0, 6.4, 4, E.lin) + k(1, 0, 8, E.lin); const last = k(2, 0, 10, E.io); const p = pmix('eve', 'dawn', last * 0.6);
  if (inn < 1) group(c, { a: 1 - inn }, (g) => { const q2 = P.day; sky(g, q2.sky, V.top, 760); clouds(g, t, q2.cloud, { n: 3, y0: 170, y1: 320, s: 0.8 }); hill(g, { y: 660, amp: 30, seed: 4, top: q2.far[0], bot: q2.far[1], rim: q2.rim }); for (const x of [70, 830]) tree(g, 'round', x, 760, 0.7, q2.leaf, t); water(g, t, 740, q2.water, { wave: 4, h: 300, lines: 26, rim: '#ffffff' }); for (let i = 0; i < 7; i++) { const q = clamp(cast * 1.8 - i * 0.12); if (q <= 0) continue; const X = 180 + i * 92; const y = q < 1 ? mix(420, 850 + (i % 3) * 40, E.in(q)) : 850 + (i % 3) * 40 + 4 * Math.sin(t * 2 + i); const drift = i === 3 ? 0 : k(0, 2.6, 2.4, E.in) * 420; group(g, { x: X + drift, y, r: i === 3 && q >= 1 ? 0.05 * Math.sin(t) : mix(2, 1.4, q) + i * 0.1 }, (h) => { rr(h, -7, -74, 14, 120, 6, i === 3 ? '#ffc83a' : '#c98a5a'); poly(h, [[-7, 46], [7, 46], [0, 72]], '#4a1f58'); line(h, [[0, 50], [0, 66]], 2, '#ffffff'); }); if (i === 3 && q >= 1) glow(g, X, y, 150, '#fff2b0', 0.8); } });
  if (inn > 0) group(c, { a: inn }, (g) => { chamber(g, t, p, { lit: 0.7 + 0.3 * last }); const M = shade('wood', p, 0.2); rr(g, 270, 920, 360, 30, 8, M.r || '#d9985f'); rr(g, 284, 948, 332, 26, 4, M.b); for (const x of [300, 584]) rr(g, x, 970, 18, 60, 4, M.b); oval(g, 450, 918, 150, 20, '#fff0d8');
    // covered dishes: what was in them is known to God
    [[340, 0.8], [450, 1.1], [564, 0.8]].forEach(([x, s2], i) => { const e = E.back(clamp(food * 3 - i * 0.8)); if (e <= 0) return; group(g, { x, y: 912, s: s2 * e }, (h) => { oval(h, 0, 4, 60, 13, '#a8486a'); oval(h, 0, 0, 58, 12, '#ffd98a'); h.beginPath(); h.ellipse(0, -4, 48, 50, 0, Math.PI, 0); h.fillStyle = lg(h, -48, 0, 48, 0, [['#8fe0e8', '#3f8ab8'], ['#ffe08a', '#d8803a'], ['#ffb0d0', '#b84a8a']][i]); h.fill(); disc(h, 0, -58, 8, '#fff4d0'); h.beginPath(); h.ellipse(-12, -8, 22, 32, 0, Math.PI * 1.05, Math.PI * 1.45); h.lineWidth = 6; h.lineCap = 'round'; h.strokeStyle = 'rgba(255,255,255,.6)'; h.stroke(); }); });
    for (const [x, s] of [[250, 0.9]]) jar(g, x, 1030, s); glow(g, 450, 860, 360, '#fff2c0', 0.45); motes(g, t, { n: 24, a: 0.6 + 0.4 * last, y0: 420, y1: 980 }); });
}

// An old lamp in the quiet of the night
function nightprayer(c, { t, k }) {
  const hush = k(1, 0.6, 8, E.io); const last = k(2, 0, 10, E.io); const p = pmix('night', 'eve', last * 0.3);
  chamber(c, t, p, { M: shade('grey', p, 0.45), lit: 0.25 + 0.75 * hush, winA: 1, win: '#2a3a9a' }); for (const o of tiles()) for (const x of [110, 790]) for (let i = 0; i < 4; i++) sparkle(c, o + x - 24 + rnd(i + x) * 50, 660 + rnd(i * 2 + x) * -0 - rnd(i) * 130, 9 * (0.6 + 0.4 * Math.sin(t + i)), '#ffffff');
  // a bare tree in a pot by the wall: white with age, one bud on it
  rr(c, 640, 930, 120, 90, [6, 6, 20, 20], '#a8586a'); rr(c, 630, 918, 140, 22, 6, '#c8788a'); tree(c, 'bare', 700, 925, 0.72, ['#ffffff', '#f0e8ff', '#c8c0e0', '#8a7aa8', null], t); if (hush > 0) { const e = E.back(clamp(hush * 2 - 1)); leaf(c, 730, 770, 0.6 * e, '#8fe07a', 0.5); leaf(c, 722, 766, 0.5 * e, '#5fc07a', -0.7); glow(c, 726, 770, 110, '#e8ffb0', 0.7 * e); }
  lamp(c, 420, 985, 1.4, t * 0.8, 0.55 + 0.45 * hush); glow(c, 470, 900, 280 + 260 * hush, '#ffdf9a', 0.5 + 0.3 * hush);
  for (let i = 0; i < 4; i++) { const q = (t * 0.1 + i / 4) % 1; ring(c, 470, 880 - q * 260, 30 + q * 210, 5 * (1 - q) + 1, '#fff2c4', hush * (1 - q) * 0.6); }
}

// Good news; three silent nights; morning and evening
function tidings(c, { t, k }) {
  const news = k(0, 2, 6, E.io); const three = k(1, 0.6, 9, E.lin); const m1 = k(1, 0, 2, E.io); const say = k(2, 0, 2.4, E.io); const turn = k(2, 1, 10, E.lin); const last = k(3, 0, 10, E.io);
  if (m1 < 1) group(c, { a: 1 - m1 }, (g) => { const p = pmix('eve', 'dawn', news * 0.6); chamber(g, t, p, { lit: 1 }); shaft(g, 450, V.top, 120, 450, 1000, 420, '#fff2c8', 0.2 * news); lamp(g, 420, 985, 1.2, t, 1); for (let i = 0; i < 26; i++) { const q = (t * 0.09 + rnd(i)) % 1; leaf(g, 450 + (rnd(i + 1) - 0.5) * 420, 300 + q * 640, 0.5, ['#ffffff', '#ffe08a', '#ffc8d8'][i % 3], t + i, news * Math.sin(q * Math.PI)); } });
  if (m1 > 0 && say < 1) group(c, { a: m1 * (1 - say) }, (g) => { const f = three * 3; const nt = Math.min(1, Math.max(0, Math.sin((f % 1) * Math.PI) * 1.4)); const p = pmix('dusk', 'night', nt); back(g, t, p, { seed: 172, y: 740, peaks: 0.8 }); town(g, { y: 850, style: 'town', seed: 35, s: 0.8, p, lit: nt }); band(g, 846, V.bot + 20, vg(g, 846, 1240, [p.near[0], p.near[1]])); for (let i = 0; i < 3; i++) { const e = E.back(clamp(f - i)); rr(g, 170 + i * 200, 300, 160, 210, 34, 'rgba(255,255,255,.12)'); if (e > 0) { rr(g, 250 + i * 200 - 80 * e, 405 - 105 * e, 160 * e, 210 * e, 34, vg(g, 300, 510, ['#2a2a90', '#5a3aa8'])); moon(g, 250 + i * 200, 400, 38 * e, [0.35, 0.5, 0.65][i]); for (let j = 0; j < 4; j++) sparkle(g, 200 + i * 200 + rnd(j + i) * 100, 325 + rnd(j * 3 + i) * 40 + (j % 2) * 120, 9 * e, '#ffffff'); } } });
  if (say > 0) group(c, { a: say }, (g) => { const f = Math.sin((turn + last * 0.5) * Math.PI * 2) * 0.5 + 0.5; const p = pmix('dawn', 'dusk', f); back(g, t, p, { seed: 173, y: 720, peaks: 0.8, sun: [mix(180, 720, f), 470, 60] }); town(g, { y: 850, style: 'town', seed: 35, s: 0.9, p, lit: 0.8 * f }); band(g, 846, V.bot + 20, vg(g, 846, 1240, [p.near[0], p.near[1]])); const M = shade('lime', p, 0.3); rr(g, 300, 640, 300, 270, 6, M.a); arch(g, 450, 912, 150, 220, '#4a2070'); arch(g, 450, 912, 120, 196, cmix('#ffd98a', '#ffffff', 0.2)); rr(g, 284, 622, 332, 28, 6, M.r); for (let i = 0; i < 9; i++) { const a = Math.PI + ((i + 0.5) / 9) * Math.PI; steps(g, [[450 + Math.cos(a) * 60, 940], [450 + Math.cos(a) * 210, 980 - Math.sin(a) * 30], [450 + Math.cos(a) * 420, 1010 - Math.sin(a) * 70]], clamp(turn * 1.6 - 0.1), { n: 8, s0: 0.7, s1: 0.9, col: '#ffe6c0', a: 0.7 }); } });
}

// A book held firmly; clear water, clean leaves
function yahya(c, { t, k }) {
  const hold = k(0, 0.6, 8, E.io); const grow = k(1, 0.4, 9, E.lin); const last = k(2, 0, 10, E.io); const p = pmix('dawn', 'green', grow * 0.7 + last * 0.3);
  const g0 = back(c, t, p, { seed: 173, y: 700, peaks: 0.9, sun: [220, 290, 56] }); grove(c, t, g0, p.leaf, [['cyp', 700, 0.4], ['round', 800, 0.44], ['cyp', 60, 0.36]]); hill(c, { y: 780, amp: 18, seed: 5, top: p.mid[0], bot: p.mid[1], rim: p.rim });
  const W = curve([[620, 776], [560, 830], [650, 890], [560, 960], [640, 1060], [560, 1240], [600, 1900]], 12); for (let e = 0; e < 2; e++) for (let i = 1; i < W.length; i++) { const w = mix(26, 170, i / W.length); line(c, [W[i - 1], W[i]], e ? w * 0.8 : w, e ? cmix('#bff4f0', '#4fc0d8', i / W.length) : '#ffffff'); } for (let i = 0; i < 16; i++) { const z = Math.floor(((t * 0.08 + i / 16) % 1) * (W.length - 2)); line(c, [W[z], W[z + 1]], 5, '#ffffff', 0.8); }
  rock(c, 290, 990, 260, 110, shade('lime', p, 0.3), 4); book(c, 290, 916, 1.25, { open: hold, glowing: 0.35 }); glow(c, 290, 880, 300, '#fff2c0', 0.35 + 0.25 * hold);
  [[90, 960, 0.8], [180, 1040, 0.62], [430, 940, 0.5], [820, 960, 1], [760, 1050, 0.7]].forEach(([x, y, s], i) => { const e = E.back(clamp(grow * 4 - i * 0.6)); if (e > 0) tree(c, 'round', x, y, s * e, i % 2 ? LEAF.blossom : p.leaf, t); }); bloom(c, t, () => 970, { n: 34, d: 130, k: grow, s: 0.55, cols: ['#ffffff', '#fff0f6', '#e8f0ff', '#ffe08a'] }); motes(c, t, { n: 24, a: last, y0: 320, y1: 1000 });
}

// A curtain toward the east
function jibril(c, { t, k }) {
  const draw = k(0, 1, 7, E.io); const light = k(1, 0.6, 5, E.io); const word = k(2, 0.6, 8, E.io); const last = k(3, 0, 10, E.io); const p = pmix('eve', 'dawn', word * 0.5 + last * 0.3); const M = shade('lime', p, 0.3);
  sky(c, P.dawn.sky, V.top, 820); sunDisc(c, 560, 560, 58, P.dawn.sun); clouds(c, t, P.dawn.cloud, { n: 3, y0: 250, y1: 420, s: 0.7 }); hill(c, { y: 740, amp: 24, seed: 5, top: P.dawn.far[0], bot: P.dawn.far[1], rim: P.dawn.rim }); tree(c, 'cyp', 330, 770, 0.5, P.dawn.leaf, t); tree(c, 'cyp', 640, 770, 0.44, P.dawn.leaf, t);
  // the room round the open side
  c.beginPath(); c.rect(V.l - 20, V.top - 20, V.r - V.l + 40, 920 - V.top); archPath2(c, 450, 890, 560, 640); c.fillStyle = vg(c, V.top, 900, [cmix(M.b, p.sky[0], 0.4), M.a]); c.fill('evenodd'); c.lineWidth = 16; c.strokeStyle = M.r; c.beginPath(); archPath2(c, 450, 890, 560, 640); c.stroke();
  band(c, 886, V.bot + 20, vg(c, 886, 1230, [cmix(M.a, '#a86a8a', 0.35), '#4a2060', '#1a0c40'])); for (let i = -7; i < 8; i++) line(c, [[450 + i * 70, 890], [450 + i * 250, 1310]], 3, 'rgba(255,240,220,.14)');
  // the screen, drawn across, with the morning through it
  const w = mix(90, 610, draw); line(c, [[140, 330], [760, 330]], 10, '#8a4a6a'); for (let i = 0; i < 14; i++) { const x = 150 + (i * w) / 14; const wv = 8 * Math.sin(t * 0.8 + i * 0.7); c.beginPath(); c.moveTo(x, 332); c.bezierCurveTo(x + wv, 520, x - wv, 720, x + wv, 900); c.lineTo(x + w / 14 + wv + 2, 900); c.bezierCurveTo(x + w / 14 - wv, 720, x + w / 14 + wv, 520, x + w / 14 + 2, 332); c.closePath(); c.fillStyle = vg(c, 332, 900, [cmix(['#f0a8c8', '#d888b8'][i % 2], '#fff0d8', 0.25 + 0.35 * light), cmix(['#a85a9a', '#8a4a90'][i % 2], '#ffc8a8', 0.2 + 0.3 * light)]); c.globalAlpha = 0.93; c.fill(); c.globalAlpha = 1; ring(c, x + w / 28, 332, 9, 4, '#ffd98a'); }
  // the room answers: its lamp steadies, the lilies open
  lamp(c, 170, 985, 1, t * (1.6 - word), 1); glow(c, 210, 900, 260, '#ffdf9a', 0.5); band(c, 640, 980, vg(c, 640, 980, [rgba('#fff2d0', 0), rgba('#fff2d0', 0.35 * light), rgba('#fff2d0', 0)]));
  jar(c, 740, 1000, 1.2, ['#fff4e0', '#c8a0c8']); for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.32; const e = E.back(clamp(word * 3 - i * 0.3 + 0.3)); const X = 740 + Math.sin(a) * 160; const Y = 900 - Math.cos(a) * 130; line(c, [[740, 925], [740 + Math.sin(a) * 90, 860], [X, Y]], 6, '#4fa86a'); flower(c, X, Y, 0.95 * e, i % 2 ? '#ffffff' : '#ffe0ee', t); } motes(c, t, { n: 26, a: last, y0: 360, y1: 980 });
}
const archPath2 = (c, x, y, w, h) => { c.moveTo(x - w / 2, y); c.lineTo(x - w / 2, y - h * 0.6); c.quadraticCurveTo(x - w / 2, y - h * 0.9, x, y - h); c.quadraticCurveTo(x + w / 2, y - h * 0.9, x + w / 2, y - h * 0.6); c.lineTo(x + w / 2, y); c.closePath(); };

// A dry trunk, a hidden stream, ripe dates
function palmScene(c, { t, k }) {
  const pain = 1 - k(1, 0, 4, E.io); const spring = k(1, 2, 5, E.io); const drop = k(1, 6, 4.6, E.lin) + k(2, 0, 4, E.lin) * 0.5; const joy = k(2, 2, 8, E.io); const last = k(3, 0, 10, E.io); const p = pmix(joy > 0 ? 'dawn' : 'ash', joy > 0 ? 'green' : 'dawn', joy > 0 ? joy * 0.6 : spring);
  sky(c, p.sky, V.top, 780); stars(c, t, { a: p.star }); sunDisc(c, 200, 300, 56, p.sun); clouds(c, t, p.cloud, { n: 3, y0: 170, y1: 310, s: 0.8 }); tiles().forEach((o) => { peak(c, o + 160, 820, 420, 230, K(p)); peak(c, o + 800, 820, 460, 280, K(p)); });
  dune(c, { y: 800, amp: 18, seed: 4, lit: p.mid[0], dark: p.mid[1], rim: p.rim }); steps(c, curve([[-40, 900], [120, 930], [260, 960], [380, 970]]), k(0, 0.4, 7, E.lin), { n: 13, s0: 0.7, s1: 0.95 }); dune(c, { y: 920, amp: 12, seed: 9, lit: p.near[0], dark: p.near[1], rim: p.rim, step: 620 }); steps(c, curve([[120, 1010], [240, 985], [400, 975]]), k(0, 4, 4, E.lin), { n: 8, s0: 0.95, s1: 0.9 });
  if (spring > 0) { const W = curve([[410, 965], [440, 1000], [380, 1050], [470, 1120], [400, 1240], [440, 1900]], 12); for (let e = 0; e < 2; e++) for (let i = 1; i < W.length * spring; i++) { const w = mix(16, 130, i / W.length); line(c, [W[i - 1], W[i]], e ? w * 0.76 : w, e ? '#4fc6e0' : '#eafffb'); } for (let i = 0; i < 12; i++) { const z = Math.floor(((t * 0.12 + i / 12) % 1) * (W.length - 2)); if (z < W.length * spring) line(c, [W[z], W[z + 1]], 5, '#ffffff', 0.8); } for (let i = 0; i < 12; i++) tuft(c, t, 250 + i * 34, 985 + (i % 3) * 22, 0.7 * E.back(clamp(spring * 2 - i * 0.06)), '#5fc07a'); }
  const sh = drop > 0 && drop < 1 ? Math.sin(t * 16) * 0.018 : 0; group(c, { x: 560, y: 985, r: sh }, (g) => { tree(g, 'palm', 0, 0, 2.5, lmix(LEAF.dry, p.leaf, 0.3 + 0.7 * spring).slice(0, 4).concat(['#c8582f']), t); if (spring > 0) for (const d of [-1, 0, 1]) dates(g, d * 62, -440 + Math.abs(d) * 26, 1.5, spring); });
  for (let i = 0; i < 16; i++) { const q = clamp(drop * 16 - i); if (q > 0) { const x = 470 + rnd(i) * 190; const y = mix(560, 985 + rnd(i + 3) * 60, E.in(Math.min(1, q))); oval(c, x, y, 11, 16, i % 2 ? '#a8482f' : '#d07a3a', i); } }
  // she was comforted: a wrapped light, a little cloth, still water
  if (joy > 0) { glow(c, 640, 980, 330, '#fff2c0', 0.55 * joy); for (let i = 0; i < 3; i++) rr(c, 700 - 74 * joy + i * 4, 1004 - i * 17, (148 - i * 8) * joy, 20, 9, ['#8fb8f0', '#bfe0ff', '#ffffff'][i]); motes(c, t, { n: 28, a: joy, y0: 360, y1: 1000 }); } void pain; if (last > 0) bloom(c, t, () => 990, { n: 24, d: 90, k: last, s: 0.5 });
}

// Voices like dark birds round one cradle; then one clear voice
function cradle(c, { t, k }) {
  const crowd = k(0, 0.4, 6, E.io) * (1 - k(1, 5, 2, E.io)); const speak = k(1, 5.6, 4, E.io); const last = k(2, 0, 10, E.io); const p = pmix('dusk', 'dawn', speak * 0.7 + last * 0.3);
  back(c, t, p, { seed: 176, y: 660, peaks: 0.7, sun: speak > 0 ? [690, 460 - speak * 130, 54, speak] : null }); town(c, { y: 800, style: 'town', seed: 35, s: 0.9, p, lit: 0.6 }); band(c, 796, V.bot + 20, vg(c, 796, 1240, [p.near[0], p.near[1]])); for (let i = 0; i < 60; i++) rr(c, V.l + (i % 12) * ((V.r - V.l) / 12) + (Math.floor(i / 12) % 2) * 34, 830 + Math.floor(i / 12) * 56, 66, 44, 10, rgba('#ffffff', 0.06));
  // sharp marks crowd in from both sides
  if (crowd > 0) for (const d of [-1, 1]) for (let i = 0; i < 8; i++) { const x = 450 + d * (mix(560, 215, crowd) + (i % 3) * 62); const y = 560 + i * 48 + 8 * Math.sin(t * 5 + i); poly(c, [[x + d * 52, y - 16], [x + d * 52, y + 16], [x - d * 8, y]], ['#e8506a', '#a83a7a', '#ff8a5a'][i % 3]); }
  const r = Math.sin(t * 1.3) * 0.06 * (1 - speak * 0.6); glow(c, 450, 900, 250 + 330 * speak, '#fff2c0', 0.5 + 0.4 * speak);
  for (let i = 0; i < 5; i++) { const q = (t * 0.14 + i / 5) % 1; ring(c, 450, 880, 90 + q * 620, 9 * (1 - q) + 1, i % 2 ? '#fff2c4' : '#ffffff', speak * (1 - q) * 0.8); }
  group(c, { x: 450, y: 1000, r }, (g) => { const W = ['#e0a06a', '#9a5a58']; for (const d of [-1, 1]) { c.lineWidth = 0; line(g, [[d * 104, -150], [d * 86, 0]], 14, W[1]); } g.beginPath(); g.moveTo(-130, 0); g.quadraticCurveTo(0, 44, 130, 0); g.lineWidth = 14; g.lineCap = 'round'; g.strokeStyle = W[1]; g.stroke(); g.beginPath(); g.moveTo(-122, -128); g.lineTo(122, -128); g.bezierCurveTo(112, -20, 60, -14, 0, -14); g.bezierCurveTo(-60, -14, -112, -20, -122, -128); g.fillStyle = vg(g, -128, -14, W); g.fill(); g.save(); g.clip(); for (let i = 0; i < 6; i++) rr(g, -100 + i * 40, -130, 5, 130, 0, 'rgba(80,30,60,.3)'); g.restore(); oval(g, 0, -128, 122, 26, '#fff6e8'); oval(g, 0, -134, 96, 17, '#bfe0ff'); for (let i = 0; i < 5; i++) sparkle(g, -70 + i * 35, -134, 8, '#ffffff'); });
  motes(c, t, { n: 26, a: speak, y0: 320, y1: 1000 }); if (last > 0) for (let i = 0; i < 9; i++) leaf(c, 100 + i * 90, 980 + (i % 3) * 30, 0.7 * E.back(clamp(last * 2 - i * 0.1)), '#8fe07a', i);
}

export default { vow, mihrab, nightprayer, tidings, yahya, jibril, palm: palmScene, cradle };
