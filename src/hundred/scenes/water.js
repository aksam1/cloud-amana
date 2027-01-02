// Wells, springs and rain.
import { M, blend, clamp, cloudHeap, course, facing, fbm, grow, ground, lit, mix, moonlit, motes, noise, pool, rain, shaft, SKY, smooth, stream } from './kit.js';
import river from './river.js';
import { arch, awning, bird, block, bowl, bucket, bush, camel, circling, cow, dog, fence, flock, flower, grass, hang, heading, house, jar, meadow, palm, pebbles, pillar, plates, reeds, rock, rope, rug, sandals, scatter, sheep, thorn, town, tree, wall, waterskin, well, crag } from '../props.js';

/** A leather shoe, the kind that covers the ankle, open at the top. */
function shoe(g, { col = '#6f4528', fill = null } = {}) {
  g.col(col, 0.22).mat(M.MATTE, 0).tube([[0.27, 0.045, 0], [0.2, 0.06, 0], [0.08, 0.075, 0], [-0.02, 0.08, 0], [-0.07, 0.085, 0]], [0.03, 0.055, 0.066, 0.07, 0.06], 10, { squash: [0.8, 1] });
  g.put([-0.02, 0.07, 0], 0, [1.1, 1, 0.9], (k) => k.lathe([[0.066, 0], [0.07, 0.1], [0.078, 0.22], [0.084, 0.235], [0.078, 0.25], [0.07, 0.22], [0.062, 0.1]], 14));
  g.col('#4a2c18').put([0.1, 0, 0], 0, [1, 1, 0.42], (k) => k.ball(0.19, { n: 12, sy: 0.07 }));
  if (fill) g.col(fill, 0.9).put([-0.02, 0.28, 0], 0, [1.1, 1, 0.9], (k) => k.lathe([[0.073, 0], [0, 0.002]], 14));
}

function thirst(s) {
  const f = ground(s, { earth: 'red', hills: 7, from: 30, bump: 0.35, g1: '#8a7f45', green: (x, z) => 0.16 * smooth(0.55, 0.8, noise(x * 0.2, z * 0.2)) });
  s.sky({ ...SKY.noon, az: -35, el: 58, hor: '#f0dcb4', fog: 0.006, haze: 0.9, cover: 0.12, wind: 0.35 }).look(9, -16).stand(0, 1.5, 0).hear('desert');
  s.add((g) => {
    g.stand(-0.45, -4.7, 0.35, 1, (k) => well(k, { R: 1.05, h: 0.62, frame: false, col: '#a98f6d' }));
    g.stand(0.3, -2.5, 2.7, 1.25, (k) => shoe(k, { fill: '#7fa9b0' }));
    // the wet trail from the mouth of the well to the shoe
    for (let i = 0; i < 7; i++) g.stand(mix(0.1, 0.5, g.r()), mix(-3.5, -2.1, i / 6), g.r() * 6, 1, (k) => k.col('#6a3f24', 0.5).put([0, 0.008, 0], 0, [1, 0.03, 0.8], (q) => q.ball(0.05 + k.r() * 0.05, { n: 8 })));
    g.stand(0.3, -2.5, 0, 1, (k) => k.col('#6a3f24', 0.4).put([0, 0.004, 0], 0, [1.25, 0.02, 0.9], (q) => q.ball(0.27, { n: 14 })));
    g.stand(5.6, -9.5, 0, 1, (k) => tree(k, { h: 4.6, spread: 3.2, shape: 'flat', leaf: '#77803f', light: '#b6ab62' }));
    g.stand(-9, -15, 0, 1, (k) => tree(k, { h: 4, spread: 2.8, shape: 'flat', leaf: '#77803f', light: '#b6ab62' }));
    g.stand(-7.5, 8, 0, 1, (k) => tree(k, { h: 4.4, spread: 3, shape: 'flat', leaf: '#77803f', light: '#b6ab62' }));
    scatter(g, 22, 4, 26, (x, z, r) => g.stand(x, z, 0, 1, (k) => thorn(k, { R: 0.3 + r() * 0.4 })));
    scatter(g, 40, 3, 24, (x, z, r) => g.stand(x, z, 0, 1, (k) => rock(k, { R: 0.1 + r() * 0.35, col: '#a0704c' }), 0.04), (x, z) => Math.hypot(x + 0.5, z + 4.1) > 1.9);
    pebbles(g, 220, 1, 9, '#a87a55');
    meadow(g, 260, 3, 18, { h: 0.2, n: 5, col: '#9a8a4c', tip: '#cdb874' });
  });
  // the dog, drinking: its head goes down to the shoe and comes up
  s.mover((g) => dog(g, { s: 1.28, col: '#a87843', head: -0.1 }), (t, m) => m.rz(-0.1 - 0.16 * smooth(-0.3, 0.5, Math.sin(t * 0.55)) + Math.sin(t * 9) * 0.008).ry(heading(-0.62, 0.3)).at(1.02, f(1.02, -2.86) - 0.01, -2.86));
  s.drift({ mode: 1, n: 7, pos: [0.3, 0.36, -2.5], box: [0.06, 0, 0.06], vel: [0, -0.45, 0], life: 0.6, size: 0.014, col: '#d6eef2', a: 0.9, wob: 0 });
  s.drift({ mode: 0, n: 90, box: [22, 1.6, 22], pos: [0, 0.8, 0], vel: [0.9, 0.03, 0.2], size: 0.02, col: '#e0b689', a: 0.35, wob: 0.3 });
  s.mover((g) => flock(g, { n: 4, spread: 6, s: 2.4 }), circling(30, 17, 0.09), { gait: 3, flap: 0.12, cast: false });
  s.mark('The well', [-0.45, 1.15, -4.7]).mark('His shoe, filled with water', [0.3, 0.02, -2.2]).mark('The thirsty dog', [1.2, 1.2, -2.95]);
}

