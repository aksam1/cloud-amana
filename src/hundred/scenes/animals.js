// Flocks, camels, horses, and small creatures.
import { M, blend, clamp, course, facing, fbm, grow, ground, lit, mix, moonlit, motes, noise, pool, SKY, smooth, stream } from './kit.js';
import { ant, awning, basket, bird, block, bowl, bucket, bundle, bush, camel, camelFar, campfire, circling, crag, door, fence, flock, flower, foreleg, grass, hang, heading, hen, horse, house, jar, longRidge, meadow, moth, oilLamp, palm, pebbles, rock, rope, rug, sack, sandals, scatter, sheep, tent, thorn, town, tree, waterskin } from '../props.js';

const wool = ['#e9dfc8', '#d9c9a6', '#efe8d8', '#c9b48e', '#8a6a4c'];

/** Something that walks there and back along a course, facing the way it goes. */
const pacing = (s, build, c, { T = 30, off = 0, h = () => 0, gait = 6, step = 0.2, wait = 0.06 } = {}) =>
  s.mover(build, (t, m) => {
    const q = ((t / T + off) % 1 + 1) % 1;
    const k = q < 0.5 ? smooth(wait, 0.5 - wait, q) : 1 - smooth(0.5 + wait, 1 - wait, q);
    const i = k * (c.L.length - 1.001);
    const a = c.L[Math.floor(i)];
    const b = c.L[Math.floor(i) + 1];
    const f = i % 1;
    const x = mix(a[0], b[0], f);
    const z = mix(a[1], b[1], f);
    const s2 = q < 0.5 ? 1 : -1;
    m.ry(heading((b[0] - a[0]) * s2, (b[1] - a[1]) * s2)).at(x, h(x, z), z);
  }, { gait, step });

function hima(s) {
  const line = (x) => -6.2 + Math.sin(x * 0.22) * 0.7;
  const inside = (x, z) => smooth(0.2, -0.5, z - line(x));
  ground(s, { earth: ['#c3a673', '#a98a59'], hills: 9, from: 36, bump: 0.35, green: (x, z) => 0.2 * noise(x * 0.4, z * 0.4) + inside(x, z) * 0.95, g1: '#5f8434', g2: '#8fae4a' });
  s.sky({ ...SKY.morning, az: -52, el: 34 }).look(-4, -7).stand(0, 1.64, 0.6).hear('sheep', 'birds');
  s.add((g) => {
    meadow(g, 3000, 5, 24, { h: 0.5, n: 6, col: '#5f9434', tip: '#c2d86c' }, (x, z) => inside(x, z) > 0.9 && Math.abs(Math.atan2(x, -z)) < 1.45);
    meadow(g, 420, 1.6, 13, { h: 0.13, n: 5, col: '#a89a58', tip: '#d0c08a' }, (x, z) => inside(x, z) < 0.05);
    scatter(g, 90, 6, 20, (x, z, r) => g.stand(x, z, 0, 1, (k) => flower(k, { h: 0.5, size: 0.06, col: r.pick(['#f0d35a', '#e9e2cf', '#c9574a']) })), (x, z) => inside(x, z) > 0.9);
    // its edge: posts and a rope, with stones at their feet
    let was = null;
    for (let x = -22; x <= 22; x += 2.2) {
      const z = line(x);
      g.stand(x, z, 0, 1, (k) => { k.push().rz((k.r() - 0.5) * 0.12).col('#76532f').cyl(0.05, 0.04, 1.05, 6).pop(); });
      for (let i = 0; i < 3; i++) g.stand(x + (g.r() - 0.5) * 0.5, z + (g.r() - 0.5) * 0.4, 0, 1, (k) => rock(k, { R: 0.1 + k.r() * 0.08 }));
      const p = [x, s.h(x, z) + 0.9, z];
      if (was) rope(g, hang(was, p, 0.16, 6), 0.014);
      was = p;
    }
    for (const [x, z] of [[-6, -14], [5, -16], [-13, -12], [12, -13]]) g.stand(x, z, 0, 1, (k) => tree(k, { h: 4.6, spread: 2.5 }));
    for (const [x, z, a] of [[-4.2, -4.0, 2.8], [3.6, -4.4, 0.3], [5.2, -3.4, 2.2], [-6.4, -3.2, 0.6], [6.8, 1, 1], [-5, 3, 4]]) g.stand(x, z, a, 1, (k) => sheep(k, { eat: true, col: k.r.pick(wool) }));
  });
  // they graze along the edge; one leans over it
  [[[-3, -4.6], [0, -5.0], [3, -4.6]], [[1.6, -3.3], [-1.6, -3.9], [-4.6, -2.6]], [[-0.8, -4.3], [-0.4, -5.3], [-0.2, -5.75]]].forEach((p, i) => pacing(s, (g) => sheep(g, { walk: true, eat: i !== 1, col: wool[i] }), course(p, 20), { T: 34 + i * 7, off: i * 0.3, h: s.h, gait: 7, step: 0.09 }));
  s.mark('The guarded pasture', [-3, 1.9, -10]).mark('Grazing at its edge', [0.4, 1.25, -5]);
}

