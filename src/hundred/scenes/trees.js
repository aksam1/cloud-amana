// Trees, gardens and fields.
import { M, blend, clamp, course, facing, fbm, grow, ground, lit, mix, motes, noise, pool, SKY, smooth, stream } from './kit.js';
import { awning, basket, bird, block, bowl, bread, bush, cat, cedar, chard, circling, cookpot, cow, crag, dates, door, fence, flock, flower, gourds, grass, hang, heading, house, jar, longRidge, meadow, palm, pebbles, pillar, plates, plough, rock, rope, rug, scatter, sheep, thorn, town, tree, tuft, wall } from '../props.js';

const fall = (s, { n = 90, box = [16, 8, 16], pos = null, vel = [0.7, -0.8, 0.25], col = '#c98a35', col2 = '#8f9a3d', size = 0.055, a = 1 } = {}) => s.drift({ mode: 0, n, box, pos, vel, size, col, col2, a, shape: 2, spin: 2.2, wob: 0.8, lit: 1 });
/** Leaves lying where they fell. */
const fallen = (g, n, R, at = [0, 0], cols = ['#b9822f', '#9a6a2a', '#8f8a3a', '#c99a45']) => scatter(g, n, 0.2, R, (x, z, r) => g.stand(x + at[0], z + at[1], r() * 6, 1, (k) => { const w = 0.05 + r() * 0.05; k.col(r.pick(cols)).quad([-w, 0.012, 0], [0, 0.016 + r() * 0.03, w * 0.5], [w, 0.012, 0], [0, 0.012, -w * 0.5]); }));

function palmTree(s) {
  ground(s, { earth: 'sand', hills: 10, from: 34, bump: 0.4, green: (x, z) => 0.5 * smooth(8, 3, Math.hypot(x, z + 5)) * noise(x * 0.5, z * 0.5) });
  s.sky({ ...SKY.late, az: -58, el: 30, wind: 1, cover: 0.35 }).look(0, 8).stand(0, 1.62, 0.8).hear('wind', 'birds');
  s.add((g) => {
    g.stand(0, -7.2, 0, 1, (k) => palm(k, { h: 6.6, lean: 0.5, fronds: 24, len: 3.3, dry: 0 }));
    // the others, letting theirs go
    for (const [x, z, h, sh] of [[-5.4, -8, 4.6, 'bare'], [5.2, -8.6, 5, 'bare'], [-8.6, -3.4, 4.2, 'bare'], [8.4, -2.4, 4.6, 'bare'], [-4, 6.6, 4.8, 'bare'], [5.5, 6, 4.4, 'bare'], [-10, 4, 5, 'bare']]) {
      g.stand(x, z, 0, 1, (k) => { tree(k, { h, spread: 2.2, shape: sh, n: 10 }); for (let i = 0; i < 4; i++) tuft(k, (k.r() - 0.5) * 2.6, h * (0.62 + k.r() * 0.25), (k.r() - 0.5) * 2.6, 0.42, { leaf: '#a3742c', light: '#d6a548', loose: 26, n: 6 }); });
      fallen(g, 90, 2.8, [x, z]);
    }
    fallen(g, 260, 11);
    scatter(g, 24, 3, 20, (x, z, r) => g.stand(x, z, 0, 1, (k) => rock(k, { R: 0.1 + r() * 0.3 }), 0.04));
    meadow(g, 420, 2, 14, { h: 0.2, col: '#8f9050', tip: '#cfc27a' });
  });
  fall(s, { n: 130, vel: [1.3, -0.9, 0.3] });
  s.mark('The date palm', [0, 3.2, -7.2]).mark('Leaves that fall', [-5.4, 4.3, -8]);
}

