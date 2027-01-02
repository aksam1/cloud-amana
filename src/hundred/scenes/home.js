// The house, the kitchen and the neighbours.
import { M, blend, clamp, course, facing, fbm, grow, ground, lit, mix, moonlit, motes, noise, pool, road, room, shaft, SKY, smooth } from './kit.js';
import { awning, basket, bird, block, bowl, bread, bundle, bush, cat, campfire, circling, cookpot, cushion, dates, door, fence, flame, flock, flower, grass, hang, heading, hen, house, jar, lantern, meadow, mouse, oilLamp, oven, palm, pebbles, plate, rock, rope, rug, sack, sandals, scatter, sheep, thorn, town, tree, wall, waterskin } from '../props.js';

const steam = (s, at, { n = 30, r = 0.3, a = 0.3, up = 0.55, size = 0.22, fade = null, move = null } = {}) => s.drift({ mode: 1, n, pos: at, box: [r, 0.05, r], vel: [0.06, up, -0.03], life: 3, size, spin: 1.5, shape: 3, col: '#f4efe4', a, wob: 0.16, fade, move });
const bubbles = (s, at, r, n = 26) => s.drift({ mode: 1, n, pos: at, box: [r, 0.01, r], vel: [0, 0.06, 0], life: 0.7, size: 0.035, spin: 0.6, col: '#f0cf96', a: 0.85, lit: 1, wob: 0.02 });

// a shelf against a wall with a few things of the house on it; `a` turns it to face the room
const shelf = (g, x, y, z, a, len, things) =>
  g.put([x, y, z], a, 1, (k) => {
    k.col('#6e4a2c').box(len, 0.05, 0.3);
    things.forEach((make, i) => k.put([((i + 0.5) / things.length - 0.5) * (len - 0.15), 0.05, 0], i * 1.7, 1, make));
  });
const pot = (h, col = '#a4562f') => (k) => jar(k, { h, r: h * 0.35, col });
const dish = (r, fill = null) => (k) => bowl(k, { r, h: r * 0.6, fill });
const woven = (r) => (k) => basket(k, { r, h: r * 0.9 });

function broth(s) {
  ground(s, { earth: ['#c19c68', '#a67f4e'], hills: 6, from: 40, bump: 0.06 });
  s.sky({ ...SKY.late, az: -46, el: 18 }).look(8, -17).stand(0, 1.6, 0.8).hear('fire', 'birds');
  const P = 16;
  s.add((g) => {
    g.stand(-0.25, -2.35, 0, 1.5, (k) => cookpot(k, { fill: '#c08a42' }));
    g.stand(-1.45, -2.5, 0, 1, (k) => jar(k, { h: 0.72 }));
    g.stand(-1.95, -3.4, 0.4, 1, (k) => bundle(k, { L: 1.1, R: 0.17 }));
    g.stand(-1.3, -1.7, 0, 1, (k) => basket(k, { r: 0.24, h: 0.18, fill: (e, h) => { for (let i = 0; i < 9; i++) e.put([Math.cos(i * 2.4) * 0.11, h + 0.02, Math.sin(i * 2.4) * 0.11], 0, 1, (b) => b.col(i % 2 ? '#e7d9c0' : '#8f4a30').ball(0.055, { n: 8 })); } }));
    // the low wall between two homes
    fence(g, [-7, -4.5], [6.4, -4.5], { stone: false, h: 1.02, col: '#c99f68' });
    g.stand(2.5, -8.0, -0.12, 1, (k) => house(k, { w: 5.2, h: 2.8, lit: '#ffb55c', open: 0.9, windows: 1, doorAt: -1 }));
    g.stand(-4.6, -8.4, 0.2, 1, (k) => house(k, { w: 5, h: 2.6, windows: 2 }));
    g.stand(0.2, 4.4, Math.PI, 1, (k) => house(k, { w: 7.5, h: 2.9, open: 0.9, windows: 2 }));
    g.stand(5.6, -2.4, 0, 1, (k) => palm(k, { h: 5.4 }));
    g.stand(-5.6, -2.2, 0, 1, (k) => tree(k, { h: 3.8, spread: 2, shape: 'olive', leaf: '#6f8050', light: '#b4bd88' }));
    town(g, { n: 12, from: 60, to: 300, near: 15, far: 26 });
  });
  const c = (t) => { const q = t % P; return smooth(2.5, 8, q); };
  const at = (t) => { const k = c(t); return [mix(0.5, 1.95, k), mix(0.5, 1.07, smooth(0, 0.55, k)) + Math.sin(k * Math.PI) * 0.3, mix(-2.0, -4.5, k)]; };
  s.mover((g) => bowl(g, { r: 0.19, h: 0.12, fill: '#c08a42', col: '#a5734a' }), (t, m) => m.sc(smooth(0, 0.8, t % P) * smooth(P, P - 0.7, t % P)).at(...at(t)));
  steam(s, [0, 0, 0], { n: 12, r: 0.12, size: 0.1, a: 0.34, move: (t) => { const p = at(t); return [p[0], p[1] + 0.12, p[2]]; }, fade: (t) => smooth(0.5, 1.4, t % P) * smooth(P - 0.4, P - 1.4, t % P) });
  steam(s, [-0.25, 0.85, -2.35], { r: 0.5 });
  bubbles(s, [-0.25, 0.79, -2.35], 0.5);
  s.lamp([-0.25, 0.2, -2.35], { i: 3.4, r: 4, glow: 0.7, glowI: 0.3 });
  s.mark('Plenty of water in the broth', [-0.25, 1.3, -2.35]).mark('Some for the neighbours', [1.95, 1.62, -4.5]);
}