function makkahFlock(s) {
  const c = course([[-1, 1.5], [0.2, -3], [-1.6, -8], [1.4, -14], [0.4, -24], [4, -40]]);
  ground(s, { earth: ['#b3946b', '#94754f'], hills: 44, from: 11, ridged: true, rough: 0.024, seed: 21, bump: 0.5, rock: '#7f6951', shape: (x, z, y) => mix(y, 0.1 + Math.hypot(x, z) * 0.045, smooth(5.5, 2.6, c.near(x, z)[0])), green: (x, z) => 0.3 * smooth(0.55, 0.75, noise(x * 0.3, z * 0.3)) });
  s.sky({ ...SKY.late, az: 64, el: 30, cover: 0.24 }).look(2, 1).stand(0, 1.64, 0.6).hear('sheep', 'wind');
  s.add((g) => {
    scatter(g, 300, 2.4, 40, (x, z, r) => g.stand(x, z, 0, 1, (k) => rock(k, { R: 0.12 + r() * 0.5 + Math.hypot(x, z) * 0.014, col: r.pick(['#8a745a', '#a08766', '#77624c']) }), 0.06), (x, z) => c.near(x, z)[0] > 2.2);
    meadow(g, 420, 2, 18, { h: 0.18, n: 5, col: '#8f8a4c', tip: '#c9bd78' });
    scatter(g, 20, 3, 18, (x, z) => g.stand(x, z, 0, 1, (k) => thorn(k, { R: 0.4 })), (x, z) => c.near(x, z)[0] > 1.8);
    for (const [x, z] of [[-4.6, -7], [5.6, -11]]) g.stand(x, z, 0, 1, (k) => tree(k, { h: 3.6, spread: 2.6, shape: 'flat', leaf: '#77803f', light: '#b6ab62' }));
    g.stand(1.7, -1.9, 0.4, 1, (k) => { k.push().rz(-0.3).col('#7d5a36').cyl(0.02, 0.017, 1.5, 6).pop(); k.put([0.4, 0, 0.1], 0, 1, (q) => rock(q, { R: 0.3 })); });
  });
  const R = s.r;
  for (let i = 0; i < 15; i++) {
    const o = (R() - 0.5) * 2.6;
    const d = i / 15;
    s.mover((g) => sheep(g, { walk: true, col: wool[i % 5], s: i % 4 === 3 ? 0.72 : 0.96, horns: i % 6 === 0 }), (t, m) => {
      const q = (((t * 0.0115 + d * 0.72) % 1) + 1) % 1;
      const k = mix(0.16, 0.92, q) * (c.L.length - 1.001);
      const a = c.L[Math.floor(k)];
      const b = c.L[Math.floor(k) + 1];
      const f = k % 1;
      const x = mix(a[0], b[0], f) + o;
      const z = mix(a[1], b[1], f) + Math.sin(t * 0.4 + i) * 0.1;
      m.sc(smooth(0, 0.04, q) * smooth(1, 0.95, q)).ry(heading(b[0] - a[0] + Math.sin(t * 0.3 + i * 2) * 0.1, b[1] - a[1])).at(x, s.h(x, z), z);
    }, { gait: 8, step: 0.1 });
  }
  s.mark('Sheep of the people of Makkah', [0.2, 2.1, -8]);
}