function reedAndCedar(s) {
  const f = ground(s, { earth: ['#8f7a50', '#77643f'], hills: 26, from: 42, ridged: true, rough: 0.013, bump: 0.5, green: () => 0.75, g1: '#68803a', g2: '#93a24e' });
  s.sky({ ...SKY.grey, sunI: 1.5, az: -36, el: 34, zen: '#5f7590', hor: '#d9d8c4', cover: 0.72, fog: 0.006, cSpeed: 0.007, windAz: 78 }).look(13, 1).stand(0, 1.64, 0.6).hear('wind');
  s.day(30, [[0, { wind: 0.9 }], [8, { wind: 1.9 }], [16, { wind: 2.2 }], [20, { wind: 0.7 }], [26, { wind: 0.9 }]]);
  s.add((g) => {
    for (let i = 0; i < 44; i++) for (let j = 0; j < 26; j++) {
      const x = -9.5 + i * 0.3 + (g.r() - 0.5) * 0.14;
      const z = -1.9 - j * 0.36 + (g.r() - 0.5) * 0.14;
      if (x > 1.5 + j * 0.04) continue;
      g.stand(x, z, 0, 1, (k) => grass(k, { h: 0.78, n: 5, w: 0.03, spread: 0.07, col: '#6fa03a', tip: '#cfe07c', sway: 1 }));
    }
    meadow(g, 1700, 1.6, 20, { h: 0.2 }, (x, z) => x > 1.6 || z > -1.4);
    for (const [x, z, h] of [[13, -16, 11], [17, -12, 9], [-19, -18, 12], [-23, -12, 10], [20, 2, 11]]) g.stand(x, z, 0, 1, (k) => cedar(k, { h, w: h * 0.24 }));
    scatter(g, 20, 3, 18, (x, z, r) => g.stand(x, z, 0, 1, (k) => rock(k, { R: 0.15 + r() * 0.35 }), 0.05), (x) => x > 2);
    // the pit it leaves
    g.stand(4.2, -9, 0, 1, (k) => k.col('#3d2c1c').put([0, -0.02, 0], 0, [1.2, 0.04, 1], (q) => q.ball(1.1, { n: 14 })));
  });
  const P = 30;
  const down = (t) => { const q = t % P; return q < 15.5 ? 0 : q < 17.6 ? ((q - 15.5) / 2.1) ** 2.4 : q < 27 ? 1 : 0; };
  const shown = (t) => { const q = t % P; return q < 26 ? 1 : q < 27 ? 27 - q : smooth(28, 29.6, q); };
  s.mover((g) => {
    cedar(g, { h: 10.5, w: 2.5 });
    // its roots and the earth they hold
    for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.28; g.col('#5b4331').tube([[0, 0.1, 0], [Math.cos(a) * 0.5, -0.2, Math.sin(a) * 0.5], [Math.cos(a) * 1.0, -0.55 - g.r() * 0.3, Math.sin(a) * 1.0]], [0.16, 0.1, 0.03], 5); }
    g.col('#4f3a26').put([0, -0.3, 0], 0, [1, 0.5, 1], (k) => k.ball(0.75, { n: 9, flat: true, bump: (x, y, z) => noise(x * 4, z * 4 + y) * 0.3 }));
  }, (t, m) => { const d = down(t); const bounce = d >= 1 ? Math.max(0, Math.sin(((t % P) - 17.6) * 6)) * Math.exp(-((t % P) - 17.6) * 2.2) * 0.05 : 0; m.at(0, 0.0, 0).rz(-(d * 1.5 - bounce)).ry(2.72).at(4.2 - d * 0.6, f(4.2, -9) + d * 0.35, -9).colour(1, 1, 1, shown(t)); });
  s.drift({ mode: 1, n: 50, pos: [6.5, 0.3, -6.6], box: [7, 0.3, 4], vel: [0, 0.5, 0], life: 2, size: 0.5, shape: 3, col: '#a8936a', a: 0.45, lit: 0.5, spread: 1, fade: (t) => smooth(17.4, 17.7, t % P) * smooth(21, 18.5, t % P) });
  s.drift({ mode: 0, n: 60, box: [20, 4, 20], vel: [3.4, 0.05, 0.6], size: 0.03, col: '#a8b060', shape: 2, spin: 3, a: 1, lit: 1 });
  s.live = true;
  s.mark('It bends and stands again', [-1.6, 1.25, -4.4]).mark('It stays, until it falls at once', [4.2, 5.2, -9]);
}

