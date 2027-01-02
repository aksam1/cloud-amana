// The sun, the moon, the stars, the wind and the rain.
import { M, blend, clamp, cloudHeap, course, facing, fbm, grow, ground, lit, mix, moonlit, motes, noise, pool, rain, road, sea, SKY, smooth, stream } from './kit.js';
import { awning, bird, block, bowl, bundle, bush, camel, campfire, circling, crag, dates, door, fence, flock, grass, hang, heading, house, hull, jar, lantern, longRidge, meadow, oilLamp, palm, pebbles, pillar, plate, rock, rope, rug, sack, sail, sandals, scatter, tent, thorn, town, tree } from '../props.js';

const parapet = (g, w, d, h = 0.55, col = '#c49c68') => {
  for (const [x, z, a, b] of [[0, -d / 2, w, 0.3], [0, d / 2, w, 0.3], [-w / 2, 0, 0.3, d], [w / 2, 0, 0.3, d]]) g.col(col).put([x, 0, z], 0, 1, (k) => k.box(a, h, b, { soft: 0.03 }));
};
/** A flat roof to stand on, at height y. */
const roof = (g, y, w = 7, d = 6.5) => g.put([0, y, 0], 0, 1, (k) => { k.col('#b08a58').put([0, -0.2, 0], 0, 1, (q) => q.box(w, 0.2, d)); parapet(k, w, d); k.col('#c49c68').put([0, -y - 0.2, 0], 0, 1, (q) => q.box(w - 0.1, y + 0.05, d - 0.1)); });

function eclipse(s) {
  ground(s, { earth: ['#c4a06c', '#a98553'], hills: 8, from: 46, bump: 0.15 });
  const full = { az: 4, el: 30, realAz: 4, realEl: 30, disc: 0.045 };
  s.sky({ cover: 0.1, wind: 0.5, ...full }).look(4, 15).stand(0, 1.64, 1).hear('wind');
  const day = { ...SKY.noon, ...full, ecl: 0.02, hor: '#ecdcb8', glow: 0.5 };
  const dim = { ...day, ecl: 0.55, sunI: 1.3, ambI: 0.66, zen: '#33558a', hor: '#c8b494', expo: 0.78, glow: 0.35 };
  const dark = { ...full, ecl: 1, sun: '#c9d4ea', sunI: 0.16, ambS: '#4b5d88', ambI: 0.55, ambG: '#33302e', zen: '#0b1430', hor: '#d98f5a', anti: '#a87058', tint: '#ffe6c4', stars: 0.9, fog: 0.007, expo: 1.1, glow: 0.05, cover: 0.05 };
  s.day(44, [[0, day], [5, day], [14, dim], [18, { ...dark, ecl: 0.97 }], [24, { ...dark, ecl: 1.03 }], [28, { ...dim, ecl: 1.45 }], [38, { ...day, ecl: 1.98 }]]);
  s.add((g) => {
    g.stand(-5.6, -9, 0.45, 1, (k) => house(k, { w: 8, h: 3, d: 5, roof: 'palm', open: 1, windows: 2 }));
    for (const [x, z] of [[3.6, -9.4], [5.4, -11], [-10, -4], [8, 3], [-7, 7]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: 6.4 + k.r() * 1.4 }));
    town(g, { n: 24, from: 20, to: 320, near: 17, far: 34 });
    for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) g.stand((j - 2) * 1.05, -2.6 - i * 1.7, 0, 1, (k) => rug(k, { w: 0.85, l: 1.45, plain: true, a: '#b99a5e', b: '#dcc48c', fringe: false }));
    pebbles(g, 90, 1.4, 9, '#b0956a', (x, z) => !(Math.abs(x) < 3 && z < -1.6 && z > -7.4));
  });
  s.from = 15;
  s.mark('A sign of Allah', [0.9, 9.8, -14]);
}

