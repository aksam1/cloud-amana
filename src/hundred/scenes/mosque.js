// The mosque, the call, and the way there.
import { M, blend, clamp, course, facing, fbm, grow, ground, lit, mix, moonlit, motes, noise, pool, rain, road, sea, shaft, SKY, smooth } from './kit.js';
import { awning, basket, bird, block, bowl, bucket, bush, camel, circling, cow, crag, door, fence, flock, flower, grass, hang, heading, hen, house, hungLantern, jar, kaaba, lantern, longRidge, meadow, oilLamp, palm, pebbles, pillar, rock, rope, rug, sandals, scatter, sheep, thorn, town, tree, wall } from '../props.js';

/** The early mosque: trunks for pillars, palm branches for a roof, mud brick for a wall. The wall of prayer is ahead. */
function hall(s, { w = 13, rows = 3, step = 2.9, h = 3.05, gaps = 0.16, mats = true, front = true, sand = '#c9ab7a' } = {}) {
  const z0 = -rows * step - 0.6;
  s.add((g) => {
    const r = g.r;
    // brick on brick
    g.put([0, 0, z0], 0, 1, (k) => { for (let y = 0; y < 12; y++) for (let x = -w / 2; x < w / 2; x += 0.62) k.put([x + (y % 2) * 0.31 + 0.3, y * 0.26, 0], 0, 1, (q) => q.col(blend('#c29a66', '#a07c50', q.r() * 0.9)).box(0.605, 0.25, 0.45, { soft: 0.02 })); });
    if (front) for (const q of [-1, 1]) g.put([(q * w) / 2, 0, z0 / 2 - 0.3], Math.PI / 2, 1, (k) => wall(k, { w: -z0 + 0.6, h: 3.1, d: 0.45, col: '#b99262' }));
    for (let i = 0; i < rows; i++) for (const x of [-5, -2.5, 0, 2.5, 5]) if (Math.abs(x) < w / 2 && !(x === 0)) g.put([x, 0, z0 + 2.2 + i * step], 0, 1, (k) => pillar(k, { h, r: 0.19 }));
    // beams, then branches laid across with the sky showing between
    for (let i = 0; i < rows; i++) g.col('#6b4a2e').tube([[-w / 2, h + 0.08, z0 + 2.2 + i * step], [w / 2, h + 0.08, z0 + 2.2 + i * step]], 0.13, 7);
    for (let x = -w / 2; x < w / 2; x += 0.3) {
      if (r() < gaps) continue;
      const L = -z0 - 0.2 + (r() - 0.5) * 0.7;
      g.put([x, h + 0.2 + r() * 0.08, z0 + L / 2], (r() - 0.5) * 0.08, 1, (k) => {
        k.col(blend('#a58f52', '#6f6133', r())).tube([[0, 0, -L / 2], [0, 0.03, 0], [0, 0, L / 2]], 0.028, 4);
        for (let z = -L / 2; z < L / 2; z += 0.26) for (const q of [-1, 1]) k.col(blend('#a99a58', '#70693a', r())).tri([0, 0, z - 0.02], [0, 0.01, z + 0.19], [q * (0.3 + r() * 0.12), -0.03 - r() * 0.05, z + 0.34 + r() * 0.14]);
      });
    }
  }, { ground: false });
  if (mats) s.add((g) => { for (let i = 0; i < rows - 1; i++) for (let j = -2; j <= 2; j++) g.stand(j * 1.02, z0 + 1.35 + i * step, 0, 1, (k) => rug(k, { w: 0.84, l: 1.5, plain: true, a: '#a98a50', b: '#d8c088', fringe: false })); });
  return z0;
}

function mudBrick(s) {
  ground(s, { earth: ['#cdb083', '#b39568'], hills: 7, from: 44, bump: 0.06 });
  s.sky({ ...SKY.noon, az: 150, el: 52, ambI: 0.85, expo: 0.86 }).look(-5, 1).stand(0, 1.64, 1.2).hear('birds');
  const z0 = hall(s, { rows: 4, gaps: 0.26, mats: true });
  s.add((g) => {
    pebbles(g, 260, 1, 9, '#bda47a', () => true, 0.03);
    // the open court behind, and the town
    fence(g, [-6.5, 9.5], [6.5, 9.5], { stone: false, h: 2, col: '#b99262' });
    for (const q of [-1, 1]) fence(g, [q * 6.5, 0.4], [q * 6.5, 9.5], { stone: false, h: 2, col: '#b99262' });
    town(g, { n: 12, from: 110, to: 250, near: 15, far: 28 });
    for (const [x, z] of [[4.4, 6.6], [-4.8, 7.4], [9, -6], [-9, -7]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: 6.4 }));
    g.stand(5.4, 3, 0, 1, (k) => jar(k, { h: 0.8 }));
    for (let i = 0; i < 10; i++) g.stand(-5.7 + (i % 5) * 0.64, 2.6, 0, 1, (k) => k.put([0, Math.floor(i / 5) * 0.26, 0], 0, 1, (q) => q.col('#b58d5c').box(0.6, 0.25, 0.4, { soft: 0.02 })));
  });
  for (const [x, z] of [[-1.6, -1.6], [1.5, -4.2], [-3.6, -6], [3.4, -7.2], [0.2, -9]]) shaft(s, [x - 0.2, 3.1, z], [x + 0.25, 3.1, z], 0.06, [-0.3, -0.79, 0.52], { alpha: 0.5 });
  motes(s, { a: 0.5 });
  s.reach = 15; s.centre = [0, 0, -4];
  s.mark('Pillars of palm trunk', [2.5, 1.75, -4.1]).mark('A roof of palm branches', [-0.9, 2.85, -3.4]).mark('Mud brick', [0, 1.5, z0 + 0.3]);
}

