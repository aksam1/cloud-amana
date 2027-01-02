// On the road.
import { M, blend, clamp, course, facing, fbm, grow, ground, lit, mix, moonlit, motes, noise, pool, road, SKY, smooth } from './kit.js';
import { awning, basket, block, bowl, bread, bundle, bush, camel, campfire, cat, circling, crag, door, fence, flock, flower, glassware, grass, hang, heading, hen, house, jar, litter, longRidge, meadow, palm, pebbles, rock, rope, rug, sack, sandals, scatter, scorpion, sheep, snake, tent, thorn, town, tree, waterskin } from '../props.js';

/** Along a course once every T seconds; returns [x, z, dx, dz, q]. */
const along = (c, t, T, off = 0) => {
  const q = ((t / T + off) % 1 + 1) % 1;
  const k = q * (c.L.length - 1.001);
  const i = Math.floor(k);
  const a = c.L[i];
  const b = c.L[i + 1];
  return [mix(a[0], b[0], k - i), mix(a[1], b[1], k - i), b[0] - a[0], b[1] - a[1], q];
};

function lostCamel(s) {
  const dune = (x, z) => { const a = x * 0.06 + z * 0.1 + 1.2 * noise(x * 0.03, z * 0.03) * 3; const r = Math.sin(a); return (r > 0 ? r ** 1.6 : -0.25 * -r) * 4.2; };
  ground(s, { earth: ['#e0b071', '#c8925a'], hills: 0, bump: 0.15, shape: (x, z, y) => { const d = Math.hypot(x, z + 3); return y + dune(x, z) * smooth(8, 24, d) * (0.6 + smooth(30, 90, d) * 1.3) + Math.sin(x * 2.1 + Math.sin(z * 0.7) * 1.4 + z * 3.4) * 0.016 * smooth(30, 5, d); } });
  s.sky({ ...SKY.noon, az: -58, el: 40, hor: '#f3dcb0', cover: 0.08, fog: 0.005, haze: 0.9 }).look(4, -5).stand(0, 1.62, 1).hear('desert', 'wind');
  const c = course([[13, -34], [8, -24], [9, -16], [4.6, -10], [1.3, -5.6], [0.5, -4.2]], 70);
  s.add((g) => {
    g.stand(-3.6, -3.2, 0, 1, (k) => tree(k, { h: 3.9, spread: 2.9, shape: 'flat', leaf: '#77803f', light: '#b6ab62' }));
    // where he lay down, sure that it was gone
    g.stand(-2.5, -2.5, 0.5, 1, (k) => rug(k, { w: 0.9, l: 1.7, fringe: false }));
    g.stand(-1.7, -3.0, 0, 1, (k) => rock(k, { R: 0.28 }));
    for (let i = 0; i < 44; i++) { const [x, z, dx, dz] = along(c, i / 44, 1); const l = Math.hypot(dx, dz) || 1; const q = i % 2 ? 0.16 : -0.16; g.stand(x - (dz / l) * q, z + (dx / l) * q, 0, 1, (k) => k.col('#a87646').put([0, 0.006, 0], 0, [1, 0.05, 1.2], (e) => e.ball(0.11, { n: 8 }))); }
    scatter(g, 14, 6, 26, (x, z) => g.stand(x, z, 0, 1, (k) => thorn(k, { R: 0.35 })));
  });
  const T = 26;
  const at = (t) => { const q = t % T; const k = smooth(0, 15, q); return { k, walk: q > 0.3 && q < 14.6, show: smooth(0, 0.8, q) * smooth(T, T - 0.8, q) }; };
  const put = (t, m) => { const { k, show } = at(t); const [x, z, dx, dz] = along(c, Math.min(k, 0.999), 1); m.sc(show).ry(heading(dx, dz)).at(x, s.h(x, z), z); };
  const gear = (g) => { for (const q of [-1, 1]) { g.put([-0.3, 1.75, q * 0.48], 0, 1, (k) => waterskin(k, { s: 1.1 })); g.put([0.2, 1.28, q * 0.5], 0, 0.8, (k) => sack(k, { r: 0.22, h: 0.44 })); } };
  s.mover((g) => { camel(g, { walk: true, saddle: '#8f3a2a', col: '#c99d64' }); gear(g); }, (t, m) => { put(t, m); m.hide(!at(t).walk); }, { gait: 5, step: 0.27 });
  s.mover((g) => { camel(g, { saddle: '#8f3a2a', col: '#c99d64', look: -0.9 }); gear(g); }, (t, m) => { put(t, m); m.hide(at(t).walk); });
  s.live = true;
  s.from = 9;
  s.drift({ mode: 0, n: 120, box: [24, 1.4, 24], pos: [0, 0.6, 0], vel: [1.3, 0.04, 0.3], size: 0.022, col: '#e6c08a', a: 0.35, wob: 0.3 });
  s.mark('The camel he had lost', (t) => { const [x, z] = along(c, Math.min(at(t).k, 0.999), 1); return [x, s.h(x, z) + 3.1, z]; });
}