function twoHouses(s) {
  ground(s, { earth: ['#a98d63', '#8c734d'], hills: 7, from: 40, bump: 0.14, green: (x, z) => 0.9 * smooth(-0.4, -1.6, x) * smooth(0, -3, z) * smooth(-9, -7.5, x) });
  s.sky({ ...moonlit(26, 46, 0.035, 0.6), sunI: 0.75, ambI: 0.55 }).look(0, 0).stand(0, 1.64, 1.6).hear('crickets');
  s.add((g) => {
    // the living
    g.stand(-3.1, -6.4, 0.24, 1, (k) => house(k, { w: 5, h: 3, lit: '#ffbf66', open: 1.25, windows: 2 }));
    for (const [x, z] of [[-4.7, -3.5], [-1.15, -4.2]]) g.stand(x, z, 0, 1, (k) => bush(k, { R: 0.5, leaf: '#5d8a3a', light: '#b6d86c' }));
    scatter(g, 90, 0, 3.4, (x, z, r) => g.stand(x - 3.4, z - 2.4, 0, 1, (k) => flower(k, { h: 0.3, col: r.pick(['#f6e6c0', '#f0b8a0', '#f0d35a']) })), (x, z) => x < 2.4 && z > -2.4 && z < 1.6);
    g.stand(-6.4, -5, 0, 1, (k) => tree(k, { h: 5, spread: 2.5, fruit: '#d8702a' }));
    g.stand(-1.9, -3.9, 0, 1, (k) => jar(k, { h: 0.56 }));
    // the dead
    g.stand(3.1, -6.4, -0.24, 1, (k) => house(k, { w: 5, h: 2.8, col: '#8f8271', windows: 2, beams: false }));
    g.stand(5.9, -4.6, 0, 1, (k) => tree(k, { h: 4.6, spread: 2.2, shape: 'bare', n: 9, bark: '#5b5148' }));
    g.stand(1.5, -4.1, 0.5, 1, (k) => jar(k, { h: 0.6, broken: true, col: '#7d6a58' }));
    for (let i = 0; i < 24; i++) g.stand(1 + g.r() * 4, -2 - g.r() * 2.4, 0, 1, (k) => rock(k, { R: 0.07 + k.r() * 0.16, col: '#7d7265' }));
    for (const [x, z] of [[2.2, -3.2], [4.4, -3.7]]) g.stand(x, z, 0, 1, (k) => thorn(k, { R: 0.35 }));
    town(g, { n: 14, from: 70, to: 290, near: 15, far: 28, lit: '#e8a04a' });
  });
  s.lamp([-3.0, 1.7, -3.7], { col: '#ffb45a', i: 15, r: 5.6, glow: 1.5, glowI: 0.4, flick: 0.12 });
  s.lamp([-4.4, 1.6, -4.4], { col: '#ffb45a', i: 4, r: 5, glow: 0 });
  s.drift({ mode: 2, n: 40, pos: [-3.4, 1.4, -3], box: [5, 2, 3], size: 0.02, col: '#ffe0a0', a: 0.9, add: true, bright: 1.3 });
  s.mark('Where Allah is remembered', [-3, 3.55, -4.4]).mark('Where He is not', [3, 3.35, -4.4]);
}