function trunk(s) {
  ground(s, { earth: ['#cdb083', '#b39568'], hills: 7, from: 44, bump: 0.05 });
  s.sky({ ...SKY.late, az: 158, el: 34, ambI: 0.8 }).look(-4, -3).stand(0, 1.6, 0.6).hear('birds', 'wind');
  const z0 = hall(s, { rows: 2, step: 3, gaps: 0.2, mats: false, w: 12 });
  s.add((g) => {
    // the pulpit: two steps and a seat, plain wood
    g.stand(1.05, z0 + 1.5, 0, 1, (k) => { for (let i = 0; i < 3; i++) { k.col(blend('#8f643a', '#7a5433', k.r())).put([0, 0, 0.55 - i * 0.45], 0, 1, (q) => q.box(0.95, 0.36 * (i + 1), 0.46, { soft: 0.01 })); } for (const q of [-0.5, 0.5]) { k.col('#6b4a2e').put([q, 0, -0.5], 0, 1, (e) => e.box(0.08, 1.75, 0.1)); k.put([q, 0, 0.8], 0, 1, (e) => e.box(0.08, 0.75, 0.1)); k.tube([[q, 0.75, 0.8], [q, 1.7, -0.5]], 0.035, 5); } k.col('#7a5433').put([0, 1.05, -0.58], 0, 1, (q) => q.box(0.95, 0.7, 0.06)); });
    for (let i = 0; i < 2; i++) for (let j = -2; j <= 2; j++) g.stand(j * 1.02, z0 + 3.9 + i * 1.7, 0, 1, (k) => rug(k, { w: 0.84, l: 1.5, plain: true, a: '#a98a50', b: '#d8c088', fringe: false }));
    pebbles(g, 200, 1, 9, '#bda47a', () => true, 0.03);
    town(g, { n: 14, from: 90, to: 270, near: 12, far: 26 });
    for (const [x, z] of [[5, 5], [-5, 6]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: 6.4 }));
  });
  const P = 18;
  const grief = (t) => smooth(1, 3, t % P) * smooth(12.5, 9, t % P);
  s.mover((g) => { pillar(g, { h: 2.15, r: 0.23 }); g.col('#c9a878').put([0, 2.15, 0], 0, 1, (k) => k.lathe([[0.21, 0], [0.12, 0.01], [0, 0.012]], 12)); }, (t, m) => { const a = grief(t); m.rz((Math.sin(t * 15) * 0.006 + Math.sin(t * 2.6) * 0.02) * a).at(-0.95, 0, z0 + 1.7); });
  s.drift({ mode: 1, n: 34, pos: [-0.95, 2.1, z0 + 1.7], box: [0.45, 0.1, 0.45], vel: [0, -0.5, 0.05], life: 3, size: 0.014, col: '#e0c492', a: 0.9, lit: 1, fade: grief });
  shaft(s, [-1.4, 3.2, z0 + 0.5], [-0.7, 3.2, z0 + 0.5], 0.08, [0.03, -0.8, 0.42], { alpha: 0.55 });
  s.reach = 14; s.centre = [0, 0, -4];
  s.mark('The palm trunk', [-0.95, 2.55, z0 + 1.7]).mark('The pulpit', [1.05, 2.15, z0 + 1.3]);
}