function crescent(s) {
  ground(s, { earth: ['#a98a5e', '#8c7048'], hills: 20, from: 50, bump: 0.3, ridged: true, rough: 0.014, seed: 4, shape: (x, z, y) => y - 4.4 });
  s.sky({ ...SKY.dusk, az: -8, el: -1.5, sunI: 0.35, ambI: 0.8, disc: 0, zen: '#16244f', hor: '#d98a5c', anti: '#2c3363', stars: 0.5, moon: 0.036, moonAz: 6, moonEl: 21, moonPhase: 0.22, moonI: 3.2, cover: 0.44, soft: 0.3, cSpeed: 0.006, cLit: '#f0a880', cShade: '#4b4a72', expo: 1.05, glow: 1.0 }).look(5, 9).stand(0, 1.64, 0.9).hear('crickets', 'wind');
  s.add((g) => {
    g.ground = null;
    roof(g, 0, 7.4, 7);
    g.put([-1.9, 0, -2.1], 0.3, 1, (k) => jar(k, { h: 0.6 }));
    g.put([1.7, 0, -2.2], 0, 1, (k) => rug(k, { w: 1.5, l: 1.3 }));
    g.put([1.5, 0.02, -2.1], 0, 1, (k) => oilLamp(k, { s: 1.6 }));
    g.put([2.1, 0.02, -2.35], 0, 1, (k) => bowl(k, { r: 0.15, h: 0.08 })).put([2.1, 0.06, -2.35], 0, 1, (k) => dates(k, 16, 0.1));
  }, { ground: false });
  s.add((g) => {
    town(g, { n: 40, from: -180, to: 180, near: 12, far: 40, lit: '#ffb04f', palms: 0.5 });
    for (const [x, z] of [[-6, -9], [6.5, -10], [9, -4]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: 8 }));
  });
  s.lamp([1.72, 0.18, -2.1], { i: 2.6, r: 4, glow: 0.3, glowI: 0.8 });
  s.mark('When you see it', [1.3, 6.3, -12]);
}

function iftar(s) {
  ground(s, { earth: ['#a98a5e', '#8c7048'], hills: 9, from: 46, bump: 0.3, shape: (x, z, y) => y - 4.2 });
  s.sky({ cover: 0.42, wind: 0.5, soft: 0.34 }).look(0, -12).stand(0, 1.55, 0.6).hear('birds', 'crickets');
  const W = { ...SKY.dusk, az: -88, realAz: -88, disc: 0.034, anti: '#232c58', zen: '#30407a', hor: '#f4a260', ambI: 0.85, glow: 1.7 };
  s.day(34, [[0, { ...W, el: 4, realEl: 4.2, sunI: 1.8 }], [13, { ...W, el: 1.2, realEl: -1.6, sunI: 0.9, stars: 0.25 }], [18, { ...W, el: 1, realEl: -3, sunI: 0.35, stars: 0.5, zen: '#1f2c60', anti: '#121a3c', hor: '#dc7f4c', expo: 1.1 }], [28, { ...W, el: 1, realEl: -3, sunI: 0.3, stars: 0.6, zen: '#1a2656', anti: '#101736', hor: '#cf7448', expo: 1.15 }]]);
  s.add((g) => {
    g.ground = null;
    roof(g, 0, 8, 7.4);
    g.put([0, 0, -2.0], 0, 1, (k) => rug(k, { w: 2.2, l: 1.8 }));
    g.put([0, 0.03, -1.95], 0, 1, (k) => plate(k, { r: 0.36 })).put([0, 0.07, -1.95], 0, 1, (k) => dates(k, 46, 0.25));
    for (const [x, z] of [[-0.62, -1.75], [0.62, -1.75], [-0.55, -2.3], [0.55, -2.3]]) g.put([x, 0.03, z], 0, 1, (k) => bowl(k, { r: 0.12, h: 0.09, fill: '#7fa9b0' }));
    g.put([1.5, 0, -2.5], 0, 1, (k) => jar(k, { h: 0.66 }));
    g.put([-1.45, 0, -2.2], 0, 1, (k) => lantern(k, { s: 1.3 }));
  }, { ground: false });
  s.add((g) => {
    town(g, { n: 44, from: -180, to: 180, near: 11, far: 38, lit: '#ffb04f', palms: 0.7 });
    for (const [x, z] of [[-9, -3], [9, 2], [0.6, -11]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: 8.4 }));
  });
  s.lamp([-1.45, 0.3, -2.2], { i: 3.4, r: 5, glow: 0.4, glowI: 0.7 });
  s.mover((g) => flock(g, { n: 8, spread: 6 }), circling(18, 6, 0.14), { gait: 11, flap: 0.17, cast: false });
  s.from = 9;
  s.mark('Night comes on from here', [11, 3.3, -0.6]).mark('Day draws back from here', [-11, 3.0, -0.6]);
}