function visit(s) {
  const c = course([[-3, 30], [-1, 14], [0.2, 3], [0.1, -3], [2.6, -9], [0.4, -17], [-3.6, -27], [0.5, -40], [1, -58]]);
  ground(s, { earth: 'earth', hills: 12, from: 46, bump: 0.5, green: (x, z) => 0.8 * smooth(0.25, 0.5, noise(x * 0.07, z * 0.07) + 0.12), shape: (x, z, y) => y + 7 * smooth(-20, -62, z) * smooth(46, 12, Math.abs(x)) + 4 * smooth(16, 42, z) * smooth(40, 10, Math.abs(x)), tint: road(c, 1.25) });
  s.sky({ ...SKY.morning, az: 84, el: 28, cover: 0.46 }).look(2, 0).stand(0, 1.66, 0.6).hear('birds', 'wind');
  s.add((g) => {
    for (const [cz, sgn] of [[-62, 1], [40, -1]])
      for (let i = 0; i < 24; i++) { const x = (g.r() - 0.5) * 34; const z = cz - sgn * (g.r() - 0.3) * 16; if (Math.abs(x - 1) < 2.2 && sgn > 0) continue; g.stand(x, z, facing(x, z), 1, (k) => block(k, { w: 3.6 + k.r() * 3, h: 2.6 + k.r() * 2.6, d: 4, dome: k.r() < 0.2 }), 0.4); }
    for (const cz of [-54, 34]) for (let i = 0; i < 16; i++) g.stand((g.r() - 0.5) * 40, cz + (g.r() - 0.5) * 12, 0, 1, (k) => palm(k, { h: 5.5 + k.r() * 2.5, far: true }));
    const off = (x, z) => c.near(x, z)[0] > 1.8;
    meadow(g, 2000, 2, 24, { h: 0.24 }, (x, z) => off(x, z) && noise(x * 0.07, z * 0.07) > 0.3);
    scatter(g, 170, 2, 15, (x, z, r) => g.stand(x, z, 0, 1, (k) => flower(k, { h: 0.3, col: r.pick(['#f0d35a', '#ffffff', '#e6a7b8', '#c9574a']) })), off);
    for (const [x, z] of [[-4.2, -7], [5.4, -6], [-5, -16], [7, -17], [-6.4, 5], [5.6, 8]]) g.stand(x, z, 0, 1, (k) => tree(k, { h: 4.4 + k.r(), spread: 2.3, shape: 'olive', leaf: '#6f8050', light: '#b4bd88' }));
    fence(g, [-2.6, -2], [-3.2, -12], { h: 0.55 });
    scatter(g, 30, 2, 16, (x, z, r) => g.stand(x, z, 0, 1, (k) => rock(k, { R: 0.12 + r() * 0.3 }), 0.04), off);
    // a gift carried along, set down for a moment
    g.stand(1.35, -2.6, 0.4, 1, (k) => basket(k, { r: 0.24, h: 0.2, fill: (e, h) => { for (let i = 0; i < 14; i++) e.put([Math.cos(i * 2.4) * 0.13, h + 0.03, Math.sin(i * 2.4) * 0.13], 0, 1, (b) => b.col(i % 3 ? '#d8702a' : '#b8322a', 0.4).ball(0.05, { n: 7 })); } }));
  });
  for (const [x, z, o] of [[2, -60, 0], [9, -64, 2], [-8, -62, 1]]) s.drift({ mode: 1, n: 12, pos: [x, s.h(x, z) + 4.2, z], box: [0.4, 0.2, 0.4], vel: [0.5, 0.7, 0], life: 8 + o, size: 0.8, spin: 1.6, shape: 3, col: '#e9e4da', a: 0.35 });
  s.mover((g) => flock(g, { n: 7, spread: 5 }), circling(17, 9, 0.14), { gait: 11, flap: 0.17, cast: false });
  motes(s);
  s.mark("His brother's town", [1, 14, -60]).mark('The town he left', [-2, 11, 40]);
}