function orchard(s) {
  const c = course([[-9, -4.6], [-4, -4.9], [0, -4.5], [5, -5], [12, -4.6]]);
  ground(s, { earth: 'earth', hills: 9, from: 34, bump: 0.25, green: (x, z) => 0.85 * smooth(0.25, 0.5, noise(x * 0.16, z * 0.16) + 0.15), shape: (x, z, y) => y - 0.34 * smooth(0.65, 0.2, c.near(x, z)[0]) });
  s.sky({ ...SKY.morning, az: 46, el: 38 }).look(-10, -2).stand(0, 1.62, 0.8).hear('birds', 'water');
  stream(s, c, { half: () => 0.5, y: () => -0.2, col: '#3b6a66', edge: '#5d7350', flow: [0.8, 0], rip: 0.35, foam: 0.15 });
  s.add((g) => {
    for (const [x, z, h, f] of [[-3.1, -6.8, 4.2, '#d8702a'], [2.8, -7.4, 4.5, '#b8322a'], [-7.6, -8.6, 4.4, '#d9a52c'], [7.8, -8.4, 4.2, '#d8702a'], [-9.4, -1.8, 4, '#b8322a'], [8.6, 0.6, 4.3, '#d9a52c'], [-6, 6.6, 4.3, '#d8702a'], [5.2, 7.4, 4.5, '#b8322a']]) g.stand(x, z, 0, 1, (k) => tree(k, { h, spread: 2, fruit: f, n: 8 }));
    // a young tree, just planted, its earth still dark
    g.stand(0.15, -3.1, 0, 1, (k) => { k.col('#5d4329').put([0, -0.02, 0], 0, [1, 0.22, 1], (q) => q.ball(0.4, { n: 12, flat: true, bump: (a, b, d) => noise(a * 5, d * 5) * 0.2 })); k.col('#6d5138').tube([[0, 0, 0], [0.02, 0.5, 0], [0, 1.0, 0.02]], [0.022, 0.018, 0.01], 5); for (let i = 0; i < 9; i++) tuft(k, Math.cos(i * 2.4) * 0.13, 0.55 + i * 0.06, Math.sin(i * 2.4) * 0.13, 0.13, { loose: 9, n: 5, leaf: '#6f9a38', light: '#c4dc7c' }); });
    g.stand(0.85, -2.7, 0.5, 1, (k) => jar(k, { h: 0.5 }));
    // the sown strip
    for (let i = 0; i < 7; i++) for (let j = 0; j < 22; j++) g.stand(5 + i * 0.5, -4.1 + j * 0.3, 0, 1, (k) => grass(k, { h: 0.7, n: 5, spread: 0.06, col: '#8a9a3c', tip: '#dcc468', ear: '#d9b85c' }));
    // a seat, and a basket for anyone who passes
    g.stand(-1.75, -2.75, 0.5, 1, (k) => { k.col('#8b6239').box(0.95, 0.34, 0.5, { soft: 0.02 }); k.put([0, 0.34, 0], 0, 1, (q) => basket(q, { r: 0.27, h: 0.2, fill: (e, h) => { for (let i = 0; i < 24; i++) { const a = i * 2.4; const d = Math.sqrt(i / 24) * 0.2; e.put([Math.cos(a) * d, h + 0.05 - d * 0.2, Math.sin(a) * d], 0, 1, (b) => b.col(i % 3 ? '#d8702a' : '#b8322a', 0.4).ball(0.052, { n: 8 })); } } })); });
    meadow(g, 1300, 1.8, 20, { h: 0.22 }, (x, z) => c.near(x, z)[0] > 0.7 && !(x > 4.4 && x < 9 && z > -4.5 && z < 3));
    scatter(g, 70, 2, 12, (x, z, r) => g.stand(x, z, 0, 1, (k) => flower(k, { col: r.pick(['#f0e6d0', '#e9b6a6', '#f0d35a']) })), (x, z) => c.near(x, z)[0] > 0.8);
    for (let i = 0; i < 12; i++) g.stand(Math.cos(i * 0.7) * (18 + g.r() * 9), Math.sin(i * 0.7) * (18 + g.r() * 9), 0, 1, (k) => palm(k, { h: 6 + k.r() * 2, far: true }));
  });
  // an animal eats, and birds
  s.mover((g) => cow(g, { eat: true }), (t, m) => m.rz(Math.sin(t * 0.8) * 0.012).ry(heading(1, -0.25)).at(3.9, 0, -2.5));
  [[-2.2, 3.35, -5.6, 0], [-3.4, 3.9, -5.2, 2], [2.2, 3.5, -6.1, 4], [-1.55, 0.78, -2.72, 1]].forEach(([x, y, z, o], i) => s.mover((g) => bird(g, { fly: false, s: 1.1, col: i % 2 ? '#6b6f7c' : '#7d5738' }), (t, m) => m.rz(-1 * (Math.max(0, Math.sin(t * 2.1 + o * 2)) ** 5) * 0.7).ry(i * 1.7 + 0.5).at(x, y, z)));
  s.mover((g) => bird(g, { s: 1.3 }), (t, m) => { const a = t * 0.5; m.ry(-a - Math.PI / 2).at(Math.cos(a) * 4, 3.2 + Math.sin(t) * 0.5, -6 + Math.sin(a) * 2.6); }, { gait: 20, flap: 0.2 });
  motes(s);
  s.mark('For a person', [-1.75, 1.15, -2.75]).mark('For a bird', [-2.6, 4.5, -5.6]).mark('For an animal', [3.9, 1.9, -2.5]);
}