function splitMoon(s) {
  ground(s, { earth: ['#8d7c68', '#726351'], hills: 26, from: 26, ridged: true, rough: 0.02, seed: 12, bump: 0.4, rock: '#6b5f52' });
  const n = { ...moonlit(0, 20, 0.075, 0.999), sunI: 1.1, ambI: 0.66, cover: 0.08, zen: '#0a1230', hor: '#2d3d68' };
  s.sky(n).look(0, 10).stand(0, 1.66, 1).hear('desert', 'wind');
  s.day(30, [[0, { ...n, moonEl: 31, el: 31, moonSplit: 0 }], [7, { ...n, moonEl: 31, el: 31, moonSplit: 0 }], [13, { ...n, moonEl: 19, el: 24, moonSplit: 0.2 }], [26, { ...n, moonEl: 19, el: 24, moonSplit: 0.2 }], [29, { ...n, moonEl: 31, el: 31, moonSplit: 0 }]]);
  s.add((g) => {
    // Hira, the steep hill above the valley
    g.put([0, -2, -92], 0, 1, (k) => crag(k, { R: 40, h: 44, n: 60, rings: 24, col: '#6b5f55', top: '#8d8272', foot: '#75685a', seed: 7, peak: 1.5, rug: 0.55 }));
  });
  s.add((g) => {
    town(g, { n: 20, from: 90, to: 270, near: 14, far: 34, lit: '#e8a04a', palms: 0.05 });
    scatter(g, 110, 2.4, 22, (x, z, r) => g.stand(x, z, 0, 1, (k) => rock(k, { R: 0.12 + r() * 0.5, col: '#857663' }), 0.05));
    scatter(g, 14, 4, 20, (x, z) => g.stand(x, z, 0, 1, (k) => thorn(k, { R: 0.4 })));
  });
  s.from = 10;
  s.mark('Hira', [0, 34, -88]);
}

