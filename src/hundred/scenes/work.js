// Work, trade and giving.
import { M, blend, clamp, course, facing, fbm, grow, ground, lit, mix, moonlit, motes, noise, pool, road, room, shaft, SKY, smooth } from './kit.js';
import { awning, basket, bird, block, book, bowl, bread, bundle, bush, camel, campfire, circling, coins, crag, dates, door, fence, flame, flock, flower, glassware, grass, hang, heading, horse, house, jar, lantern, longRidge, meadow, oilLamp, palm, pebbles, plate, rock, rope, rug, sack, scatter, sheep, thorn, town, tree, wall, waterskin } from '../props.js';

const bench = (g, w, d, h = 0.7, col = '#8b6239') => { g.col(col).mat(M.MATTE, 0).put([0, h - 0.08, 0], 0, 1, (k) => k.box(w, 0.08, d, { soft: 0.01 })); for (const x of [-1, 1]) for (const z of [-1, 1]) g.put([x * (w / 2 - 0.07), 0, z * (d / 2 - 0.07)], 0, 1, (k) => k.col(blend(col, '#4e331d', 0.3)).box(0.08, h - 0.07, 0.08)); };

function musk(s) {
  ground(s, { earth: ['#c8a470', '#ae8856'], hills: 6, from: 50, bump: 0.06 });
  s.sky({ ...SKY.late, az: 26, el: 36, cover: 0.3 }).look(0, -6).stand(0, 1.62, 1.1).hear('city', 'fire');
  s.add((g) => {
    for (const [x, z, a, w] of [[-4.2, -7, 0.5, 5], [4.3, -7, -0.5, 5], [0, -12.5, 0, 5.5], [-6.6, 0.4, 1.57, 5.5], [6.8, 0.4, -1.57, 5.5], [0, 7, 3.14, 7]]) g.stand(x, z, a, 1, (k) => house(k, { w, h: 2.7 + k.r() * 0.6, windows: 2, open: k.r() < 0.5 ? 0.8 : 0 }));
    // the seller of musk
    g.stand(-1.25, -4.6, 0.24, 0.86, (k) => {
      awning(k, { w: 2.5, d: 1.9, h: 2.25, a: '#6d3f5c', b: '#efe0bd' });
      k.put([0, 0, 0.3], 0, 1, (q) => { bench(q, 1.9, 0.62, 0.78); q.put([0, 0.78, 0], 0, 1, (e) => rug(e, { w: 1.84, l: 0.6, fringe: false, a: '#6d3f5c' })); });
      for (let i = 0; i < 9; i++) k.put([-0.76 + (i % 5) * 0.38, 0.8, 0.16 + Math.floor(i / 5) * 0.26], 0, 1, (q) => (i % 3 === 2 ? jar(q, { h: 0.2, r: 0.075, lid: true, handles: false }) : glassware(q, { h: 0.2 + q.r() * 0.16, r: 0.055 + q.r() * 0.02, col: q.r.pick(['#e6d2a0', '#cfe0c0', '#e0b8a8', '#bcd6dc']), long: q.r() < 0.7 })));
      for (const x of [-0.95, 0.95]) k.put([x, 0, -0.5], 0, 1, (q) => basket(q, { r: 0.26, h: 0.3 }));
    });
    // the smith
    g.stand(1.4, -4.6, -0.24, 0.86, (k) => {
      k.col('#6f6154').put([0, 0, -0.35], 0, 1, (q) => q.box(1.15, 0.72, 0.9, { soft: 0.06 })).put([0, 0.72, -0.68], 0, 1, (q) => q.box(1.15, 1.1, 0.25, { soft: 0.05, taper: 0.7 }));
      k.col('#ff8a34', 0.5).mat(M.EMIT).put([0, 0.74, -0.25], 0, [1, 0.35, 0.8], (q) => q.ball(0.3, { n: 12 })).mat(M.MATTE, 0);
      for (let i = 0; i < 6; i++) flame(k, [Math.cos(i * 2.4) * 0.14, 0.78, -0.25 + Math.sin(i * 2.4) * 0.1], 0.2 + k.r() * 0.2);
      k.col('#4a4038').put([0.15, 0, 0.75], 0, 1, (q) => { q.cyl(0.2, 0.17, 0.42, 9); q.mat(M.METAL).col('#6e6a66').put([0, 0.42, 0], 0, 1, (e) => e.box(0.55, 0.16, 0.22)); });
      // a cloth with holes burned in it
      k.put([1.0, 1.05, 0.5], -0.5, 1, (q) => { q.col('#6b4a2e').tube([[-0.5, 0.35, 0], [0.5, 0.35, 0]], 0.02, 5); const rows = Array.from({ length: 15 }, (_, i) => Array.from({ length: 13 }, (_, j) => [-0.42 + j * 0.07, 0.35 - i * 0.062, Math.sin(j * 1.3) * 0.03])); q.mat(M.CLOTH, 0, 0.4).sheet(rows, { sway: (v) => v * 0.5, colour: (v, u) => { const d = Math.min(Math.hypot(u - 0.35, v - 0.4), Math.hypot(u - 0.66, v - 0.68) * 1.2, Math.hypot(u - 0.2, v - 0.8) * 1.5); return d < 0.1 ? '#120c08' : d < 0.17 ? '#5b3520' : '#e6d6b4'; } }).mat(M.MATTE, 0); });
    });
    town(g, { n: 12, from: 110, to: 250, near: 14, far: 26 });
    pebbles(g, 70, 1, 7, '#b09468');
  });
  // the bellows breathe
  s.mover((g) => { g.col('#7a4f30').put([0, 0, 0], 0, 1, (k) => { const rows = []; for (let i = 0; i <= 8; i++) rows.push(Array.from({ length: 13 }, (_, j) => { const a = (j / 12) * 6.283; const R = 0.24 * (i % 2 ? 1 : 0.84); return [-0.3 + (i / 8) * 0.5, Math.sin(a) * R, Math.cos(a) * R * 0.8]; })); k.sheet(rows); k.col('#8b6239').put([-0.32, -0.27, 0], 0, 1, (q) => q.box(0.05, 0.54, 0.44)); }); }, (t, m) => m.sc(0.72 + 0.32 * (0.5 + 0.5 * Math.sin(t * 1.7)), 1, 1).sc(0.86).ry(-0.24).at(0.56, 0.54, -4.4));
  s.lamp([1.5, 0.9, -4.7], { col: '#ff8a34', i: 9, r: 6, glow: 0.8, glowI: 0.5, flick: 0.35 });
  s.drift({ mode: 1, n: 46, pos: [1.46, 0.82, -4.8], box: [0.4, 0.1, 0.4], vel: [0.1, 1.5, 0.3], life: 1.8, size: 0.014, col: '#ffb45a', a: 1, add: true, bright: 2.6, wob: 0.5, spread: 0.7 });
  s.drift({ mode: 1, n: 26, pos: [1.55, 1.5, -5.1], box: [0.4, 0.2, 0.4], vel: [0.25, 0.85, 0.1], life: 4.5, size: 0.45, spin: 1.9, shape: 3, col: '#4a443e', a: 0.42, wob: 0.3 });
  s.drift({ mode: 1, n: 80, pos: [-1.25, 0.95, -4.4], box: [1.9, 0.3, 1], vel: [-0.06, 0.34, 0.16], life: 5, size: 0.024, col: '#ffdf9a', col2: '#e6b0e0', a: 0.9, add: true, wob: 0.5, spread: 0.5 });
  s.mark('The one carrying musk', [-1.2, 2.45, -4.4]).mark('The one blowing the bellows', [1.5, 1.95, -4.8]);
}