function stray(s) {
  ground(s, { earth: 'earth', hills: 12, from: 32, bump: 0.55, green: (x, z) => 0.75 * smooth(0.3, 0.55, noise(x * 0.1 + 3, z * 0.1) + 0.12 * smooth(3, 7, Math.abs(x))) });
  s.sky({ ...SKY.late, az: -28, el: 24, cover: 0.5 }).look(0, -7).stand(0, 1.9, 1).hear('sheep', 'wind');
  const A = [-4.9, -10.4];
  const B = [4.9, -10.8];
  s.add((g) => {
    for (const [cx, cz, tone] of [[...A, 0], [...B, 1]])
      for (let i = 0; i < 13; i++) { const a = i * 2.4; const d = 0.6 + Math.sqrt(i) * 0.86; g.stand(cx + Math.cos(a) * d, cz + Math.sin(a) * d * 0.9, a * 1.3, 0.9 + g.r() * 0.15, (k) => sheep(k, { eat: i % 3 !== 0, lie: i % 5 === 4, col: tone ? blend('#8f6c4a', '#c7a679', k.r()) : blend('#efe8d8', '#d8caa9', k.r()) })); }
    meadow(g, 1900, 1.8, 22, { h: 0.22 }, (x, z) => noise(x * 0.1 + 3, z * 0.1) + 0.12 * smooth(3, 7, Math.abs(x)) > 0.42);
    scatter(g, 26, 3, 20, (x, z, r) => g.stand(x, z, 0, 1, (k) => rock(k, { R: 0.14 + r() * 0.35 }), 0.05));
    for (const [x, z] of [[-13, -15], [14, -14], [0.5, -19]]) g.stand(x, z, 0, 1, (k) => tree(k, { h: 4.4, spread: 2.6, shape: 'olive', leaf: '#6f8050', light: '#aab47e' }));
  });
  pacing(s, (g) => sheep(g, { walk: true, col: '#d8c19a' }), course([[-2.6, -7.6], [-1.6, -5.4], [0, -4.4], [1.7, -5.4], [2.7, -7.7]], 40), { T: 26, off: 0.1, h: s.h, gait: 9, step: 0.13 });
  s.live = true;
  s.mark('This flock', [A[0], 1.7, A[1]]).mark('That flock', [B[0], 1.7, B[1]]).mark('Now to one, now to the other', [0, 1.55, -5.4]);
}

function hundredCamels(s) {
  ground(s, { earth: 'sand', hills: 11, from: 48, bump: 0.5 });
  s.sky({ ...SKY.late, az: 36, el: 22, cover: 0.28, fog: 0.007 }).look(0, -2).stand(0, 2.3, 1.2).hear('desert', 'wind');
  const tones = ['#c19a66', '#ad8452', '#d4b07c', '#96703f', '#dcc39a', '#7f5a36'];
  const spots = [];
  const R = s.r;
  for (let i = 0; spots.length < 99 && i < 4000; i++) {
    const a = R() * 6.283;
    const d = 6 + Math.pow(R(), 0.72) * 22;
    const p = [Math.sin(a) * d, -Math.cos(a) * d];
    if (Math.hypot(p[0] - 0.3, p[1] + 6) < 3 || spots.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 2.5)) continue;
    spots.push([...p, d]);
  }
  spots.sort((a, b) => a[2] - b[2]);
  s.add((g) => {
    spots.forEach(([x, z, d], i) => {
      const a = g.r() * 6.28;
      const col = g.r.pick(tones);
      if (i < 15) g.stand(x, z, a, 0.95, (k) => camel(k, { col, lie: i % 4 === 1, look: (k.r() - 0.5) * 1.2 }));
      else g.stand(x, z, a, 0.95, (k) => camelFar(k, { col, lie: k.r() < 0.3 }));
    });
    pebbles(g, 120, 1, 10, '#b89a6c');
    scatter(g, 20, 4, 26, (x, z) => g.stand(x, z, 0, 1, (k) => thorn(k, { R: 0.4 })));
  });
  s.mover((g) => camel(g, { col: '#cfa468', saddle: '#9c2f24', walk: true }), (t, m) => { const x = Math.sin(t * 0.16) * 1.1; m.ry(heading(Math.cos(t * 0.16) > 0 ? 1 : -1, 0.16)).at(0.3 + x, s.h(0.3 + x, -6) , -6); }, { gait: 4, step: 0.13 });
  s.drift({ mode: 0, n: 90, box: [26, 2, 26], pos: [0, 1, 0], vel: [0.8, 0.03, 0.2], size: 0.02, col: '#e6c79a', a: 0.35, wob: 0.3 });
  s.mark('One fit to ride', [0.3, 3.3, -6]).mark('A hundred camels', [-6, 3.6, -16]);
}