function thornOnRoad(s) {
  const c = course([[0.4, 12], [0, 3], [0.1, -3], [-0.5, -9], [0.8, -18], [0, -40]]);
  ground(s, { earth: ['#b89a68', '#9c7c4e'], hills: 8, from: 40, bump: 0.25, green: (x, z) => 0.85 * smooth(1.8, 2.8, c.near(x, z)[0]), tint: road(c, 1.5, '#d8bb88') });
  s.sky({ ...SKY.late, az: -60, el: 34, cover: 0.35 }).look(0, -20).stand(0, 1.62, 0.5).hear('birds', 'wind');
  const off = (x, z, m = 2.2) => c.near(x, z)[0] > m;
  s.add((g) => {
    fence(g, [-2.9, 7], [-3.1, -20], { h: 0.95 });
    fence(g, [3.1, 7], [2.9, -20], { h: 0.95 });
    for (const [x, z] of [[-5, -4], [5.2, -6.5], [-5.6, -11], [5.6, -14], [-5, 3.5], [5, 2.5]]) g.stand(x, z, 0, 1, (k) => tree(k, { h: 4 + k.r() * 0.8, spread: 2, fruit: k.r() < 0.5 ? '#b8322a' : '#d8702a' }));
    meadow(g, 1700, 2.2, 18, { h: 0.26 }, (x, z) => off(x, z, 1.9) && Math.abs(Math.abs(x) - 3) > 0.4);
    pebbles(g, 160, 0.8, 8, '#b7a07a');
    scatter(g, 90, 2, 10, (x, z, r) => g.stand(x, z, 0, 1, (k) => flower(k, { col: r.pick(['#ffffff', '#f0d35a', '#c9574a']) })), (x, z) => off(x, z, 3.5));
  });
  const P = 15;
  const k = (t) => smooth(3.5, 7.5, t % P) * smooth(P - 0.2, P - 1.6, t % P);
  s.mover((g) => {
    const r = g.r;
    // a dry branch, all thorns
    const limb = (a, b, w) => { g.col('#6f5334').tube([a, a.map((v, i) => mix(v, b[i], 0.5) + (r() - 0.5) * 0.12), b], [w, w * 0.75, w * 0.3], 6); for (let i = 0; i < 15; i++) { const t = r(); const p = a.map((v, j) => mix(v, b[j], t)); const u = r() * 6.28; const e = r() * 1.3 - 0.3; g.col('#d9c394').tube([p, [p[0] + Math.cos(u) * 0.11, p[1] + e * 0.1, p[2] + Math.sin(u) * 0.11]], [0.009, 0.001], 3, { cap: false }); } };
    limb([-0.85, 0.1, 0.1], [0.75, 0.2, -0.15], 0.045);
    limb([-0.3, 0.14, 0.05], [0.25, 0.5, -0.62], 0.03);
    limb([0.15, 0.16, -0.04], [0.72, 0.42, 0.46], 0.028);
    limb([0.3, 0.17, -0.06], [0.95, 0.34, -0.6], 0.024);
    limb([-0.55, 0.12, 0.08], [-0.75, 0.42, 0.62], 0.026);
    limb([0.0, 0.3, -0.35], [-0.35, 0.56, -0.7], 0.018);
  }, (t, m) => { const q = k(t); m.rz(Math.sin(q * Math.PI) * 0.16).ry(0.4 + q * 1.3).at(mix(0, 2.1, q), Math.sin(q * Math.PI) * 0.28, mix(-2.9, -3.3, q)); });
  s.live = true;
  motes(s);
  s.mark('A thorny branch', (t) => [mix(0, 2.1, k(t)), 0.82, mix(-2.9, -3.3, k(t))]);
}