function nightfall(s) {
  const P = 26;
  ground(s, { earth: ['#a98d63', '#8c734d'], hills: 7, from: 40, bump: 0.1, shape: (x, z, y) => y - 0.16 });
  s.ground((x, z) => (Math.abs(x) < 3.4 && Math.abs(z) < 3.7 ? 0 : -0.14));
  s.sky({ cover: 0.3 }).look(4, -12).stand(0, 1.55, 2.2).hear('crickets');
  const ev = { ...SKY.dusk, az: 14, el: 7, sunI: 1.5, ambI: 0.42, expo: 1.05 };
  const nt = { ...SKY.night, az: 14, el: 22, sunI: 0.8, ambI: 0.34, expo: 1.35 };
  s.day(P, [[0, ev], [3, ev], [9, nt], [P - 2, nt]]);
  room(s, { w: 5.2, d: 6.2, h: 2.75, warm: 0, holes: [{ side: 0, x: 1.1, y: 0, w: 1.05, h: 2 }, { side: 3, x: -0.6, y: 1.25, w: 0.6, h: 0.75, bars: 2 }] });
  s.add((g) => {
    g.stand(-1.5, -2.25, 0, 1, (k) => jar(k, { h: 0.8, r: 0.27 }));
    g.stand(-0.85, -2.35, 0, 1, (k) => jar(k, { h: 0.6, r: 0.22, col: '#a4562f' }));
    g.stand(-2.1, -1.7, 0, 1, (k) => bowl(k, { r: 0.22, h: 0.15, fill: '#e9e2d0' }));
    g.put([-2.45, 1.95, -0.3], Math.PI / 2, 1, (k) => waterskin(k));
    g.col('#6b4a2e').tube([[-2.6, 2.0, -0.3], [-2.4, 2.0, -0.3]], 0.03, 5);
    g.stand(0.1, 0.1, 0, 1, (k) => rug(k, { w: 1.6, l: 2.4 }));
    g.stand(-1.0, -0.9, 0, 1, (k) => { k.col('#8b6239').box(0.5, 0.36, 0.4, { soft: 0.02 }); k.put([0, 0.36, 0], -0.6, 1, (q) => oilLamp(q, { s: 2, on: false })); });
    for (let i = 0; i < 3; i++) g.stand(1.9, -0.3 + i * 0.9, 1.57, 1, (k) => rug(k, { w: 0.55, l: 1.15, plain: true, a: '#a8743c', b: '#dcc48c' }));
  });
  s.add((g) => {
    shelf(g, 2.42, 1.35, 1.9, Math.PI / 2, 1.5, [pot(0.28), dish(0.12), woven(0.12), pot(0.22)]);
    shelf(g, -0.4, 1.4, 2.93, 0, 2.2, [woven(0.14), pot(0.3), dish(0.13), pot(0.24), dish(0.11)]);
    g.stand(1.6, 2.6, 0, 1, (k) => k.col('#8b6239').box(1.0, 0.5, 0.5, { soft: 0.02 }));
    g.stand(-1.9, 2.5, 0, 1, (k) => jar(k, { h: 0.7 }));
    g.stand(-2.2, 1.5, 0, 1, (k) => basket(k, { r: 0.28, h: 0.3 }));
  });
  const shut = (t) => smooth(3, 5.4, t % P) * smooth(P - 0.2, P - 2, t % P);
  s.mover((g) => g.at(0.52, 0, 0) && door(g, { w: 1.04, h: 1.98 }), (t, m) => m.ry((1 - shut(t)) * 1.75).at(0.58, 0, -3.15));
  // lids come down, one after another
  [[-1.5, 0.8, -2.25, 0.2, 0], [-0.85, 0.6, -2.35, 0.17, 1], [-2.1, 0.14, -1.7, 0.27, 2]].forEach(([x, y, z, r, i]) => s.mover((g) => g.col('#8d6f4b').lathe([[r, 0], [r, 0.022], [r * 0.3, 0.045], [r * 0.18, 0.1], [0, 0.11]], 16), (t, m) => { const k = smooth(6.5 + i * 1.5, 8.4 + i * 1.5, t % P) * smooth(P - 0.2, P - 1.6, t % P); m.sc(smooth(0, 0.12, k)).at(x + (1 - k) * 0.1, y + (1 - k) * 0.6, z); }));
  const burn = (t) => 1 - smooth(15, 16, t % P) * (1 - smooth(P - 1.2, P - 0.2, t % P));
  s.mover((g) => flame(g, [0, 0, 0], 0.11), (t, m) => m.sc(Math.max(0.001, burn(t))).at(-0.79, 0.47, -0.76));
  s.lamp([-0.79, 0.6, -0.76], { i: 6.5, r: 7, glow: 0.5, glowI: 0.75 });
  s.tick((t, p) => { p.lamps[0].k = burn(t); p.glows[0].k = burn(t); });
  s.mover((g) => mouse(g, { s: 1.5 }), (t, m) => { const q = t % P; const k = smooth(18, 21, q); m.ry(heading(-1, 0.25)).at(mix(1.2, -2.3, k), 0.012, mix(-1.5, -0.85, k)).hide(q < 18 || q > 21); });
  s.from = 6;
  s.mark('Cover the vessels', [-1.25, 1.35, -2.2]).mark('Shut the doors', [1.1, 2.2, -2.9]).mark('Put out the lamps', [-0.9, 0.95, -0.85]);
}