function longRope(s) {
  const c = course([[-24, -16], [-12, -13.6], [-3, -14.4], [6, -12.6], [14, -14], [28, -12]]);
  ground(s, { earth: 'earth', hills: 7, from: 44, bump: 0.3, green: () => 0.95, shape: (x, z, y) => { let q = y; for (const [a, b, R, h] of [[9, -4, 4.4, 1.7], [13.5, 1, 5, 2.1], [-12, -5, 5, 1.5]]) q += h * smooth(R, 0, Math.hypot(x - a, z - b)); return q - 0.75 * smooth(2.1, 0.9, c.near(x, z)[0]); } });
  s.sky({ ...SKY.morning, az: 30, el: 36, cover: 0.48 }).look(2, -5).stand(0, 1.7, 1).hear('birds', 'water', 'wind');
  stream(s, c, { half: () => 2.1, y: () => -0.32, col: '#2c6f78', edge: '#5f8664', flow: [1.1, 0.1], rip: 0.45, foam: 0.3, bank: '#3b5424' });
  s.add((g) => {
    meadow(g, 3300, 1.8, 24, { h: 0.32, n: 6, col: '#5f8f34', tip: '#bcd066' }, (x, z) => c.near(x, z)[0] > 2.0);
    scatter(g, 200, 2, 15, (x, z, r) => g.stand(x, z, 0, 1, (k) => flower(k, { h: 0.36, col: r.pick(['#f0d35a', '#ffffff', '#c9574a', '#8c9fe0']) })), (x, z) => c.near(x, z)[0] > 2.2);
    g.stand(-0.9, -3.4, 0, 1, (k) => { k.col('#76532f').cyl(0.07, 0.055, 0.85, 7); for (let i = 0; i < 4; i++) k.put([0, 0.5 + i * 0.03, 0], 0, 1, (q) => q.col('#c4a870').lathe([[0.065, 0], [0.085, 0.015], [0.065, 0.03]], 10)); });
    for (const [x, z] of [[-7, -19], [8, -18], [-15, 4], [5, 9]]) g.stand(x, z, 0, 1, (k) => tree(k, { h: 5.4, spread: 2.8 }));
  });
  // it goes as far as the rope lets it
  const pos = (t) => { const a = t * 0.17; return [-0.9 + Math.cos(a) * (3.6 + Math.sin(t * 0.11) * 1.4) + 1.6, -5.6 + Math.sin(a) * 2.3 - 0.6]; };
  s.mover((g) => horse(g, { walk: true, eat: false, col: '#8a4f2a' }), (t, m) => { const p = pos(t); const q = pos(t + 0.1); m.ry(heading(q[0] - p[0], q[1] - p[1])).at(p[0], s.h(...p), p[1]); }, { gait: 4.6, step: 0.2 });
  for (let i = 0; i < 10; i++)
    s.mover((g) => g.col('#cdb27c').tube([[0, 0, 0], [1, 0, 0]], 0.016, 5), (t, m) => {
      const p = pos(t);
      const q = pos(t + 0.1);
      const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
      const H = [p[0] + ((q[0] - p[0]) / l) * 0.8, s.h(...p) + 1.45, p[1] + ((q[1] - p[1]) / l) * 0.8];
      const A = [-0.9, 0.58, -3.4];
      const at = (k) => [mix(A[0], H[0], k), mix(A[1], H[1], k) - 1.15 * 4 * k * (1 - k) * 0.62, mix(A[2], H[2], k)];
      const a = at(i / 10);
      const b = at((i + 1) / 10);
      const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
      const L = Math.hypot(...d);
      m.sc(L, 1, 1).rz(Math.asin(d[1] / L)).ry(heading(d[0], d[2])).at(a[0], Math.max(a[1], s.h(a[0], a[2]) + 0.05), a[2]);
    });
  s.live = true;
  motes(s);
  s.mark('A long rope', [-0.9, 1.2, -3.4]).mark('A hill or two', [10.5, 3.1, -2.5]).mark('A river it drinks from', [1, 0.6, -13.4]);
}