function threeLands(s) {
  // one rain over three kinds of ground: to the left it takes the water in, ahead it holds it, to the right nothing stays
  const az = (x, z) => (Math.atan2(x, -z) * 180) / Math.PI;
  const wedge = (x, z, c, w) => smooth(w + 7, w - 4, Math.abs(((az(x, z) - c + 540) % 360) - 180));
  const good = (x, z) => wedge(x, z, -75, 52);
  const hard = (x, z) => wedge(x, z, 14, 34);
  const flat = (x, z) => wedge(x, z, 100, 52);
  const pans = [[1.2, -6.2, 2.5], [4.6, -11.5, 3.6], [-0.6, -12.5, 2.4]];
  const f = ground(s, {
    earth: ['#a88355', '#8d6a42'], hills: 9, from: 34, bump: 0.55,
    shape: (x, z, y) => {
      let q = mix(y, y * 0.15, flat(x, z));
      q += hard(x, z) * 0.35 * smooth(2.5, 5, Math.hypot(x, z)) * smooth(40, 20, Math.hypot(x, z));
      for (const [a, b, R] of pans) q = mix(q, -0.42, smooth(R + 0.9, R - 0.9, Math.hypot(x - a, z - b)));
      return q;
    },
    green: (x, z) => good(x, z) * smooth(1, 4, Math.hypot(x, z)),
    tint: (x, z, y, c) => {
      c = blend(c, blend('#8d8474', '#6f675a', noise(x * 0.8, z * 0.8)), hard(x, z) * 0.85 * smooth(1, 3, Math.hypot(x, z)));
      c = blend(c, '#d6bf94', flat(x, z) * 0.9);
      return blend(c, '#7d6244', flat(x, z) * smooth(24, 15, Math.hypot(x, z)) * 0.9 + 0);
    },
  });
  s.sky({ ...SKY.grey, sunI: 1.25, ambI: 1.0, zen: '#6d8098', hor: '#d8d6c6', cover: 0.8, az: -20, fog: 0.008, wind: 0.7, wet: 0.35 }).look(-46, -9).stand(0, 1.9, 0).hear('rain', 'birds');
  s.add((g) => {
    meadow(g, 5200, 2.4, 24, { h: 0.38, n: 6, col: '#5f8434', tip: '#b2c462' }, (x, z) => good(x, z) > 0.5 + g.r() * 0.3);
    scatter(g, 260, 2.5, 14, (x, z, r) => g.stand(x, z, 0, 1, (k) => flower(k, { h: 0.25 + r() * 0.2, col: r.pick(['#f0d35a', '#e9e2cf', '#c9574a', '#8c6fc0']), size: 0.05 })), (x, z) => good(x, z) > 0.8);
    for (const [a, d] of [[-100, 13], [-62, 17], [-80, 22], [-44, 20], [-118, 19]]) {
      const x = Math.sin((a * Math.PI) / 180) * d;
      const z = -Math.cos((a * Math.PI) / 180) * d;
      g.stand(x, z, 0, 1, (k) => tree(k, { h: 4.5 + k.r() * 2, spread: 2.5 }));
    }
    scatter(g, 90, 4, 22, (x, z, r) => g.stand(x, z, 0, 1, (k) => rock(k, { R: 0.15 + r() * 0.6, col: '#8c8373', flat: 0.5 }), 0.06), (x, z) => hard(x, z) > 0.7 && pans.every(([a, b, R]) => Math.hypot(x - a, z - b) > R + 0.3));
    pebbles(g, 150, 2, 12, '#9a8e79', (x, z) => hard(x, z) > 0.5);
    plates(g, -6, -14, 20, 20, { size: 1.0, ok: (x, z) => flat(x, z) > 0.6 && Math.hypot(x, z) < 19 && Math.hypot(x, z) > 0.8 });
  });
  for (const [a, b, R] of pans) pool(s, a, -0.02, b, R + 0.5, { wob: 0.1, col: '#3f7078', edge: '#77826f', move: (t, m) => m.at(0, -0.24 + 0.24 * grow(t, 46, 2, 18), 0) });
  s.add((g) => {
    g.stand(3.6, -6.9, heading(-1, 0.25), 1, (k) => sheep(k, { eat: true }));
    g.stand(3.9, -5.9, heading(-1, -0.1), 0.94, (k) => sheep(k, { eat: true, col: '#d8c9a8' }));
    g.stand(-1.9, -6.2, heading(1, 0), 1, (k) => jar(k, { h: 0.55 }));
    g.stand(8.0, -12.9, heading(-1, 0.25), 1, (k) => camel(k, { eat: true }));
  });
  // new shoots that stand up as the rain goes in
  for (const k of [0, 1, 2])
    s.mover((g) => meadow(g, 900, 2, 15, { h: 0.6, n: 6, col: '#6f9a38', tip: '#cfdc78' }, (x, z) => good(x, z) > 0.85), (t, m) => m.sc(1, 0.05 + 0.95 * grow(t, 46, 4 + k * 6, 16 + k * 6), 1), { cast: false });
  rain(s, { n: 900, a: 0.42, vel: [0.6, -10, 0.2] });
  s.mark('It took the water in', [-7, 1.3, -2.4]).mark('It held the water for others', [1.4, 0.75, -6.4]).mark('Flats that keep nothing', [7, 0.5, 1.2]);
}