function enough(s) {
  s.ground(() => 0);
  s.sky({ ...SKY.late, az: 84, el: 30, ambI: 0.95, expo: 0.95 }).look(0, -27).stand(0, 1.6, 1.0).hear('birds');
  room(s, { w: 5.6, d: 6.4, h: 2.8, holes: [{ side: 1, x: -0.9, y: 1.0, w: 1.0, h: 1.05 }, { side: 0, x: -1.3, y: 0, w: 1, h: 2 }] });
  ground(s, { earth: 'earth', hills: 6, from: 30, bump: 0.05, shape: (x, z, y) => y - 0.16 });
  s.ground((x, z) => (Math.abs(x) < 3.4 && Math.abs(z) < 3.7 ? 0 : -0.14));
  s.add((g) => {
    g.stand(0, -1.25, 0, 1, (k) => rug(k, { w: 2.7, l: 2.6 }));
    // the one dish, and it stays one dish
    g.put([0, 0.03, -1.25], 0, 1, (k) => { plate(k, { r: 0.46 }); k.put([0, 0.05, 0], 0, [1, 0.42, 1], (q) => q.col('#e6c98a').ball(0.34, { n: 18, bump: (x, y, z) => (noise(x * 9, z * 9 + y * 4) - 0.5) * 0.14 })); for (let i = 0; i < 11; i++) k.put([Math.cos(i * 2.4) * 0.17, 0.16, Math.sin(i * 2.4) * 0.17], i, 1, (q) => q.col('#8a4a2a', 0.3).ball(0.05, { n: 7, flat: true })); });
    for (const [x, z] of [[-0.85, -1.9], [0.9, -1.85]]) g.put([x, 0.03, z], 0, 1, (k) => { bread(k, { r: 0.16 }); k.put([0.03, 0.03, 0.02], 0, 1, (q) => bread(q, { r: 0.15 })); });
    shelf(g, -2.62, 1.3, 0.3, Math.PI / 2, 2.0, [pot(0.3), dish(0.13), pot(0.24), woven(0.13)]);
    shelf(g, 0.2, 1.35, 3.03, 0, 2.6, [woven(0.15), pot(0.26), dish(0.14), pot(0.32), dish(0.12), woven(0.12)]);
    g.stand(-2.25, 1.9, 0, 1, (k) => jar(k, { h: 0.85 }));
    g.stand(2.3, 1.2, 0, 1, (k) => sack(k, { open: '#d8b868' }));
    g.stand(2.25, 2.0, 0, 1, (k) => sack(k, { h: 0.5 }));
    g.stand(1.2, 2.75, 0, 1, (k) => jar(k, { h: 0.6, col: '#96502e' }));
    g.stand(-2.2, -2.3, 0, 1, (k) => jar(k, { h: 0.7 }));
    g.stand(2.1, -2.6, 0.2, 1, (k) => k.col('#8b6239').box(0.9, 0.5, 0.42));
  });
  shaft(s, [2.75, 2.05, -1.4], [2.75, 2.05, -0.4], 1.05, [-0.86, -0.5, 0.1], { alpha: 0.13 });
  const P = 20;
  const seat = (x, z, i, col) => s.mover((g) => { cushion(g, { w: 0.62, col }); g.put([-x * 0.3, 0.0, -(z + 1.25) * 0.3], 0, 1, (k) => bowl(k, { r: 0.1, h: 0.07, fill: '#e6c98a', level: 0.9 })); }, (t, m) => { const q = t % P; const k = i < 2 ? 1 : smooth(i * 5 - 6, i * 5 - 4.6, q) * smooth(P - 0.3, P - 1.4, q); m.sc(k).at(x + (1 - k) * x * 0.7, 0.02, z); });
  seat(-1.05, -1.1, 0, '#9c3d28');
  seat(1.05, -1.1, 1, '#2f5f6a');
  seat(-0.42, -2.35, 2, '#8c6a2e');
  seat(0.48, -2.35, 3, '#6d3f5c');
  steam(s, [0, 0.26, -1.25], { n: 14, r: 0.3, size: 0.12, a: 0.26 });
  s.mark('Food for two', [0, 0.62, -1.25]);
}

function bed(s) {
  ground(s, { earth: 'earth', hills: 6, from: 30, bump: 0.05, shape: (x, z, y) => y - 0.16 });
  s.ground((x, z) => (Math.abs(x) < 3.4 && Math.abs(z) < 3.7 ? 0 : -0.14));
  s.sky({ ...SKY.dawn, az: 120, el: 24, sunI: 3.0, ambI: 0.95, expo: 1.0 }).look(-10, -19).stand(0, 1.5, 1.2).hear('birds');
  room(s, { w: 4.4, d: 5, h: 2.5, roof: 'palm', col: '#bd9666', holes: [{ side: 1, x: 0.5, y: 1.05, w: 0.7, h: 0.8, bars: 2 }, { side: 2, x: 1, y: 0, w: 0.95, h: 1.9 }] });
  s.add((g) => {
    // a bed of tanned leather on the floor, its filling showing at one corner
    g.put([-0.75, 0.0, -1.35], 0.12, 1, (k) => {
      const rows = [];
      for (let i = 0; i <= 22; i++) rows.push(Array.from({ length: 15 }, (_, j) => { const u = j / 14 - 0.5; const v = i / 22 - 0.5; const e = smooth(0.5, 0.4, Math.abs(u)) * smooth(0.5, 0.45, Math.abs(v)); return [u * 1.02, 0.02 + e * (0.12 + (noise(u * 5 + 3, v * 8) - 0.5) * 0.06), v * 2.0]; }));
      k.col('#7d5232', 0.22).sheet(rows, { colour: (v, u) => blend('#7d5232', '#a0703f', noise(u * 9, v * 14)) });
      for (let i = 0; i < 24; i++) k.col('#d8be8a').tube([[-0.51 + (i % 2) * 1.02, 0.03, -0.95 + i * 0.083], [-0.475 + (i % 2) * 0.95, 0.06, -0.92 + i * 0.083]], 0.006, 3);
      k.put([0, 0.15, -0.76], 0, 1, (q) => q.col('#8a5c38', 0.22).ball(0.3, { n: 16, sy: 0.3, sz: 0.55, bump: (x, y, z) => 0.1 * Math.abs(Math.sin(Math.atan2(z, x) * 2)) }));
      for (let i = 0; i < 70; i++) { const a = k.r() * 6.28; const d = k.r() * 0.17; const x = 0.5 + Math.cos(a) * d; const z = 0.9 + Math.sin(a) * d; k.col(blend('#b08a50', '#6d4f2c', k.r())).tube([[x, 0.03 + k.r() * 0.05, z], [x + (k.r() - 0.5) * 0.14, 0.05 + k.r() * 0.08, z + (k.r() - 0.5) * 0.14], [x + (k.r() - 0.5) * 0.22, 0.015, z + (k.r() - 0.5) * 0.22]], 0.004, 3, { cap: false }); }
    });
    g.put([-2.1, 1.75, 0.2], Math.PI / 2, 0.9, (k) => waterskin(k));
    // little else in the house
    g.stand(-1.75, 1.7, 0, 1, (k) => jar(k, { h: 0.72 }));
    g.stand(1.75, 1.5, 0, 1, (k) => basket(k, { r: 0.24, h: 0.26 }));
    g.stand(0.95, -2.1, 0, 1, (k) => jar(k, { h: 0.56 }));
    g.stand(1.3, -1.7, 0, 1, (k) => bowl(k, { r: 0.13, h: 0.09, fill: '#7fa9b0' }));
    g.stand(1.3, -0.3, 0.1, 1, (k) => rug(k, { w: 0.7, l: 1.3, plain: true, a: '#b99a5e', b: '#dcc48c' }));
  });
  shaft(s, [2.15, 1.85, 0.15], [2.15, 1.85, 0.85], 0.8, [-0.78, -0.46, -0.42], { alpha: 0.2 });
  s.reach = 12;
  s.mark('Leather', [-0.72, 0.46, -1.5]).mark('Filled with palm fibre', [-0.12, 0.3, -0.5]);
}