function firewood(s) {
  const c = course([[1.2, 5], [0.8, 0], [1.6, -5], [0.6, -11], [2.6, -19], [2, -32]]);
  ground(s, { earth: ['#b99263', '#9c774a'], hills: 16, from: 38, bump: 0.5, ridged: true, rough: 0.014, seed: 15, tint: road(c, 0.9, '#d6b684') });
  s.sky({ ...SKY.late, az: -52, el: 28 }).look(-4, -14).stand(0, 1.62, 0.9).hear('wind', 'birds');
  s.add((g) => {
    for (const [x, z, h] of [[-4.6, -5.6, 4.2], [-7.6, -9.6, 4.6], [6.4, -7, 4.4], [-8, 1, 4], [7, 4, 4.4], [-3.4, -13, 4.2]]) g.stand(x, z, 0, 1, (k) => tree(k, { h, spread: 2.9, shape: k.r() < 0.35 ? 'bare' : 'flat', leaf: '#77803f', light: '#b6ab62' }));
    scatter(g, 46, 3, 24, (x, z, r) => g.stand(x, z, 0, 1, (k) => (r() < 0.55 ? thorn(k, { R: 0.35 + r() * 0.4 }) : rock(k, { R: 0.15 + r() * 0.45 }))), (x, z) => c.near(x, z)[0] > 1.5 && Math.hypot(x + 0.5, z + 2.7) > 1.6);
    // his rope, and the axe in its block
    g.stand(0.55, -2.0, 0, 1, (k) => k.col('#cbb07a').tube(Array.from({ length: 90 }, (_, i) => { const a = i * 0.42; const R = 0.24 - Math.floor(i / 30) * 0.045; return [Math.cos(a) * R, 0.02 + (i / 90) * 0.07, Math.sin(a) * R]; }), 0.016, 5));
    g.stand(-1.7, -2.2, 0, 1, (k) => { k.col('#7a5a3a').cyl(0.24, 0.22, 0.42, 10); k.push().at(0.05, 0.4, 0).rz(-0.7).col('#8a6340').cyl(0.02, 0.02, 0.75, 6).pop(); k.col('#7c7a76').mat(M.METAL).put([0.02, 0.38, 0], 0, 1, (q) => q.box(0.07, 0.16, 0.05, { taper: 0.5 })); });
    for (let i = 0; i < 60; i++) g.stand(-1.6 + (g.r() - 0.5) * 1.1, -2.1 + (g.r() - 0.5) * 0.9, g.r() * 6, 1, (k) => k.col('#c9a06a').box(0.06, 0.008, 0.02));
    // the market, down the road
    town(g, { n: 15, from: -16, to: 26, near: 34, far: 46 });
    pebbles(g, 130, 1, 8, '#a88a62');
    meadow(g, 420, 2, 16, { h: 0.2, n: 5, col: '#9a8a4c', tip: '#d8c080' });
  });
  // stick by stick it becomes a bundle, and the rope holds it
  const P = 20;
  for (let i = 0; i < 9; i++) s.mover((g) => { for (let j = 0; j < 3; j++) { const a = (i * 3 + j) * 2.4; const d = Math.sqrt((i * 3 + j) / 27) * 0.19; const L = 1.15 + g.r() * 0.3; g.col(blend('#8b6a45', '#5b4128', g.r())).tube([[-L / 2, 0.22 + Math.sin(a) * d, Math.cos(a) * d], [0, 0.22 + Math.sin(a) * d + 0.01, Math.cos(a) * d], [L / 2, 0.22 + Math.sin(a) * d, Math.cos(a) * d + 0.02]], [0.022, 0.026, 0.015], 5); } }, (t, m) => { const k = smooth(0.4 + i * 1.1, 2.2 + i * 1.1, t % P); const out = 1 - k; m.ry(out * (i % 2 ? 1.6 : -1.3)).at(-0.55 + Math.cos(i * 2.1) * out * 1.5, Math.sin(k * Math.PI) * 0.3 - out * 0.13, -2.85 + Math.sin(i * 2.1) * out * 1.1).colour(1, 1, 1, smooth(P, P - 0.8, t % P)); });
  for (const x of [-0.3, 0.3]) s.mover((g) => { const ring = Array.from({ length: 17 }, (_, i) => [0, 0.22 + Math.sin((i / 16) * 6.283) * 0.235, Math.cos((i / 16) * 6.283) * 0.235]); g.col('#cbb07a').tube(ring, 0.018, 5); }, (t, m) => { const k = smooth(11.5, 13, t % P) * smooth(P, P - 0.8, t % P); m.sc(1, mix(1.5, 1, k), mix(1.5, 1, k)).at(-0.55 + x, -0.11 * (1 - k), -2.85).hide(k < 0.02); });
  s.from = 9;
  s.mark('A rope and a bundle', [-0.5, 0.85, -2.85]).mark('The market', [2, 4.2, -32]);
}