function mare(s) {
  ground(s, { earth: 'earth', hills: 8, from: 36, bump: 0.25, green: () => 0.95 });
  s.sky({ ...SKY.late, az: -46, el: 20, hor: '#f8dca6', cover: 0.4 }).look(0, -10).stand(0, 1.5, 1.0).hear('birds', 'wind');
  const col = '#8a4f2a';
  const at = [-0.55, -3.0];
  s.add((g) => {
    meadow(g, 2800, 1.5, 18, { h: 0.3, n: 6, col: '#5f8f34', tip: '#c6d66c' }, (x, z) => Math.hypot(x - 0.2, z + 2.7) > 1.15);
    scatter(g, 160, 1.6, 12, (x, z, r) => g.stand(x, z, 0, 1, (k) => flower(k, { h: 0.34, col: r.pick(['#ffffff', '#f0d35a', '#e6a7b8']) })), (x, z) => Math.hypot(x - 0.2, z + 2.7) > 1.3);
    for (const [x, z] of [[-6.5, -9], [6.5, -11], [-9, 4], [8, 5]]) g.stand(x, z, 0, 1, (k) => tree(k, { h: 5.4, spread: 3 }));
    fence(g, [-14, -15], [14, -16], { h: 0.7 });
    // her foal, lying close by her feet
    g.stand(0.72, -2.2, heading(0.5, 0.6), 1, (k) => horse(k, { lie: true, s: 0.52, col: '#a5683a', mane: '#4a3020' }));
  });
  s.mover((g) => horse(g, { col, skip: 0 }), (t, m) => m.rz(Math.sin(t * 0.7) * 0.008).ry(heading(1, 0.1)).at(at[0], s.h(...at), at[1]));
  // the foreleg she lifts away
  const lift = (t) => { const q = t % 9; return smooth(1, 2.6, q) * smooth(7, 5.4, q); };
  s.mover((g) => foreleg(g, { col, bend: 0.05 }), (t, m) => m.ry(heading(1, 0.1)).at(at[0] + 0.48, s.h(...at) + 0.94, at[1] + 0.19).hide(lift(t) > 0.02));
  for (let i = 1; i <= 8; i++) s.mover((g) => foreleg(g, { col, bend: 0.05 + i * 0.19 }), (t, m) => { const k = lift(t); const n = Math.round(k * 8); m.rz(k * 0.62).ry(heading(1, 0.1)).at(at[0] + 0.48, s.h(...at) + 0.94, at[1] + 0.19).hide(k <= 0.02 || Math.max(1, n) !== i); });
  s.live = true;
  motes(s);
  s.mark('She lifts her hoof away', [-0.2, 2.15, -3.0]).mark('Her young', [0.9, 0.85, -2.1]);
}

function ants(s) {
  // down where they live: the eye is a hand's width above the ground
  const c = course([[1.25, -2.6], [0.55, -1.9], [0.1, -1.45], [-0.35, -1.25], [-0.55, -1.7], [-0.2, -2.3], [0.05, -2.55]], 80);
  const nest = [0.05, -2.75];
  ground(s, { earth: ['#b08c5c', '#8f6d43'], hills: 7, from: 30, bump: 0.16, flat: 1, shape: (x, z, y) => y + 0.21 * smooth(0.62, 0.1, Math.hypot(x - nest[0], z - nest[1])) * (1 - 0.95 * smooth(0.13, 0.05, Math.hypot(x - nest[0], z - nest[1]))) + (fbm(x * 3, z * 3) - 0.5) * 0.03, green: (x, z) => 0.35 * noise(x * 0.4, z * 0.4), rings: 96 });
  s.sky({ ...SKY.late, az: -40, el: 30, cover: 0.3 }).look(0, -11).stand(0, 0.5, -0.35).hear('birds', 'wind');
  s.add((g) => {
    g.stand(2.4, -4.6, 0, 1, (k) => tree(k, { h: 6.2, spread: 3.6 }));
    // the baggage set down beneath it
    g.stand(-2.2, -4.2, 0.4, 1, (k) => sack(k, { r: 0.42, h: 0.8 })).stand(-1.4, -4.7, 1, 1, (k) => sack(k, { r: 0.36, h: 0.64, col: '#9c7a4c' })).stand(-2.9, -4.9, 0.3, 1, (k) => bundle(k, { L: 1.3, R: 0.22 }));
    pebbles(g, 420, 0.35, 4, '#a98c66', (x, z) => c.near(x, z)[0] > 0.1, 0.022);
    for (let i = 0; i < 240; i++) { const a = g.r() * 6.28; const d = 0.08 + g.r() * 0.5; g.stand(nest[0] + Math.cos(a) * d, nest[1] + Math.sin(a) * d, 0, 1, (k) => rock(k, { R: 0.008 + k.r() * 0.012, col: '#c6a474', n: 5 })); }
    meadow(g, 320, 0.7, 7, { h: 0.24, n: 5, w: 0.012, spread: 0.06 }, (x, z) => c.near(x, z)[0] > 0.2 && Math.hypot(x - nest[0], z - nest[1]) > 0.7);
    for (let i = 0; i < 16; i++) g.stand((g.r() - 0.5) * 3, -0.9 - g.r() * 2.6, g.r() * 6, 1, (k) => { const w = 0.05 + k.r() * 0.03; k.col('#a5792f').quad([-w, 0.012, 0], [0, 0.03, w * 0.5], [w, 0.014, 0], [0, 0.012, -w * 0.5]); });
    g.stand(nest[0], nest[1], 0, 1, (k) => k.col('#1d130c').put([0, 0.02, 0], 0, [1, 0.2, 1], (q) => q.ball(0.05, { n: 10 })));
  });
  for (let i = 0; i < 20; i++) {
    const out = i % 3 === 0;
    s.mover((g) => ant(g, { s: 1.0, load: !out && i % 2 ? '#e2c98c' : null }), (t, m) => {
      let q = (((t * 0.022 + i / 20) % 1) + 1) % 1;
      if (out) q = 1 - q;
      const k = q * (c.L.length - 1.001);
      const a = c.L[Math.floor(k)];
      const b = c.L[Math.floor(k) + 1];
      const f = k % 1;
      const o = out ? 0.05 : -0.02;
      const x = mix(a[0], b[0], f) + o;
      const z = mix(a[1], b[1], f) + o * 0.6;
      m.ry(heading((b[0] - a[0]) * (out ? -1 : 1), (b[1] - a[1]) * (out ? -1 : 1)) + Math.sin(t * 3 + i) * 0.12).at(x, s.h(x, z) + 0.002, z).hide(q > 0.985);
    }, { gait: 22, step: 0.022 });
  }
  s.reach = 9;
  s.centre = [0, 0, -2];
  s.live = true;
  s.mark('Their house', [nest[0], 0.42, nest[1]]).mark('Why not a single ant?', [-0.5, 0.2, -1.25]);
}