function zamzam(s) {
  // the valley with no house and no tree in it, and the spring as it would have run
  const c = course([[0.2, -2.6], [-0.9, -4.6], [0.6, -7.4], [3.2, -10.5], [2.2, -16], [5.6, -24], [4, -36], [9, -56]]);
  const wide = (t) => 0.55 + t * 2.1;
  const f = ground(s, {
    earth: ['#b99a72', '#9d7f5c'], hills: 46, from: 16, ridged: true, rough: 0.02, seed: 3, bump: 0.5, rock: '#8b745a',
    shape: (x, z, y) => {
      const a = Math.atan2(x, -z);
      const gap = smooth(0.9, 0.2, Math.abs(a - 0.14)) + smooth(0.5, 0.1, Math.abs(Math.abs(a) - 3.0));
      let q = mix(y, y * 0.1, clamp(gap));
      const [d, t] = c.near(x, z);
      const w = wide(t);
      q -= 0.62 * smooth(w + 0.75, w - 0.25, d) * smooth(0, 0.03, t + 0.02);
      q += 0.26 * smooth(0.55, 0.1, Math.abs(Math.hypot(x - 0.2, z + 2.6) - 1.35)) * smooth(-2.9, -2.2, z); // the earth scooped up around it
      return q - 0.02;
    },
    tint: (x, z, y, col) => {
      const [d, t] = c.near(x, z);
      return blend('#7b6145', col, smooth(wide(t) - 0.2, wide(t) + 1.1, d));
    },
  });
  s.sky({ ...SKY.late, az: 62, el: 27, zen: '#4b7db8', hor: '#f3d9b0', cover: 0.22, fog: 0.0055 }).look(6, -16).stand(0, 1.62, 0.5).hear('spring', 'birds');
  stream(s, c, { head: true, half: (t) => wide(t) + 0.55, y: () => -0.3, col: '#2b7c86', edge: '#6d8d76', flow: [0.25, -1.1], rip: 0.5, foam: 0.5, bank: '#6b5136', bankA: 0.5 });
  s.add((g) => {
    scatter(g, 260, 2.4, 40, (x, z, r) => g.stand(x, z, 0, 1, (k) => rock(k, { R: 0.12 + r() * 0.5 + Math.hypot(x, z) * 0.014, col: r.pick(['#8f775b', '#a58b6a', '#7d6850']) }), 0.05), (x, z) => c.near(x, z)[0] > wide(c.near(x, z)[1]) + 0.4);
    for (let i = 0; i < 60; i++) {
      const [x, z] = c.L[Math.floor(g.r() * 46) + 2];
      const q = g.r.sign() * (wide(0.3) * 0.9 + g.r() * 0.5);
      g.stand(x + q, z + g.r() - 0.5, 0, 1, (k) => rock(k, { R: 0.1 + k.r() * 0.16, col: '#75624c' }));
    }
    pebbles(g, 320, 1.3, 9, '#a08868');
  });
  s.drift({ mode: 1, n: 60, pos: [0.2, -0.24, -2.6], box: [0.5, 0, 0.5], vel: [0, 0.35, 0], life: 0.9, size: 0.03, col: '#f2fbfb', a: 0.75, spread: 0.45, wob: 0.05 });
  s.mover((g) => flock(g, { n: 9, spread: 5, s: 1.4, col: '#8a8074' }), circling(13, 9, 0.2), { gait: 12, flap: 0.18, cast: false });
  s.mark('Zamzam', [0.2, 0.62, -2.6]).mark('A flowing spring', [2.9, 0.5, -11]);
}