function ownHands(s) {
  s.still = 12;
  s.ground(() => 0);
  s.sky({ ...SKY.morning, az: 92, el: 32, ambI: 0.85, expo: 0.95 }).look(-4, -18).stand(0, 1.55, 0.9).hear('birds');
  room(s, { w: 5.8, d: 6.2, h: 2.9, holes: [{ side: 1, x: -1.0, y: 0.95, w: 1.1, h: 1.15 }, { side: 2, x: 0, y: 0, w: 1.3, h: 2.1 }] });
  // what fills the sides of the workshop: clay, water, and pots waiting for the kiln
  s.add((g) => {
    for (const [x, z, h] of [[2.45, -0.5, 0.75], [2.5, 0.35, 0.6], [2.4, 1.1, 0.85], [-2.5, 0.5, 0.7], [-2.45, 1.3, 0.55]]) g.stand(x, z, z * 3, 1, (k) => jar(k, { h, r: h * 0.34, col: k.r.pick(['#a4562f', '#b0623a', '#96502e']) }));
    for (const [x, z] of [[-2.35, -0.5], [-2.5, 2.1]]) g.stand(x, z, 0.4, 1, (k) => basket(k, { r: 0.3, h: 0.34 }));
    g.col('#6e4a2c').put([-2.72, 1.25, 0.6], 0, 1, (k) => k.box(0.34, 0.05, 2.6)); // a shelf
    for (let i = 0; i < 6; i++) g.put([-2.7, 1.3, -0.45 + i * 0.42], i, 1, (k) => (i % 2 ? bowl(k, { r: 0.13, h: 0.09, col: '#a9683f' }) : jar(k, { h: 0.3, r: 0.1 })));
  });
  ground(s, { earth: 'earth', hills: 6, from: 30, bump: 0.04, shape: (x, z, y) => y - 0.16 });
  s.ground((x, z) => (Math.abs(x) < 3.4 && Math.abs(z) < 3.7 ? 0 : -0.14));
  s.add((g) => {
    for (const y of [1.0, 1.55]) { g.put([-0.9, y, -2.85], 0, 1, (k) => k.col('#7a5433').box(3.4, 0.05, 0.36)); for (let i = 0; i < 8; i++) g.put([-2.35 + i * 0.42, y + 0.05, -2.85], i, 1, (k) => (k.r() < 0.55 ? jar(k, { h: 0.22 + k.r() * 0.18, r: 0.1, handles: k.r() < 0.5 }) : bowl(k, { r: 0.13, h: 0.1, col: '#b5683d' }))); }
    for (const [x, z, h] of [[-2.3, -2.2, 0.75], [-1.75, -2.3, 0.6], [-2.4, -1.5, 0.5]]) g.stand(x, z, 0, 1, (k) => jar(k, { h }));
    // clay, and water to work it
    g.stand(1.0, -2.2, 0, 1, (k) => { k.col('#8d6a4c', 0.3).put([0, 0.12, 0], 0, [1.1, 0.75, 1], (q) => q.ball(0.3, { n: 12, flat: true, bump: (x, y, z) => (noise(x * 3, z * 3 + y) - 0.5) * 0.3 })); });
    g.stand(0.62, -1.35, 0, 1, (k) => bowl(k, { r: 0.17, h: 0.12, fill: '#a98a6a' }));
    // the meal it earns
    g.stand(1.75, -1.5, -0.25, 1, (k) => { bench(k, 0.9, 0.6, 0.45); k.put([0, 0.45, 0], 0, 1, (q) => rug(q, { w: 0.8, l: 0.52, fringe: false, plain: true, a: '#b99a5e', b: '#e6d3a4' })); k.put([-0.16, 0.47, 0.02], 0, 1, (q) => { bread(q, { r: 0.15 }); q.put([0.04, 0.03, 0], 0, 1, (e) => bread(e, { r: 0.14 })); }); k.put([0.22, 0.47, 0.06], 0, 1, (q) => { bowl(q, { r: 0.1, h: 0.07 }); q.put([0, 0.045, 0], 0, 1, (e) => dates(e, 12, 0.065)); }); });
    g.stand(0, -1.75, 0, 1, (k) => { k.col('#6b4a2e').cyl(0.05, 0.05, 0.62, 8).put([0, 0.06, 0], 0, 1, (q) => q.cyl(0.42, 0.42, 0.07, 22)); });
  });
  const P = 15;
  const spin = 7.5;
  s.mover((g) => { g.col('#8f8474').cyl(0.25, 0.25, 0.05, 20); g.col('#6b5a48').put([0.17, 0.051, 0], 0, 1, (k) => k.box(0.04, 0.003, 0.1)); }, (t, m) => m.ry(t * spin).at(0, 0.62, -1.75));
  // the clay rises into a vessel
  const shapes = [[[0.15, 0], [0.16, 0.05], [0.13, 0.1], [0.08, 0.12], [0, 0.12]], [[0.14, 0], [0.16, 0.08], [0.14, 0.15], [0.11, 0.18], [0.06, 0.15]], [[0.11, 0], [0.16, 0.1], [0.15, 0.2], [0.11, 0.26], [0.1, 0.26]], [[0.1, 0], [0.17, 0.12], [0.15, 0.25], [0.085, 0.34], [0.1, 0.38]], [[0.095, 0], [0.18, 0.14], [0.16, 0.28], [0.075, 0.38], [0.11, 0.45]]];
  shapes.forEach((p, i) => s.mover((g) => { g.col('#a8714c', 0.55); const q = []; for (let k = 0; k < p.length - 1; k++) for (let e = 0; e < 3; e++) q.push([mix(p[k][0], p[k + 1][0], e / 3) + 0.0025 * Math.sin((k * 3 + e) * 2.1), mix(p[k][1], p[k + 1][1], e / 3)]); q.push(p[p.length - 1]); g.lathe(q, 22, { wob: 0.02 }); }, (t, m) => { const u = clamp(((t % P) - 1) / 9.5) * 4.999; const n = Math.floor(u); const f = smooth(0, 1, u - n); m.sc(1 + 0.02 * Math.sin(t * 5), i === n ? 1 + 0.16 * f : 1, 1).ry(t * spin).at(0, 0.67, -1.75).hide(i !== Math.min(4, n)); }));
  shaft(s, [2.9, 2.05, -1.55], [2.9, 2.05, -0.5], 1.1, [-0.85, -0.53, -0.03], { alpha: 0.16 });
  s.live = true;
  s.reach = 12;
  s.mark('The work of his hands', [0, 1.45, -1.75]).mark('The food it earns', [1.7, 0.85, -1.45]);
}