function tied(s) {
  ground(s, { earth: ['#cda870', '#b18b55'], hills: 9, from: 38, bump: 0.4 });
  s.sky({ ...SKY.dusk, az: -30, el: 9, sunI: 2.3, cover: 0.45 }).look(7, -7).stand(0, 1.66, 1).hear('desert', 'wind');
  const peg = (g, x, z) => g.stand(x, z, 0, 1, (k) => k.push().rz(0.3).col('#6b4a2e').cyl(0.045, 0.035, 0.45, 6).pop());
  const herd = [[-2.9, -4.6, 0.5, '#c19a66'], [-5.6, -6.2, 0.2, '#ad8452'], [0.1, -6.6, 2.9, '#d4b07c'], [-3.4, -8.8, -0.4, '#96703f'], [-7.5, -1.2, -0.9, '#c19a66']];
  s.add((g) => {
    for (const [x, z, a, col] of herd) {
      g.stand(x, z, a, 1, (k) => camel(k, { lie: true, col, look: (k.r() - 0.5) * 0.9 }));
      const p = [x + Math.cos(a) * 1.7 + 0.4, z - Math.sin(a) * 1.7 + 0.5];
      peg(g, ...p);
      rope(g, hang([x + Math.cos(a) * 0.9, s.h(x, z) + 0.2, z - Math.sin(a) * 0.9], [p[0] + 0.06, s.h(...p) + 0.3, p[1]], 0.07, 7), 0.022);
    }
    // the rope that came undone
    peg(g, 1.5, -3.4);
    const loose = Array.from({ length: 26 }, (_, i) => { const t = i / 25; const x = 1.55 + t * 1.5 + Math.sin(t * 9) * 0.12; const z = -3.4 - t * 0.9 + Math.cos(t * 11) * 0.16; return [x, s.h(x, z) + (i ? 0.025 : 0.25), z]; });
    rope(g, loose, 0.022);
    // the way it went
    for (let i = 0; i < 15; i++) { const k = i / 15; const x = mix(3.4, 9.6, k) + (i % 2 ? 0.18 : -0.18); const z = mix(-5, -19, k); g.stand(x, z, 0.4, 1, (q) => q.col('#8e6a3e').put([0, 0.004, 0], 0, [1, 0.05, 1.3], (e) => e.ball(0.13, { n: 8 }))); }
    g.stand(-9.5, -9.5, 0.9, 1, (k) => tent(k, { lit: '#e08a3c' }));
    scatter(g, 24, 3, 24, (x, z) => g.stand(x, z, 0, 1, (k) => thorn(k, { R: 0.35 + k.r() * 0.3 })), (x, z) => herd.every(([a, b]) => Math.hypot(x - a, z - b) > 2.4));
    pebbles(g, 140, 1, 9, '#b39263');
  });
  const c = course([[3.6, -5.4], [5, -9], [7.5, -14], [10, -20], [14, -30], [20, -42]], 50);
  s.mover((g) => camel(g, { walk: true, col: '#d8b684' }), (t, m) => { const q = (t % 40) / 40; const k = q * (c.L.length - 1.001); const a = c.L[Math.floor(k)]; const b = c.L[Math.floor(k) + 1]; const x = mix(a[0], b[0], k % 1); const z = mix(a[1], b[1], k % 1); m.sc(smooth(0, 0.03, q)).ry(heading(b[0] - a[0], b[1] - a[1])).at(x, s.h(x, z), z); }, { gait: 5, step: 0.28 });
  s.mark('Tied, and watched over', [-2.9, 2.0, -4.6]).mark('Let loose, and gone', [2.3, 0.45, -3.8]);
}