function tabuk(s) {
  // a thread of water in a dry valley; it swells, and the valley fills with gardens
  const c = course([[-0.4, -2.0], [0.5, -4.2], [-1.2, -7.5], [-3.4, -11], [-2.4, -17], [-7, -26], [-10, -44]]);
  const w = (t) => 0.5 + t * 2.6;
  const loop = 52;
  ground(s, {
    earth: ['#c99a62', '#b07d49'], hills: 30, from: 30, ridged: true, rough: 0.012, seed: 8, rock: '#a8663c', bump: 0.5,
    shape: (x, z, y) => {
      const [d, t] = c.near(x, z);
      return y - 0.75 * smooth(w(t) + 1.5, w(t) - 0.3, d);
    },
    tint: (x, z, y, k) => {
      const [d, t] = c.near(x, z);
      return blend('#8a5f38', k, smooth(0.1, w(t) + 1, d));
    },
  });
  s.sky({ ...SKY.morning, hor: '#f4dab0', cover: 0.25, az: -60, el: 33 }).look(-6, -13).stand(0.4, 1.66, 0.4).hear('spring', 'birds');
  // the thread, thin as a sandal strap
  stream(s, c, { half: (t) => 0.07 + t * 0.2, y: () => -0.66, col: '#3c6a70', edge: '#4f6a5c', flow: [-0.2, -0.6], rip: 0.3, foam: 0, move: (t, m) => m.hide(grow(t, loop, 5, 15) > 0.25) });
  stream(s, c, { head: true, half: (t) => w(t) + 1.1, y: () => 0, col: '#2c7a83', edge: '#6d8b6b', flow: [-0.3, -1.3], rip: 0.5, foam: 0.5, bank: '#40562c', bankA: 0.6, move: (t, m) => m.at(0, mix(-0.95, -0.3, grow(t, loop, 5, 15)), 0) });
  const clear = (x, z, m = 1.2) => c.near(x, z)[0] > w(c.near(x, z)[1]) + m;
  s.add((g) => {
    for (const [x, z, R, h] of [[-26, -34, 15, 15], [22, -40, 17, 19], [34, -12, 13, 12], [-38, -6, 16, 14], [-22, 34, 15, 16], [24, 30, 16, 13]]) g.put([x, -0.6, z], 0, 1, (k) => crag(k, { R, h, col: '#a8623a', top: '#d79a63', foot: '#c08a55', peak: 0.55, seed: x }));
    scatter(g, 70, 3, 26, (x, z, r) => g.stand(x, z, 0, 1, (k) => rock(k, { R: 0.12 + r() * 0.4, col: '#b07748' }), 0.05), (x, z) => clear(x, z, 0.3));
    pebbles(g, 260, 1.2, 9, '#bd8c5c');
    scatter(g, 16, 5, 20, (x, z) => g.stand(x, z, 0, 1, (k) => thorn(k, { R: 0.45 })), clear);
  });
  const beds = Array.from({ length: 9 }, (_, i) => i);
  for (const i of beds) {
    const at = (t, m) => m.sc(Math.max(0.001, grow(t, loop, 12 + i * 2.1, 19 + i * 2.1)));
    s.mover((g) => {
      const side = i % 2 ? 1 : -1;
      const p = c.L[6 + i * 5];
      const x0 = p[0] + side * (3.2 + i * 0.5);
      for (const [dx, dz] of [[0, 0], [side * 2.6, -1.6], [side * 1.2, 2.2]]) g.stand(x0 + dx, p[1] + dz, 0, 1, (k) => palm(k, { h: 4.4 + k.r() * 3, lean: 0.6, far: i > 1 }));
      for (let q = 0; q < 2; q++) g.stand(x0 - side * (0.2 + q), p[1] + 1.2 - q * 2.2, 0, 1, (k) => bush(k, { R: 0.55 }));
      if (i % 3 === 1) g.stand(x0 + side * 3.6, p[1] + 1.5, 0, 1, (k) => tree(k, { h: 4, spread: 2, fruit: '#c4462f' }));
    }, at);
  }
  for (const k of [0, 1, 2]) s.mover((g) => {
    meadow(g, 1000, 1.6, 17 - k * 3, { h: 0.34, n: 5, col: '#5f8434', tip: '#b4c566' }, (x, z) => clear(x, z, 0.1) && c.near(x, z)[0] < w(c.near(x, z)[1]) + 6);
  }, (t, m) => m.sc(1, 0.02 + grow(t, loop, 10 + k * 5, 20 + k * 5), 1).at(0, grow(t, loop, 9, 12) < 0.02 ? -9 : 0, 0), { cast: false });
  s.mover((g) => flock(g, { n: 8, spread: 5 }), circling(18, 10, 0.16), { gait: 11, flap: 0.17, cast: false });
  motes(s);
  s.mark('The spring of Tabuk', [-0.2, 0.25, -3]).mark('Filled with gardens', [-5.5, 2.6, -13]);
}