function carpenter(s) {
  s.ground(() => 0);
  s.sky({ ...SKY.late, az: -86, el: 30, ambI: 0.85, expo: 0.95 }).look(3, -17).stand(0, 1.55, 0.9).hear('birds');
  room(s, { w: 6, d: 6.4, h: 3, col: '#c3a070', holes: [{ side: 3, x: 0.9, y: 0.95, w: 1.2, h: 1.2 }, { side: 2, x: 0, y: 0, w: 1.4, h: 2.2 }] });
  // along the sides: planks leaning, beams stacked, a chest and a stool already made
  s.add((g) => {
    for (let i = 0; i < 6; i++) g.stand(2.78, -0.9 + i * 0.24, 0, 1, (k) => k.push().rz(0.1).col(k.r.pick(['#9a6b3e', '#b58552', '#835931'])).box(0.05, 2.2 - (i % 3) * 0.3, 0.2).pop());
    for (let i = 0; i < 7; i++) g.stand(2.45 - (i % 3) * 0.24 + (i > 5 ? 0.12 : 0), 1.6, 0, 1, (k) => k.at(0, Math.floor(i / 3) * 0.17, 0).col(k.r.pick(['#8a5f36', '#a5763f'])).box(0.21, 0.16, 1.7, { soft: 0.01 }));
    g.stand(-2.4, -0.9, 0, 1, (k) => { k.col('#8a5a30').box(0.6, 0.5, 1.0, { soft: 0.015 }); k.col('#a5713d').put([0, 0.5, 0], 0, 1, (q) => q.box(0.66, 0.07, 1.06, { soft: 0.02 })); });
    g.stand(-2.2, 2.3, 0.3, 1, (k) => { k.col('#a5713d').put([0, 0.44, 0], 0, 1, (q) => q.cyl(0.21, 0.21, 0.05, 12)); for (let i = 0; i < 3; i++) { const a = i * 2.1; k.col('#835931').tube([[Math.cos(a) * 0.2, 0, Math.sin(a) * 0.2], [Math.cos(a) * 0.1, 0.45, Math.sin(a) * 0.1]], 0.022, 6); } });
  });
  ground(s, { earth: 'earth', hills: 6, from: 30, bump: 0.04, shape: (x, z, y) => y - 0.16 });
  s.ground((x, z) => (Math.abs(x) < 3.4 && Math.abs(z) < 3.7 ? 0 : -0.14));
  s.add((g) => {
    g.stand(0.1, -2.0, 0, 1, (k) => { bench(k, 2.3, 0.8, 0.78, '#8a6038'); k.put([0.05, 0.78, 0.05], 0.03, 1, (q) => q.col('#c99a62').box(1.9, 0.07, 0.3, { soft: 0.004 })); });
    // planks against the wall, a door and a stool he has made
    for (let i = 0; i < 9; i++) g.stand(-2.3 + i * 0.16, -2.95, 0, 1, (k) => { k.push().rx(-0.1).col(blend('#c99a62', '#96683a', k.r())).box(0.14, 2.1 + k.r() * 0.5, 0.045).pop(); });
    g.stand(2.15, -2.9, 0, 1, (k) => { k.push().rx(-0.08); for (let i = 0; i < 6; i++) k.put([-0.42 + i * 0.168, 0, 0], 0, 1, (q) => q.col(blend('#a87440', '#8a5a30', q.r())).box(0.16, 1.95, 0.05)); for (const y of [0.25, 1.6]) k.col('#6b4426').put([0, y, 0.04], 0, 1, (q) => q.box(1.0, 0.1, 0.03)); k.pop(); });
    g.stand(1.9, -1.5, 0.4, 1, (k) => bench(k, 0.5, 0.4, 0.45, '#a87440'));
    g.stand(-1.9, -1.35, 0, 1, (k) => { for (let i = 0; i < 9; i++) k.put([(i % 3) * 0.16, Math.floor(i / 3) * 0.15, 0], 0, 1, (q) => q.col(blend('#a87440', '#7a5230', q.r())).push().at(0, 0.08, 0).rx(Math.PI / 2).cyl(0.075, 0.075, 0.9, 8).pop()); });
    // tools on their pegs: an adze, a mallet, a cord
    g.put([0.1, 1.75, -3.15], 0, 1, (k) => { k.col('#6b4426').box(1.8, 0.09, 0.05); const H = '#a87440'; k.col(H).put([-0.6, -0.42, 0.06], 0, 1, (q) => q.box(0.035, 0.46, 0.035)); k.col('#7c7a76').mat(M.METAL).put([-0.52, -0.02, 0.06], 0, 1, (q) => q.box(0.2, 0.05, 0.07)); k.mat(M.MATTE, 0).col(H).put([0, -0.42, 0.06], 0, 1, (q) => q.box(0.035, 0.34, 0.035)); k.put([0, -0.12, 0.06], 0, 1, (q) => q.col('#7a5230').box(0.22, 0.13, 0.11)); k.col('#cbb07a').tube(Array.from({ length: 30 }, (_, i) => [0.55 + Math.cos(i * 0.6) * 0.1, -0.14 + Math.sin(i * 0.6) * 0.13, 0.05 + i * 0.001]), 0.008, 4); });
    // shavings
    for (let i = 0; i < 90; i++) g.stand((g.r() - 0.5) * 2.6, -1.2 - g.r() * 1.2, g.r() * 6, 1, (k) => { const R = 0.02 + k.r() * 0.025; const n = 7; k.col(blend('#e6c48a', '#c99a62', k.r())); for (let j = 0; j < n; j++) { const a = (j / n) * 5; const b = ((j + 1) / n) * 5; k.quad([-0.02, R + Math.sin(a) * R, Math.cos(a) * R], [0.02, R + Math.sin(a) * R, Math.cos(a) * R], [0.02, R + Math.sin(b) * R, Math.cos(b) * R], [-0.02, R + Math.sin(b) * R, Math.cos(b) * R]); } });
  });
  // the saw, back and forth
  const go = (t) => Math.sin(t * 3.1);
  s.mover((g) => { g.col('#9a9a98').mat(M.METAL); const n = 22; for (let i = 0; i < n; i++) { const x0 = -0.4 + (i / n) * 0.8; const x1 = x0 + 0.8 / n; const top = (x) => 0.13 - (x + 0.4) * 0.06; g.quad([x0, 0, 0], [x1, 0, 0], [x1, top(x1), 0], [x0, top(x0), 0]).tri([x0, 0, 0], [x1, 0, 0], [(x0 + x1) / 2, -0.016, 0]); } g.mat(M.MATTE, 0).col('#7a4a28').put([-0.46, 0.0, 0], 0, 1, (k) => k.tube([[0, 0.0, 0], [-0.08, 0.03, 0], [-0.09, 0.11, 0], [-0.01, 0.14, 0]], 0.02, 6)); }, (t, m) => m.rz(0.42).ry(Math.PI / 2).at(0.5, 0.87 + go(t) * 0.05, -1.86 + go(t) * 0.14));
  s.drift({ mode: 1, n: 50, pos: [0.5, 0.82, -1.85], box: [0.05, 0, 0.2], vel: [0.02, -0.85, 0.06], life: 0.9, size: 0.009, col: '#eacb94', a: 1, lit: 1, wob: 0.05, spread: 0.14 });
  shaft(s, [-3, 2.1, -1.5], [-3, 2.1, -0.35], 1.1, [0.86, -0.5, -0.06], { alpha: 0.17 });
  s.live = true;
  s.reach = 12;
  s.mark("A carpenter's bench", [0, 1.4, -2.0]);
}

const grainHeap = (g, R, H, col, n = 900) => { g.col(col[0]).put([0, 0, 0], 0, 1, (k) => k.lathe([[R, 0], [R * 0.82, H * 0.2], [R * 0.5, H * 0.58], [R * 0.2, H * 0.9], [0, H]], 26, { wob: 0.05 })); for (let i = 0; i < n; i++) { const a = g.r() * 6.283; const d = Math.sqrt(g.r()); const y = H * (1 - d) ** 1.05; g.put([Math.cos(a) * d * R, y + 0.006, Math.sin(a) * d * R], g.r() * 6, 1, (k) => k.col(k.r.pick(col)).tri([-0.022, 0, 0], [0.022, 0.006, 0], [0, 0.012, 0.011])); } };

