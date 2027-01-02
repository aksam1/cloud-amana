// Likenesses, lines in the sand, and the signs still to come.
import { M, blend, clamp, cloudHeap, course, facing, fbm, grow, ground, lit, mix, moonlit, motes, noise, pool, rain, road, SKY, smooth, stream } from './kit.js';
import { arch, awning, basket, bird, block, bowl, bush, camel, camelFar, circling, coins, crag, door, fence, flock, flower, grass, hang, heading, house, jar, lantern, longRidge, meadow, palm, pebbles, pillar, rock, rope, rug, sack, sandals, scatter, sheep, snake, tent, thorn, town, tree, wall } from '../props.js';

function brick(s) {
  ground(s, { earth: ['#cdb083', '#b39568'], hills: 7, from: 46, bump: 0.1, green: (x, z) => 0.9 * smooth(2.0, 3, Math.abs(x)) * smooth(-7.4, -6.6, z) * smooth(2, 0, z) });
  s.sky({ ...SKY.morning, az: 148, el: 36, cover: 0.34 }).look(3, 5).stand(0, 1.66, 1.4).hear('birds', 'water');
  const gap = [2.05, 1.62, -8.28];
  s.add((g) => {
    g.ground = null;
    const r = g.r;
    const Z = -8.75;
    const tones = ['#d9b27a', '#cfa468', '#e2c08c', '#c99a5e'];
    const open = [[-3.9, 0.9, 2.5], [0, 1.25, 3.3], [3.9, 0.9, 2.5]];
    const top = [[-3.9, 0.55, 5.9, 4.15], [-1.95, 0.55, 5.9, 4.15], [0, 0.7, 6.1, 4.1], [1.95, 0.55, 5.9, 4.15], [3.9, 0.55, 5.9, 4.15]];
    const inArch = (x, y) => open.some(([c, w, h]) => Math.abs(x - c) < w && y < h - w + Math.sqrt(Math.max(0, w * w - (x - c) ** 2)) * 1.25) || top.some(([c, w, h, b]) => y > b && Math.abs(x - c) < w && y < h - w + Math.sqrt(Math.max(0, w * w - (x - c) ** 2)) * 1.2);
    // brick by brick, in even courses, and one place left open
    const bw = 0.5;
    const bh = 0.235;
    for (let y = 0; y < 30; y++)
      for (let i = -12; i <= 12; i++) {
        const x = i * bw + (y % 2 ? bw / 2 : 0);
        const Y = y * bh;
        if (Math.abs(x) > 5.95 || inArch(x, Y + bh / 2)) continue;
        if (Math.abs(x - gap[0]) < 0.2 && Math.abs(Y + bh / 2 - gap[1]) < 0.11) { gap[0] = x; gap[1] = Y + bh / 2; continue; }
        const band = y === 15 || y === 16 || y > 27;
        g.put([x, Y, Z], 0, 1, (k) => k.col(band ? r.pick(['#3f7f8a', '#4f95a0', '#35707c']) : r.pick(tones), band ? 0.5 : 0).box(bw - 0.014, bh - 0.012, 0.62, { soft: 0.008 }));
      }
    g.col('#8f7350').put([0, 0, Z - 0.28], 0, 1, (k) => { for (let y = 0; y < 30; y++) for (let x = -6; x < 6; x += 0.5) if (!inArch(x + 0.25, y * bh + 0.1)) k.put([x + 0.25, y * bh, 0], 0, 1, (q) => q.box(0.5, bh, 0.1)); });
    // carved rims to the arches, a parapet of points
    for (const [c, w, h, b = 0] of [...open, ...top]) { const pts = Array.from({ length: 19 }, (_, i) => { const a = Math.PI * (1 - i / 18); return [c + Math.cos(a) * w, h - w + Math.sin(a) * w * (b ? 1.2 : 1.25), Z + 0.36]; }); g.col('#efe0bd', 0.15).tube([[c - w, b, Z + 0.36], ...pts, [c + w, b, Z + 0.36]], 0.07, 6); }
    for (let x = -5.9; x <= 5.95; x += 0.59) g.col('#efe0bd').put([x, 7.05, Z], 0, 1, (k) => k.box(0.34, 0.55, 0.4, { taper: 0.35 }));
    for (const x of [-5.95, 5.95]) g.put([x, 0, Z + 0.1], 0, 1, (k) => { k.col('#e2c08c').box(0.8, 7.5, 0.9); k.col('#3f7f8a', 0.5).put([0, 7.5, 0], 0, 1, (q) => q.lathe([[0.42, 0], [0.5, 0.25], [0.4, 0.6], [0.14, 0.95], [0, 1.2]], 14)); });
    for (const q of [-1, 1]) g.put([q * 0.64, 0, Z + 0.06], q * 1.2, 1, (k) => door(k, { w: 1.2, h: 2.6 }));
    g.col('#2a1d14').put([0, 0, Z - 1.6], 0, 1, (k) => k.box(12, 7, 0.1));
    for (const [c, w, h] of open) if (c) { g.put([c, 0, Z - 0.9], 0, 1, (k) => { k.col('#5b3f26').box(1.9, 2.6, 0.06); }); }
  }, { ground: false });
  s.add((g) => {
    for (const x of [-1.5, 1.5]) for (let z = -1; z > -7; z -= 1.5) g.stand(x, z, 0, 1, (k) => { jar(k, { h: 0.5, r: 0.22, handles: false }); k.put([0, 0.5, 0], 0, 1, (q) => bush(q, { R: 0.3, leaf: '#4f7f34', light: '#a3c35a' })); });
    for (const [x, z] of [[-4.6, -5.4], [4.8, -5.4], [-6.4, -2], [6.6, -2.2]]) g.stand(x, z, 0, 1, (k) => tree(k, { h: 3.4, spread: 1.6, fruit: '#d8702a' }));
    for (const [x, z] of [[-8.6, -8], [8.8, -8], [-8, 3], [8, 3]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: 8 }));
    scatter(g, 200, 2, 10, (x, z, r) => g.stand(x, z, 0, 1, (k) => flower(k, { col: r.pick(['#ffffff', '#e6a7b8', '#f0d35a', '#c9574a']) })), (x, z) => Math.abs(x) > 2.3 && z > -7.2 && z < 0);
    meadow(g, 1100, 2, 11, { h: 0.18 }, (x, z) => Math.abs(x) > 2.1 && z > -7.4 && z < 1);
    town(g, { n: 12, from: 110, to: 250, near: 15, far: 28 });
  });
  s.glow([gap[0], gap[1], gap[2] - 0.05], { col: '#ffe2a4', r: 0.6, i: 0.55, flick: 0.2 });
  s.drift({ mode: 2, n: 22, pos: gap, box: [0.5, 0.3, 0.2], size: 0.012, col: '#fff0c4', a: 1, add: true, bright: 1.8, wob: 0.06 });
  s.reach = 20; s.centre = [0, 0, -5];
  s.mark('The place of one brick', [gap[0], gap[1] + 0.34, gap[2]]);
}