function cloud(s) {
  const c = course([[2.2, -15], [1.2, -11], [2.3, -7.6], [0.7, -4.8], [-2.2, -3.4], [-5.2, -4.6], [-8, -6.4]]);
  const gd = (x, z) => smooth(5.6, 4.4, Math.hypot((x + 8.4) * 0.9, z + 6.4));
  ground(s, {
    earth: 'black', hills: 11, from: 26, bump: 0.7, rock: '#4b4440', seed: 5,
    shape: (x, z, y) => mix(y, 0.05, gd(x, z)) - 0.42 * smooth(1.0, 0.25, c.near(x, z)[0]),
    tint: (x, z, y, k) => blend(blend('#38302b', k, smooth(0.3, 1.5, c.near(x, z)[0])), blend('#5d4a2c', '#6f5a34', noise(x, z)), gd(x, z)),
  });
  s.sky({ ...SKY.noon, az: -125, el: 44, cover: 0.34, cShade: '#8f9cae', hor: '#e9dcc0', fog: 0.005 }).look(4, 1).stand(0, 1.66, 0.6).hear('rain', 'water');
  s.add((g) => {
    scatter(g, 420, 2.2, 34, (x, z, r) => g.stand(x, z, 0, 1, (k) => rock(k, { R: 0.1 + r() * 0.42 + Math.hypot(x, z) * 0.008, col: r.pick(['#4f4742', '#5f554d', '#3d3733']), n: 7 }), 0.05), (x, z) => c.near(x, z)[0] > 0.9 && gd(x, z) < 0.05);
    // the garden, walled with the same black stone
    for (const [a, b] of [[[-12.6, -9.4], [-4.4, -9.6]], [[-12.8, -9.4], [-13, -2.8]], [[-13, -2.8], [-6.4, -2.0]]]) fence(g, a, b, { h: 0.8, col: '#6a5f55' });
    for (const [x, z, h] of [[-10.8, -8, 6], [-7.4, -8.4, 5.2], [-11.4, -4.4, 6.6], [-6.4, -3.1, 4.6]]) g.stand(x, z, 0, 1, (k) => palm(k, { h }));
    g.stand(-9.2, -6, 0, 1, (k) => tree(k, { h: 3.4, spread: 1.7, fruit: '#b8322a' }));
    for (let i = 0; i < 5; i++) for (let j = 0; j < 9; j++) g.stand(-11.8 + j * 0.85, -7.2 + i * 0.75 + 0.4, 0, 1, (k) => grass(k, { h: 0.42, n: 7, col: '#56812f', tip: '#a7c258' }));
    // the spade that turns the water, standing in the channel's mouth
    g.stand(-4.35, -3.35, 0.4, 1, (k) => { k.push().rz(0.2).col('#86613b').cyl(0.022, 0.02, 1.35, 6).col('#6e6a63').mat(M.METAL).put([0, -0.02, 0], 0, 1, (q) => q.box(0.26, 0.3, 0.03)).mat(M.MATTE, 0).pop(); });
  });
  stream(s, c, { half: () => 0.66, y: (t) => -0.2, col: '#2f4f58', edge: '#4c5b55', flow: [-0.9, 0.9], rip: 0.6, foam: 0.7, bank: '#2b2724' });
  const at = (t) => [mix(4.5, 1.8, smooth(0, 9, t % 40)) + Math.sin(t * 0.1), 10.5, -15];
  cloudHeap(s, [2, 10.5, -15], { box: [12, 2.0, 7], n: 120, size: 2.9, a: 0.95, col: '#aab2bc', col2: '#596472', move: at });
  rain(s, { n: 620, pos: [2, 5, -14.5], box: [11, 10.5, 7], vel: [0.1, -10, 0], a: 0.5, size: 0.02, long: 20, splash: 160 });
  s.mark('Water the garden', [2, 8.3, -15]).mark('One channel took it all', [1.8, 0.35, -7.4]).mark('His garden', [-7.6, 2.1, -6.2]);
}