function footsteps(s) {
  const c = course([[0.2, 2.6], [0, -1], [0.7, -5], [-1, -10], [0.8, -15], [-0.4, -20], [0, -25]], 90);
  ground(s, { earth: ['#c19e6c', '#a68353'], hills: 7, from: 50, bump: 0.2, green: (x, z) => 0.6 * smooth(0.4, 0.6, noise(x * 0.12, z * 0.12)) * smooth(2, 3.5, c.near(x, z)[0]), tint: road(c, 1.35, '#dbbf8d') });
  s.sky({ ...SKY.dawn, az: -46, el: 9, stars: 0.12 }).look(1, -10).stand(0, 1.64, 1.4).hear('birds');
  s.add((g) => {
    g.stand(0, -30, 0, 1, (k) => house(k, { w: 14, h: 3.4, d: 7, roof: 'palm', windows: 2, lit: '#ffb55c', open: 1.3 }));
    // their homes, at the far side of the town
    for (const [x, z, a] of [[-5.4, 1.4, 1.1], [5.6, 0.6, -1.1], [-6, 7, 1.6], [6, 7, -1.6], [0, 9, 3.14]]) g.stand(x, z, a, 1, (k) => house(k, { w: 4.8, h: 2.6, windows: 2, open: 0.9 }));
    for (const [x, z] of [[-4, -8], [4.4, -11], [-5, -17], [5, -20], [-9, -24], [9, -25]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: 6 + k.r() * 1.6 }));
    town(g, { n: 16, from: -70, to: -24, near: 24, far: 40 });
    town(g, { n: 16, from: 24, to: 70, near: 24, far: 40 });
    meadow(g, 700, 3, 18, { h: 0.22 }, (x, z) => c.near(x, z)[0] > 2 && noise(x * 0.12, z * 0.12) > 0.45);
  });
  s.lamp([0, 1.6, -25.6], { i: 8, r: 9, glow: 1.3, glowI: 0.5 });
  const N = 30;
  const P = 22;
  for (let i = 0; i < N; i++) {
    const k = (0.1 + (i / N) * 0.88) * (c.L.length - 1.001);
    const a = c.L[Math.floor(k)];
    const b = c.L[Math.floor(k) + 1];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const q = i % 2 ? 0.15 : -0.15;
    const x = mix(a[0], b[0], k % 1) - ((b[1] - a[1]) / l) * q;
    const z = mix(a[1], b[1], k % 1) + ((b[0] - a[0]) / l) * q;
    const turn = heading(b[0] - a[0], b[1] - a[1]);
    const at = 0.5 + (i / N) * 15;
    s.mover((g) => { g.col('#f0c878', 0.02).mat(M.EMIT).put([0, 0, 0], 0, [1.6, 0.04, 0.72], (e) => e.ball(0.11, { n: 10 })).put([-0.17, 0, 0], 0, [1, 0.04, 0.8], (e) => e.ball(0.062, { n: 8 })).mat(M.MATTE, 0); }, (t, m) => { const u = smooth(at, at + 0.35, t % P) * smooth(P, P - 1.5, t % P); m.sc(1.05).ry(turn).at(x, s.h(x, z) + 0.014, z).colour(1, 1, 1, u * 0.9).hide(u < 0.01); }, { cast: false });
  }
  s.from = 9;
  s.mark('Each footstep counts', [0.1, 0.55, -3]).mark('The mosque', [0, 5, -26.5]);
}