function building(s) {
  ground(s, { earth: ['#c8a470', '#ae8856'], hills: 7, from: 46, bump: 0.12 });
  s.sky({ ...SKY.late, az: 134, el: 32 }).look(0, 3).stand(0, 1.62, 1.6).hear('birds', 'wind');
  const P = 24;
  const gone = (t) => smooth(P - 0.2, P - 1.6, t % P);
  // the stones of a wall and an arch, each held by those beside it
  const stones = [];
  const W = 0.78;
  const H = 0.42;
  for (let y = 0; y < 5; y++) for (let i = 0; i < 3; i++) for (const q of [-1, 1]) stones.push({ x: q * (1.35 + i * W + (y % 2) * 0.2 + W / 2 - 0.1), y: y * H, w: W - 0.02, h: H - 0.015, a: 0, o: y * 1.1 + i * 0.3 });
  for (let i = 0; i < 9; i++) { const a = Math.PI * (1 - (i + 0.5) / 9); stones.push({ x: Math.cos(a) * 1.45, y: 5 * H + Math.sin(a) * 1.45, w: 0.5, h: 0.62, a: a - Math.PI / 2, o: 6.2 + Math.min(i, 8 - i) * 1.25, arch: true, key: i === 4 }); }
  stones.forEach((b, n) => s.mover((g) => {
    const c = b.key ? '#e9cf94' : blend('#cfa468', '#b58a55', g.r());
    if (b.arch) { const t = 0.13; g.col(c); const f = [[-0.25 + t * 0.42, -0.31], [0.25 - t * 0.42, -0.31], [0.25 + 0.06, 0.31], [-0.25 - 0.06, 0.31]]; for (const z of [0.34, -0.34]) g.quad([...f[0], z], [...f[1], z], [...f[2], z], [...f[3], z]); for (let i = 0; i < 4; i++) { const p = f[i]; const q = f[(i + 1) % 4]; g.quad([...p, 0.34], [...q, 0.34], [...q, -0.34], [...p, -0.34]); } } else g.col(c).box(b.w, b.h, 0.68, { soft: 0.02 });
  }, (t, m) => { const k = smooth(0.6 + b.o, 2.0 + b.o, t % P) * gone(t); const e = 1 - k; const side = Math.sign(b.x) || 1; m.rz(b.a + e * side * 0.7).at(b.x + e * side * 2.4, b.y + Math.sin(k * Math.PI) * 0.5 + e * (b.arch ? 1.4 : 0), -4.6 + e * 0.9).sc(1).colour(1, 1, 1, 1).hide(k < 0.004); }));
  s.add((g) => {
    g.stand(0, -4.6, 0, 1, (k) => k.col('#a08a68').put([0, -0.05, 0], 0, 1, (q) => q.box(8, 0.1, 1.4)));
    for (const [x, z, n] of [[-3.6, -1.6, 9], [3.4, -1.9, 7]]) g.stand(x, z, 0.3, 1, (k) => { for (let i = 0; i < n; i++) k.put([(i % 3) * 0.8, Math.floor(i / 3) * 0.42, 0], 0, 1, (q) => q.col(blend('#cfa468', '#b58a55', q.r())).box(0.76, 0.4, 0.66, { soft: 0.02 })); });
    for (const q of [-1, 1]) for (let y = 0; y < 5; y++) for (let i = 0; i < 4; i++) g.stand(q * (3.9 + i * 0.8 + (y % 2) * 0.2), -4.6, 0, 1, (k) => k.at(0, y * 0.42, 0).col(blend('#cfa468', '#b58a55', k.r())).box(0.78, 0.41, 0.68, { soft: 0.02 }));
    for (const [x, z] of [[-6, -9], [6.4, -9.6], [0.4, -13], [8, 3], [-8, 3]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: 6.8 }));
    town(g, { n: 24, from: -180, to: 180, near: 17, far: 32 });
    pebbles(g, 120, 1, 8, '#b09468');
  });
  s.drift({ mode: 1, n: 24, pos: [0, 3.5, -4.3], box: [1.2, 0.2, 0.5], vel: [0, -0.4, 0.1], life: 2, size: 0.12, shape: 3, col: '#e0c79c', a: 0.4, fade: (t) => smooth(12.4, 13, t % P) * smooth(16, 14, t % P) });
  s.live = true;
  s.from = 9;
  s.mark('Parts that hold one another firm', [0, 4.25, -4.6]);
}