function drop(s) {
  // a stone ledge at dawn and a skin of water above it: drop after drop, slowly, close to the eye
  const f = ground(s, { earth: 'pale', hills: 8, from: 26, bump: 0.2, seed: 2 });
  s.sky({ ...SKY.dawn, az: -14, el: 9, sunI: 2.4, ambI: 1.05, fog: 0.009 }).look(0, -4).stand(0, 1.35, 0).hear('drips', 'birds');
  s.add((g) => {
    g.put([0, 0, -2.0], 0, 1, (k) => {
      k.col('#b7a285').box(2.9, 0.62, 0.95, { soft: 0.05 });
      k.col('#a08b6e').put([0, 0.62, 0], 0, 1, (q) => q.box(2.7, 0.07, 0.86, { soft: 0.03 }));
    });
    for (const x of [-1.35, 1.35]) g.stand(x, -2.2, 0, 1, (k) => k.col('#6b4a2e').cyl(0.06, 0.045, 2.75, 7));
    g.col('#6b4a2e').tube([[-1.6, 2.6, -2.2], [1.6, 2.64, -2.2]], 0.05, 6);
    for (const x of [-0.52, 0, 0.52]) g.put([x, 2.42, -2.2], 0.6, 0.92, (k) => waterskin(k));
    for (const x of [-0.52, 0, 0.52]) g.put([x, 0.69, -2.0], 0, 1, (k) => bowl(k, { r: 0.2, h: 0.13, col: '#a5734a', level: 0.7 }));
    g.stand(-1.9, -2.3, 0.4, 1, (k) => jar(k, { h: 0.9, r: 0.3 }));
    fence(g, [-7, -6.5], [8, -6.8], { stone: false, h: 1.5, col: '#c7a877' });
    g.stand(4.6, -4.8, 0, 1, (k) => palm(k, { h: 5.2, lean: 0.8 }));
    g.stand(-4.4, -5.2, 0, 1, (k) => tree(k, { h: 3.6, spread: 1.8 }));
    g.stand(0.5, 6.2, Math.PI, 1, (k) => house(k, { w: 7, h: 3, windows: 2, open: 0.8 }));
    town(g, { n: 9, from: -60, to: 70, near: 18, far: 30 });
    g.stand(1.1, 1.6, 0.3, 1, (k) => sandals(k));
  });
  for (const x of [-0.52, 0, 0.52]) pool(s, x, 0.785, -2.0, 0.158, { n: 18, rip: 0.3, col: '#4b8288', edge: '#7a8f80' });
  // face, hands, feet: a drop for each in turn
  const P = 4.2;
  const names = ['The face', 'The hands', 'The feet'];
  [-0.52, 0, 0.52].forEach((x, i) => {
    const y = (t) => {
      const q = ((t + P * 3 - i * 1.4) % P) / P;
      return q < 0.45 ? 1.86 : mix(1.86, 0.8, ((q - 0.45) / 0.55) ** 1.5);
    };
    const size = (t) => smooth(0, 0.4, ((t + P * 3 - i * 1.4) % P) / P);
    s.mover((g) => g.col('#cfe9f0', 1).mat(M.METAL).lathe([[0, 0], [0.026, 0.01], [0.036, 0.036], [0.026, 0.068], [0.01, 0.1], [0, 0.125]], 14), (t, m) => m.sc(0.3 + size(t) * 1.15).at(x + 0.03, y(t) - 0.1 * size(t), -2.05), { cast: false });
    s.glow([x, 1, -2], { col: '#ffe3b6', r: 0.16, i: 0.35, move: (t) => [x + 0.03, y(t) - 0.03, -2.03] });
    s.water((g) => g.col('#9cc4c8', 0.3).mat(0, 0.9).sheet([0.7, 0.85, 1].map((k) => Array.from({ length: 21 }, (_, j) => [Math.cos((j / 20) * 6.2832) * k, 0, Math.sin((j / 20) * 6.2832) * k])), { sway: () => 0.9 }), { rip: 0.1, move: (t, m) => { const q = ((t + P * 3 - i * 1.4) % P) / P; m.sc(0.03 + q * 0.3).at(x, 0.79, -2).hide(q > 0.5).colour(1, 1, 1, 1 - q * 2); } });
    s.mark(names[i], [x, 2.02, -2.1]);
  });
  motes(s, { a: 0.7 });
}

function ruma(s) {
  ground(s, { earth: 'earth', hills: 9, from: 34, green: (x, z) => 0.85 * smooth(7, 13, Math.hypot(x, z + 5)) * smooth(0.3, 0.6, noise(x * 0.12, z * 0.12)), bump: 0.25 });
  s.sky({ ...SKY.morning, az: 48, el: 36 }).look(-4, -10).stand(0, 1.68, 1.2).hear('water', 'birds');
  s.add((g) => {
    g.stand(0, -4.2, 0, 1.25, (k) => well(k, { R: 1.35, h: 0.72 }));
    // the trough anyone may drink from
    for (const [x, z, a] of [[-3.3, -3.2, 0.35], [-3.9, -5.6, -0.2]]) g.stand(x, z, a, 1, (k) => { for (const q of [-1, 1]) { k.col('#a59578'); k.put([0, 0, q * 0.42], 0, 1, (e) => e.box(2.6, 0.5, 0.16, { soft: 0.04 })); k.put([q * 1.25, 0, 0], 0, 1, (e) => e.box(0.16, 0.5, 0.92, { soft: 0.04 })); } k.col('#6c7f78', 0.9).put([0, 0.36, 0], 0, 1, (e) => e.box(2.4, 0.02, 0.76)); });
    g.stand(-3.6, -1.9, heading(0.2, -1), 1, (k) => sheep(k, { eat: false }));
    g.stand(-2.5, -2.1, heading(-0.3, -1), 0.9, (k) => sheep(k, { col: '#d6c19b' }));
    g.stand(-5.6, -5.8, heading(1, 0.05), 1, (k) => cow(k, { eat: false }));
    for (const [x, z, h] of [[1.9, -2.5, 0.72], [2.4, -2.8, 0.6], [2.2, -2.1, 0.5], [2.9, -2.4, 0.66]]) g.stand(x, z, g.r() * 6, 1, (k) => jar(k, { h, r: h * 0.36, col: k.r() < 0.5 ? '#b5683d' : '#a4562f' }));
    for (const [x, z, h] of [[-8, -9, 7.5], [-5, -12, 8.4], [3.4, -12, 7], [7.5, -9.6, 8], [10, -4, 6.6], [-10.5, -3, 7.2], [9, 5, 7], [-8, 6, 7.6]]) g.stand(x, z, 0, 1, (k) => palm(k, { h }));
    for (let i = 0; i < 20; i++) { const a = i * 0.9; g.stand(Math.cos(a) * (15 + g.r() * 14), Math.sin(a) * (15 + g.r() * 14), 0, 1, (k) => palm(k, { h: 6 + k.r() * 3, far: true, fronds: 12 })); }
    meadow(g, 1500, 7, 22, { h: 0.26 }, (x, z) => Math.hypot(x, z + 5) > 7.5);
    pebbles(g, 160, 1.4, 8, '#ab9878', (x, z) => Math.hypot(x, z + 4.2) > 1.9);
    town(g, { n: 8, from: 130, to: 230, near: 22, far: 34 });
  });
  const T = 18;
  const out = (t) => 0.5 - 0.5 * Math.cos(((t % T) / T) * Math.PI * 2);
  const going = (t) => Math.sin(((t % T) / T) * Math.PI * 2) >= 0;
  // the camel walks out and the bucket comes up
  s.mover((g) => camel(g, { walk: true, saddle: '#9c3d28' }), (t, m) => m.ry(going(t) ? 0 : Math.PI).ry(heading(1, 0.16)).at(2.9 + out(t) * 6.2, 0, -4.1 + out(t) * 1.0), { gait: 5, step: 0.24 });
  s.mover((g) => bucket(g, { R: 0.27, h: 0.34 }), (t, m) => m.at(0, mix(-1.6, 1.55, out(t)), -4.2));
  s.mover((g) => g.col('#c4a870').tube([[0, 0, 0], [0, 1, 0]], 0.02, 5), (t, m) => { const y = mix(-0.9, 2.2, out(t)); m.sc(1, Math.max(0.01, 2.4 - y), 1).at(0, y, -4.2); });
  s.mover((g) => g.col('#c4a870').tube([[0, 0, 0], [1, 0, 0]], 0.02, 5), (t, m) => { const x = 2.1 + out(t) * 6.1; const z = out(t) * 1.0; const L = Math.hypot(x, 1.3, z); m.sc(L, 1, 1).rz(-Math.asin(1.3 / L)).ry(Math.atan2(-z, x)).at(0.25, 2.35, -4.2); });
  s.drift({ mode: 1, n: 26, pos: [0, 1.5, -4.2], box: [0.3, 0, 0.3], vel: [0, -1.6, 0], life: 1, size: 0.02, col: '#e3f3f6', a: 0.9, fade: (t) => smooth(0.75, 0.95, out(t)) });
  motes(s);
  s.mark('The well of Ruma', [0, 3.55, -4.2]).mark('Water for everyone', [-3.4, 1.15, -3.6]);
}