function aroundUs(s) {
  ground(s, { earth: ['#a88255', '#8b6a42'], hills: 24, from: 34, ridged: true, rough: 0.012, seed: 9, bump: 0.25, green: (x, z) => 0.55 * smooth(22, 40, Math.hypot(x, z)) + 0.35 * noise(x * 0.2, z * 0.2) });
  s.sky({ holeAz: 0, holeEl: 90, soft: 0.5, cSpeed: 0.004, cScale: 1.1 }).look(-10, 6).stand(0, 1.66, 1).hear('rain', 'birds');
  const wet = { ...SKY.storm, cover: 1, wet: 0.8, hole: 1.0, az: 30, el: 56, zen: '#4a5666', hor: '#98a0a2' };
  const open = { ...SKY.noon, cover: 1, soft: 0.5, cLit: '#aab2ba', cShade: '#4a5462', hole: 0.46, zen: '#3c86d0', hor: '#a9b2b4', wet: 0.7, az: 30, el: 56, fog: 0.008, sunI: 2.5 };
  s.day(36, [[0, wet], [5, wet], [14, open], [31, open]]);
  s.add((g) => {
    g.stand(-4.2, -7.6, 0.35, 1, (k) => house(k, { w: 8, h: 3, d: 5, roof: 'palm', open: 1, windows: 2 }));
    g.stand(5, -7, -0.5, 1, (k) => house(k, { w: 5, h: 2.8 }));
    town(g, { n: 24, from: 40, to: 320, near: 12, far: 26 });
    for (const [x, z] of [[1.4, -8.6], [8, -2], [-8, -1], [5, 7], [-5, 8]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: 6.4 + k.r() }));
    pebbles(g, 130, 1, 9, '#8f7859');
  });
  for (const [x, z, R] of [[-0.8, -3, 0.9], [1.7, -4.6, 1.1], [-2.6, -4.2, 0.8], [2.6, 1, 1.1]]) pool(s, x, 0.014, z, R, { wob: 0.25, rx: 1.3, deep: 0.7, col: '#4f4234', edge: '#6d5840', foam: 0, rip: 0.06 });
  const here = (t) => 1 - smooth(5, 10, t % 36) * (1 - smooth(34, 35.8, t % 36));
  rain(s, { n: 900, a: 0.5, fade: here, splash: 200, R: 12 });
  for (let i = 0; i < 7; i++) { const a = (i / 7) * 6.28 + 0.2; s.drift({ mode: 0, n: 260, pos: [Math.sin(a) * 52, 15, -Math.cos(a) * 52], box: [40, 30, 14], vel: [0.5, -16, 0], size: 0.05, long: 26, shape: 1, a: 0.36, col: '#cfd8e0', wob: 0 }); }
  s.from = 15;
  s.mark('Upon the hills', [-22, 15, -46]).mark('Not upon us', [0, 3.6, -6]);
}

function stars(s) {
  ground(s, { earth: ['#6f6655', '#585044'], hills: 26, from: 40, ridged: true, rough: 0.013, seed: 6, bump: 0.5 });
  s.sky({ ...SKY.night, sunI: 0.35, ambI: 0.42, az: -30, el: 50, stars: 2.1, milk: 2.3, cover: 0, zen: '#050a1e', hor: '#1d2b52', anti: '#16213f', expo: 1.45 }).look(-44, 26).stand(0, 1.64, 1).hear('crickets', 'wind');
  s.add((g) => {
    for (const [x, z, h] of [[-10.4, -6.4, 6.6], [-11.6, -8, 7.4], [-3.4, -10.6, 7]]) g.stand(x, z, 0, 1, (k) => palm(k, { h, lean: 1.1 }));
    scatter(g, 60, 3, 26, (x, z, r) => g.stand(x, z, 0, 1, (k) => rock(k, { R: 0.15 + r() * 0.7, col: '#6f675b' }), 0.06), (x, z) => Math.hypot(x + 5.4, z + 5.6) > 4.2);
    meadow(g, 500, 3, 14, { h: 0.3, col: '#4f5a3c', tip: '#7d8760' }, (x, z) => { const d = Math.hypot(x + 5.4, z + 5.6); return d > 3.2 && d < 5; });
    g.stand(-1.3, -2.7, 0.4, 1, (k) => rug(k, { w: 1.1, l: 1.8 }));
  });
  pool(s, -5.4, 0.03, -5.6, 2.9, { wob: 0.16, rx: 1.5, col: '#101a38', edge: '#1a2340', rip: 0.05, foam: 0.05, bank: '#0c1226', bankA: 0.2 });
  s.drift({ mode: 2, n: 46, pos: [-5.4, 0.6, -5.6], box: [10, 1.1, 8], size: 0.03, col: '#d6f0a0', a: 0.9, add: true, bright: 1.4, wob: 0.8 });
  s.mark('A safeguard for the sky', [-8.6, 7.4, -9]);
}