function leaves(s) {
  ground(s, { earth: ['#a5813f', '#8a6a35'], hills: 8, from: 30, bump: 0.35, green: (x, z) => 0.35 * noise(x * 0.3, z * 0.3) });
  s.sky({ ...SKY.late, az: 138, el: 30, hor: '#f7dba2', tint: '#ffc872', wind: 0.9, cover: 0.3 }).look(0, 12).stand(0, 1.55, 0.6).hear('wind', 'birds');
  s.add((g) => {
    g.stand(0.2, -7.6, 0, 1, (k) => tree(k, { h: 8.2, spread: 4.3, n: 12, loose: 130, leaf: '#b47a25', light: '#f0c35c', detail: 9, bark: '#5d4531' }));
    for (const [x, z, h] of [[-10, -12, 6.5], [11, -13, 7], [13, 2, 6], [-12, 3, 6.4], [-4, 12, 7], [7, 12, 6]]) g.stand(x, z, 0, 1, (k) => tree(k, { h, spread: 3, leaf: '#9a7a2a', light: '#d9b04c' }));
    fallen(g, 1500, 7, [0.2, -4.4]);
    fallen(g, 700, 15);
    // a thorn on its branch, by the path
    g.stand(1.5, -2.5, 0, 1, (k) => thorn(k, { R: 0.55, n: 26, col: '#7c6242' }));
    fence(g, [-9, -8], [-5, -9.5], { h: 0.6 });
  });
  fall(s, { n: 260, pos: [0.2, 3.4, -6], box: [9, 7.5, 8], vel: [0.45, -0.95, 0.25], size: 0.07, col: '#e0a23a', col2: '#b06a24' });
  fall(s, { n: 90, col: '#e0a23a', col2: '#b06a24' });
  s.mark('As a tree sheds its leaves', [0.2, 2.5, -6.6]).mark('Even a thorn', [1.5, 0.85, -2.5]);
}

function bayruha(s) {
  ground(s, { earth: ['#a98d5e', '#8d7248'], hills: 7, from: 40, bump: 0.15, green: (x, z) => smooth(-1.2, 0.4, -z) * smooth(9, 7.5, Math.abs(x)) * smooth(-11.4, -10.6, z) * 0.95 + 0.3 * smooth(12, 20, Math.hypot(x, z)) });
  s.sky({ ...SKY.morning, az: 70, el: 34, cover: 0.3 }).look(0, -6).stand(0, 1.66, -0.75).hear('spring', 'birds');
  s.add((g) => {
    // its wall and the open gate you stand in
    for (const [a, b] of [[[-9, -0.2], [-1.1, -0.2]], [[1.1, -0.2], [9, -0.2]], [[-9, -0.2], [-9, -11]], [[9, -0.2], [9, -11]], [[-9, -11], [9, -11]]]) fence(g, a, b, { stone: false, h: 1.25, col: '#c6a06c' });
    for (const x of [-1.05, 1.05]) g.stand(x, -0.2, 0, 1, (k) => k.col('#b98f5b').box(0.5, 2.3, 0.55, { soft: 0.04 }));
    g.put([0, 2.28, -0.2], 0, 1, (k) => k.col('#6b4a2e').box(2.8, 0.18, 0.5));
    for (const q of [-1, 1]) g.put([q * 0.8, 0, -0.5], q * 1.25, 1, (k) => door(k, { w: 0.8, h: 2.1 }));
    for (const [x, z, h] of [[-3.1, -4.4, 6], [3.2, -4.6, 6.4], [-6.6, -3, 6.8], [6.8, -3.2, 6.2], [-2.5, -8.8, 6.6], [2.7, -9, 6], [-7, -8.6, 6.4], [7, -8.8, 6.9]]) g.stand(x, z, 0, 1, (k) => palm(k, { h, dates: '#b9461f' }));
    for (const [x, z] of [[-5, -6.4], [5.1, -6.8]]) g.stand(x, z, 0, 1, (k) => tree(k, { h: 3.6, spread: 1.9, fruit: '#d8702a' }));
    for (let i = 0; i < 20; i++) { const a = (i / 20) * 6.28; g.put([Math.cos(a) * 1.5, 0, -5.4 + Math.sin(a) * 1.5], -a + Math.PI / 2, 1, (k) => k.col(blend('#b3a080', '#8f7f64', g.r())).box(0.52, 0.3, 0.3, { soft: 0.04 })); }
    g.stand(1.35, -3.5, 0.4, 1, (k) => jar(k, { h: 0.5 }));
    g.put([1.0, 0.3, -4.25], 0, 1, (k) => bowl(k, { r: 0.13, h: 0.08, fill: '#7fa9b0' }));
    scatter(g, 240, 1.5, 11, (x, z, r) => g.stand(x, z, 0, 1, (k) => flower(k, { h: 0.2 + r() * 0.2, col: r.pick(['#e9e2cf', '#c9574a', '#e8b0c0', '#f0d35a']) })), (x, z) => z < -1 && z > -10.5 && Math.abs(x) < 8.6 && Math.hypot(x, z + 5.4) > 1.9 && Math.abs(x) > 0.55);
    meadow(g, 1900, 1.4, 13, { h: 0.24, col: '#5f8434', tip: '#b4c566' }, (x, z) => z < -0.9 && z > -10.7 && Math.abs(x) < 8.7 && Math.hypot(x, z + 5.4) > 1.9 && (Math.abs(x) > 0.6 || z < -3.6));
    // facing it, across the way: the mosque
    g.stand(0, 11.5, Math.PI, 1, (k) => house(k, { w: 13, h: 3.1, d: 6, roof: 'palm', windows: 2, open: 1.3 }));
    town(g, { n: 16, from: -120, to: 120, near: 20, far: 32 });
    town(g, { n: 4, from: 128, to: 150, near: 14, far: 20 });
    town(g, { n: 4, from: 210, to: 232, near: 14, far: 20 });
  });
  pool(s, 0, 0.14, -5.4, 1.38, { col: '#2f7f86', edge: '#5f9a90', rip: 0.5 });
  s.drift({ mode: 1, n: 60, pos: [0, 0.16, -5.4], box: [0.4, 0, 0.4], vel: [0, 0.5, 0], life: 0.8, size: 0.03, col: '#f2fbfb', a: 0.8, spread: 0.4 });
  s.mover((g) => flock(g, { n: 5, spread: 3, s: 1.3 }), circling(7, 6.5, 0.3), { gait: 14, flap: 0.18, cast: false });
  motes(s);
  s.mark('Bayruha', [0, 1.15, -5.4]).mark('The mosque it faces', [0, 3.9, 9]);
}