function firstRain(s) {
  ground(s, { earth: ['#b48a5c', '#9b7347'], hills: 8, from: 30, bump: 0.22, shape: (x, z, y) => y - 0.07 * smooth(0.62, 0.78, noise(x * 0.5 + 3, z * 0.5)) });
  s.sky({ ...SKY.late, az: -38, el: 26, sunI: 2.9, ambI: 1.15, expo: 0.95, cover: 0.62, cLit: '#fff3de', cShade: '#8a93a2', zen: '#5b82ac', hor: '#f7ddb0', wet: 0.7, fog: 0.008, wind: 0.6 }).look(-12, -12).stand(0, 1.62, 0).hear('rain');
  s.add((g) => {
    g.stand(-3.2, -6.4, 0.3, 1, (k) => house(k, { w: 5.4, h: 2.9, open: 0.9 }));
    g.stand(3.9, -7.4, -0.35, 1, (k) => house(k, { w: 5, h: 2.7 }));
    fence(g, [-9, -2], [-6, -4.8], { stone: false, h: 1.3, col: '#c09c6a' });
    // the spout that lets the water off the roof
    g.stand(-1.2, -4.3, 0.3, 1, (k) => k.col('#7a5a3a').put([0, 2.52, 0.05], 0, 1, (q) => q.box(0.2, 0.09, 1.1)));
    g.stand(1.3, -3.6, 0, 1, (k) => palm(k, { h: 4.3, lean: 0.9 }));
    g.stand(6.4, -3.6, 0, 1, (k) => palm(k, { h: 6.6 }));
    g.stand(-6.6, 3.8, 0, 1, (k) => palm(k, { h: 6.2 }));
    g.stand(0.9, -2.5, 0.4, 1, (k) => jar(k, { h: 0.62 }));
    g.stand(1.45, -2.75, 0, 1, (k) => bowl(k, { r: 0.25, h: 0.14, fill: '#6f9aa4' }));
    town(g, { n: 15, from: 50, to: 300, near: 12, far: 30 });
    pebbles(g, 220, 0.9, 8, '#8f7455');
    meadow(g, 130, 2, 14, { h: 0.16, n: 5 });
  });
  for (const [x, z, R] of [[-0.9, -2.5, 0.72], [1.9, -4.6, 0.95], [-2.6, -3.6, 0.6], [3.4, 1.4, 1.1], [-2.6, 1.9, 0.9], [0.4, 2.6, 0.6]]) {
    pool(s, x, 0.012, z, R, { wob: 0.25, rx: 1.3, deep: 0.7, col: '#4f4234', edge: '#6d5840', foam: 0, alpha: 0.95, rip: 0.1 });
    for (let i = 0; i < 5; i++) {
      const a = i * 2.3 + x;
      const q = [x + Math.cos(a) * R * 0.6, 0.02, z + Math.sin(a) * R * 0.5];
      s.water((g) => g.col('#d8e6ea', 0.2).sheet([0.82, 1].map((k) => Array.from({ length: 17 }, (_, j) => [Math.cos((j / 16) * 6.2832) * k, 0, Math.sin((j / 16) * 6.2832) * k])), { sway: () => 0.8 }), { rip: 0.05, move: (t, m) => { const u = (t * 0.9 + i * 0.37 + x) % 1; m.sc(0.02 + u * 0.22).at(...q).colour(1, 1, 1, 1 - u); } });
    }
  }
  rain(s, { n: 1100, a: 0.62, col: '#fff3dc', vel: [-0.8, -9.5, 0.4], splash: 260, R: 11 });
  s.drift({ mode: 1, n: 120, pos: [-1.05, 2.5, -3.62], box: [0.09, 0, 0.05], vel: [0.05, -3.6, 0.22], life: 0.75, size: 0.016, long: 9, shape: 1, col: '#eef6f8', a: 0.8, wob: 0, spread: 0.05 });
  s.mark('Fresh rain', [0.6, 1.5, -3]);
}