function stranger(s) {
  const c = course([[1.5, 30], [0.6, 8], [0, -2], [-0.4, -10], [1.6, -24], [-2, -48], [3, -90], [0, -160]]);
  ground(s, { earth: ['#b98f5c', '#9c7546'], hills: 9, from: 90, bump: 0.35, tint: road(c, 1.1, '#d9b47e') });
  s.sky({ ...SKY.dusk, az: 3, el: 7, sunI: 2.2, cover: 0.55, zen: '#3c4a86', hor: '#f6a566', fog: 0.0042 }).look(-3, -4).stand(0, 1.6, 0.6).hear('wind', 'desert');
  s.add((g) => {
    g.stand(-2.3, -3.9, 0, 1, (k) => tree(k, { h: 4.4, spread: 2.8, shape: 'flat', leaf: '#5d6636', light: '#a8924e' }));
    // all that a traveller needs: a staff, a bundle, a skin of water, his sandals
    g.stand(-1.35, -3.15, 0, 1, (k) => rock(k, { R: 0.48, col: '#9a8468', flat: 0.62, n: 10 }));
    g.stand(-0.85, -2.95, 0.3, 1, (k) => { k.push().rz(0.34).col('#7d5a36').cyl(0.022, 0.018, 1.6, 7).pop(); });
    g.stand(-0.72, -2.6, 0.6, 1, (k) => { k.col('#8f4a30').put([0, 0.2, 0], 0, [1.25, 0.85, 1], (q) => q.ball(0.24, { n: 12, bump: (a, b, d) => (noise(a * 4, d * 4 + b * 3) - 0.5) * 0.25 })); k.col('#e0c48a').tube([[-0.1, 0.38, 0], [0, 0.48, 0.02], [0.12, 0.38, 0]], 0.03, 5); });
    g.put([-1.05, 0.95, -3.05], 0, 1, (k) => waterskin(k, { s: 0.8 }));
    g.stand(-0.3, -2.35, 0.5, 1.1, (k) => sandals(k));
    scatter(g, 60, 3, 40, (x, z, r) => g.stand(x, z, 0, 1, (k) => (r() < 0.5 ? thorn(k, { R: 0.3 + r() * 0.3 }) : rock(k, { R: 0.1 + r() * 0.4 }))), (x, z) => c.near(x, z)[0] > 1.7);
    meadow(g, 500, 2, 20, { h: 0.22, n: 5, col: '#9a8a4c', tip: '#e0bd78' }, (x, z) => c.near(x, z)[0] > 1.5);
    pebbles(g, 150, 1, 9, '#a88a62');
  });
  s.drift({ mode: 0, n: 110, box: [26, 3, 26], vel: [0.9, 0.05, 0.2], size: 0.014, col: '#ffcf96', a: 0.6, add: true, wob: 0.4 });
  s.mover((g) => flock(g, { n: 9, spread: 7 }), (t, m) => { const q = (t / 40) % 1; m.ry(heading(0.2, -1)).at(mix(-4, 8, q), 13 + Math.sin(t * 0.3), mix(-8, -90, q)).sc(1); }, { gait: 8, flap: 0.17, cast: false });
  s.mark('Passing along a road', [0.2, 1.0, -16]);
}

function roadside(s) {
  const c = course([[0, 20], [0, 5], [0.2, -5], [-0.6, -12], [1, -22], [0, -40]]);
  ground(s, { earth: ['#c8a470', '#ae8856'], hills: 5, from: 60, bump: 0.06, tint: road(c, 1.6, '#d6b988') });
  s.sky({ ...SKY.morning, az: 50, el: 46, cover: 0.3 }).look(-9, -8).stand(0, 1.64, 0.8).hear('city', 'birds');
  const bench = (k, w = 2) => { k.col('#b99465').box(w, 0.46, 0.62, { soft: 0.04 }); k.put([0, 0.46, 0.02], 0, 1, (q) => rug(q, { w: w * 0.86, l: 0.56, fringe: false, y: 0.01 })); };
  s.add((g) => {
    const hs = [[-5.2, -5.2, 6, 2.9, 1], [-5.4, -12, 5.6, 3.4, 1], [-5, 2.2, 6, 2.7, 1], [5.3, -4.4, 5.6, 3.2, -1], [5.2, -11, 6, 2.7, -1], [5.4, 2.6, 6, 3, -1], [-5.2, -19, 6, 3, 1], [5.4, -18.4, 6, 3.3, -1], [-5, 9.4, 6, 3.2, 1], [5, 9.8, 6, 2.8, -1]];
    for (const [x, z, w, h, d] of hs) g.stand(x, z, (d * Math.PI) / 2, 1, (k) => house(k, { w, h, d: 4.6, windows: 2, open: k.r() < 0.5 ? 0.9 : 0, doorAt: (k.r() - 0.5) * 2, step: true }));
    for (const [x, z, a] of [[-2.35, -3.6, Math.PI / 2], [2.5, -5.8, -Math.PI / 2], [-2.5, -10.6, Math.PI / 2], [2.4, 1.6, -Math.PI / 2]]) g.stand(x, z, a, 1, (k) => bench(k));
    // shade stretched from wall to wall
    g.put([0, 0.9, -8.4], 0, 1, (k) => awning(k, { w: 5.6, d: 2.6, h: 2.2, a: '#3f6f78', b: '#e7d3a4', stripes: 9, sag: 0.4 }));
    for (const [x, z, h] of [[-2.6, -1.9, 0.72], [-2.45, -1.3, 0.5], [2.6, -3.6, 0.66]]) g.stand(x, z, 0, 1, (k) => jar(k, { h }));
    g.stand(2.45, -7.6, 0, 1, (k) => basket(k, { r: 0.3, h: 0.26 }));
    // what could hurt a passer-by, set against the wall
    g.stand(2.6, -2.4, 1.3, 1, (k) => thorn(k, { R: 0.42, n: 26 }));
    for (const [x, z] of [[-9.5, -8], [9.6, -7], [0.4, -26], [-9, 6]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: 7 + k.r() * 1.5 }));
    town(g, { n: 14, from: -60, to: 300, near: 22, far: 34 });
    pebbles(g, 70, 1, 7, '#b09468');
  });
  s.mover((g) => hen(g, { s: 1.25 }), (t, m) => { const a = t * 0.3; const x = 0.9 + Math.cos(a) * 0.7; const z = -3.6 + Math.sin(a * 2) * 0.5; m.rz(-(Math.max(0, Math.sin(t * 2.2)) ** 4) * 0.5).ry(heading(-Math.sin(a), Math.cos(a * 2))).at(x, 0, z); });
  s.add((g) => g.put([-2.3, 0.49, -4.3], 0.6, 1.25, (k) => cat(k, { lie: true })), { ground: false });
  s.mover((g) => { camel(g, { walk: true, col: '#b98f5c' }); for (const q of [-1, 1]) g.put([-0.1, 1.2, q * 0.56], 0, 1, (k) => bundle(k, { L: 1.3, R: 0.2, n: 14 })); }, (t, m) => { const [x, z, dx, dz, q] = along(c, t, 70, 0.1); m.ry(heading(dx, dz)).at(x + 0.5, 0, z).hide(z > -1.5 && z < 3.4); }, { gait: 4.4, step: 0.24 });
  motes(s);
  s.mark('Where they used to sit', [-2.35, 1.2, -3.6]).mark('Harm kept out of the way', [2.6, 1.15, -2.4]);
}