function barren(s) {
  // on one hand land that belongs to no one; on the other the same land, brought to life row by row
  const live = (x) => smooth(0.4, -0.5, x);
  ground(s, {
    earth: ['#c9ab7c', '#b5966a'], hills: 9, from: 30, bump: 0.25,
    tint: (x, z, y, c) => { const w = live(x) * smooth(22, 17, Math.hypot(x, z)); const row = Math.abs(((z * 1.25) % 1 + 1) % 1 - 0.5) * 2; return blend(c, blend('#5a3f26', '#7a5836', row), w); },
  });
  s.sky({ ...SKY.noon, az: -20, el: 52, cover: 0.34 }).look(-7, -14).stand(0.25, 1.64, 0.8).hear('birds', 'water');
  s.add((g) => {
    plates(g, 0.5, -17, 18, 16, { size: 0.85, cols: ['#d6bb8c', '#c9ac7c', '#dcc597'], ok: (x, z) => Math.hypot(x, z) < 17 && x > 0.55 });
    scatter(g, 30, 3, 20, (x, z, r) => g.stand(x, z, 0, 1, (k) => (r() < 0.5 ? thorn(k, { R: 0.3 + r() * 0.3 }) : rock(k, { R: 0.12 + r() * 0.3 }))), (x) => x > 1.4);
    g.stand(6, -11, 0, 1, (k) => tree(k, { h: 3.6, spread: 2, shape: 'bare' }));
    g.stand(-2.5, -3.4, -1.9, 1, (k) => plough(k));
    for (let z = -16; z < 14; z += 1.9) g.stand(0.5 + Math.sin(z) * 0.1, z, 0, 1, (k) => rock(k, { R: 0.2, col: '#a8957a' }));
    for (const [x, z, h] of [[-12, -12, 6], [-15, -6, 6.6], [-13, 5, 6.2], [-9, 12, 6]]) g.stand(x, z, 0, 1, (k) => palm(k, { h }));
    g.stand(-11.5, -1.5, 1.2, 1, (k) => house(k, { w: 4, h: 2.5 }));
  });
  // rows that come up one after another
  const P = 44;
  for (let q = 0; q < 6; q++)
    s.mover((g) => { for (let j = 0; j < 4; j++) { const z = 9 - (q * 4 + j) * 0.8; for (let x = -11; x < -0.2; x += 0.27) if (!(Math.abs(x + 3) < 1.6 && Math.abs(z + 3.3) < 0.9)) g.stand(x, z, 0, 1, (k) => grass(k, { h: 0.5, n: 6, spread: 0.09, col: '#5f9434', tip: '#cfe07c', sway: 0.6 })); } }, (t, m) => m.sc(1, 0.04 + 0.96 * grow(t, P, 2 + q * 3.2, 9 + q * 3.2), 1), { cast: false });
  s.from = 12;
  motes(s);
  s.mark('Land that belongs to no one', [4, 0.7, -6]).mark('Brought to life', [-3.6, 1.1, -6]);
}