function wetGrain(s) {
  ground(s, { earth: ['#b7945f', '#9a7847'], hills: 6, from: 50, bump: 0.06 });
  s.sky({ ...SKY.late, az: 132, el: 40, cover: 0.62, cLit: '#fff3de', cShade: '#8a94a2', zen: '#5d86b0', wet: 0.45 }).look(0, -18).stand(0, 1.6, 0.6).hear('city', 'drips');
  const dry = ['#dcb566', '#c99e4e', '#ecca84'];
  const wet = ['#7c5a2c', '#64471f', '#8d6a36'];
  s.add((g) => {
    for (const [x, z, a] of [[-5, -7, 0.5], [5, -7.2, -0.5], [0, -11.5, 0], [-6.6, 0, 1.57], [6.6, 0, -1.57], [0, 7, 3.14]]) g.stand(x, z, a, 1, (k) => house(k, { w: 5.2, h: 2.7 + k.r() * 0.5, windows: 2, open: k.r() < 0.4 ? 0.8 : 0 }));
    g.stand(0, -3.0, 0, 1, (k) => rug(k, { w: 2.9, l: 2.6, plain: true, fringe: false, a: '#a98a50', b: '#c9ae74' }));
    g.stand(0, -3.0, 0, 1, (k) => { k.at(0, 0.02, 0); grainHeap(k, 1.1, 0.62, wet, 1100); });
    for (const [x, z, a] of [[-2.9, -4.8, 0.4], [2.9, -4.9, -0.4]]) g.stand(x, z, a, 1, (k) => { awning(k, { w: 2.2, d: 1.7, h: 2.1, a: '#8c6a2e', b: '#efe0bd' }); for (let i = 0; i < 3; i++) k.put([-0.7 + i * 0.7, 0, 0.3], 0, 1, (q) => sack(q, { r: 0.28, h: 0.5, open: ['#dcb566', '#e9dfc4', '#a8743c'][i] })); });
    g.stand(1.55, -2.1, 0, 1, (k) => { k.col('#8b6239').lathe([[0.13, 0], [0.16, 0.22], [0.15, 0.23], [0.12, 0.02], [0, 0.02]], 14); });
    pebbles(g, 60, 1, 7, '#a08759');
  });
  for (const [x, z, R] of [[-1.9, -1.4, 0.5], [2.1, -1.0, 0.45]]) pool(s, x, 0.014, z, R, { wob: 0.25, rx: 1.3, deep: 0.7, col: '#4f4234', edge: '#6d5840', foam: 0, rip: 0.05 });
  // the dry grain on top slides aside, and what was under it shows
  const P = 14;
  const k = (t) => smooth(3, 6.5, t % P) * smooth(P - 0.3, P - 2.2, t % P);
  for (let i = 0; i < 6; i++) s.mover((g) => { const a0 = (i / 6) * 6.283; const n = 10; const R = 1.17; const H = 0.69; const P2 = (v, a) => [Math.cos(a) * R * v, H * (1 - v) ** 1.05, Math.sin(a) * R * v]; const rows = [1, 0.8, 0.55, 0.3, 0.12, 0.001].map((v) => Array.from({ length: n + 1 }, (_, j) => P2(v, a0 + (j / n) * 1.0472))); g.col(dry[0]).sheet(rows, { colour: (v, u, p) => blend(dry[1], dry[2], noise(p[0] * 9, p[2] * 9)) }); for (let j = 0; j < 190; j++) { const a = a0 + g.r() * 1.0472; const p = P2(Math.sqrt(g.r()), a); g.put([p[0], p[1] + 0.008, p[2]], g.r() * 6, 1, (q) => q.col(q.r.pick(dry)).tri([-0.022, 0, 0], [0.022, 0.006, 0], [0, 0.012, 0.011])); } }, (t, m) => { const front = Math.sin((i / 6) * 6.283 + 0.52) > 0.2; const q = front ? k(t) : 0; const a = (i / 6) * 6.283 + 0.52; m.sc(1, 1 - q * 0.72, 1).at(Math.cos(a) * q * 0.52, 0.02, -3.0 + Math.sin(a) * q * 0.5); });
  s.from = 6;
  s.mark('Put it where people can see it', [0, 1.05, -3.0]);
}

function goldJar(s) {
  ground(s, { earth: ['#8f6a42', '#745232'], hills: 8, from: 44, bump: 0.16, tint: (x, z, y, c) => blend(c, '#5f4328', 0.55 * smooth(0.25, 0.05, Math.abs(((x * 1.1) % 1 + 1) % 1 - 0.5)) * smooth(12, 8, Math.abs(x)) * smooth(-16, -12, z) * smooth(1, -1, z)), shape: (x, z, y) => y - 0.42 * smooth(0.85, 0.35, Math.hypot(x * 0.85, z + 2.4)) + 0.2 * smooth(0.5, 0.1, Math.abs(Math.hypot(x * 0.85, z + 2.4) - 1.05)) });
  s.sky({ ...SKY.late, az: 36, el: 28 }).look(0, -20).stand(0, 1.6, 0.3).hear('birds', 'wind');
  s.add((g) => {
    // the jar, lying as it was found
    g.put([-0.05, -0.16, -2.45], 0.5, 1, (k) => { k.push().rz(-1.12).rx(0.1).at(0, -0.28, 0); jar(k, { h: 0.66, r: 0.25, col: '#a4562f' }); k.pop(); });
    g.put([0.34, -0.36, -2.28], 0, 1.25, (k) => coins(k, 150, 0.3, 0.4));
    g.put([0.2, -0.05, -2.42], 0, 1, (k) => coins(k, 26, 0.11, 0.5));
    g.stand(-1.05, -2.0, 0, 1, (k) => { k.push().rz(0.16).col('#86613b').cyl(0.022, 0.02, 1.4, 6).col('#6e6a63').mat(M.METAL).put([0, -0.06, 0], 0, 1, (q) => q.box(0.25, 0.32, 0.03)).pop(); });
    for (let i = 0; i < 90; i++) { const a = g.r() * 6.283; const d = 0.95 + g.r() * 0.4; g.stand(Math.cos(a) * d * 1.15, -2.4 + Math.sin(a) * d, 0, 1, (k) => rock(k, { R: 0.03 + k.r() * 0.06, col: '#6d4c2e', n: 5 })); }
    // the two houses, one on each side of the field
    g.stand(-5.6, -8.4, 0.55, 1, (k) => house(k, { w: 5, h: 2.8, open: 0.9 }));
    g.stand(5.8, -8.2, -0.55, 1, (k) => house(k, { w: 5, h: 2.6, open: 0.9 }));
    fence(g, [-8, -13], [8, -13], { h: 0.7 });
    for (const [x, z] of [[-8.4, -5], [8.6, -5], [-2.6, -15], [3, -15.4], [7, 5], [-7, 5.4]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: 6.2 + k.r() }));
    for (let i = -8; i < 9; i++) for (let j = 0; j < 20; j++) if (Math.abs(i) > 1) g.stand(i * 0.91 + 0.45, -12 + j * 0.62, 0, 1, (k) => grass(k, { h: 0.26, n: 5, spread: 0.06, col: '#6f9a38', tip: '#c6dc78' }));
    town(g, { n: 12, from: 110, to: 250, near: 16, far: 30 });
  });
  s.glow([0.3, -0.12, -2.3], { col: '#ffcf63', r: 0.9, i: 0.4, flick: 0.35 });
  s.drift({ mode: 2, n: 46, pos: [0.3, -0.1, -2.3], box: [0.7, 0.4, 0.6], size: 0.014, col: '#ffe28a', a: 1, add: true, bright: 2.2, wob: 0.03 });
  s.mark('A jar of gold', [0.1, 0.5, -2.4]).mark('The one who sold the land', [-5.2, 3.3, -7.4]).mark('The one who bought it', [5.4, 3.1, -7.2]);
}