function swept(s) {
  ground(s, { earth: ['#cdb083', '#b39568'], hills: 7, from: 44, bump: 0.05, tint: (x, z, y, c) => { const d = Math.hypot(x - 0.9, z + 1.2); return blend(c, '#a3845a', 0.45 * smooth(0.35, 0.05, Math.abs(((d * 2.6) % 1) - 0.5)) * smooth(3.6, 2.8, d) * smooth(0.4, 1, d)); }, rings: 110, turn: 180 });
  s.sky({ ...SKY.morning, az: 138, el: 40, ambI: 0.85 }).look(-3, -13).stand(0, 1.62, 1.3).hear('birds', 'wind');
  const z0 = hall(s, { rows: 2, step: 3, gaps: 0.3, mats: false, w: 12 });
  const P = 7;
  const swing = (t) => Math.sin((t / P) * Math.PI * 2);
  s.add((g) => {
    town(g, { n: 14, from: 90, to: 270, near: 13, far: 26 });
    for (const [x, z] of [[5, 6], [-5, 6.6]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: 6.4 }));
    g.stand(-2.3, -2.5, 0, 1, (k) => basket(k, { r: 0.3, h: 0.24 }));
    // what was swept together
    g.stand(2.4, -2.6, 0, 1, (k) => { k.col('#a98c60').put([0, -0.03, 0], 0, [1, 0.35, 0.8], (q) => q.ball(0.34, { n: 12, flat: true })); for (let i = 0; i < 40; i++) k.put([(k.r() - 0.5) * 0.6, 0.06 + k.r() * 0.05, (k.r() - 0.5) * 0.5], k.r() * 6, 1, (q) => q.col(blend('#8f7a3c', '#b9a25a', q.r())).quad([-0.09, 0, 0], [0, 0.012, 0.014], [0.09, 0, 0], [0, 0, -0.014])); });
  });
  // the broom goes on with its work
  s.mover((g) => { g.col('#8a6a40').tube([[0, 0.34, 0], [0, 1.5, 0]], 0.019, 6); const r = g.r; for (let i = 0; i < 46; i++) { const a = r() * 6.28; const d = r(); g.col(blend('#c9ae6a', '#8f7a3c', r())).tube([[Math.cos(a) * 0.03, 0.44, Math.sin(a) * 0.03], [Math.cos(a) * 0.17 * d, 0.02, Math.sin(a) * 0.07 * d]], [0.008, 0.005], 3, { cap: false }); } g.col('#9c3d28').put([0, 0.38, 0], 0, 1, (k) => k.lathe([[0.04, 0], [0.05, 0.03], [0.04, 0.06]], 9)); }, (t, m) => { const a = swing(t); m.rz(a * -0.3).rx(0.34).ry(-a * 0.5).at(0.9 + a * 0.95, 0.0, -2.35 + Math.abs(a) * 0.18); });
  s.drift({ mode: 1, n: 60, pos: [0, 0, 0], box: [0.5, 0.05, 0.3], vel: [0, 0.34, 0], life: 1.8, size: 0.15, shape: 3, col: '#e0c79c', a: 0.32, spread: 0.3, lit: 0.6, move: (t) => [0.9 + swing(t - 0.2) * 0.95, 0.08, -2.3] });
  s.live = true;
  motes(s, { a: 0.9, n: 130, size: 0.013 });
  for (const [x, z] of [[-1.8, -0.9], [0.9, -1.5], [3, -3]]) shaft(s, [x - 0.3, 3.1, z - 1.4], [x + 0.3, 3.1, z - 1.4], 0.08, [-0.5, -0.64, 0.56], { alpha: 0.5 });
  s.reach = 13; s.centre = [0, 0, -3];
  s.mark('Swept by one they missed too late', [0.9, 1.75, -2.5]);
}

function earth(s) {
  // desert, mountain, field and shore meet round one clean patch of ground
  const az = (x, z) => (Math.atan2(x, -z) * 180) / Math.PI;
  const part = (x, z, c) => smooth(56, 38, Math.abs(((az(x, z) - c + 540) % 360) - 180));
  const d2 = (x, z) => Math.hypot(x, z);
  const shore = (x, z) => x - 9 - Math.sin(z * 0.2) * 1.5;
  ground(s, {
    earth: ['#cfae78', '#b4915c'], hills: 0, bump: 0.2,
    shape: (x, z, y) => { const d = d2(x, z); let q = y; q += part(x, z, 32) * smooth(9, 26, d) * (1 + 3.2 * Math.max(0, Math.sin(x * 0.09 + z * 0.13 + 2 * noise(x * 0.03, z * 0.03))) ** 1.4); q += part(x, z, 180) * smooth(24, 120, d) * 50 * Math.pow(fbm(x * 0.016 + 4, z * 0.016), 1.3); q -= clamp(shore(x, z) * 0.14, 0, 5) * smooth(0, 1, shore(x, z)) * part(x, z, 118); return q; },
    green: (x, z) => part(x, z, -50) * smooth(4, 8, d2(x, z)) + 0.5 * part(x, z, 180) * smooth(60, 30, d2(x, z)),
  });
  s.sky({ cover: 0.4, wind: 0.6 }).look(0, -11).stand(0, 1.64, 0.8).hear('wind', 'birds', 'sea');
  s.day(50, [[0, { ...SKY.dawn, az: 78, el: 9 }], [12, { ...SKY.noon, az: 60, el: 62 }], [25, { ...SKY.late, az: -70, el: 28 }], [37, { ...SKY.dusk, az: -84, el: 5 }], [43, { ...moonlit(40, 40, 0.035, 0.9), sunI: 1 }]]);
  sea(s, { y: -0.35, depth: (x, z) => (part(x, z, 118) > 0.3 ? shore(x, z) * 0.13 - 0.3 : -1), wave: 0.1, rip: 0.6, col: '#1f6878', shallow: '#6fb0a2', far: 500 });
  s.add((g) => {
    // the place to pray: clean earth, a few stones before it
    for (let i = 0; i < 26; i++) { const a = (i / 26) * 6.28; const u = Math.max(-1, Math.min(1, Math.cos(a) * 1.35)) * 0.62; const v = Math.max(-1, Math.min(1, Math.sin(a) * 1.35)) * 1.1; g.stand(u, -2.5 + v, 0, 1, (k) => rock(k, { R: 0.07 + k.r() * 0.03, col: '#a8957a' })); }
    for (let i = 0; i < 4; i++) g.stand(-0.24 + i * 0.16, -3.85, 0, 1, (k) => rock(k, { R: 0.13, col: '#8f7f66' }));
    meadow(g, 1500, 4.4, 20, { h: 0.5, n: 4, col: '#7f9a3c', tip: '#dcc468', ear: '#d9b85c' }, (x, z) => part(x, z, -50) > 0.7);
    for (const [x, z] of [[-8, -11], [-17, -6], [-13, -16]]) g.stand(x, z, 0, 1, (k) => tree(k, { h: 5, spread: 2.6 }));
    for (const [x, z] of [[-3.4, 10], [4, 12], [8, 9], [-7, 14]]) g.stand(x, z, 0, 1, (k) => rock(k, { R: 1 + k.r(), col: '#8c7c68' }), 0.3);
    for (const [x, z] of [[5, -14], [-4, -18]]) g.stand(x, z, 0, 1, (k) => thorn(k, { R: 0.5 }));
    for (const [x, z] of [[8, 3], [9, -4]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: 6, lean: 1.4 }));
  });
  s.from = 14;
  s.mark('Let him pray', [0, 0.62, -2.6]).mark('Desert', [15, 4.2, -22]).mark('Shore', [16, 1.3, 7]).mark('Field', [-7, 1.7, -9]).mark('Mountain', [0, 9, 44]);
}