function windNight(s) {
  ground(s, { earth: ['#b08d60', '#8f7049'], hills: 30, from: 34, ridged: true, rough: 0.012, seed: 8, bump: 0.4, rock: '#7a5138' });
  s.sky({ ...moonlit(-28, 30, 0.045, 0.86), sunI: 1.0, ambI: 0.6, hor: '#4a4e6a', fog: 0.016, cover: 0.52, cSpeed: 0.02, cLit: '#7480a2', cShade: '#232a48', wind: 3.4, windAz: 74 }).look(-4, -6).stand(0, 1.64, 1).hear('wind');
  const herd = [[-2.6, -5.2, 0.5], [0.9, -6.6, 0.25], [4.2, -5.4, 0.55], [-5.6, -7.6, 0.4], [-7, -2, 0.7], [2.8, -10, 0.4]];
  s.add((g) => {
    herd.forEach(([x, z, a], i) => {
      g.stand(x, z, a, 1, (k) => camel(k, { lie: true, col: ['#b08a58', '#c4a06c', '#9a744a'][i % 3], neck: -0.15 }));
      const p = [x + Math.cos(a) * 1.7 + 0.35, z - Math.sin(a) * 1.7 + 0.45];
      g.stand(...p, 0, 1, (k) => k.push().rz(0.35).col('#6b4a2e').cyl(0.05, 0.035, 0.5, 6).pop());
      rope(g, hang([x + Math.cos(a) * 0.9, s.h(x, z) + 0.2, z - Math.sin(a) * 0.9], [p[0] - 0.08, s.h(...p) + 0.36, p[1]], 0.04, 6), 0.024);
    });
    g.stand(7.6, -9.6, facing(7.6, -9.6), 1, (k) => tent(k, { lit: '#c9803c' }));
    g.stand(-10.4, -11, facing(-10.4, -11), 1, (k) => tent(k, { col: '#4a3c30' }));
    for (const [x, z] of [[10, -3], [-10, 5], [7, 8]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: 6.5, lean: 2 }));
    scatter(g, 26, 3, 20, (x, z) => g.stand(x, z, 0, 1, (k) => thorn(k, { R: 0.4 })), (x, z) => herd.every(([a, b]) => Math.hypot(x - a, z - b) > 2));
    meadow(g, 420, 2, 14, { h: 0.34, col: '#8d8152', tip: '#c2b27c', sway: 0.9 });
  });
  s.drift({ mode: 0, n: 620, box: [22, 5, 22], vel: [13, -0.3, -3.6], size: 0.01, long: 28, shape: 1, col: '#e0c49a', a: 0.5, wob: 0.2 });
  s.drift({ mode: 0, n: 34, box: [40, 3.4, 40], vel: [8, 0.1, -2.4], size: 2.6, shape: 3, col: '#a58e72', a: 0.3, wob: 0.6, lit: 0.6 });
  for (let i = 0; i < 3; i++) s.mover((g) => thorn(g, { R: 0.42, n: 30 }), (t, m) => { const q = (t / (6 + i * 1.7) + i * 0.33) % 1; const x = mix(-20, 20, q); m.rz(-x * 2.3).at(x, 0.42 + Math.abs(Math.sin(t * 5 + i)) * 0.55, -3.2 - i * 3.1 - x * 0.2); });
  s.mark('Tied for the night', [-2.6, 2.4, -5.2]).mark('A strong wind', [7, 4.4, -14]);
}