function sunrise(s) {
  const c = course([[-3, 14], [-0.6, 3], [0.4, -4], [3.4, -10], [2.2, -18], [5, -30], [4, -60]]);
  ground(s, { earth: 'earth', hills: 10, from: 50, bump: 0.35, green: (x, z) => 0.6 * smooth(0.3, 0.55, noise(x * 0.1, z * 0.1)), tint: road(c, 1.2) });
  s.sky({ cover: 0.45, wind: 0.5 }).look(-11, -7).stand(0, 1.64, 0.9).hear('birds');
  s.day(40, [[0, { ...SKY.dawn, az: 16, el: 0.6, sunI: 1.1, ambI: 0.62, zen: '#40588f' }], [10, { ...SKY.dawn, az: 20, el: 6 }], [24, { ...SKY.morning, az: 34, el: 22 }], [34, { ...SKY.morning, az: 38, el: 26 }]]);
  s.add((g) => {
    g.stand(-2.1, -4.3, 0.25, 1, (k) => camel(k, { lie: true, saddle: '#9c3d28', look: 0.5 }));
    g.stand(-0.55, -3.1, 0.3, 1, (k) => sack(k, { r: 0.28, h: 0.5 }));
    g.stand(-3.9, -3.3, 0, 1, (k) => jar(k, { h: 0.6 }));
    // the mosque the steps go to, its lamp still lit
    g.stand(6.6, -13.6, facing(6.6, -13.6, 0, -2), 1, (k) => house(k, { w: 7.5, h: 3, d: 5, roof: 'palm', lit: '#ffb55c', windows: 2, open: 1 }));
    for (const [x, z] of [[-7, -12], [-9.5, -6], [11, -9], [-6, 5], [7, 3]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: 6.5 + k.r() * 1.5 }));
    town(g, { n: 11, from: -80, to: -10, near: 19, far: 32 });
    town(g, { n: 10, from: 110, to: 250, near: 15, far: 30 });
    meadow(g, 1000, 2, 18, { h: 0.22 }, (x, z) => c.near(x, z)[0] > 1.7 && noise(x * 0.1, z * 0.1) > 0.36);
    // a stone rolled off the road
    g.stand(2.0, -3.9, 0, 1, (k) => rock(k, { R: 0.34, n: 9 }));
    pebbles(g, 130, 1, 9, '#ab9166');
  });
  // the load goes up by itself: what matters is the help, not who
  const P = 13;
  for (const [i, x0, z0, top] of [[0, -1.0, -3.0, [-2.35, 1.0, -3.95]], [1, -1.35, -2.75, [-2.5, 1.0, -4.72]]])
    s.mover((g) => sack(g, { r: 0.25, h: 0.46, col: i ? '#a5824f' : '#b89a6a' }), (t, m) => { const q = (t + P - i * 3) % P; const k = smooth(1, 4, q) * smooth(P - 0.3, P - 2, q); m.rz(Math.sin(k * Math.PI) * 0.25).at(mix(x0, top[0], k), mix(s.h(x0, z0), top[1], smooth(0, 0.7, k)) + Math.sin(k * Math.PI) * 0.35, mix(z0, top[2], smooth(0.25, 1, k))); });
  s.mover((g) => flock(g, { n: 8, spread: 6 }), circling(20, 9, 0.13), { gait: 10, flap: 0.17, cast: false });
  motes(s);
  s.live = true;
  s.mark('Help with his load', [-2.2, 2.1, -4.3]).mark('Each step to the prayer', [5.6, 3.9, -12]).mark('Clear the road', [2.0, 0.85, -3.9]);
}