function flood(s) {
  const c = course([[-34, -9.5], [-18, -8.2], [-8, -9], [0, -8.2], [8, -8.8], [18, -7.6], [34, -9.4]]);
  ground(s, {
    earth: ['#8a7356', '#6f5b42'], hills: 9, from: 36, bump: 0.3, green: (x, z) => 0.3 * noise(x * 0.3, z * 0.3),
    shape: (x, z, y) => y - 1.7 * smooth(5.4, 3.2, c.near(x, z)[0]),
  });
  s.sky({ ...SKY.storm, zen: '#2c3846', hor: '#77818a', anti: '#454f5c', expo: 1.05, wind: 1, wet: 0.7 }).look(8, -6).stand(0, 1.66, 0.2).hear('rain', 'water', 'wind');
  stream(s, c, { half: () => 5.4, y: () => -0.42, col: '#7a6244', edge: '#8a7252', flow: [3.4, 0.1], rip: 0.95, foam: 0.75, across: 14, wave: 0.07, bank: '#3a3026' });
  s.add((g) => {
    // behind: the house, its door open; the corner he would pray in
    g.put([0, 0, 4.2], Math.PI, 1, (k) => house(k, { w: 7, h: 3, d: 5.2, open: 1.5, room: true, windows: 2 }));
    g.put([-0.6, 0.02, 5.0], 0, 1, (k) => rug(k, { w: 1.3, l: 2.2, plain: true, a: '#b99a5e', b: '#dcc48c' }));
    g.stand(2, 5.9, 0.3, 1, (k) => jar(k, { h: 0.8 }));
    // ahead, across the water: his people's mosque, roofed with palm
    g.stand(1.6, -19.5, 0.05, 1, (k) => { house(k, { w: 11, h: 3.3, d: 6, roof: 'palm', windows: 2, lit: '#ffb55c', open: 0.9 }); });
    for (const [x, z] of [[-6.4, -19], [9.6, -18], [-10, -24], [13, -23]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: 6.5 + k.r() * 2, lean: 1.3 }));
    town(g, { n: 9, from: -60, to: 60, near: 27, far: 38, lit: '#f0a850' });
    g.stand(-5.4, -1.2, 0, 1, (k) => palm(k, { h: 6, lean: 1.2 }));
    for (let i = 0; i < 46; i++) { const x = (g.r() - 0.5) * 34; g.stand(x, -8.6 + g.r.sign() * (4.6 + g.r() * 0.8), 0, 1, (k) => rock(k, { R: 0.18 + k.r() * 0.35, col: '#6d6152' })); }
    meadow(g, 420, 2, 15, { h: 0.24, col: '#66703c', tip: '#969a5c' }, (x, z) => c.near(x, z)[0] > 5.3);
  });
  lit(s, 0, 1.9, 4.6, 2.62, { i: 7, r: 9 });
  s.lamp([1.6, 1.5, -15.9], { col: '#ffb25a', i: 5, r: 8, glow: 1.1, glowI: 0.35 });
  // what the flood carries
  [[0, 4.2, 0.3], [9, 3.4, -1.1], [17, 3.8, 1.4], [26, 3.5, -0.2]].forEach(([o, v, dz], i) =>
    s.mover((g) => { g.col('#5d4630').tube([[-1.3, 0, 0], [0, 0.05, 0.06], [1.2, 0, -0.05]], [0.13, 0.15, 0.1], 7); if (i % 2) g.tube([[0.3, 0.05, 0], [0.7, 0.5, 0.2]], [0.06, 0.02], 5); }, (t, m) => m.ry(Math.sin(t * 0.5 + i) * 0.5).rz(Math.sin(t * 1.7 + i) * 0.06).at(((t * v + o) % 52) - 26, -0.42 + Math.sin(t * 1.9 + i * 2) * 0.05, -8.4 + dz + Math.sin(t * 0.4 + i) * 0.5)),
  );
  rain(s, { n: 1100, a: 0.5, vel: [3, -11, 0.5], splash: 180, R: 13 });
  s.mark('Their mosque', [1.6, 4.1, -18]).mark('The valley in flood', [-2.4, 0.5, -7.2]).mark('A place to pray at home', [-0.5, 1.1, 5]);
}

export default { river, thirst, threeLands, zamzam, tabuk, cloud, drop, ruma, firstRain, flood };