function foal(s) {
  const P = 34;
  ground(s, { earth: 'earth', hills: 5, from: 50, bump: 0.35, green: () => 0.9 });
  s.sky({ ...SKY.morning, az: 66, el: 30, cover: 0.48 }).look(0, 1).stand(0, 1.6, 0.9).hear('birds', 'wind');
  s.add((g) => {
    g.stand(0.15, -2.1, 0, 1, (k) => { rock(k, { R: 0.52, col: '#a8957a', flat: 0.62, n: 11 }); });
    g.stand(0.15, -2.1, 0, 1, (k) => k.put([0, 0.33, 0.05], 0, 1, (q) => { bowl(q, { r: 0.16, h: 0.06, col: '#a5734a' }); }));
    meadow(g, 2300, 2, 22, { h: 0.26 }, (x, z) => Math.hypot(x, z + 2.1) > 0.8);
    scatter(g, 160, 2, 14, (x, z, r) => g.stand(x, z, 0, 1, (k) => flower(k, { h: 0.28, col: r.pick(['#ffffff', '#f0d35a', '#c9574a']) })), (x, z) => Math.hypot(x, z + 2.1) > 1);
    for (const [x, z] of [[-7, -10], [8, -11], [-8, 5], [8, 6]]) g.stand(x, z, 0, 1, (k) => tree(k, { h: 5, spread: 2.7 }));
    fence(g, [-9, -7.6], [-3.6, -8.4], { h: 0.6 });
    fence(g, [3.6, -8.4], [9, -7.6], { h: 0.6 });
  });
  s.mover((g) => g.push().rz(0.1).col('#6e3a1c', 0.7).ball(0.033, { n: 12, sx: 1.9 }).pop(), (t, m) => m.sc(1.5).ry(0.5).at(0.15, s.h(0.15, -2.1) + 0.42, -2.05));
  s.glow([0.15, 0.5, -2.05], { col: '#ffe0a0', r: 0.32, i: 0.35 });
  // the foal he raises
  const big = (t) => mix(0.5, 0.92, smooth(2, 20, t % P) * smooth(P - 0.5, P - 2, t % P));
  s.mover((g) => horse(g, { col: '#8a4f2a', walk: false }), (t, m) => m.sc(big(t)).rz(Math.sin(t * 0.8) * 0.01).ry(heading(1, 0.22)).at(-1.25, s.h(-1.25, -4.8), -4.8));
  // and what was a date, by then
  s.mover((g) => crag(g, { R: 62, h: 58, n: 78, rings: 26, col: '#77695a', top: '#f0ece4', foot: '#7f8a4c', seed: 5, peak: 1.2, rug: 0.8 }), (t, m) => { const k = smooth(4, 24, t % P) * smooth(P - 0.3, P - 2.4, t % P); m.sc(0.3 + 0.7 * k, 0.02 + 0.98 * k, 0.3 + 0.7 * k).at(6, -3, -128); }, { cast: false });
  s.from = 16;
  motes(s);
  s.mark('The worth of a date', [0.15, 0.95, -2.1]).mark('As one of you raises his foal', [-1.1, 2.25, -4.8]).mark('Like a mountain', (t) => [6, 10 + 44 * smooth(4, 24, t % P), -120]);
}

function oneCloth(s) {
  ground(s, { earth: ['#c8a470', '#ae8856'], hills: 9, from: 44, bump: 0.16 });
  s.sky({ ...SKY.late, az: -56, el: 28 }).look(0, -22).stand(0, 1.72, 0.9).hear('wind', 'birds');
  const C = [0, -2.6];
  s.add((g) => {
    g.stand(...C, 0, 1, (k) => {
      // one cloth, and on it all that each had left
      const rows = Array.from({ length: 25 }, (_, i) => Array.from({ length: 25 }, (_, j) => { const x = (j / 24 - 0.5) * 2.3; const z = (i / 24 - 0.5) * 2.3; return [x, 0.018 + noise(x * 3, z * 3) * 0.025, z]; }));
      k.sheet(rows, { colour: (v, u) => { const e = Math.min(u, 1 - u, v, 1 - v); return e < 0.04 ? '#e7d3a4' : e < 0.08 ? '#2f5f6a' : e < 0.11 ? '#e7d3a4' : blend('#b04a32', '#9c3d28', noise(u * 20, v * 20)); } });
      k.put([0, 0.03, 0], 0, 1, (q) => { dates(q, 150, 0.36, { pile: 0.55 }); });
      k.put([-0.48, 0.03, 0.15], 0, 1, (q) => grainHeap(q, 0.26, 0.15, ['#dcb566', '#c99e4e', '#ecca84'], 220));
      k.put([0.46, 0.03, -0.2], 0, 1, (q) => grainHeap(q, 0.24, 0.14, ['#efe4c8', '#dccfae', '#f6efda'], 200));
      for (const [x, z] of [[0.3, 0.42], [0.16, 0.5], [-0.3, -0.45]]) k.put([x, 0.03, z], 0, 1, (q) => { bread(q, { r: 0.15 }); q.put([0.03, 0.03, 0.02], 0, 1, (e) => bread(e, { r: 0.14 })); });
    });
    // the empty bags they came in
    for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.283 + 0.4; g.stand(C[0] + Math.cos(a) * 2.7, C[1] + Math.sin(a) * 2.7, a, 1, (k) => k.push().rz(1.2).sc(1, 0.8, 0.5) && sack(k, { r: 0.24, h: 0.44, col: k.r.pick(['#b89a6a', '#a5824f', '#8f6f48']) }) && k.pop()); }
    g.stand(-5.4, -7.4, 0.6, 1, (k) => house(k, { w: 5, h: 2.6, open: 0.9 }));
    g.stand(5.6, -7.4, -0.6, 1, (k) => house(k, { w: 5, h: 2.7, open: 0.9 }));
    for (const [x, z] of [[-1.2, -11], [3, -12], [7, 2], [-7, 2.4]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: 6.4 }));
    town(g, { n: 18, from: 40, to: 320, near: 15, far: 30 });
    pebbles(g, 80, 1.4, 8, '#b09468', (x, z) => Math.hypot(x - C[0], z - C[1]) > 1.7);
  });
  // one vessel goes round, and every share is the same
  const P = 22;
  const N = 8;
  const seat = (i) => { const a = (i / N) * 6.283 + Math.PI / 8; return [C[0] + Math.cos(a) * 1.72, C[1] + Math.sin(a) * 1.72]; };
  for (let i = 0; i < N; i++) { const [x, z] = seat(i); s.add((g) => g.stand(x, z, 0, 1, (k) => bowl(k, { r: 0.19, h: 0.11, col: '#a5734a' }))); s.mover((g) => { g.put([0, 0.05, 0], 0, 1, (k) => dates(k, 22, 0.12, { pile: 0.5 })); g.put([0.05, 0.05, 0.04], 0, 1, (k) => grainHeap(k, 0.09, 0.05, ['#dcb566', '#ecca84'], 40)); }, (t, m) => { const k = smooth(1.6 + i * 1.9, 2.3 + i * 1.9, t % P) * smooth(P, P - 0.8, t % P); m.sc(Math.max(0.001, k)).at(x, s.h(x, z) + 0.02, z); }); }
  s.mover((g) => { g.col('#8b6239').lathe([[0.09, 0], [0.12, 0.1], [0.125, 0.17], [0.11, 0.17], [0.1, 0.1], [0, 0.03]], 16); g.put([0, 0.13, 0], 0, 1, (k) => dates(k, 16, 0.09, { pile: 0.5 })); }, (t, m) => { const q = (t % P) / 1.9; const i = Math.min(N - 1, Math.floor(q)); const f = q - i; const [x, z] = seat(i); const k = f < 1 ? Math.sin(Math.min(1, f) * Math.PI) ** 0.8 : 0; m.rz(-0.9 * smooth(0.6, 1, k) * Math.cos((i / N) * 6.283 + 0.4)).at(mix(C[0], x, k), 0.26 + Math.sin(k * 2.2) * 0.28, mix(C[1], z, k)); });
  s.from = 8;
  s.mark('All of it in one cloth', [0, 0.72, -2.6]).mark('Equal shares', [0, 0.52, -4.35]);
}