function glass(s) {
  const c = course([[34, -22], [18, -13], [8, -8.4], [0, -7], [-8, -8.2], [-18, -13], [-34, -24]], 90);
  ground(s, { earth: 'sand', hills: 14, from: 40, bump: 0.4, tint: road(c, 1.2, '#e0c493') });
  s.sky({ ...SKY.late, az: 130, el: 32, cover: 0.3 }).look(0, -7).stand(0, 1.64, 0.9).hear('desert', 'wind');
  s.add((g) => {
    // glass on a folded cloth, by the way
    g.stand(0.1, -2.35, 0.2, 1, (k) => { k.col('#8b6239').box(1.25, 0.42, 0.7, { soft: 0.02 }); k.put([0, 0.42, 0], 0, 1, (q) => rug(q, { w: 1.15, l: 0.62, fringe: false })); for (const [x, z, h, r, c2, l] of [[-0.4, 0, 0.36, 0.1, '#bfe3dc', true], [-0.12, 0.08, 0.2, 0.07, '#d6ecd0', false], [0.14, -0.06, 0.42, 0.11, '#a9d3e0', true], [0.4, 0.06, 0.24, 0.08, '#e6e0c0', false]]) k.put([x, 0.45, z], 0, 1, (q) => glassware(q, { h, r, col: c2, long: l })); });
    for (const [x, z] of [[-9, -14], [10, -15], [-7, 6], [8, 5]]) g.stand(x, z, 0, 1, (k) => tree(k, { h: 4.2, spread: 3, shape: 'flat', leaf: '#77803f', light: '#b6ab62' }));
    scatter(g, 26, 3, 22, (x, z, r) => g.stand(x, z, 0, 1, (k) => (r() < 0.5 ? thorn(k, { R: 0.4 }) : rock(k, { R: 0.3 }))), (x, z) => c.near(x, z)[0] > 2);
    pebbles(g, 140, 1, 9, '#b89a6c');
  });
  const cl = [['#a5442d', '#e7d3a4'], ['#3f6f78', '#e7d3a4'], ['#8c6a2e', '#f0e2c0'], ['#6d3f5c', '#e7d3a4']];
  for (let i = 0; i < 4; i++) s.mover((g) => { camel(g, { walk: true, col: ['#c19a66', '#d4b07c', '#ad8452', '#c9a574'][i] }); litter(g, { cloth: cl[i][0], trim: cl[i][1] }); }, (t, m) => { const [x, z, dx, dz] = along(c, t, 110, 0.47 - i * 0.062); m.rx(Math.sin(t * 1.7 + i) * 0.022).ry(heading(dx, dz)).at(x, s.h(x, z), z); }, { gait: 3.2, step: 0.2 });
  s.live = true;
  s.mark('Gently, Anjashah!', [0, 4.4, -7]).mark('Glass vessels', [0.1, 1.15, -2.35]);
}