function fourPlants(s) {
  ground(s, { earth: ['#b99767', '#a07f52'], hills: 7, from: 34, bump: 0.15, green: (x, z) => 0.55 * smooth(1.6, 3, Math.hypot(x, z)) * smooth(9, 5, Math.hypot(x, z)) * (x < -2 && Math.abs(z) < 3 ? 0 : 1) });
  s.sky({ ...SKY.morning, az: 130, el: 42, cover: 0.3 }).look(0, 0).stand(0, 1.6, 0).hear('birds');
  s.add((g) => {
    for (let i = 0; i < 40; i++) { const a = (i / 40) * 6.28; g.stand(Math.cos(a) * 1.75, Math.sin(a) * 1.75, -a, 1, (k) => k.col(blend('#b3a080', '#97866a', g.r())).box(0.24, 0.1, 0.27, { soft: 0.03 })); }
    // the citron
    g.stand(0, -4.3, 0, 1, (k) => tree(k, { h: 3.7, spread: 1.9, n: 9, leaf: '#4f7f34', light: '#a3c35a' }));
    for (let i = 0; i < 26; i++) { const a = i * 2.4; const y = 1.55 + (i % 7) * 0.24; const R = 1.55 * Math.sin(((y - 0.9) / 3) * Math.PI) + 0.15; g.put([Math.cos(a) * R, y, -4.3 + Math.sin(a) * R], a, 1, (k) => k.col('#efc62f', 0.35).mat(M.MATTE, 0.25).ball(0.1, { n: 10, sy: 1.4, bump: (x, yy, z) => (noise(x * 9, z * 9 + yy * 5) - 0.5) * 0.14 })); }
    // the date palm, low enough to reach
    g.stand(4.4, 0, 0, 1, (k) => palm(k, { h: 3.1, lean: 0.15, fronds: 20, len: 2.5, dates: '#9a4a1f' }));
    // basil
    for (let i = 0; i < 26; i++) g.stand((g.r() - 0.5) * 3, 2.9 + g.r() * 2.2, 0, 1, (k) => { for (let j = 0; j < 4; j++) tuft(k, (k.r() - 0.5) * 0.22, 0.18 + j * 0.12, (k.r() - 0.5) * 0.22, 0.17, { leaf: '#3f7a2e', light: '#9ccf5c', loose: 20, n: 5, sway: 0.25 }); });
    // colocynth, on bare sand
    g.stand(-3.5, 0, 0, 1, (k) => { k.col('#dcc08f').put([0, -0.03, 0], 0, [1, 0.03, 1], (q) => q.ball(2.3, { n: 20 })); gourds(k, { R: 1.9, n: 7, fruit: 11 }); });
    scatter(g, 26, 7, 20, (x, z) => g.stand(x, z, 0, 1, (k) => palm(k, { h: 5.5 + k.r() * 2, far: true })));
    meadow(g, 1000, 2.2, 11, { h: 0.18 }, (x, z) => !(x < -1.2 && Math.abs(z) < 2.6) && !(z > 2.4 && z < 5.4 && Math.abs(x) < 1.8));
  });
  // scent, where there is scent
  for (const [x, y, z, c] of [[0, 2, -4.1, '#ffe27a'], [0, 0.7, 3.9, '#c8f0a0']]) s.drift({ mode: 1, n: 70, pos: [x, y, z], box: [2.6, 1.4, 1.8], vel: [0.12, 0.42, 0.05], life: 4.5, size: 0.035, col: c, a: 0.8, add: true, wob: 0.5, spread: 0.5 });
  s.mark('Citron: good taste, good scent', [0, 3.75, -4.3]).mark('Date: good taste, no scent', [4.4, 2.2, 0.2]).mark('Basil: good scent, bitter taste', [0, 1.3, 4]).mark('Colocynth: bitter, no scent', [-3.5, 0.75, 0]);
}

function khadir(s) {
  // white ground; green stirs out of it and goes outward
  const P = 46;
  ground(s, { earth: ['#e9e2d2', '#d8cfbb'], hills: 12, from: 36, bump: 0.4, rock: '#cfc6b4' });
  s.sky({ ...SKY.morning, az: -70, el: 30, hor: '#f2ecd8', cover: 0.3, expo: 0.72 }).look(0, -12).stand(0, 1.62, 1).hear('wind', 'birds');
  s.add((g) => {
    plates(g, -12, -14, 12, 12, { size: 0.9, cols: ['#f0eadc', '#e6decb', '#ddd4c0'], gap: 0.035, ok: (x, z) => Math.hypot(x, z) < 12 });
    scatter(g, 50, 3, 26, (x, z, r) => g.stand(x, z, 0, 1, (k) => rock(k, { R: 0.1 + r() * 0.4, col: '#d6cdb9' }), 0.04));
    g.stand(0, -2.9, 0, 1, (k) => rock(k, { R: 0.52, col: '#cfc5b0', flat: 0.6, n: 10 }), 0.05);
  });
  const o = [0, -2.9];
  for (let i = 0; i < 8; i++) {
    const a = 0.45 + i * 1.5;
    const b = a + 1.6;
    s.mover((g) => {
      scatter(g, Math.round(150 + i * 90), a, b, (x, z, r) => g.stand(x + o[0], z + o[1], 0, 0.8 + r() * 0.5, (k) => grass(k, { h: 0.34, n: 7, col: '#57902f', tip: '#c6e070' })));
      scatter(g, 12 + i * 5, a, b, (x, z, r) => g.stand(x + o[0], z + o[1], 0, 1, (k) => flower(k, { h: 0.36, size: 0.06, col: r.pick(['#ffffff', '#f2d65a', '#e6a7b8', '#9db6ea']) })));
      if (i > 2) for (let q = 0; q < 2; q++) { const u = i * 2.1 + q * 3; g.stand(o[0] + Math.cos(u) * (a + 1), o[1] + Math.sin(u) * (a + 1), 0, 1, (k) => tree(k, { h: 2.8 + k.r() * 1.4, spread: 1.6, leaf: '#4f8a34', light: '#b4dc6a' })); }
    }, (t, m) => m.sc(1, 0.001 + grow(t, P, 2 + i * 2.6, 6.5 + i * 2.6), 1).hide(grow(t, P, 2 + i * 2.6, 6.5 + i * 2.6) < 0.01), { cast: i > 2 });
  }
  s.live = true;
  s.from = 9;
  s.drift({ mode: 2, n: 130, pos: [0, 0.5, -3], box: [14, 1.4, 14], size: 0.016, col: '#e6ffb0', a: 0.9, add: true, wob: 0.5 });
  s.mark('Bare white ground', [5.5, 0.5, -9]).mark('It stirred with green', [0, 0.95, -2.9]);
}