function sandLines(s) {
  ground(s, { earth: ['#dfbd84', '#c9a468'], hills: 9, from: 44, bump: 0.25, flat: 8 });
  s.sky({ ...SKY.late, az: -64, el: 20 }).look(0, -31).stand(0, 3.5, 2.6).hear('wind');
  const P = 26;
  const end = (t) => smooth(P - 0.2, P - 1.6, t % P);
  // a line pressed into the sand from a to b, drawn between two moments
  const line = (a, b, t0, t1, w = 0.11) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const ry = Math.atan2(-(b[1] - a[1]), b[0] - a[0]);
    s.mover((g) => {
      const n = Math.max(3, Math.round(L / 0.16));
      const rows = [-1.9, -1.1, -0.5, 0, 0.5, 1.1, 1.9].map((q, i) => Array.from({ length: n + 1 }, (_, j) => [j / n, [0.004, 0.055, 0.02, 0.006, 0.02, 0.055, 0.004][i] + noise(j * 0.9, i) * 0.014, q * w * 0.62 + (noise(j * 0.7, 3) - 0.5) * 0.03]));
      g.sheet(rows, { colour: (v) => (v > 0.3 && v < 0.7 ? '#80603a' : '#d0ac70'), shade: (v) => (v > 0.3 && v < 0.7 ? 0.75 : 1) });
    }, (t, m) => { const k = smooth(t0, t1, t % P) * end(t); m.sc(Math.max(0.001, L * k), 1, 1).ry(ry).at(a[0], 0.0, a[1]).hide(k < 0.01); });
  };
  const S = [[-1.45, -4.1], [1.45, -4.1], [1.45, -1.2], [-1.45, -1.2]];
  line(S[3], S[0], 0.6, 1.8); line(S[0], S[1], 1.8, 3); line(S[1], S[2], 3, 4.2); line(S[2], S[3], 4.2, 5.4);
  line([0, -1.75], [0, -6.4], 6.2, 9.4, 0.14);
  for (let i = 0; i < 7; i++) { const z = -1.95 - i * 0.3; line([1.3, z + 0.1], [0.12, z], 10.2 + i * 0.55, 11 + i * 0.55, 0.07); }
  s.add((g) => {
    scatter(g, 24, 9, 30, (x, z, r) => g.stand(x, z, 0, 1, (k) => (r() < 0.5 ? thorn(k, { R: 0.4 }) : rock(k, { R: 0.2 + r() * 0.5 }))));
    for (const [x, z] of [[-9, -16], [10, -17], [-11, 7]]) g.stand(x, z, 0, 1, (k) => tree(k, { h: 4.4, spread: 3, shape: 'flat', leaf: '#77803f', light: '#b6ab62' }));
    g.stand(2.3, -2.2, 0.5, 1, (k) => k.push().rz(-1.45).at(0, 0, 0).col('#8a6340').cyl(0.018, 0.012, 1.1, 6).pop());
    town(g, { n: 10, from: -30, to: 30, near: 46, far: 60 });
  });
  s.from = 14;
  s.reach = 14;
  // each line is named once it is drawn
  const once = (from, at) => (t) => (t % P > from && t % P < P - 1.6 ? at : null);
  s.mark('The human being', once(9, [-0.1, 0.12, -2.9])).mark('His term, closing him in', once(5, [-1.0, 0.1, -4.25])).mark('His hope', once(9.4, [0.05, 0.12, -6.3])).mark('What befalls him', once(13.6, [1.15, 0.1, -1.75]));
}