function homeward(s) {
  const c = course([[2, 16], [0.6, 4], [0, -3], [-1.4, -9], [0.8, -15], [0.2, -21]]);
  ground(s, { earth: ['#8f7350', '#77603f'], hills: 12, from: 44, bump: 0.4, green: (x, z) => 0.6 * noise(x * 0.1, z * 0.1), tint: road(c, 1.15, '#c0a070') });
  s.sky({ ...SKY.dusk, az: -24, el: 2.4, sunI: 1.3, ambI: 0.72, stars: 0.5, zen: '#26356a', hor: '#e88f58', cover: 0.4 }).look(0, -3).stand(0, 1.66, 0.6).hear('crickets', 'wind');
  s.add((g) => {
    // home: a door standing open, and light in it
    g.stand(0.4, -24.6, 0, 1, (k) => house(k, { w: 7, h: 3, d: 5, lit: '#ffb55c', windows: 2, open: 1.3 }));
    town(g, { n: 16, from: -42, to: 42, near: 30, far: 44, lit: '#ffb04f' });
    for (const [x, z] of [[-5.4, -22], [6, -21], [-9, -14], [9, -12], [-6, 3], [7, 5]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: 6.4 + k.r() * 1.6 }));
    fence(g, [-3.4, -12], [-4, -20], { h: 0.8 });
    fence(g, [3.6, -12], [4.4, -20], { h: 0.8 });
    meadow(g, 1300, 1.8, 19, { h: 0.26 }, (x, z) => c.near(x, z)[0] > 1.6);
    pebbles(g, 130, 1, 9, '#9a8261');
  });
  s.lamp([0.4, 1.4, -21.3], { col: '#ffae52', i: 9, r: 10, glow: 1.6, glowI: 0.5 });
  const load = (g) => { for (const q of [-1, 1]) g.put([-0.2, 1.1, q * 0.52], 0, 1, (k) => sack(k, { r: 0.28, h: 0.5 })); };
  s.mover((g) => { camel(g, { walk: true, saddle: '#9c3d28' }); load(g); }, (t, m) => { const q = (t % 24) / 24; const [x, z, dx, dz] = along(c, 0.32 + q * 0.62, 1); m.sc(smooth(0, 0.04, q) * smooth(1, 0.94, q)).ry(heading(dx, dz)).at(x, s.h(x, z), z); }, { gait: 7.5, step: 0.34 });
  s.from = 3;
  s.drift({ mode: 1, n: 16, pos: [2, 3.6, -25], box: [0.3, 0.2, 0.3], vel: [0.35, 0.6, 0], life: 7, size: 0.7, spin: 1.6, shape: 3, col: '#c9b8b0', a: 0.35 });
  s.mover((g) => flock(g, { n: 10, spread: 8 }), circling(24, 12, 0.11), { gait: 11, flap: 0.17, cast: false });
  s.mark('Back to his family', [0.4, 4.1, -22.5]);
}

function nightCamp(s) {
  const c = course([[2.4, 30], [0.8, 8], [0, 0], [-0.4, -6], [1.4, -13], [-0.6, -24], [2, -50]]);
  ground(s, { earth: ['#a89068', '#8d7650'], hills: 11, from: 40, bump: 0.4, green: (x, z) => 0.5 * smooth(0.4, 0.6, noise(x * 0.1, z * 0.1)), tint: road(c, 1.5, '#d6c090') });
  s.sky({ ...moonlit(34, 44, 0.045, 0.93), sunI: 1.15, ambI: 0.7 }).look(3, -17).stand(0, 1.62, 0.9).hear('crickets', 'fire');
  s.add((g) => {
    // camp, well off the road
    g.stand(-9, -9.5, facing(-9, -9.5, -3, -5), 1, (k) => tent(k, { lit: '#ffa84e' }));
    g.stand(-12, -4.4, facing(-12, -4.4, -6, -5), 1, (k) => tent(k, { col: '#5b4a3a' }));
    g.stand(-7.0, -5.8, 0, 0.9, (k) => campfire(k, { h: 0.5 }));
    g.stand(-9.6, -1.6, 0.4, 1, (k) => camel(k, { lie: true }));
    g.stand(-12.4, -0.6, 1.4, 1, (k) => camel(k, { lie: true, col: '#ad8452' }));
    meadow(g, 900, 2.4, 18, { h: 0.24, col: '#71804a', tip: '#a9b07c' }, (x, z) => c.near(x, z)[0] > 2.1 && noise(x * 0.1, z * 0.1) > 0.38);
    scatter(g, 30, 3, 22, (x, z, r) => g.stand(x, z, 0, 1, (k) => (r() < 0.5 ? thorn(k, { R: 0.4 }) : rock(k, { R: 0.3 }))), (x, z) => c.near(x, z)[0] > 2.2 && Math.hypot(x + 9, z + 5) > 5);
    pebbles(g, 150, 1, 9, '#a8946e');
    for (const [x, z] of [[8, -8], [9, 4]]) g.stand(x, z, 0, 1, (k) => tree(k, { h: 4.2, spread: 2.8, shape: 'flat', leaf: '#5d6636', light: '#969254' }));
  });
  s.lamp([-7.0, 0.8, -5.8], { col: '#ff9a42', i: 9, r: 10, glow: 1.1, glowI: 0.6, flick: 0.35 });
  // what comes out on the road at night
  s.mover((g) => snake(g, { L: 1.3 }), (t, m) => { const q = (t / 22) % 1; m.ry(1.25).at(mix(-3.2, 3.2, q), s.h(0, -3.5) + 0.012, mix(-3.2, -4.1, q)).hide(false); }, { gait: -5, step: 0.11 });
  s.mover((g) => scorpion(g, { s: 1.9 }), (t, m) => { const a = t * 0.16; m.ry(heading(-Math.sin(a), Math.cos(a))).at(0.75 + Math.cos(a) * 0.5, s.h(0.7, -2.2) + 0.01, -2.3 + Math.sin(a) * 0.4); }, { gait: 15, step: 0.03 });
  for (let i = 0; i < 4; i++) s.mover((g) => g.put([0, 0, 0], 0, 1.5, (k) => { k.col('#241a14', 0.9).put([0, 0.022, 0], 0, [1.4, 0.8, 1], (q) => q.ball(0.028, { n: 9 })).put([0.045, 0.02, 0], 0, 1, (q) => q.ball(0.015, { n: 7 })); for (const z of [-1, 1]) for (let j = 0; j < 3; j++) k.mat(M.WALK, 0, (j % 2) * 0.5).tube([[0.02 - j * 0.02, 0.02, z * 0.02], [0.025 - j * 0.028, 0, z * 0.055]], 0.003, 3, { sways: [0, 1], cap: false }).mat(M.MATTE, 0); }), (t, m) => { const q = ((t / 17 + i * 0.27) % 1); const d = i % 2 ? 1 : -1; const z = -1.9 - i * 1.1; m.ry(d > 0 ? 0.1 : Math.PI + 0.1).at(d * mix(-2.4, 2.4, q), s.h(0, z) + 0.01, z + Math.sin(q * 9) * 0.12); }, { gait: 16, step: 0.02 });
  s.live = true;
  s.mark('Keep off the road', [0, 0.75, -4.6]).mark('Camp to one side', [-9, 2.9, -8]);
}