function call(s) {
  ground(s, { earth: ['#cba56c', '#b18a55'], hills: 11, from: 44, bump: 0.6, green: (x, z) => 0.35 * smooth(0.5, 0.7, noise(x * 0.1, z * 0.1)), shape: (x, z, y) => y + 3.0 * smooth(10, 0.5, Math.hypot(x, z + 15)) });
  s.sky({ ...SKY.dawn, az: 30, el: 10, cover: 0.42 }).look(0, 0).stand(0, 1.66, 1).hear('desert', 'sheep');
  const o = [0, 4.6, -15];
  s.add((g) => {
    for (let i = 0; i < 18; i++) { const a = i * 2.4; const d = 1.2 + Math.sqrt(i) * 1.15; g.stand(-4.2 + Math.cos(a) * d, -6 + Math.sin(a) * d * 0.8, a * 1.7, 0.9 + g.r() * 0.15, (k) => sheep(k, { eat: i % 3 !== 0, lie: i % 6 === 5, horns: i % 7 === 0, col: blend('#efe8d8', '#c9ae82', k.r()) })); }
    scatter(g, 80, 3, 32, (x, z, r) => g.stand(x, z, 0, 1, (k) => (r() < 0.45 ? thorn(k, { R: 0.3 + r() * 0.3 }) : rock(k, { R: 0.15 + r() * 0.6, col: '#a48a66' })), 0.04), (x, z) => Math.hypot(x + 4, z + 6) > 4.6);
    for (const [x, z] of [[6.4, -8], [-12, -14], [12, -16], [9, 7]]) g.stand(x, z, 0, 1, (k) => tree(k, { h: 4.2, spread: 3, shape: 'flat', leaf: '#77803f', light: '#b6ab62' }));
    meadow(g, 700, 2, 20, { h: 0.2, n: 5, col: '#8f8a4c', tip: '#d6c684' });
    // where the call goes up from: a stone to stand on, a staff beside it
    g.stand(0, -15, 0, 1, (k) => { k.at(0, 0, 0); rock(k, { R: 0.7, col: '#b09672', flat: 0.5, n: 10 }); k.push().at(0.9, 0, 0.2).rz(-0.06).col('#7d5a36').cyl(0.025, 0.02, 1.5, 6).pop(); });
  });
  // the voice, seen as it travels: rings that widen over the land
  const P = 13;
  for (let i = 0; i < 5; i++)
    s.veil((g) => g.col('#ffe7b8', 0).sheet([0.86, 0.95, 0.985, 1].map((k) => Array.from({ length: 65 }, (_, j) => { const a = (j / 64) * 6.2832; return [Math.cos(a) * k, 0, Math.sin(a) * k]; })), { shade: (v) => [0, 0.45, 1, 0][Math.round(v * 3)] }), { alpha: 0.5, move: (t, m) => { const q = ((t / P + i / 5) % 1); const R = 0.6 + q * 58; m.sc(R, 1, R).at(o[0], o[1] - 1.0 * smooth(0, 0.3, q) + Math.sin(q * 3) * 0.2, o[2]).colour(1, 1, 1, smooth(0, 0.06, q) * (1 - q) ** 1.3); } });
  s.mark('Raise your voice', [0, 5.3, -15]).mark('Everything that hears bears witness', [6.4, 3.4, -8]);
}