function twoValleys(s) {
  const A = course([[-2.5, -2], [-5, -8], [-9, -16], [-12, -26], [-20, -44]]);
  const B = course([[2.5, -2], [5, -8], [9, -16], [12, -26], [20, -44]]);
  const C = course([[0, -42], [0.5, -52], [-2, -66], [0, -90]]);
  const wd = (t) => 1.5 + t * 3.4;
  const dip = (c, x, z, dz = 0) => { const [d, t] = c.near(x, z); return smooth(wd(t) + 2.2, wd(t) - 0.6, d) * smooth(-0.02, 0.05, t + dz); };
  ground(s, { earth: ['#b98f60', '#9a7348'], hills: 17, from: 15, ridged: true, rough: 0.03, seed: 19, bump: 0.5, rock: '#8f6a48', shape: (x, z, y) => { const k = Math.max(dip(A, x, z), dip(B, x, z), dip(C, x, z)); return mix(y + 1.1 * smooth(1, 5, Math.hypot(x, z)), -0.55, k); } });
  s.sky({ ...SKY.late, az: -128, el: 30, fog: 0.005 }).look(-22, -7).stand(0, 2.5, 1.2).hear('wind');
  // wealth lying along each like water
  for (const c of [A, B])
    s.add((g) => {
      g.ground = null;
      const rows = c.L.filter((_, i) => i % 2 === 0).map(([x, z], i, all) => { const t = (i * 2) / (c.L.length - 1); const n = all[Math.min(all.length - 1, i + 1)]; const p = all[Math.max(0, i - 1)]; const l = Math.hypot(n[0] - p[0], n[1] - p[1]) || 1; const nx = -(n[1] - p[1]) / l; const nz = (n[0] - p[0]) / l; return Array.from({ length: 23 }, (_, j) => { const u = (j / 22) * 2 - 1; const q = u * (wd(t) + 0.9); return [x + nx * q, -0.42 + (1 - u * u) * 0.45 + noise(x * 2 + q * 2, z * 2) * 0.16, z + nz * q]; }); });
      g.col('#d9a531', 0.7).mat(M.METAL).rough(0.1).sheet(rows, { colour: (v, u, p) => blend('#b47f1c', '#f2c95a', noise(p[0] * 11, p[2] * 11)) });
      for (let i = 0; i < 520; i++) { const t = (g.r() ** 1.9) * 0.62; const [x, z] = c.L[Math.floor(t * (c.L.length - 1))]; const u = (g.r() - 0.5) * 1.7; const q = u * wd(t); const y = -0.3 + (1 - u * u) * 0.45 + g.r() * 0.12; g.put([x + q, y, z + (g.r() - 0.5) * 1.4], g.r() * 6, 1 + t * 2, (k) => k.push().rx((k.r() - 0.5) * 1.3).rz((k.r() - 0.5) * 1.3).col(blend('#e7b640', '#f6d780', k.r()), 0.7).mat(M.METAL).lathe([[0.055, 0], [0.058, 0.005], [0.055, 0.01], [0, 0.011]], 9).pop()); }
      for (let i = 0; i < 7; i++) { const [x, z] = c.L[3 + i * 3]; g.put([x + (g.r() - 0.5) * 1.6, -0.1, z], g.r() * 6, 1, (k) => (i % 2 ? jar(k, { h: 0.6, col: '#a4562f' }) : k.col('#7a4a28').box(0.7, 0.42, 0.45, { soft: 0.02 }))); }
    });
  s.add((g) => {
    scatter(g, 90, 2, 30, (x, z, r) => g.stand(x, z, 0, 1, (k) => rock(k, { R: 0.15 + r() * 0.7, col: '#94704c' }), 0.06), (x, z) => dip(A, x, z) < 0.05 && dip(B, x, z) < 0.05);
    scatter(g, 20, 3, 22, (x, z) => g.stand(x, z, 0, 1, (k) => thorn(k, { R: 0.4 })), (x, z) => dip(A, x, z) < 0.05 && dip(B, x, z) < 0.05);
  });
  s.drift({ mode: 2, n: 150, pos: [-6, 0.2, -10], box: [9, 0.6, 18], size: 0.03, col: '#ffe9a4', a: 1, add: true, bright: 2, wob: 0.02 });
  s.drift({ mode: 2, n: 150, pos: [6, 0.2, -10], box: [9, 0.6, 18], size: 0.03, col: '#ffe9a4', a: 1, add: true, bright: 2, wob: 0.02 });
  s.drift({ mode: 0, n: 130, box: [26, 3, 26], vel: [1.2, 0.04, 0.4], size: 0.03, col: '#d8b88a', a: 0.4, wob: 0.4 });
  s.drift({ mode: 0, n: 22, box: [40, 3, 40], vel: [1.6, 0, 0.5], size: 2, shape: 3, col: '#c9a87c', a: 0.16, wob: 0.5, lit: 0.6 });
  s.mark('One valley', [-6.5, 1.4, -12]).mark('A second', [6.5, 1.4, -12]).mark('And he would want a third', [0, 4.5, -44]);
}

function hole(s) {
  const at = [0.1, -2.35];
  ground(s, { earth: ['#b99262', '#9a7549'], hills: 13, from: 34, bump: 0.3, flat: 4, ridged: true, rough: 0.015, seed: 31, shape: (x, z, y) => { return y + 0.34 * smooth(1.5, 0.3, Math.hypot(x - at[0], (z - at[1] + 0.45) * 0.8)); }, rings: 100 });
  s.sky({ ...SKY.late, az: 62, el: 26 }).look(0, -28).stand(0, 1.45, 0.1).hear('desert', 'wind');
  s.add((g) => {
    g.stand(at[0], at[1], 0, 1, (k) => k.col('#120b06').put([0, 0.035, 0.02], 0, [1.1, 0.12, 0.95], (q) => q.ball(0.25, { n: 18 })));
    for (let i = 0; i < 13; i++) { const a = (i / 13) * 6.283 + 0.2; const d = 0.3 + g.r() * 0.07; g.stand(at[0] + Math.cos(a) * d, at[1] + Math.sin(a) * d, 0, 1, (k) => rock(k, { R: 0.07 + k.r() * 0.07, col: '#94785a' }), 0.02); }
    for (const [x, z, R] of [[-1.3, -3.3, 0.55], [1.5, -3.6, 0.7], [2.2, -2.0, 0.35], [-2.1, -1.9, 0.3], [0.3, -4.4, 0.6]]) g.stand(x, z, 0, 1, (k) => rock(k, { R, col: '#a08462', n: 10 }), 0.08);
    for (const [x, z] of [[-0.85, -2.9], [1.15, -2.7], [-3.5, -4]]) g.stand(x, z, 0, 1, (k) => thorn(k, { R: 0.34 }));
    pebbles(g, 260, 0.6, 7, '#a98a62', (x, z) => Math.hypot(x - at[0], z - at[1]) > 0.5);
    meadow(g, 260, 0.9, 9, { h: 0.2, n: 5, col: '#9a8a4c', tip: '#d8c080' }, (x, z) => Math.hypot(x - at[0], z - at[1]) > 0.7);
    scatter(g, 20, 6, 22, (x, z, r) => g.stand(x, z, 0, 1, (k) => (r() < 0.5 ? thorn(k, { R: 0.5 }) : rock(k, { R: 0.5 }))));
    // steps that came this way once, and then went round
    for (let i = 0; i < 9; i++) { const k = i / 9; const x = mix(-0.9, -1.75, Math.sin(k * 2.4)) + (i % 2 ? 0.11 : -0.11); const z = mix(0.4, -4.6, k); g.stand(x, z, 1.5, 1, (q) => q.col('#8a6a42').put([0, 0.003, 0], 0, [1.5, 0.05, 0.62], (e) => e.ball(0.1, { n: 9 }))); }
  });
  // what lives in it puts out its head
  const P = 11;
  const up = (t) => { const q = t % P; return smooth(1.2, 2.2, q) * smooth(5.6, 4.9, q) + 0.45 * smooth(7, 7.6, q) * smooth(9.4, 8.8, q); };
  s.mover((g) => { g.col('#8f7444', 0.45).tube([[0, -0.5, 0], [0.01, -0.2, 0.01], [0, 0.04, 0], [0, 0.17, 0.05], [0, 0.2, 0.13]], [0.034, 0.036, 0.034, 0.032, 0.036], 9); g.put([0, 0.2, 0.17], 0, [0.95, 0.6, 1.5], (k) => k.ball(0.042, { n: 11 })); for (let i = 0; i < 6; i++) g.col('#5b4327', 0.45).tube([[0, -0.16 + i * 0.055, 0.005], [0, -0.14 + i * 0.055, 0.006]], 0.037, 9); g.col('#b3271e').tube([[0, 0.195, 0.225], [0.008, 0.19, 0.27]], 0.0022, 3).tube([[0, 0.195, 0.225], [-0.008, 0.19, 0.27]], 0.0022, 3); }, (t, m) => m.ry(Math.sin(t * 0.9) * 0.5).at(at[0], s.h(...at) + 0.04 + up(t) * 0.2 - (1 - Math.min(1, up(t))) * 0.3, at[1]));
  s.live = true;
  s.reach = 9; s.centre = [0, 0, -2];
  s.from = 2;
  s.mark('The same hole', [at[0], 0.72, at[1]]).mark('Not twice', [-1.7, 0.22, -2.6]);
}