function dawn(s) {
  // from a hill, the land and the sea and all that is on them; and a mat laid out toward the light
  const c = course([[60, -36], [34, -38], [18, -30], [4, -36], [-10, -30], [-24, -36], [-60, -40]], 80);
  const H = 15;
  ground(s, { earth: ['#a98e63', '#8c734c'], hills: 0, bump: 0.3, green: (x, z) => smooth(9, 15, Math.hypot(x, z)) * (0.35 + 0.6 * noise(x * 0.05, z * 0.05)) * smooth(-62, -50, x), shape: (x, z, y) => { const d = Math.hypot(x, z); let q = y + H * smooth(12.5, 3.2, d) - H; q += 15 * Math.pow(fbm(x * 0.013 + 7, z * 0.013), 1.6) * smooth(60, 130, d) * smooth(-40, 20, x) ; q -= 6 * smooth(-46, -66, x + z * 0.1); q -= 1.1 * smooth(3.4, 1.4, c.near(x, z)[0]) * smooth(24, 30, d); return q; }, rings: 90, turn: 150 });
  s.sky({ ...SKY.dawn, az: 22, el: 3.5, sunI: 2.0, cover: 0.5, fog: 0.0042, expo: 0.98 }).look(6, -12).stand(0, 1.55, 0.7).hear('birds', 'wind');
  sea(s, { y: -H - 2.2, depth: (x) => smooth(-44, -62, x) * 5 + (x < -44 ? 0.2 : -1), wave: 0.2, rip: 0.6, col: '#3a6684', shallow: '#6f9aa0' });
  stream(s, c, { half: () => 2.5, y: () => -H - 0.5, col: '#5a86a0', edge: '#7f9a90', flow: [-0.8, 0], rip: 0.3, foam: 0.05 });
  s.add((g) => {
    g.stand(0, -1.55, 0, 1, (k) => rug(k, { w: 1.15, l: 1.9 }));
    g.stand(1.0, -1.1, 0.3, 1, (k) => sandals(k));
    g.stand(-1.3, -2.0, 0, 1, (k) => oilLamp(k, { s: 1.9 }));
    scatter(g, 24, 2, 9, (x, z, r) => g.stand(x, z, 0, 1, (k) => rock(k, { R: 0.14 + r() * 0.35 }), 0.05), (x, z) => !(Math.abs(x) < 1.5 && z > -4));
    // towns, palm groves, fields
    for (const [cx, cz, n, R] of [[10, -48, 26, 11], [-22, -54, 16, 8], [44, -24, 18, 9], [-16, 44, 20, 10], [34, 40, 18, 10]]) for (let i = 0; i < n; i++) { const a = g.r() * 6.28; const d = Math.sqrt(g.r()) * R; g.stand(cx + Math.cos(a) * d, cz + Math.sin(a) * d, g.r() * 6, 1, (k) => block(k, { w: 2.6 + k.r() * 2.4, h: 2 + k.r() * 2.6, d: 3, lit: '#ffb04f', dome: k.r() < 0.15 })); }
    for (let i = 0; i < 90; i++) { const a = g.r() * 6.28; const d = 24 + g.r() * 34; const x = Math.cos(a) * d; const z = Math.sin(a) * d; if (x < -40 || c.near(x, z)[0] < 3) continue; g.stand(x, z, 0, 1, (k) => palm(k, { h: 4 + k.r() * 2.4, far: true, fronds: 9 })); }
    for (const [x, z, w, d, col] of [[20, -44, 8, 5, '#8fa546'], [26, -54, 9, 6, '#c9b04e'], [-8, -46, 7, 5, '#a3b552'], [-30, -42, 8, 5, '#c9b04e'], [30, -12, 8, 6, '#8fa546']]) g.stand(x, z, 0.2, 1, (k) => k.col(col).box(w, 0.25, d));
  });
  for (const [x, z, o] of [[-62, -40, 0], [-74, -16, 2], [-70, -62, 4]]) s.mover((g) => g.put([0, -0.5, 0], 0, 1.5, (k) => { hull(k, { L: 7, W: 2, H: 1.2 }); sail(k, { h: 6, w: 5, side: -1 }); }), (t, m) => m.rx(Math.sin(t * 0.7 + o) * 0.04).ry(1.9 + o * 0.1).at(x, -H - 2.1, z + Math.sin(t * 0.05 + o) * 3), { cast: false });
  s.lamp([-1.05, 0.22, -2.0], { i: 1.8, r: 3.4, glow: 0.3, glowI: 0.8 });
  s.mover((g) => flock(g, { n: 11, spread: 8 }), circling(26, -4, 0.1), { gait: 9, flap: 0.17, cast: false });
  s.reach = 40;
  s.mark('Two rakahs of dawn', [0, 0.62, -1.7]).mark('This world and all that is in it', [5, -7.5, -34]);
}