function heaps(s) {
  ground(s, { earth: ['#b99565', '#9d7a4c'], hills: 7, from: 44, bump: 0.12, green: (x, z) => 0.6 * smooth(7, 10, Math.hypot(x, z + 3)) });
  s.sky({ ...SKY.morning, az: 42, el: 40 }).look(0, -15).stand(0, 1.66, 0.7).hear('birds');
  const kinds = [[-2.5, -3.6, 0.72, '#5b2c16', 'dark'], [-0.95, -4.5, 0.78, '#8a3a1c', 'red'], [0.95, -4.5, 0.78, '#c07a2a', 'gold'], [2.5, -3.6, 0.72, '#3f2214', 'black'], [0, -2.7, 0.56, '#a5602a', 'amber']];
  s.add((g) => {
    for (const [x, z, R, col] of kinds) g.stand(x, z, 0, 1, (k) => { rug(k, { w: R * 2.35, l: R * 2.35, plain: true, fringe: false, a: '#a98a50', b: '#c9ae74' }); k.col(blend(col, '#2a150a', 0.25), 0.3).put([0, 0.02, 0], 0, 1, (q) => q.lathe([[R * 0.95, 0], [R * 0.72, R * 0.2], [R * 0.4, R * 0.44], [0, R * 0.6]], 20)); for (let i = 0; i < 210; i++) { const a = k.r() * 6.283; const d = Math.sqrt(k.r()); k.put([Math.cos(a) * d * R, 0.03 + R * 0.62 * (1 - d) ** 1.1, Math.sin(a) * d * R], k.r() * 6, 1, (q) => q.push().rz((q.r() - 0.5) * 0.9).col(blend(col, '#d08a4a', q.r() * 0.4), 0.55).ball(0.029, { n: 5, sx: 1.8 }).pop()); } });
    for (const [x, z, h] of [[-4.6, -7.4, 6], [-1.8, -8.6, 6.6], [1.8, -8.4, 6.2], [4.8, -7.2, 6.4], [-7, -3, 6.2], [7, -3.4, 6.6], [-5.4, 4, 6], [5.6, 4.4, 6.4], [0.6, -12, 6.8]]) g.stand(x, z, 0, 1, (k) => palm(k, { h, dates: k.r.pick(['#8a3a1c', '#c07a2a', '#5b2c16']) }));
    for (const [x, z] of [[-1.9, -2.0], [1.9, -2.0]]) g.stand(x, z, 0, 1, (k) => sack(k, { r: 0.27, h: 0.48, open: '#5b2c16' }));
    fence(g, [-9, -10], [9, -10], { stone: false, h: 1.1, col: '#c49c68' });
    town(g, { n: 14, from: 90, to: 270, near: 14, far: 28 });
    meadow(g, 700, 7, 16, { h: 0.22 });
  });
  // measure after measure goes out, and the heaps stay as they were
  const P = 6;
  s.mover((g) => { g.col('#8b6239').lathe([[0.1, 0], [0.13, 0.12], [0.135, 0.2], [0.12, 0.2], [0.11, 0.1], [0, 0.03]], 16); g.col('#5b3a20').put([0, 0.15, 0], 0, 1, (k) => k.lathe([[0.125, 0], [0.125, 0.02]], 16)); g.put([0, 0.16, 0], 0, 1, (k) => dates(k, 24, 0.1, { pile: 0.6 })); }, (t, m) => { const n = Math.floor(t / P); const a = kinds[[4, 0, 3, 1, 2][n % 5]]; const b = n % 2 ? [1.9, -2.0] : [-1.9, -2.0]; const k = smooth(0.15, 0.62, (t % P) / P); const q = (t % P) / P; m.rz((n % 2 ? -1 : 1) * 1.5 * smooth(0.68, 0.8, q) * smooth(0.97, 0.86, q)).sc(smooth(0, 0.08, q) * smooth(1, 0.94, q)).at(mix(a[0], b[0], k), mix(a[2] * 0.62, 0.72, k) + Math.sin(k * Math.PI) * 0.35, mix(a[1], b[1], k)); });
  s.mark('Each kind by itself', [0, 1.15, -4.5]).mark('As though nothing had been taken', [0, 0.68, -2.7]);
}