function moths(s) {
  ground(s, { earth: ['#8f6f48', '#745636'], hills: 9, from: 32, bump: 0.35 });
  s.sky({ ...moonlit(-70, 24, 0.02, 0.35), sunI: 0.3, ambI: 0.38, zen: '#070c20', hor: '#1c2a4c', stars: 1, milk: 0.9 }).look(0, -12).stand(0, 1.55, 0.6).hear('fire', 'crickets');
  const at = [0, -3.1];
  s.add((g) => {
    g.stand(...at, 0, 1.15, (k) => campfire(k, { r: 0.55, h: 0.75 }));
    g.stand(-2.5, -3.5, 0.9, 1, (k) => bundle(k, { L: 1.2, R: 0.2 }));
    g.stand(2.6, -3.9, 0, 1, (k) => rock(k, { R: 0.45, flat: 0.6 }));
    g.stand(-1.6, -5.4, 0, 1, (k) => rock(k, { R: 0.55, flat: 0.55 }));
    for (const [x, z] of [[-6.4, -8], [6.8, -9], [8, 3]]) g.stand(x, z, 0, 1, (k) => tree(k, { h: 4.4, spread: 3, shape: 'flat', leaf: '#5d6636', light: '#969254' }));
    scatter(g, 22, 3.5, 14, (x, z) => g.stand(x, z, 0, 1, (k) => thorn(k, { R: 0.4 })));
    meadow(g, 320, 2, 10, { h: 0.2, n: 5, col: '#7a7444', tip: '#b8a86a' }, (x, z) => Math.hypot(x - at[0], z - at[1]) > 1.1);
    pebbles(g, 130, 1, 8, '#8f7a5c');
  });
  s.lamp([at[0], 0.75, at[1]], { col: '#ff9a42', i: 15, r: 12, glow: 1.5, glowI: 0.75, flick: 0.35 });
  s.lamp([at[0] + 0.2, 0.35, at[1] + 0.3], { col: '#ff7a2a', i: 5, r: 4, glow: 0.6, glowI: 0.7, flick: 0.5 });
  s.drift({ mode: 1, n: 60, pos: [at[0], 0.6, at[1]], box: [0.5, 0.2, 0.5], vel: [0.12, 1.5, 0], life: 2.8, size: 0.018, col: '#ffb45a', a: 1, add: true, bright: 2.4, wob: 0.35, spread: 0.3 });
  s.drift({ mode: 1, n: 16, pos: [at[0], 1.5, at[1]], box: [0.3, 0.2, 0.3], vel: [0.12, 0.8, 0.05], life: 4, size: 0.4, spin: 1.5, shape: 3, col: '#6a6058', a: 0.2 });
  for (let i = 0; i < 18; i++) {
    const P = 7 + (i % 5) * 1.3;
    const R0 = 1.5 + (i % 4) * 0.5;
    s.mover((g) => moth(g, { s: 1.5, phase: i / 18, col: ['#d8c49c', '#e6d8b8', '#b99e72'][i % 3] }), (t, m) => {
      const q = ((t / P + i * 0.37) % 1);
      const r = R0 * (1 - smooth(0.25, 1, q) * 0.93) + Math.sin(t * 2.3 + i) * 0.1;
      const a = t * (1.1 + (i % 3) * 0.35) * (i % 2 ? 1 : -1) + i * 1.3;
      const x = at[0] + Math.cos(a) * r;
      const z = at[1] + Math.sin(a) * r * 0.85;
      const y = mix(1.3 + (i % 5) * 0.16, 0.62, smooth(0.3, 1, q)) + Math.sin(t * 3.1 + i * 2) * 0.12;
      m.sc(smooth(0, 0.06, q) * smooth(1, 0.97, q)).rx(Math.sin(t * 4 + i) * 0.5).ry(-a - (i % 2 ? 1 : -1) * Math.PI / 2 + Math.sin(t * 5 + i) * 0.4).at(x, y, z);
    }, { gait: 30, flap: 0.09, cast: false });
  }
  s.mark('Moths about the fire', [0, 2.05, -3.1]);
}