function chardField(s) {
  const rows = [-2.4, -4.0, -5.6, -7.2, -8.8];
  ground(s, {
    earth: ['#8f6c43', '#765634'], hills: 7, from: 34, bump: 0.15, green: (x, z) => 0.8 * smooth(9, 12, Math.hypot(x, z + 3)),
    shape: (x, z, y) => { let q = y * smooth(7, 11, Math.hypot(x, z + 4)); if (Math.abs(x) < 7.4) for (const r of rows) q -= 0.2 * smooth(0.34, 0.14, Math.abs(z - r)); return q; },
  });
  s.sky({ ...SKY.noon, az: 32, el: 56, cover: 0.35 }).look(-3, -13).stand(0, 1.62, 0.6).hear('water', 'birds');
  for (const z of rows) s.water((g) => g.col('#4f6f6a', 0.5).sheet(Array.from({ length: 21 }, (_, i) => [-1, 0, 1].map((q) => [-7.3 + i * 0.73, -0.12, z + q * 0.27]))), { rip: 0.3, flow: [0.9, 0] });
  s.add((g) => {
    for (const r of rows) for (const q of [-0.48, 0.48]) for (let x = -7; x <= 7; x += 0.42) if (!(r === -2.4 && q > 0 && Math.abs(x) < 0.5)) g.stand(x + (g.r() - 0.5) * 0.12, r + q, 0, 1, (k) => chard(k, { h: 0.42 + k.r() * 0.16, n: 6, stalk: k.r() < 0.6 ? '#c43a4e' : '#e6dcc0' }));
    // the pot on its fire, the barley and the hand mill, a mat laid out
    g.stand(2.1, -1.1, 0, 1.25, (k) => cookpot(k, { fill: '#b98a48' }));
    g.stand(3.0, -0.3, 0.3, 1, (k) => { k.col('#8f8474').put([0, 0, 0], 0, 1, (q) => q.cyl(0.27, 0.26, 0.11, 16)).put([0, 0.12, 0], 0, 1, (q) => q.cyl(0.24, 0.24, 0.09, 16)); k.col('#6b4a2e').put([0.16, 0.2, 0], 0, 1, (q) => q.cyl(0.02, 0.02, 0.16, 6)); });
    g.stand(3.4, -1.2, 0, 1, (k) => basket(k, { r: 0.24, h: 0.2, fill: (e, h) => e.col('#d9b870').put([0, h - 0.02, 0], 0, [1, 0.4, 1], (b) => b.ball(0.2, { n: 10 })) }));
    g.stand(-2.3, -0.5, 0.2, 1, (k) => { rug(k, { w: 1.9, l: 2.6, plain: true, a: '#b99a5e', b: '#dcc48c' }); for (const [x, z] of [[0, 0], [0.5, 0.5], [-0.45, 0.45], [0.4, -0.6], [-0.5, -0.5]]) k.put([x, 0.03, z], 0, 1, (q) => bowl(q, { r: 0.14, h: 0.08, fill: '#b98a48' })); });
    g.stand(6.6, 2.4, facing(6.6, 2.4), 1, (k) => house(k, { w: 4.8, h: 2.6, open: 0.9 }));
    for (const [x, z, h] of [[-8.6, -3, 6.4], [-9, -7.6, 7], [8.8, -6, 6.6], [-7.4, 3.4, 6.2], [0.8, -11, 7]]) g.stand(x, z, 0, 1, (k) => palm(k, { h }));
    town(g, { n: 14, from: -50, to: 250, near: 19, far: 32 });
    meadow(g, 600, 9, 20, { h: 0.22 }, (x, z) => Math.hypot(x, z + 3) > 10);
  });
  s.lamp([2.1, 0.3, -1.1], { i: 2.4, r: 3.5, glow: 0.5, glowI: 0.35 });
  s.drift({ mode: 1, n: 26, pos: [2.1, 0.85, -1.1], box: [0.3, 0, 0.3], vel: [0.08, 0.5, -0.04], life: 3, size: 0.22, shape: 3, spin: 1.4, col: '#f2ece0', a: 0.3, wob: 0.15 });
  s.mark('Chard along the channels', [-0.6, 0.85, -4.1]).mark('The Friday pot', [2.1, 1.45, -1.1]);
}