function qadrRain(s) {
  ground(s, { earth: ['#8f7552', '#745c3e'], hills: 7, from: 44, bump: 0.04 });
  s.sky({ ...SKY.night, sunI: 0.1, ambI: 0.5, cover: 0.95, cLit: '#3a4562', cShade: '#171e33', stars: 0, wet: 0.9, expo: 1.35, fog: 0.014, zen: '#0c1428', hor: '#28344f' }).look(-3, -14).stand(0, 1.6, 0.8).hear('rain', 'drips');
  const z0 = hall(s, { rows: 3, gaps: 0.3, mats: false, w: 12 });
  s.add((g) => {
    for (const [j, i] of [[-2, 0], [-1, 0], [1, 0], [2, 0], [-2, 1], [-1, 1], [0, 1], [1, 1], [2, 1]]) g.stand(j * 1.02, z0 + 1.35 + i * 2.2, 0, 1, (k) => rug(k, { w: 0.84, l: 1.5, plain: true, a: '#8a7040', b: '#b8a070', fringe: false }));
    town(g, { n: 12, from: 110, to: 250, near: 15, far: 28, lit: '#e8a04a' });
    for (const [x, z] of [[5, 6], [-5, 6.6]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: 6.4 }));
  });
  lit(s, -2.5, 2.1, z0 + 3.4, 3.05, { i: 9, r: 9 });
  lit(s, 2.5, 2.1, z0 + 6.2, 3.05, { i: 8, r: 9 });
  // where he prayed: water and mud
  const spots = [[0, z0 + 1.5, 0.62], [1.6, z0 + 3.9, 0.4], [-1.4, z0 + 4.6, 0.45], [0.5, z0 + 6.2, 0.5]];
  spots.forEach(([x, z, R], n) => {
    pool(s, x, 0.022, z, R, { wob: 0.25, rx: 1.2, deep: 0.8, col: '#3f3222', edge: '#5b4630', foam: 0, rip: 0.14 });
    s.drift({ mode: 1, n: 26, pos: [x, 1.75, z], box: [R * 1.1, 2.6, R * 0.9], vel: [0, -5.5, 0], life: 0.35, size: 0.009, long: 11, shape: 1, col: '#ffe9c4', a: 0.75, wob: 0 });
    for (let i = 0; i < 4; i++) { const a = i * 1.9 + n; s.water((g) => g.col('#e6dcc4', 0.2).sheet([0.8, 1].map((k) => Array.from({ length: 17 }, (_, j) => [Math.cos((j / 16) * 6.2832) * k, 0, Math.sin((j / 16) * 6.2832) * k])), { sway: () => 0.8 }), { rip: 0.03, move: (t, m) => { const u = (t * 0.8 + i * 0.29 + n * 0.17) % 1; m.sc(0.02 + u * 0.2).at(x + Math.cos(a) * R * 0.5, 0.03, z + Math.sin(a) * R * 0.45).colour(1, 1, 1, 1 - u); } }); }
  });
  rain(s, { n: 700, pos: [0, 4.5, 8], box: [22, 9, 14], a: 0.45, splash: 120 });
  s.reach = 14; s.centre = [0, 0, -4];
  s.mark('Water and mud, where he prayed', [0, 0.6, z0 + 1.5]);
}