function threeFollow(s) {
  const c = course([[0.5, -3.1], [1.2, -5.4], [2.6, -9], [1.4, -14], [3.6, -21], [2.6, -30]], 80);
  ground(s, { earth: ['#a98d63', '#8f744e'], hills: 9, from: 46, bump: 0.25, green: (x, z) => 0.5 * noise(x * 0.14, z * 0.14), tint: road(c, 0.9, '#c9ad7d') });
  s.sky({ ...SKY.dusk, az: 24, el: 6, cover: 0.5, sunI: 1.7 }).look(2, -11).stand(0, 1.64, 1).hear('wind', 'crickets');
  const grave = (k, fresh = false) => { k.col(fresh ? '#a5825a' : '#a98e66').put([0, -0.15, 0], 0, [1.05, 0.52, 2.1], (q) => q.ball(0.5, { n: 14, bump: (a, b, d) => noise(a * 4, d * 4) * 0.12 })); k.put([0, 0, -1.05], 0, 1, (q) => q.col('#8f8370').box(0.3, 0.44, 0.12, { soft: 0.07, taper: 0.85 })); };
  s.add((g) => {
    g.stand(-0.55, -2.9, 0.5, 1.05, (k) => grave(k.rough(0.06), true));
    for (let i = 0; i < 18; i++) { const x = -7.4 + (i % 6) * 1.9 + (g.r() - 0.5) * 0.4; const z = -4.4 - Math.floor(i / 6) * 3 + (g.r() - 0.5) * 0.4; if (c.near(x, z)[0] < 1.5 || Math.hypot(x + 0.55, z + 2.9) < 1.9) continue; g.stand(x, z, 0.5, 1, (k) => grave(k)); }
    meadow(g, 800, 1.8, 18, { h: 0.2 }, (x, z) => c.near(x, z)[0] > 1.1);
    for (const [x, z] of [[-6, -13], [7, -9], [-8, 3]]) g.stand(x, z, 0, 1, (k) => tree(k, { h: 4.6, spread: 2.5, shape: 'olive', leaf: '#6f8050', light: '#aab47e' }));
    town(g, { n: 22, from: -24, to: 34, near: 33, far: 46, lit: '#ffb04f' });
    town(g, { n: 10, from: 120, to: 240, near: 20, far: 32, lit: '#ffb04f' });
    pebbles(g, 90, 1, 8, '#a1906f');
  });
  // his family and his wealth go back to the town
  const walk = (o, b, step, gait) => s.mover(b, (t, m) => { const q = clamp(((t % 32) - 2 - o) / 26); const k = q * (c.L.length - 1.001); const a = c.L[Math.floor(k)]; const d = c.L[Math.floor(k) + 1]; const x = mix(a[0], d[0], k % 1); const z = mix(a[1], d[1], k % 1); m.sc(smooth(0, 0.5, t % 32) * smooth(1, 0.97, q)).ry(heading(d[0] - a[0], d[1] - a[1])).at(x, s.h(x, z), z); }, { gait, step });
  walk(4, (g) => { camel(g, { walk: true, saddle: '#9c3d28' }); for (const q of [-1, 1]) g.put([-0.2, 1.05, q * 0.54], 0, 1, (k) => { k.col('#7a4a28').box(0.75, 0.48, 0.3, { soft: 0.02 }); k.put([0, 0.48, 0], 0, 1, (e) => coins(e, 20, 0.16, 0.6)); }); }, 0.24, 4.6);
  walk(0, (g) => { for (const [x, z, h] of [[0, 0.4, 1.2], [0.5, -0.35, 1.05], [-0.5, -0.1, 1.3]]) g.put([x, h, z], 0, 1.1, (k) => lantern(k)); }, 0, 1);
  const lamp = (t) => { const q = clamp(((t % 32) - 2) / 26); const k = q * (c.L.length - 1.001); const a = c.L[Math.floor(k)]; return [a[0], s.h(...a) + 1.35, a[1]]; };
  s.lamp([0, 1, 0], { col: '#ffb45a', i: 4, r: 5, glow: 0.7, glowI: 0.5, move: lamp });
  // his deeds stay
  s.lamp([-0.45, 1.5, -2.1], { col: '#ffe6b0', i: 7, r: 5.5, glow: 0.85, glowI: 0.7, flick: 0.06 });
  s.drift({ mode: 1, n: 34, pos: [-0.55, 0.35, -2.9], box: [0.9, 0.1, 1.5], vel: [0, 0.22, 0], life: 4, size: 0.016, col: '#fff0c4', a: 0.9, add: true, bright: 1.5, wob: 0.2 });
  s.from = 9;
  s.mark('One stays: his deeds', [-0.45, 1.95, -2.1]).mark('Two go back', (t) => { const p = lamp((t % 32) - 2 > 0 ? t : 2); return [p[0], p[1] + 1.1, p[2]]; });
}