function hillShade(s) {
  const mounds = [[-4.4, -8.6, 3.4, 2.3], [3.6, -9.6, 3.8, 2.7], [-9.6, -14, 4.6, 3.3], [10.4, -13.6, 4.4, 3.2], [0.4, -17, 5, 3.6], [-10.6, -3, 3.8, 2.5], [10.6, -2.6, 3.8, 2.6], [-6, 9, 4.2, 2.8], [6.4, 9.6, 4.2, 2.7]];
  ground(s, { earth: ['#dcb680', '#c29660'], hills: 9, from: 40, bump: 0.18, shape: (x, z, y) => { let q = y; for (const [a, b, R, h] of mounds) { const d = Math.hypot(x - a, z - b) / R; if (d < 1) q += h * (1 - d * d) ** 1.7 * (0.9 + 0.2 * noise(x, z)); } return q; }, rings: 92, turn: 168 });
  s.sky({ cover: 0.16, wind: 0.3, haze: 0.9 }).look(-2, -5).stand(0, 1.66, 0.6).hear('desert', 'wind');
  s.day(36, [[0, { ...SKY.noon, az: 84, el: 80, hor: '#f6e2b8', expo: 0.78, sunI: 2.7 }], [6, { ...SKY.noon, az: 84, el: 74, hor: '#f6e2b8', expo: 0.78, sunI: 2.7 }], [26, { ...SKY.late, az: 84, el: 24 }], [33, { ...SKY.late, az: 84, el: 21 }]]);
  s.reach = 24;
  s.add((g) => {
    g.stand(2.5, -3.9, -0.5, 1, (k) => tent(k, { w: 3.6, d: 2.8, h: 1.8 }));
    g.stand(-2.1, -3.2, 0.3, 1, (k) => camel(k, { lie: true }));
    g.stand(0.9, -2.5, 0, 1, (k) => jar(k, { h: 0.56 }));
    g.stand(0.4, -2.7, 0, 1, (k) => bowl(k, { r: 0.18, h: 0.1, fill: '#7fb0b8' }));
    g.stand(-0.4, -5.4, 0.3, 1, (k) => rug(k, { w: 1, l: 1.8, plain: true, a: '#b99a5e', b: '#dcc48c' }));
    scatter(g, 26, 4, 24, (x, z) => g.stand(x, z, 0, 1, (k) => thorn(k, { R: 0.35 })));
    pebbles(g, 150, 1, 10, '#b89a6c');
  });
  s.from = 22;
  s.drift({ mode: 0, n: 80, box: [24, 1.2, 24], pos: [0, 0.6, 0], vel: [0.5, 0.06, 0.1], size: 0.02, col: '#f0d0a0', a: 0.35, wob: 0.4 });
  s.mark('The shade of the hillocks', [-4.6, 2.75, -8.6]);
}

export default { lostCamel, visit, thorn: thornOnRoad, stranger, roadside, sunrise, glass, homeward, nightCamp, hillShade };