function friday(s) {
  ground(s, { earth: ['#c8a470', '#ae8856'], hills: 7, from: 44, bump: 0.12 });
  s.sky({ cover: 0.35 }).look(-27, -10).stand(0, 1.62, 0.6).hear('birds');
  s.day(40, [[0, { ...SKY.dawn, az: 70, el: 8 }], [10, { ...SKY.morning, az: 60, el: 28 }], [24, { ...SKY.noon, az: 30, el: 62 }], [34, { ...SKY.noon, az: 20, el: 66 }]]);
  const at = (a, d) => [Math.sin((a * Math.PI) / 180) * d, -Math.cos((a * Math.PI) / 180) * d];
  const five = [[-62, 5.6], [-31, 5.2], [-4, 4.2], [19, 3.3], [38, 2.5]];
  s.add((g) => {
    five.forEach(([a, d], i) => { const [x, z] = at(a, d); g.stand(x, z, 0, 1, (k) => k.col(blend('#c9b28a', '#a98e66', 0.3)).lathe([[[2.1, 1.7, 1.1, 0.62, 0.5][i], 0], [[2.05, 1.65, 1.05, 0.58, 0.46][i], 0.12], [0, 0.13]], 30)); });
    const [x3, z3] = at(...five[3]);
    g.stand(x3, z3, 0, 1, (k) => { for (let i = 0; i < 20; i++) k.put([(k.r() - 0.5) * 0.7, 0.14, (k.r() - 0.5) * 0.6], k.r() * 6, [1.5, 0.8, 0.8], (q) => q.col('#e3c374').ball(0.009, { n: 5 })); });
    const [x4, z4] = at(...five[4]);
    g.stand(x4, z4, 0, 1, (k) => { k.at(0, 0.13, 0); for (let i = 0; i < 46; i++) { const a = k.r() * 6.28; const R = 0.15 + k.r() * 0.07; k.col(blend('#c9ae6a', '#8f7a3c', k.r())).tube([[Math.cos(a) * R, 0.02 + k.r() * 0.07, Math.sin(a) * R], [Math.cos(a + 0.9) * R, 0.03 + k.r() * 0.07, Math.sin(a + 0.9) * R]], 0.006, 3, { cap: false }); } k.col('#f2e6d0', 0.3).put([0, 0.1, 0], 0.4, [1.28, 0.95, 0.95], (q) => q.ball(0.085, { n: 18 })); });
    // the mosque they lead to
    g.stand(7.6, -12, facing(7.6, -12, 1.5, 0), 1, (k) => house(k, { w: 10, h: 3.2, d: 5, roof: 'palm', open: 1.3, windows: 2 }));
    town(g, { n: 18, from: -110, to: 10, near: 15, far: 30 });
    town(g, { n: 14, from: 70, to: 240, near: 13, far: 28 });
    for (const [x, z] of [[2.4, -12], [-5, -12], [11, -5], [-9, 4]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: 6.4 + k.r() }));
  });
  const put = (i, fn, turn, more = (t, m) => m) => { const [x, z] = at(...five[i]); s.mover(fn, (t, m) => more(t, m).ry(facing(x, z) - Math.PI / 2 + turn).at(x, s.h(x, z) + 0.13, z)); };
  put(0, (g) => camel(g, { saddle: '#9c3d28' }), 0.75, (t, m) => m.rz(Math.sin(t * 0.6) * 0.008));
  put(1, (g) => cow(g, {}), 0.7, (t, m) => m.rz(Math.sin(t * 0.8) * 0.01));
  put(2, (g) => sheep(g, { horns: true, s: 1.3, col: '#efe8d8' }), 0.6, (t, m) => m.rz(Math.sin(t) * 0.012));
  put(3, (g) => hen(g, { s: 1.6 }), 0.5, (t, m) => m.rz(-(Math.max(0, Math.sin(t * 2.3)) ** 5) * 0.5));
  ['The first hour: a camel', 'The second: a cow', 'The third: a horned ram', 'The fourth: a hen', 'The fifth: an egg'].forEach((q, i) => { const [x, z] = at(...five[i]); s.mark(q, [x, [2.95, 1.95, 1.5, 1.0, 0.62][i], z]); });
}

function qibla(s) {
  ground(s, { earth: ['#cdb083', '#b39568'], hills: 7, from: 44, bump: 0.05 });
  s.sky({ ...SKY.dawn, az: 76, el: 7, stars: 0.16, cover: 0.34 }).look(0, -16).stand(0, 1.7, 0).hear('birds');
  s.add((g) => {
    // the mosque at Quba: a low wall all round, a roofed side, palms looking over
    fence(g, [-7, -9], [7, -9], { stone: false, h: 2.1, col: '#bd9666' });
    fence(g, [-7, 9], [7, 9], { stone: false, h: 2.1, col: '#bd9666' });
    fence(g, [-7, -9], [-7, 9], { stone: false, h: 2.1, col: '#bd9666' });
    fence(g, [7, -9], [7, -1.2], { stone: false, h: 2.1, col: '#bd9666' });
    fence(g, [7, 1.2], [7, 9], { stone: false, h: 2.1, col: '#bd9666' });
    for (const [x, z] of [[-9, -12], [-3, -13], [5, -12.4], [10, -9], [10, 6], [3, 13], [-4, 12.4], [-10, 9], [-10.6, -2]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: 6.6 + k.r() * 1.6 }));
    town(g, { n: 18, from: -180, to: 180, near: 17, far: 32, palms: 0.8 });
    for (const z of [-7.4, 7.4]) { g.stand(-5.6, z, 0, 1, (k) => { k.col('#6b4a2e').cyl(0.05, 0.04, 1.5, 6); k.put([0, 1.5, 0], 0.3, 1.35, (q) => lantern(q)); }); s.lamp([-5.6, 1.72, z], { i: 5, r: 6, glow: 0.5, glowI: 0.6 }); }
    pebbles(g, 130, 1, 8, '#bda47a', () => true, 0.035);
  });
  const P = 20;
  const turned = (t) => smooth(6, 9.5, t % P) * smooth(P, P - 0.4, t % P);
  // every row turns where it stands
  for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) {
    const x = (j - 2) * 1.35;
    const z = [-5.9, -3.6, 3.4, 5.7][i];
    s.mover((g) => { rug(g, { w: 0.86, l: 1.55, plain: true, a: '#a98a50', b: '#dcc48c', fringe: false }); g.col('#9c3d28').put([0, 0.02, -0.5], 0, 1, (k) => k.tri([-0.2, 0, 0.16], [0.2, 0, 0.16], [0, 0, -0.16])); }, (t, m) => { const o = i * 0.12 + Math.abs(j - 2) * 0.05; m.ry(Math.PI * smooth(0, 1, clamp(turned(t) * 1.3 - o))).at(x, 0.004, z); }, { cast: false });
  }
  s.glow([0, 1.2, 9], { col: '#ffd99a', r: 3, i: 0.3, flick: 0.05 });
  s.from = 3;
  s.mark('Toward Sham', [0, 2.9, -9]).mark('Toward the Kaaba', [0, 2.9, 9]);
}