function noFire(s) {
  ground(s, { earth: ['#b39163', '#98764b'], hills: 6, from: 40, bump: 0.06 });
  const P = 36;
  const b = { ...SKY.night, sunI: 0.7, ambI: 0.8, az: -14, el: 30, moon: 0.036, moonAz: -4, moonPhase: 0.24, moonI: 2.6, stars: 1, cover: 0.12, zen: '#0c1534', hor: '#3a4672' };
  const c = (t0, n) => [[t0, { ...b, moonEl: 31, moonI: 0 }], [t0 + 2, { ...b, moonEl: 27, moonI: 2.6 }], [t0 + 9, { ...b, moonEl: 15, moonI: 2.6 }], [t0 + 11, { ...b, moonEl: 12, moonI: 0 }]];
  s.sky(b).look(-2, -2).stand(0, 1.56, 1).hear('crickets');
  s.day(P, [...c(0), ...c(12), ...c(24)]);
  s.add((g) => {
    for (const [x, z, a, w] of [[-3.9, -4.4, 0.75, 4], [4.1, -4.2, -0.75, 4], [-5.4, 0.8, 1.57, 4], [5.5, 1, -1.57, 4]]) g.stand(x, z, a, 1, (k) => house(k, { w, h: 2.3, d: 3.4, roof: 'palm', windows: 0, dh: 1.75 }));
    fence(g, [-2.4, -6.4], [2.6, -6.5], { stone: false, h: 1.15, col: '#b98f5b' });
    // the hearth, cold
    g.stand(0.85, -3.3, 0, 1.15, (k) => { campfire(k, { lit: false, r: 0.42, stones: 8 }); k.col('#8f8a84').put([0, 0.02, 0], 0, [1, 0.12, 1], (q) => q.ball(0.34, { n: 12 })); });
    g.stand(1.75, -3.8, 0, 1, (k) => { k.push().rz(1.35).at(0, -0.1, 0).col('#4a4038', 0.3).lathe([[0.1, 0], [0.24, 0.07], [0.28, 0.18], [0.24, 0.31], [0.25, 0.36], [0.23, 0.36], [0.2, 0.3]], 16).pop(); });
    // dates and water
    g.stand(-0.55, -2.95, 0.1, 1, (k) => rug(k, { w: 1.25, l: 1.0, plain: true, a: '#a98a50', b: '#d8c088' }));
    g.stand(-0.72, -2.95, 0, 1, (k) => { k.at(0, 0.03, 0); plate(k, { r: 0.22, metal: false, col: '#a5734a' }); dates(k, 20, 0.14, { y: 0.03, col: '#3f2214' }); });
    g.stand(-0.24, -2.9, 0, 1, (k) => k.at(0, 0.02, 0) && bowl(k, { r: 0.14, h: 0.1, fill: '#7fa9b0' }));
    town(g, { n: 16, from: -180, to: 180, near: 14, far: 28, palms: 0.12 });
    for (const [x, z] of [[-5.4, -8.4], [5.6, -9]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: 6.4 }));
  });
  // milk from the neighbours
  s.mover((g) => { bowl(g, { r: 0.18, h: 0.13, fill: '#f6f0e2', col: '#8a5a34' }); }, (t, m) => { const k = smooth(13, 18, t % P) * smooth(P - 0.3, P - 2, t % P); m.sc(smooth(0, 0.1, k)).at(mix(1.6, 0.18, k), mix(1.2, 0.02, smooth(0.25, 1, k)), mix(-6.4, -2.8, k)); });
  s.lamp([-0.6, 1.0, -2.2], { col: '#9db4e0', i: 1.6, r: 5, glow: 0, flick: 0 });
  s.from = 4;
  s.mark('No fire', [0.85, 0.72, -3.3]).mark('Dates and water', [-0.6, 0.4, -2.95]);
}