function darkPieces(s) {
  const c = course([[0, 14], [0, 3], [0.6, -3], [-0.8, -9], [1.2, -16], [0, -24]]);
  ground(s, { earth: ['#8f7a5a', '#74614a'], hills: 14, from: 40, bump: 0.4, tint: road(c, 1.1, '#c4a97c') });
  s.sky({ soft: 0.16, cScale: 0.8, cSpeed: 0.012, cLow: 0.2, wind: 1.2 }).look(0, 3).stand(0, 1.64, 0.8).hear('wind');
  const mor = { ...SKY.morning, az: 60, el: 20, cover: 0.3, cLit: '#8b8f9c', cShade: '#2a2e3c' };
  const black = { ...SKY.night, az: 60, el: 30, sunI: 0.35, ambI: 0.62, cover: 0.74, cLit: '#141a2c', cShade: '#05070f', zen: '#121c3e', hor: '#3a4468', stars: 1, fog: 0.012, expo: 1.25 };
  s.day(30, [[0, mor], [3, { ...SKY.dusk, az: 60, el: 8, cover: 0.55, cLit: '#4a4658', cShade: '#11131f' }], [9, black], [23, black], [27, { ...SKY.dusk, az: 60, el: 8, cover: 0.5, cLit: '#6a5f6c', cShade: '#1a1c2a' }]]);
  s.add((g) => {
    g.stand(0, -27, 0, 1, (k) => house(k, { w: 9, h: 3.2, d: 5, roof: 'palm', lit: '#ffc066', windows: 2, open: 1.2 }));
    for (const [x, z] of [[-2, -5], [2.2, -10.5], [-2.3, -17]]) g.stand(x, z, 0, 1, (k) => { k.col('#6b4a2e').cyl(0.05, 0.04, 1.5, 6); k.put([0, 1.5, 0], 0.3, 1.35, (q) => lantern(q)); });
    for (const [x, z] of [[-6, -8], [6.6, -13], [-7, -20], [7, 4], [-6, 6]]) g.stand(x, z, 0, 1, (k) => tree(k, { h: 4.8, spread: 2.5, shape: 'bare', n: 10 }));
    scatter(g, 40, 2.4, 20, (x, z, r) => g.stand(x, z, 0, 1, (k) => (r() < 0.5 ? thorn(k, { R: 0.4 }) : rock(k, { R: 0.3 }))), (x, z) => c.near(x, z)[0] > 1.6);
    meadow(g, 420, 2, 15, { h: 0.24, col: '#7f7a4c', tip: '#b0a670' }, (x, z) => c.near(x, z)[0] > 1.5);
  });
  for (const [x, z] of [[-2, -5], [2.2, -10.5], [-2.3, -17]]) s.lamp([x, 1.72, z], { i: 9, r: 8, glow: 0.55, glowI: 0.65 });
  s.lamp([0, 1.4, -23.5], { i: 8, r: 9, glow: 1.5, glowI: 0.5 });
  // pieces of the dark, passing between
  s.drift({ mode: 0, n: 46, box: [34, 5, 34], pos: [0, 2, -6], vel: [2.2, 0, 1.2], size: 3.2, shape: 3, col: '#04060c', col2: '#0a0d18', a: 0.55, wob: 0.8, fade: (t) => smooth(4, 9, t % 30) * smooth(27.5, 24, t % 30) });
  s.from = 10;
  s.mark('Hurry to good deeds', [0, 4.5, -25]);
}