function merchant(s) {
  s.ground(() => 0);
  s.sky({ ...SKY.late, az: 160, el: 30, ambI: 0.9 }).look(0, -15).stand(0, 1.55, 0.9).hear('city');
  room(s, { w: 5.6, d: 5.4, h: 2.9, holes: [{ side: 2, x: 0, y: 0, w: 3.4, h: 2.3 }] });
  // his stock along both sides: sacks of grain, jars, baskets
  s.add((g) => {
    for (const [x, z, o] of [[2.35, -0.3, '#d8b868'], [2.4, 0.4, '#c9a24e'], [2.3, 1.1, '#e6d8b4']]) g.stand(x, z, z, 1.15, (k) => sack(k, { open: o }));
    for (const [x, z, h] of [[-2.35, -0.4, 0.8], [-2.4, 0.3, 0.65], [-2.3, 0.95, 0.9]]) g.stand(x, z, z * 2, 1, (k) => jar(k, { h, r: h * 0.34, lid: true }));
    for (const q of [-1, 1]) { g.col('#6e4a2c').put([q * 2.62, 1.35, 0.3], 0, 1, (k) => k.box(0.34, 0.05, 2.3)); for (let i = 0; i < 5; i++) g.put([q * 2.6, 1.4, -0.6 + i * 0.44], i, 1, (k) => (i % 2 ? basket(k, { r: 0.15, h: 0.16 }) : k.col(k.r.pick(['#8c2f22', '#2e5f6c', '#c9a24e'])).box(0.3, 0.2, 0.3, { soft: 0.03 }))); }
  });
  ground(s, { earth: ['#c8a470', '#ae8856'], hills: 6, from: 50, bump: 0.04, shape: (x, z, y) => y - 0.16 });
  s.ground((x, z) => (Math.abs(x) < 3.4 && Math.abs(z) < 3.7 ? 0 : -0.14));
  s.add((g) => {
    g.stand(0, -1.75, 0, 1, (k) => { bench(k, 2.3, 0.75, 0.82, '#7d5330'); k.put([0, 0.0, 0.33], 0, 1, (q) => q.col('#8b6239').box(2.2, 0.74, 0.04)); k.put([0, 0.82, 0], 0, 1, (q) => rug(q, { w: 2.2, l: 0.7, fringe: false, a: '#2f5f6a', c: '#8c2f22' })); });
    for (const y of [0.7, 1.25, 1.8]) { g.put([0, y, -2.5], 0, 1, (k) => k.col('#7a5433').box(5.2, 0.05, 0.38)); for (let i = 0; i < 13; i++) g.put([-2.45 + i * 0.41, y + 0.05, -2.5], i, 1, (k) => { const q = k.r(); if (q < 0.35) jar(k, { h: 0.2 + k.r() * 0.16, r: 0.09 }); else if (q < 0.6) basket(k, { r: 0.14, h: 0.14 }); else if (q < 0.85) { for (let e = 0; e < 4; e++) k.put([0, e * 0.055, 0], 0, 1, (b) => b.col(b.r.pick(['#a5442d', '#3f6f78', '#8c6a2e', '#6d3f5c', '#e7d3a4'])).box(0.3, 0.05, 0.28, { soft: 0.01 })); } else glassware(k, { h: 0.24, r: 0.07 }); }); }
    for (const [x, c] of [[-2.2, '#dcb566'], [-1.65, '#e9dfc4'], [1.7, '#a8743c'], [2.25, '#8a3a1c']]) g.stand(x, -1.5, 0, 1, (k) => sack(k, { r: 0.26, h: 0.48, open: c }));
    // the page of what is owed
    g.put([-0.45, 0.84, -1.68], 0, 1, (k) => { k.push().rx(0.2).at(0, 0.03, 0); k.col('#7a2f20').put([0, 0, 0], 0, 1, (q) => q.box(0.66, 0.02, 0.44)); k.col('#f2e6c8').put([0, 0.02, 0], 0, 1, (q) => q.box(0.62, 0.012, 0.4)); k.pop(); });
    g.put([-0.02, 0.84, -1.5], 0, 1, (k) => { k.col('#3a2a1c').lathe([[0.035, 0], [0.04, 0.045], [0.025, 0.055]], 10); k.col('#c9ae6a').tube([[0.0, 0.04, 0], [0.09, 0.2, -0.05]], 0.006, 5); });
    g.put([0.85, 0.84, -1.85], 0, 1.2, (k) => coins(k, 46, 0.13, 0.5));
    town(g, { n: 12, from: 130, to: 230, near: 9, far: 20 });
    g.stand(0, 5.2, 0, 1, (k) => awning(k, { w: 4, d: 1.6, h: 2.4 }));
  });
  // line by line, the debts are let go
  const P = 18;
  for (let i = 0; i < 6; i++) s.mover((g) => { let x = 0.26; const z = -0.15 + i * 0.058; while (x > -0.24) { const w = 0.03 + g.r() * 0.06; g.col('#3a2a1c').put([x - w / 2, 0.034, z], 0, 1, (k) => k.box(w, 0.002, 0.013 + k.r() * 0.008)); x -= w + 0.018; } }, (t, m) => { const k = 1 - smooth(2.5 + i * 2, 4 + i * 2, t % P) * smooth(P, P - 1, t % P); m.rx(0.2).at(-0.45, 0.874, -1.68).colour(1, 1, 1, k * 0.998).hide(k < 0.01); }, { cast: false });
  // the scales, hung from the beam, come to rest
  const tilt = (t) => Math.sin(t * 1.3) * 0.09 * (0.5 + 0.5 * Math.sin(t * 0.21));
  s.add((g) => g.col('#8a6a35').mat(M.METAL).tube([[0.45, 2.7, -1.75], [0.45, 1.62, -1.75]], 0.008, 5), { ground: false });
  s.mover((g) => g.col('#c29a4c').mat(M.METAL).tube([[-0.34, 0, 0], [0, 0.03, 0], [0.34, 0, 0]], [0.009, 0.016, 0.009], 7), (t, m) => m.rz(tilt(t)).at(0.45, 1.6, -1.75));
  for (const q of [-1, 1]) s.mover((g) => { g.col('#c29a4c').mat(M.METAL); for (let i = 0; i < 3; i++) { const a = (i / 3) * 6.283; g.tube([[0, 0, 0], [Math.cos(a) * 0.13, -0.42, Math.sin(a) * 0.13]], 0.003, 3); } g.put([0, -0.46, 0], 0, 1, (k) => k.lathe([[0, 0], [0.09, 0.008], [0.14, 0.04], [0.135, 0.043], [0.08, 0.014], [0, 0.008]], 18)); g.mat(M.MATTE, 0); if (q > 0) g.put([0, -0.445, 0], 0, 1, (k) => coins(k, 14, 0.06, 0.5)); else g.put([0, -0.445, 0], 0, 1, (k) => k.col('#6e6a66').cyl(0.045, 0.04, 0.06, 10)); }, (t, m) => m.at(0.45 + q * 0.34 * Math.cos(tilt(t)), 1.6 + q * 0.34 * Math.sin(tilt(t)), -1.75));
  s.reach = 11;
  s.live = true;
  s.mark('Pass over it for him', [-0.45, 1.25, -1.7]);
}

export default { musk, firewood, ownHands, carpenter, wetGrain, goldJar, foal, oneCloth, heaps, merchant };