function tower(s) {
  const H = 9;
  ground(s, { earth: ['#b18d5d', '#957246'], hills: 14, from: 60, bump: 0.3, ridged: true, rough: 0.012, seed: 23, green: (x, z) => 0.6 * smooth(0.45, 0.65, noise(x * 0.06, z * 0.06)), shape: (x, z, y) => y - H });
  s.sky({ ...SKY.grey, az: -40, el: 40, sunI: 1.3, ambI: 1.05, cover: 0.86, cShade: '#5f6a78', fog: 0.0062, wet: 0.35 }).look(-4, -17).stand(0, 1.66, -0.5).hear('rain', 'wind');
  s.add((g) => {
    g.ground = null;
    // the top of the tower, stone by stone
    g.col('#9a8a72').put([0, -0.25, 0], 0, 1, (k) => k.cyl(2.35, 2.35, 0.25, 20));
    for (let i = 0; i < 26; i++) { const a = (i / 26) * 6.283; for (let y = 0; y < (i % 2 ? 2 : 1); y++) g.put([Math.cos(a) * 2.15, y * 0.3, Math.sin(a) * 2.15], -a + Math.PI / 2, 1, (k) => k.col(blend('#a59578', '#7d6e58', k.r())).box(0.54, 0.29, 0.42, { soft: 0.03 })); }
    for (let y = 0; y < 30; y++) for (let i = 0; i < 24; i++) { const a = ((i + (y % 2) * 0.5) / 24) * 6.283; g.put([Math.cos(a) * (2.25 + y * 0.008), -0.55 - y * 0.3, Math.sin(a) * (2.25 + y * 0.008)], -a + Math.PI / 2, 1, (k) => k.col(blend('#a59578', '#7d6e58', k.r())).box(0.62, 0.3, 0.3)); }
  }, { ground: false });
  const spots = [[-5, -16, 3.4], [7, -21, 4], [-14, -26, 4.4], [1, -32, 4], [16, -12, 3.6], [-17, -8, 3.6], [-9, 13, 4], [10, 17, 4.2], [24, -30, 5], [-26, 4, 4.4], [25, 5, 4.4], [0, 27, 4.4]];
  s.add((g) => {
    // the houses of Madinah, and the palms between
    for (let i = 0; i < 120; i++) { const a = g.r() * 6.283; const d = 9 + Math.sqrt(g.r()) * 36; const x = Math.cos(a) * d; const z = Math.sin(a) * d; g.stand(x, z, Math.round(g.r() * 4) * 0.4, 1, (k) => block(k, { w: 3 + k.r() * 2.6, h: 2.2 + k.r() * 1.8, d: 3 + k.r() * 2 }), 0.2); }
    for (let i = 0; i < 70; i++) { const a = g.r() * 6.283; const d = 9 + Math.sqrt(g.r()) * 40; g.stand(Math.cos(a) * d, Math.sin(a) * d, 0, 1, (k) => palm(k, { h: 5 + k.r() * 2.5, far: true, fronds: 11 })); }
  });
  for (const [x, z, R] of spots) {
    s.drift({ mode: 0, n: 150, pos: [x, 4 - H + 6, z], box: [R * 2, 20, R * 2], vel: [0.4, -15, 0.2], size: 0.03, long: 26, shape: 1, a: 0.6, col: '#dfe7ef', wob: 0 });
    s.veil((g) => g.col('#8fa0b4', 1).sheet([0, 0.25, 0.7, 1].map((v) => Array.from({ length: 19 }, (_, j) => { const a = (j / 18) * 6.283; return [x + Math.cos(a) * R * mix(1.2, 0.95, v), mix(13, -H + 0.2, v), z + Math.sin(a) * R * mix(1.2, 0.95, v)]; })), { shade: (v) => [0, 0.55, 0.5, 0.1][Math.round(v * 3)] }), { alpha: 0.11 });
  }
  s.reach = 46;
  s.mark('Among your houses', [-5, -2.4, -16]).mark('Like the places where rain falls', [7, 1.5, -21]);
}