function oneDate(s) {
  ground(s, { earth: 'earth', hills: 6, from: 30, bump: 0.05, shape: (x, z, y) => y - 0.16 });
  s.ground((x, z) => (Math.abs(x) < 3.4 && Math.abs(z) < 3.7 ? 0 : -0.14));
  s.sky({ ...SKY.morning, az: 12, el: 34, ambI: 0.5, expo: 0.95 }).look(0, -24).stand(0, 1.35, 0.1).hear('birds');
  room(s, { w: 4.6, d: 5, h: 2.5, roof: 'palm', holes: [{ side: 0, x: 0, y: 0, w: 1.3, h: 2.05 }] });
  s.add((g) => {
    town(g, { n: 12, from: -60, to: 60, near: 9, far: 24 });
    g.stand(1.9, -5.4, 0, 1, (k) => palm(k, { h: 4.6 }));
    g.stand(0, -1.35, 0, 1, (k) => { k.col('#8b6239').box(1.15, 0.5, 0.62, { soft: 0.015 }); k.put([0, 0.5, 0], 0, 1, (q) => rug(q, { w: 1.0, l: 0.52, fringe: false, plain: true, a: '#b99a5e', b: '#e6d3a4' })); });
    for (const x of [-0.34, 0.34]) g.put([x, 0.525, -1.3], 0, 1, (k) => bowl(k, { r: 0.1, h: 0.05, col: '#a5734a' }));
    for (const [x, z, a] of [[-0.42, -2.25, 2.9], [0.02, -2.3, 3.2]]) g.stand(x + 0.25, z, a, 0.62, (k) => sandals(k));
    g.stand(0.92, -2.15, 3.0, 0.95, (k) => sandals(k));
    // a house with little in it
    shelf(g, -2.12, 1.15, 0.4, Math.PI / 2, 1.3, [dish(0.12), dish(0.1), pot(0.2)]);
    g.stand(-0.5, 1.55, 0.08, 1, (k) => rug(k, { w: 1.1, l: 1.5, plain: true, a: '#a98a50', b: '#d8c088' }));
    g.stand(1.8, 1.9, 0, 1, (k) => jar(k, { h: 0.78 }));
    g.stand(1.95, 0.9, 0, 1, (k) => jar(k, { h: 0.5, col: '#96502e' }));
    g.stand(-1.8, -2.0, 0, 1, (k) => jar(k, { h: 0.66 }));
    g.stand(1.85, -1.9, 0, 1, (k) => basket(k, { r: 0.26, h: 0.2 }));
  });
  const P = 12;
  const k = (t) => smooth(3, 7, t % P) * smooth(P - 0.2, P - 1.2, t % P);
  for (const q of [-1, 1]) s.mover((g) => { const rows = Array.from({ length: 9 }, (_, i) => { const a = (i / 8) * Math.PI - Math.PI / 2; return Array.from({ length: 13 }, (_, j) => { const b = (j / 12) * Math.PI; return [Math.cos(a) * Math.sin(b) * 0.032 * q, Math.sin(a) * Math.sin(b) * 0.032, Math.cos(b) * 0.062]; }); }); g.col('#5b2c16', 0.75).sheet(rows, { colour: (u, v) => blend('#4a2210', '#8a4a22', noise(u * 5, v * 9)) }); g.col('#c98a4a', 0.3).sheet([-1, 0, 1].map((v) => Array.from({ length: 9 }, (_, j) => { const b = (j / 8) * Math.PI; return [0.001 * q, v * Math.sin(b) * 0.031, Math.cos(b) * 0.061]; }))); if (q > 0) g.col('#8f6a42').put([0.002, 0, 0], 0, [0.45, 0.45, 1.6], (e) => e.ball(0.022, { n: 8 })); }, (t, m) => { const e = k(t); m.sc(2).rx(0.25).rz(-q * e * 0.35).ry(0.3 * (1 - e)).at(q * e * 0.34, 0.62 + Math.sin(e * Math.PI) * 0.16 + (1 - e) * 0.0, -1.3 + (1 - e) * 0.1); });
  shaft(s, [-0.6, 2.05, -2.55], [0.6, 2.05, -2.55], 1.9, [-0.12, -0.55, 0.8], { alpha: 0.1 });
  s.reach = 11;
  s.live = true;
  s.mark('A single date', [0, 0.92, -1.25]).mark('One half for each', [0, 0.24, -1.0]);
}