function twoLights(s) {
  const one = course([[0, 2], [-0.1, -3], [0, -8], [-0.4, -11], [-3, -14.6], [-5.4, -18]], 80);
  const two = course([[0.5, 2], [0.45, -3], [0.55, -8], [0.9, -11], [3.6, -14.4], [6.2, -17.6]], 80);
  const near = (x, z) => Math.min(one.near(x, z)[0], two.near(x, z)[0]);
  ground(s, { earth: ['#8f7a5a', '#74614a'], hills: 7, from: 46, bump: 0.16, tint: (x, z, y, k) => blend('#b59c72', k, smooth(1.1, 1.8, near(x, z))) });
  s.sky({ ...SKY.night, sunI: 0.06, ambI: 0.34, stars: 0.5, cover: 0.55, cLit: '#1e2846', cShade: '#080c1c', zen: '#050816', hor: '#141c38', anti: '#0e1428', fog: 0.014 }).look(0, -6).stand(0.2, 1.64, 1).hear('crickets');
  s.add((g) => {
    g.stand(-6.2, -21, facing(-6.2, -21, -4, -12), 1, (k) => house(k, { w: 5, h: 2.8, open: 1 }));
    g.stand(7.2, -20.6, facing(7.2, -20.6, 5, -12), 1, (k) => house(k, { w: 5, h: 2.8, open: 1 }));
    for (const [x, z, a] of [[-4.6, -3, 1.57], [5, -4, -1.57], [-6.6, -9, 1.5], [7.2, -9.4, -1.6], [0.6, -25, 0], [-4.8, 4, 1.57], [5, 4.6, -1.57]]) g.stand(x, z, a, 1, (k) => house(k, { w: 5, h: 2.6 + k.r() * 0.6, d: 4 }));
    for (const [x, z] of [[-2.2, -17.6], [2.4, -20.4], [-9, -14], [10, -13]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: 6 + k.r() }));
    town(g, { n: 16, from: 60, to: 300, near: 15, far: 28 });
    for (const [x, z] of [[-1.9, -4.4], [2.4, -6.6]]) g.stand(x, z, 0, 1, (k) => jar(k, { h: 0.6 }));
    pebbles(g, 120, 1, 9, '#8f7d60');
  });
  const P = 26;
  const go = (c, o) => (t) => { const q = smooth(0, 1, clamp(((t % P) - 0.5) / 21)) * 0.985; const k = (0.12 + q * 0.88) * (c.L.length - 1.001); const a = c.L[Math.floor(k)]; const b = c.L[Math.floor(k) + 1]; return [mix(a[0], b[0], k % 1), 1.35 + Math.sin(t * 1.3 + o) * 0.06, mix(a[1], b[1], k % 1)]; };
  for (const [c, o] of [[one, 0], [two, 2]]) {
    s.lamp([0, 1, 0], { col: '#ffe2a6', i: 9, r: 9, glow: 0.95, glowI: 0.9, flick: 0.08, move: go(c, o) });
    s.drift({ mode: 1, n: 14, pos: [0, 0, 0], box: [0.2, 0.2, 0.2], vel: [0, -0.16, 0], life: 1.6, size: 0.02, col: '#ffe9bd', a: 0.9, add: true, bright: 1.6, spread: 0.3, move: go(c, o) });
  }
  s.from = 4;
  s.mark('Something like two lamps', (t) => { const a = go(one, 0)(t); const b = go(two, 2)(t); return Math.abs(a[0] - b[0]) > 2.4 ? [0, -9, 30] : [(a[0] + b[0]) / 2, 1.95, a[2]]; });
}

export default { eclipse, crescent, iftar, splitMoon, aroundUs, stars, windNight, dawn, darkPieces, twoLights };