function busra(s) {
  ground(s, { earth: ['#7d6a54', '#645342'], hills: 9, from: 60, bump: 0.45 });
  s.sky({ ...SKY.night, az: 3, el: 9, sun: '#ff8a42', tint: '#ff6a24', sunI: 1.3, glow: 1.0, ambI: 0.62, zen: '#0a1230', hor: '#8a3c22', anti: '#151d3a', skyPow: 0.3, cover: 0.5, cLit: '#9a4a30', cShade: '#1a1624', stars: 0.7, expo: 1.2, fog: 0.005, disc: 0 }).look(-3, 1).stand(0, 1.7, 1).hear('wind', 'desert');
  const herd = [[-2.3, -5.0, 0.45, 0], [2.2, -6.2, 2.75, 0], [5.6, -9, 2.5, 0], [-5.4, -8.2, 0.9, 1], [0.3, -12, 0.5, 0], [-9, -5, 1.2, 0], [8.6, -4, 2.4, 1], [6, 3.5, 1, 0], [-6, 4, 2.2, 1]];
  s.add((g) => {
    herd.forEach(([x, z, a, lie], i) => g.stand(x, z, a, 1, (k) => camel(k, { col: ['#c19a66', '#d4b07c', '#ad8452'][i % 3], lie: !!lie, neck: 0.12, look: (i % 2 ? 1 : -1) * 0.3 })));
    // the old city, its columns and its arches
    for (let i = 0; i < 7; i++) g.stand(-16 + i * 2.5, 15, 0, 1, (k) => { k.col('#8f8272').put([0, 0, 0], 0, 1, (q) => q.box(0.95, 0.35, 0.95)).put([0, 0.35, 0], 0, 1, (q) => q.lathe([[0.36, 0], [0.33, 2.4], [0.3, 4.6], [0.46, 4.8], [0.46, 5.05], [0, 5.05]], 12)); });
    for (const [x, z, a] of [[9, 15, 0.2], [14.5, 11, 0.9], [-18, 8, 1.4]]) g.stand(x, z, a, 1, (k) => arch(k, { w: 4.6, h: 5.4, open: 2.5, rise: 3.9, d: 1, point: 0, col: '#8f8272' }));
    town(g, { n: 22, from: 110, to: 250, near: 22, far: 38, lit: '#e8a04a', palms: 0.1, col: '#8a7a66' });
    scatter(g, 50, 3, 34, (x, z, r) => g.stand(x, z, 0, 1, (k) => (r() < 0.4 ? thorn(k, { R: 0.4 }) : rock(k, { R: 0.15 + r() * 0.5, col: '#7d6c58' }))), (x, z) => herd.every(([a, b]) => Math.hypot(x - a, z - b) > 2.2));
    longRidge(g, { x0: -170, x1: 180, z: -190, deep: 50, h: 15, seed: 11, n: 110, rows: 10, col: '#241712', top: '#3a221a', foot: '#1c1210' });
  });
  // the fire itself is far below the edge of the land: only its light is seen
  s.glow([6, 11, -230], { col: '#ff7a2c', r: 74, i: 0.55, flick: 0.18 });
  s.glow([6, 4, -230], { col: '#ffb45a', r: 34, i: 0.6, flick: 0.3 });
  s.drift({ mode: 1, n: 60, pos: [6, 6, -170], box: [40, 4, 10], vel: [1, 6, 0], life: 9, size: 7, spin: 1.1, shape: 3, col: '#5b2a1a', col2: '#2a1a1a', a: 0.4 });
  s.drift({ mode: 0, n: 60, box: [26, 7, 26], vel: [0.3, 0.2, 0.9], size: 0.014, col: '#ff9a4a', a: 0.8, add: true, bright: 1.5, wob: 0.5 });
  s.mark('Light from Hijaz', [6, 27, -180]).mark('The necks of the camels', [-0.7, 3.2, -5.8]);
}