function beam(s) {
  ground(s, { earth: ['#c8a470', '#ae8856'], hills: 6, from: 40, bump: 0.06 });
  s.sky({ ...SKY.morning, az: -44, el: 44 }).look(-2, 7).stand(0, 1.62, 1.6).hear('city', 'birds');
  const P = 13;
  const k = (t) => smooth(2, 5.5, t % P) * smooth(P - 0.2, P - 1.8, t % P);
  s.add((g) => {
    // the neighbour's house, with the sockets that take the beams
    g.stand(2.9, -4.6, 0, 1, (q) => { const holes = [0, 1, 2, 3].map((i) => ({ x: -1.35 + i * 0.9, y: 2.3, w: 0.24, h: 0.24 })); q.put([-1.6, 0, 0], -Math.PI / 2, 1, (e) => wall(e, { w: 4.2, h: 3.2, d: 0.42, col: '#d2ac78', holes })); });
    g.stand(4.9, -4.6, 0, 1, (q) => block(q, { w: 3.9, h: 3.1, d: 4.1, col: '#d2ac78' }));
    // next door, a house still waiting for its roof
    g.stand(-2.9, -4.6, 0, 1, (q) => { q.put([0, 0, -2], 0, 1, (e) => wall(e, { w: 4.2, h: 2.55, d: 0.36, col: '#b98f60' })); q.put([-2, 0, 0], Math.PI / 2, 1, (e) => wall(e, { w: 4.2, h: 2.55, d: 0.36, col: '#b98f60' })); q.put([0.1, 0, 2], 0, 1, (e) => wall(e, { w: 4.4, h: 2.3, d: 0.36, col: '#b98f60', holes: [{ x: 0.4, y: 0, w: 1, h: 1.9 }] })); });
    for (const [i, z] of [[0, -5.95], [1, -5.05], [3, -3.25]]) g.col('#7a5433').tube([[-4.95, 2.42, z], [1.35, 2.42, z]], 0.1, 8);
    for (let i = 0; i < 4; i++) g.stand(-1.5 + i * 0.1, -1.1 - i * 0.28, 0.08, 1, (q) => q.col(blend('#8a6340', '#6b4a2e', q.r())).push().at(-1.8, 0.1, 0).rz(-Math.PI / 2).cyl(0.1, 0.09, 3.4, 8).pop());
    g.stand(1.9, -1.6, 0, 1, (q) => { for (let i = 0; i < 12; i++) q.put([(i % 4) * 0.36, Math.floor(i / 4) * 0.14, 0], 0, 1, (e) => e.col(blend('#b08458', '#8f6a45', e.r())).box(0.34, 0.13, 0.2)); });
    town(g, { n: 20, from: 50, to: 310, near: 13, far: 28 });
    for (const [x, z] of [[-7, -8], [8.6, -7.6], [0.2, -10]]) g.stand(x, z, 0, 1, (q) => palm(q, { h: 6.4 }));
  });
  s.mover((g) => g.push().at(-3.15, 0, 0).rz(-Math.PI / 2).col('#8f6640').cyl(0.105, 0.1, 6.35, 9).pop(), (t, m) => m.rz((1 - k(t)) * 0.07).at(-1.8 - (1 - k(t)) * 1.9, 2.42 + (1 - k(t)) * 0.5, -4.15));
  s.drift({ mode: 1, n: 20, pos: [1.2, 2.4, -4.15], box: [0.1, 0.15, 0.15], vel: [-0.25, -0.5, 0.1], life: 1.6, size: 0.09, shape: 3, col: '#dcc49a', a: 0.5, spread: 0.3, fade: (t) => smooth(5.0, 5.5, t % P) * smooth(7.6, 6, t % P) });
  s.live = true;
  s.mark('His beam', (t) => [-1.4 - (1 - k(t)) * 1.9, 2.95 + (1 - k(t)) * 0.5, -4.15]).mark("His neighbour's wall", [2.2, 3.55, -3.6]);
}

function sandalsAtDoor(s) {
  ground(s, { earth: ['#c8a470', '#ae8856'], hills: 6, from: 40, bump: 0.05, green: (x, z) => 0.8 * smooth(-4, -6, z) });
  s.sky({ ...SKY.late, az: -40, el: 32 }).look(0, -26).stand(0, 0.62, 0.1).hear('birds', 'wind');
  s.add((g) => {
    g.stand(0, 4.0, Math.PI, 1, (k) => house(k, { w: 7, h: 3, open: 0, windows: 2 }));
    // a step of stone, and a worn pair left on it
    g.stand(0, -0.85, 0, 1, (k) => { k.col('#b9a583').box(1.7, 0.14, 0.95, { soft: 0.03 }); });
    g.put([0, 0.14, -0.72], 3.0, 1.35, (k) => sandals(k, { col: '#8a5a32', gap: 0.1 }));
    pebbles(g, 260, 0.9, 6, '#b59d78', (x, z) => !(Math.abs(x) < 0.9 && z > -1.4 && z < 0), 0.03);
    meadow(g, 900, 3, 14, { h: 0.24 }, (x, z) => z < -4.4);
    for (const [x, z] of [[-3.6, -6], [3.8, -7], [-6, -2], [6.4, -3]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: 5 + k.r() * 1.5 }));
    g.stand(1.25, -1.15, 0, 1, (k) => jar(k, { h: 0.5 }));
    town(g, { n: 12, from: -60, to: 60, near: 18, far: 30 });
  });
  s.drift({ mode: 0, n: 50, box: [6, 2, 6], vel: [0.3, 0.02, 0.1], size: 0.008, col: '#ffeec2', a: 0.8, add: true, wob: 0.4 });
  s.mover((g) => g.put([0, 0, 0], 0, 1, (k) => { const w = 0.07; k.col('#a5792f').quad([-w, 0, 0], [0, 0.02, w * 0.5], [w, 0, 0], [0, 0, -w * 0.5]); }), (t, m) => { const q = (t / 7) % 1; m.ry(t * 1.4).at(mix(-1.4, 1.5, q), 0.16 + Math.abs(Math.sin(q * 9)) * 0.07, -0.78 + Math.sin(q * 5) * 0.14); });
  s.reach = 10;
  s.mark('The strap of a sandal', [0, 0.36, -0.7]);
}