function ripening(s) {
  // high in the crown, on the platform the picker climbs to, with the bunches at hand
  const P = 36;
  ground(s, { earth: 'sand', hills: 8, from: 40, bump: 0.3, green: (x, z) => 0.6 * smooth(0.35, 0.6, noise(x * 0.09, z * 0.09)) });
  s.sky({ ...SKY.late, az: 40, el: 34, wind: 0.5 }).look(0, 0).stand(0, 7.6, 0).hear('birds', 'wind');
  const trunk = [0.3, -2.7];
  s.add((g) => {
    g.stand(trunk[0], trunk[1], 0, 1, (k) => palm(k, { h: 8.9, lean: 0.05, fronds: 22, len: 3.5, dates: null, dry: 0 }));
    scatter(g, 46, 6, 34, (x, z) => g.stand(x, z, 0, 1, (k) => palm(k, { h: 5.5 + k.r() * 2.2, far: Math.hypot(x, z) > 11, dates: k.r() < 0.5 ? '#c93a22' : '#e0a62c' })));
    town(g, { n: 10, from: -40, to: 60, near: 30, far: 46 });
    for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) g.stand(x * 1.3, z * 1.0 + 0.3, 0, 1, (k) => k.col('#7a5a3a').cyl(0.06, 0.05, 6.1, 6));
    g.put([0, 5.98, 0.3], 0, 1, (k) => { for (let i = 0; i < 11; i++) k.col(blend('#a47c4e', '#7a5734', g.r())).put([-1.45 + i * 0.29, 0, 0], 0, 1, (q) => q.box(0.25, 0.06, 2.4)); });
    g.put([0.95, 6.04, -0.35], 0, 1, (k) => basket(k, { r: 0.26, h: 0.3 }));
  });
  const hues = [[0.42, 0.56, 0.16], [0.86, 0.66, 0.13], [0.72, 0.13, 0.07]];
  for (let i = 0; i < 5; i++) {
    const a = [-2.55, -1.9, -1.2, -0.6, -3.15][i] ;
    const c = [trunk[0] - Math.cos(a) * 0.15 + Math.cos(-a) * 0.62, 7.9 + (i % 2) * 0.18, trunk[1] + Math.sin(-a) * 0.62];
    s.add((g) => { for (let j = 0; j < 16; j++) { const q = j * 2.4; g.col('#d9b04a').tube([[trunk[0], 8.75, trunk[1]], [mix(trunk[0], c[0], 0.9), 8.7, mix(trunk[1], c[2], 0.9)], [c[0] + Math.cos(q) * 0.18, c[1] - 0.25 - (j % 4) * 0.1, c[2] + Math.sin(q) * 0.18]], [0.012, 0.008, 0.004], 3, { cap: false }); } }, { ground: false });
    s.mover((g) => { for (let j = 0; j < 90; j++) { const q = j * 2.4; const v = j / 90; const R = (0.1 + 0.16 * Math.sin(Math.min(1, v * 1.3) * Math.PI)) * (0.75 + g.r() * 0.4); g.put([Math.cos(q) * R, 0.1 - v * 0.85, Math.sin(q) * R], g.r() * 6, 1, (k) => k.push().rz((k.r() - 0.5) * 0.8).col(blend('#ffffff', '#c8c0a8', k.r() * 0.8), 0.55).ball(0.034, { n: 7, sy: 1.5 }).pop()); } }, (t, m) => {
      const k = clamp(((t % P) - 3 - i * 1.1) / 9, 0, 2) * (1 - smooth(P - 2.5, P - 0.3, t % P));
      const [u, v] = k < 1 ? [hues[0], hues[1]] : [hues[1], hues[2]];
      const e = smooth(0, 1, k < 1 ? k : k - 1);
      m.rz(Math.sin(t * 1.1 + i) * 0.02).at(...c).colour(mix(u[0], v[0], e) ** 2.2, mix(u[1], v[1], e) ** 2.2, mix(u[2], v[2], e) ** 2.2, 1);
    });
  }
  s.mover((g) => flock(g, { n: 6, spread: 5 }), circling(15, 10, 0.16), { gait: 11, flap: 0.17, cast: false });
  s.from = 10;
  motes(s);
  s.mark('Until they take on colour', [0.3, 8.45, -2.1]);
}

export default { palmTree, reedAndCedar, orchard, leaves, bayruha, barren, fourPlants, khadir, chard: chardField, ripening };