function meadows(s) {
  const c = course([[30, -9], [16, -10], [7, -7.4], [-1, -9], [-8, -13], [-15, -11], [-34, -16]], 80);
  const d = course([[7, -62], [3, -44], [6, -32], [1, -22], [-1.4, -14], [-1, -9]], 70);
  const near = (x, z) => Math.min(c.near(x, z)[0], d.near(x, z)[0] + 0.5);
  const f = (base) => (x, z, y) => { const r = Math.hypot(x, z); const dune = Math.max(0, Math.sin(x * 0.07 + z * 0.11 + 2.4 * noise(x * 0.025, z * 0.025))) ** 1.5 * 2.4 * smooth(12, 34, r); return y + dune * base - 0.95 * smooth(3.0, 1.5, near(x, z)); };
  ground(s, { earth: ['#dbb277', '#c2925a'], hills: 6, from: 60, bump: 0.2, shape: f(1) });
  s.sky({ ...SKY.morning, az: 58, el: 34, cover: 0.44 }).look(-2, -5).stand(0, 2.0, 1.2).hear('water', 'birds');
  const P = 40;
  const k = (t) => smooth(3, 15, t % P) * smooth(P - 0.5, P - 4, t % P);
  // the same land, green: it comes through the sand like a colour coming back
  const H = s.h;
  s.mover((g) => g.land({ h: (x, z) => H(x, z) + 0.03 + Math.hypot(x, z) * 0.004, far: 300, rings: 60, turn: 96, c: (x, z) => blend('#587a34', '#7f9a48', fbm(x * 0.2, z * 0.2)) }), (t, m) => m.colour(1, 1, 1, Math.min(0.998, k(t))).hide(k(t) < 0.01), { cast: false });
  stream(s, c, { half: () => 2.7, y: () => 0, col: '#2a7480', edge: '#5f8a6c', flow: [-1.2, -0.1], rip: 0.45, foam: 0.3, bank: '#3b5424', move: (t, m) => m.at(0, mix(-1.05, -0.32, k(t)), 0) });
  stream(s, d, { half: () => 2.2, y: () => 0, col: '#2a7480', edge: '#5f8a6c', flow: [-0.1, 1.2], rip: 0.45, foam: 0.25, bank: '#3b5424', move: (t, m) => m.at(0, mix(-1.06, -0.33, k(t)), 0) });
  for (let i = 0; i < 4; i++) s.mover((g) => {
    meadow(g, 760, 2 + i * 3.4, 8 + i * 6, { h: 0.3, n: 5, col: '#5f8f34', tip: '#c6d66c' }, (x, z) => near(x, z) > 2.5);
    scatter(g, 46, 2 + i * 3, 7 + i * 4, (x, z, r) => g.stand(x, z, 0, 1, (q) => flower(q, { h: 0.34, size: 0.06, col: r.pick(['#ffffff', '#f0d35a', '#c9574a', '#8c9fe0']) })), (x, z) => near(x, z) > 2.5);
    for (let j = 0; j < 4; j++) { const a = i * 1.9 + j * 1.6; const r = 7 + i * 5 + g.r() * 3; const x = Math.cos(a) * r; const z = Math.sin(a) * r; if (near(x, z) > 3) g.stand(x, z, 0, 1, (q) => tree(q, { h: 4 + q.r() * 1.6, spread: 2.2 })); }
  }, (t, m) => { const u = smooth(6 + i * 2.6, 14 + i * 2.6, t % P) * smooth(P - 0.6, P - 3.6, t % P); m.sc(1, 0.01 + u, 1).hide(u < 0.01); }, { cast: i === 0 });
  s.add((g) => {
    for (const [x, z, a] of [[-5.4, -4.4, 0.4], [5.6, -3.4, 2.7], [-3.4, -5.4, 1.2]]) g.stand(x, z, a, 1, (q) => sheep(q, { eat: true }));
    g.stand(8.6, -4.0, 2.8, 1, (q) => camel(q, { eat: true }));
    scatter(g, 26, 4, 26, (x, z, r) => g.stand(x, z, 0, 1, (q) => rock(q, { R: 0.15 + r() * 0.4, col: '#a98c66' }), 0.05), (x, z) => near(x, z) > 2.8);
  });
  s.mover((g) => flock(g, { n: 11, spread: 7, col: '#efe9dc' }), circling(20, 9, 0.13), { gait: 9, flap: 0.17, cast: false });
  s.from = 9;
  s.mark('Meadows and rivers', [-2, 1.7, -12]);
}

function west(s) {
  ground(s, { earth: ['#a98a5e', '#8c7048'], hills: 9, from: 60, bump: 0.35, shape: (x, z, y) => y + 1.9 * smooth(9, 1, Math.hypot(x, z)) });
  const base = { ...SKY.dawn, az: 0, realAz: 0, disc: 0.04, cover: 0.5, soft: 0.34, glow: 1.9, tint: '#ffab62', fog: 0.0042 };
  s.sky(base).look(0, 3).stand(0, 3.5, 0.6).hear('wind');
  s.day(38, [[0, { ...base, el: 1, realEl: -3.4, sunI: 0.25, ambI: 0.5, zen: '#1d2a58', hor: '#b0603e', anti: '#1a2246', stars: 0.6, expo: 1.1 }], [8, { ...base, el: 1, realEl: -1, sunI: 0.5, ambI: 0.6, zen: '#2a3b70', hor: '#e08a54', anti: '#3a4270', stars: 0.25, expo: 1.05 }], [20, { ...base, el: 6, realEl: 6, sunI: 1.9, ambI: 0.75 }], [32, { ...base, el: 13, realEl: 13, sunI: 2.3, ambI: 0.85, zen: '#4f78b4', hor: '#f8d09c' }]]);
  s.add((g) => {
    town(g, { n: 16, from: -58, to: -8, near: 15, far: 40, lit: '#ffb04f', palms: 0.7 });
    town(g, { n: 16, from: 10, to: 60, near: 15, far: 40, lit: '#ffb04f', palms: 0.7 });
    town(g, { n: 20, from: 70, to: 290, near: 16, far: 34, palms: 0.7 });
    for (const [x, z] of [[-4.6, -9], [6.2, -10], [-8, -3]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: 7 }));
    longRidge(g, { x0: -170, x1: 170, z: -180, deep: 50, h: 15, seed: 17, n: 110, rows: 10, col: '#5b4a5c', top: '#8a6a68', foot: '#5b4a4c' });
    scatter(g, 20, 3, 14, (x, z, r) => g.stand(x, z, 0, 1, (k) => rock(k, { R: 0.15 + r() * 0.4 }), 0.05));
    meadow(g, 300, 2, 12, { h: 0.2, col: '#8f8a4c', tip: '#d6c684' });
  });
  s.mover((g) => flock(g, { n: 14, spread: 10 }), (t, m) => { const q = (t % 38) / 38; m.ry(heading(0.3, 1)).at(mix(-10, 9, q), 11 + Math.sin(t * 0.3), mix(-60, 20, q)); }, { gait: 11, flap: 0.18, cast: false });
  s.from = 12;
  s.mark('The west, where it sets', [0, 6.5, -60]).mark('The east', [0, 6.5, 60]);
}

export default { brick, building, sandLines, twoValleys, hole, threeFollow, tower, busra, meadows, west };