function jabirPot(s) {
  const c = course([[-30, -11], [-12, -9.6], [0, -10.2], [12, -9.4], [30, -11]], 50);
  ground(s, { earth: ['#b98f5c', '#9a7346'], hills: 15, from: 40, bump: 0.16, shape: (x, z, y) => { const d = c.near(x, z)[0]; return y - 2.1 * smooth(2.2, 1.2, d) + 0.75 * smooth(4, 3, d) * smooth(1.9, 2.6, d); }, tint: (x, z, y, k) => blend('#7d5a38', k, smooth(1.6, 3.4, c.near(x, z)[0])) });
  s.sky({ ...SKY.late, az: 48, el: 26, cover: 0.5 }).look(-3, -17).stand(0, 1.6, 0.9).hear('fire');
  s.add((g) => {
    g.stand(-0.55, -2.45, 0, 2.0, (k) => cookpot(k, { fill: '#a8622e' }));
    g.stand(1.6, -3.0, -0.35, 1.15, (k) => oven(k));
    g.stand(2.9, -2.5, 0.1, 1, (k) => { k.col('#8b6239').box(0.8, 0.42, 0.55, { soft: 0.02 }); k.put([0, 0.42, 0], 0, 1, (q) => basket(q, { r: 0.33, h: 0.12, fill: (e, h) => e.put([0, h - 0.03, 0], 0, [1, 0.5, 1], (b) => b.col('#ead9b0').ball(0.25, { n: 14 })) })); });
    for (let i = 0; i < 26; i++) { const a = -0.9 + (i % 9) * 0.25; const d = 4.6 + Math.floor(i / 9) * 0.95; g.stand(Math.sin(a) * d - 0.3, -Math.cos(a) * d + 0.2, 0, 1, (k) => bowl(k, { r: 0.15, h: 0.1, fill: i % 3 ? '#a8622e' : null, col: k.r() < 0.5 ? '#a5734a' : '#8a5a34' })); }
    for (let i = 0; i < 9; i++) g.stand(-8 + i * 2, -7.3 + g.r() * 0.3, 0.2, 1, (k) => { if (i % 2) k.push().rz(0.5).col('#7d5a36').cyl(0.022, 0.02, 1.2, 6).col('#6e6a63').mat(M.METAL).box(0.2, 0.05, 0.16).pop(); else basket(k, { r: 0.3, h: 0.26 }); });
    g.stand(-6.2, -4.6, 0.8, 1, (k) => house(k, { w: 4.8, h: 2.6, open: 0.9 }));
    g.stand(-2.3, -3.3, 0.4, 1, (k) => bundle(k, { L: 1.2 }));
    for (const [x, z] of [[6, -6], [-9, -3], [7.4, 1]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: 6.4 }));
    town(g, { n: 16, from: 80, to: 280, near: 14, far: 28 });
    pebbles(g, 110, 1, 9, '#a88a62');
  });
  bubbles(s, [-0.55, 1.07, -2.45], 0.72, 60);
  steam(s, [-0.55, 1.15, -2.45], { n: 44, r: 0.75, size: 0.3, a: 0.34, up: 0.7 });
  s.lamp([-0.55, 0.3, -2.4], { i: 6, r: 5, glow: 1.0, glowI: 0.35 });
  s.lamp([1.45, 0.45, -2.2], { col: '#ff8a34', i: 5, r: 4, glow: 0.5, glowI: 0.5 });
  // loaf after loaf
  for (let i = 0; i < 6; i++) s.mover((g) => bread(g, { r: 0.19 }), (t, m) => { const q = ((t / 15 + i / 6) % 1); const k = smooth(0.02, 0.3, q); m.sc(smooth(0, 0.05, q) * smooth(1, 0.97, q)).rx((1 - k) * -0.9).at(mix(1.5, 0.72, k), mix(0.75, 0.06 + (1 - Math.min(1, (q - 0.3) / 0.7)) * 0.16, k) + Math.sin(k * Math.PI) * 0.55, mix(-2.8, -1.75, k)); });
  s.add((g) => g.stand(0.72, -1.75, 0, 1, (k) => plate(k, { r: 0.28, metal: false, col: '#a5734a' })));
  s.mark('Still bubbling, as it was', [-0.55, 1.75, -2.45]).mark('Still being baked', [1.6, 1.5, -3.0]).mark('The Trench', [3, 0.7, -9.6]);
}

export default { broth, twoHouses, nightfall, enough, bed, noFire, oneDate, beam, sandals: sandalsAtDoor, jabirPot };