function littleBird(s) {
  ground(s, { earth: ['#c8a674', '#b08c5a'], hills: 6, from: 40, bump: 0.08 });
  s.sky({ ...SKY.morning, az: 64, el: 44 }).look(4, -19).stand(0, 1.35, 0.5).hear('birds');
  s.add((g) => {
    // a courtyard with its rooms and its palm
    g.stand(-2.2, -7.6, 0.05, 1, (k) => house(k, { w: 6.4, h: 2.9, open: 1, roof: 'palm', windows: 2 }));
    g.stand(4.6, -6.2, -0.7, 1, (k) => house(k, { w: 4.6, h: 2.6, roof: 'palm' }));
    for (const [a, b] of [[[-6.6, -5], [-6.6, 5]], [[-6.6, 5], [6.6, 5]], [[6.6, 5], [6.6, -4]]]) fence(g, a, b, { stone: false, h: 1.9, col: '#c49c68' });
    g.stand(2.5, -4.4, 0, 1, (k) => palm(k, { h: 4.8, lean: 0.6 }));
    g.stand(-3.1, -3.9, 0.2, 1, (k) => rug(k, { w: 1.3, l: 2 }));
    for (const [x, z, h] of [[-1.9, -4.9, 0.7], [-1.4, -4.7, 0.52]]) g.stand(x, z, 0, 1, (k) => jar(k, { h }));
    // what was put out for it: a dish of water and a scatter of grain
    g.stand(0.62, -1.9, 0, 1, (k) => bowl(k, { r: 0.15, h: 0.07, fill: '#7fb0b8' }));
    for (let i = 0; i < 46; i++) g.stand(0.05 + (g.r() - 0.5) * 0.7, -1.75 + (g.r() - 0.5) * 0.45, 0, 1, (k) => k.put([0, 0.006, 0], k.r() * 6, [1.5, 0.8, 0.8], (q) => q.col('#e3c374').ball(0.007, { n: 5 })));
g.stand(1.3, -2.5, 0.5, 0.62, (k) => sandals(k));
    town(g, { n: 12, from: -100, to: 100, near: 15, far: 28 });
    pebbles(g, 60, 1, 5, '#b39a72');
  });
  const body = { col: '#7a4f34', belly: '#d9a070', s: 0.92 };
  const P = 12;
  const stops = [[0.0, 0.085, -1.8], [0.3, 0.085, -1.62], [0.46, 0.085, -1.86], [-0.15, 0.085, -1.66], [0, 0.085, -1.8]];
  s.mover((g) => { bird(g, { ...body, fly: false }); g.put([0, 0, 0], 0, 0.92, (k) => k.col('#c4392c').tri([0.172, 0.05, -0.014], [0.172, 0.05, 0.014], [0.226, 0.034, 0])); }, (t, m) => {
    const q = ((t % P) / P) * 4;
    const i = Math.floor(q);
    const k = smooth(0.8, 1, q % 1);
    const a = stops[i];
    const b = stops[i + 1];
    const hop = Math.abs(Math.sin(k * Math.PI * 2)) * 0.06;
    const peck = k === 0 ? Math.max(0, Math.sin((q % 1) * 20)) ** 3 * 0.6 : 0;
    m.rz(-peck).ry(heading(b[0] - a[0], b[2] - a[2])).at(mix(a[0], b[0], k), mix(a[1], b[1], k) + hop + 0.01, mix(a[2], b[2], k));
  });
  s.reach = 14;
  s.live = true;
  s.mark('The little bird', [0.1, 0.42, -1.75]);
}

export default { hima, makkahFlock, stray, hundredCamels, longRope, mare, ants, tied, moths, littleBird };