function eidRoads(s) {
  const a = course([[0, 3], [-0.6, -3], [-3, -8], [-6.4, -14], [-7, -22], [-3, -30], [0, -35]], 70);
  const b = course([[0, 3], [0.6, -3], [3, -8], [6.4, -14], [7, -22], [3, -30], [0, -35]], 70);
  const near = (x, z) => Math.min(a.near(x, z)[0], b.near(x, z)[0]);
  ground(s, { earth: 'earth', hills: 8, from: 50, bump: 0.16, green: (x, z) => 0.85 * smooth(2, 3.4, near(x, z)) * smooth(0.3, 0.5, noise(x * 0.1, z * 0.1) + 0.1), tint: (x, z, y, k) => { const d = near(x, z); return blend(k, '#dbbf8d', smooth(1.9, 1.1, d + (noise(x * 1.4, z * 1.4) - 0.5) * 0.5)); } });
  s.sky({ ...SKY.morning, az: 104, el: 24, cover: 0.42 }).look(0, 0).stand(0, 1.66, 1.4).hear('city', 'birds');
  const flag = (g, p, q, n = 9) => { const L = hang(p, q, 0.5, n); rope(g, L, 0.012); L.slice(0, -1).forEach((v, i) => { const w = L[i + 1]; g.mat(M.CLOTH, 0, i / n).col(['#a5442d', '#e0b64a', '#3f6f78', '#e7d3a4'][i % 4]).tri(v, w, [(v[0] + w[0]) / 2, (v[1] + w[1]) / 2 - 0.42, (v[2] + w[2]) / 2], [0, 0, 0.9]).mat(M.MATTE, 0); }); };
  s.add((g) => {
    for (const [x, z, t] of [[0, -10.5, 0], [0.4, -17, 0], [-9.6, -9, 1.2], [9.6, -9.4, -1.2], [-11, -18, 1.5], [11, -18.5, -1.5], [-5.4, 1, 1.5], [5.6, 1, -1.5]]) g.stand(x, z, t, 1, (k) => house(k, { w: 4.6, h: 2.6 + k.r() * 0.7, windows: 2, open: k.r() < 0.5 ? 0.9 : 0 }));
    for (const [x, z] of [[-3.4, -12.6], [3.6, -12.2], [-10, -4.6], [10, -4.8], [0, -24]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: 6 + k.r() * 1.6 }));
    // the open prayer ground where the two meet
    for (let i = 0; i < 3; i++) for (let j = -3; j <= 3; j++) g.stand(j * 1.2, -36 - i * 2, 0, 1, (k) => rug(k, { w: 0.95, l: 1.7, plain: true, fringe: false, a: '#a98a50', b: '#dcc48c' }));
    flag(g, [-3.4, 3.1, 0.2], [-0.3, 2.9, -8.4]);
    flag(g, [3.4, 3.1, 0.2], [0.3, 2.9, -8.4]);
    flag(g, [-9.4, 3.1, -12], [-1.8, 3, -15], 11);
    flag(g, [9.4, 3.1, -12], [1.8, 3, -15], 11);
    meadow(g, 900, 3, 20, { h: 0.22 }, (x, z) => near(x, z) > 2.2);
    scatter(g, 90, 3, 14, (x, z, r) => g.stand(x, z, 0, 1, (k) => flower(k, { col: r.pick(['#ffffff', '#f0d35a', '#c9574a']) })), (x, z) => near(x, z) > 2.2);
    town(g, { n: 16, from: 60, to: 300, near: 13, far: 28 });
  });
  s.mover((g) => flock(g, { n: 9, spread: 5, col: '#efe9dc' }), circling(15, 9, 0.2), { gait: 12, flap: 0.18, cast: false });
  motes(s);
  s.mark('Going by one road', [-3.4, 1.5, -8]).mark('Coming back by another', [3.4, 2.3, -8]);
}

export default { mudBrick, trunk, footsteps, swept, earth, call, qadrRain, friday, qibla, eidRoads };
