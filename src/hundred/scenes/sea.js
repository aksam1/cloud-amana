// The sea, its shore, and the mountains.
import { M, blend, clamp, course, facing, fbm, ground, lit, mix, moonlit, motes, noise, pool, rain, ridge, rings, sea, shaft, SKY, smooth } from './kit.js';
import { bird, block, bundle, bush, camel, campfire, circling, coins, crag, fence, flock, grass, hang, heading, house, hull, jar, longRidge, meadow, palm, pebbles, rock, rope, sack, sail, scatter, thorn, town, tree } from '../props.js';

const plank = (g) => blend('#a47c4e', '#7a5734', g.r());

/** The deck of a ship seen from on board, its bow ahead. `w(z)` is half its width; the hatch is left open. */
function deck(g, { y = 3, z0 = -12, z1 = 8, w, hatch = null }) {
  const board = 0.34;
  // a dark floor just under the boards, so no water shows between them
  for (let z = z0; z < z1 - 0.01; z += 0.5) {
    const a = w(z);
    const b = w(z + 0.5);
    const cut = hatch && z + 0.5 > hatch[1] && z < hatch[3];
    for (const [l, q] of cut ? [[-9, hatch[0]], [hatch[2], 9]] : [[-9, 9]]) g.col('#4a3220').quad([Math.max(l, -a), y - 0.02, z], [Math.max(l, -b), y - 0.02, z + 0.5], [Math.min(q, b), y - 0.02, z + 0.5], [Math.min(q, a), y - 0.02, z]);
  }
  let row = 0;
  for (let x = -4; x < 4; x += board, row++)
    for (let z = z0 - (row % 3) * 0.7; z < z1; z += 2.1) {
      const za = Math.max(z0, z) + 0.008;
      const zb = Math.min(z1, z + 2.1) - 0.008;
      if (zb <= za) continue;
      const half = Math.min(w(za), w(zb));
      const a = Math.max(x, -half);
      const b = Math.min(x + board - 0.014, half);
      if (b - a < 0.05) continue;
      if (hatch && x + board > hatch[0] && x < hatch[2] && zb > hatch[1] && za < hatch[3]) {
        for (const [p, q] of [[za, hatch[1]], [hatch[3], zb]]) if (q - p > 0.05) g.col(plank(g)).quad([a, y, p], [a, y, q], [b, y, q], [b, y, p]);
        continue;
      }
      g.col(plank(g)).quad([a, y, za], [a, y, zb], [b, y, zb], [b, y, za]);
    }
  g.col('#5e4128').tube([[0, y - 3, z0 + 0.1], [0, y - 1, z0 - 0.15], [0, y + 1.7, z0 - 0.5]], [0.2, 0.26, 0.16], 8);
  for (const s of [-1, 1]) {
    // the ship's side, above the deck and down to the water
    const rows = [1.0, 0.94, 0.5, 0, -0.5, -1.2, -2, -3.4].map((h) => Array.from({ length: 25 }, (_, j) => {
      const z = mix(z0, z1, j / 24);
      return [s * (w(z) + (h > 0 ? 0.03 * h : h * 0.14)), y + h + 0.5 * smooth(z0 + 6, z0, z) * (h > 0 ? 1 : 0.4), z];
    }));
    g.mat(M.MATTE, 0).sheet(rows, { colour: (v) => (v < 0.15 ? '#5e4128' : Math.floor(v * 21) % 2 ? '#87603a' : '#6f4c2c') });
    for (let z = z0 + 1; z < z1; z += 1.6) g.put([s * (w(z) - 0.06), y, z], 0, 1, (k) => k.col('#5e4128').box(0.1, 1.0, 0.14));
    g.col('#5e4128').tube(rows[0].map((p) => [p[0], p[1] + 0.03, p[2]]), 0.075, 6);
  }
}

function ship(s) {
  s.sky({ ...SKY.morning, az: 58, el: 32, cover: 0.5, zen: '#3c7cc0', hor: '#dfe6dc', fog: 0.0028, wind: 1 }).look(-3, -24).stand(0, 4.75, 0.9).hear('sea', 'wind');
  const w = (z) => 3.1 * Math.pow(clamp((z + 12.05) / 9), 0.55) * (1 - 0.12 * smooth(3, 8, z));
  const H = [-1.05, -4.9, 1.05, -2.0];
  sea(s, { wave: 0.3, lift: 1 });
  s.add((g) => {
    g.ground = null;
    deck(g, { w, hatch: H });
    // the way down, and the lower part lit by its own lantern
    g.col('#6b4828');
    for (const [x, z, a, b] of [[0, H[1], 2.3, 0.14], [0, H[3], 2.3, 0.14], [H[0], -3.45, 0.14, 3], [H[2], -3.45, 0.14, 3]]) g.put([x, 2.96, z], 0, 1, (k) => k.box(a, 0.2, b));
    g.col('#4a3320').put([0, 0.62, -3.45], 0, 1, (k) => k.box(5.2, 0.1, 6.4));
    for (let i = -7; i < 8; i++) g.col(plank(g)).put([i * 0.34, 0.72, -3.45], 0, 1, (k) => k.box(0.32, 0.02, 6.4));
    for (const x of [-2.6, 2.6]) g.col('#5e4128').put([x, 0.7, -3.45], 0, 1, (k) => k.box(0.1, 2.3, 6.4));
    g.col('#54391f').put([0, 0.7, -6.6], 0, 1, (k) => k.box(5.2, 2.3, 0.1));
    for (const x of [-0.34, 0.34]) g.col('#7d5a36').tube([[x, 0.72, -4.1], [x, 3.25, -4.82]], 0.035, 6);
    for (let i = 0; i < 8; i++) g.col('#8f6a42').tube([[-0.34, 1.0 + i * 0.3, -4.18 - i * 0.086], [0.34, 1.0 + i * 0.3, -4.18 - i * 0.086]], 0.026, 5);
    for (const [x, z, h] of [[-0.7, -2.7, 0.6], [-1.0, -3.3, 0.5]]) g.put([x, 0.74, z], 0, 1, (k) => jar(k, { h }));
    g.put([0.72, 0.74, -2.7], 0, 1, (k) => sack(k, { r: 0.26 }));
    // up here: the jars, and the rope and pail that bring water over the side
    for (const [x, z, h] of [[-2.0, -5.4, 0.7], [-1.6, -5.8, 0.6], [-2.1, -6.1, 0.55]]) g.put([x, 3, z], 0, 1, (k) => jar(k, { h }));
    g.put([1.9, 3, -5.6], 0.3, 1, (k) => sack(k, { r: 0.32 }));
    g.col('#c4a870').tube(Array.from({ length: 60 }, (_, i) => { const a = i * 0.5; const R = 0.3 - Math.floor(i / 13) * 0.05; return [2.1 + Math.cos(a) * R, 3.03 + (i / 60) * 0.05, -2.2 + Math.sin(a) * R]; }), 0.022, 4);
    g.put([1.5, 3, -1.6], 0, 1, (k) => jar(k, { h: 0.42, r: 0.2, handles: false }));
  }, { ground: false });
  s.mover((g) => { g.put([0, 0, 0], Math.PI / 2, 1, (k) => sail(k, { h: 9, w: 8.5, puff: 1.1 })); }, (t, m) => m.rz(Math.sin(t * 0.5) * 0.018).at(0, 3, -7.6));
  s.add((g) => { g.col('#b59b6d'); for (const x of [-1, 1]) g.tube([[0, 10.4, -7.6], [x * 2.7, 4.1, -3.6]], 0.02, 4); g.tube([[0, 10.4, -7.6], [0, 4.6, -12]], 0.02, 4); }, { ground: false });
  s.lamp([-0.2, 2.35, -5.6], { col: '#ffae52', i: 11, r: 8, glow: 0.3, glowI: 0.7 });
  s.mover((g) => flock(g, { n: 6, spread: 6, col: '#e6e4dc', s: 2 }), circling(18, 12, 0.14), { gait: 5, flap: 0.16, cast: false });
  s.drift({ mode: 1, n: 60, pos: [0, 2.6, -13], box: [2, 0.4, 2], vel: [0, 1.6, 1.5], life: 1.2, size: 0.05, col: '#ffffff', a: 0.6, spread: 2.2 });
  s.mark('Those above', [1.7, 4.3, -5.8]).mark('Those below', [0, 1.5, -3.2]).mark('The water they need', [5.6, 1.2, -6]);
}

function shore(s, { at = -3.2, slope = 0.13, earth = ['#dcc08f', '#c6a672'], wobble = 1.2, hills = 7, tint = null, side = -1, bump = 0.25 } = {}) {
  // land behind the reader, sea ahead; returns the line where they meet
  const line = (x) => at + Math.sin(x * 0.13) * wobble + Math.sin(x * 0.047 + 2) * wobble * 1.6;
  const h = ground(s, {
    earth, hills, from: 34, bump,
    shape: (x, z, y) => {
      const d = (line(x) - z) * 1; // how far out to sea
      const wet = smooth(-7, 1, d);
      return mix(y, 0, wet * 0.9) + clamp(-d * slope, -6, 0.9) * 1;
    },
    tint: (x, z, y, c) => {
      c = blend(c, '#8a714c', smooth(0.3, 0.02, y) * 0.75);
      return tint ? tint(x, z, y, c) : c;
    },
  });
  return { line, h };
}

function foam(s) {
  const { line, h } = shore(s, { at: -3.2, slope: 0.17 });
  s.sky({ ...SKY.late, az: -24, el: 15, cover: 0.55, fog: 0.004, zen: '#4d7fb4', hor: '#f8d7a4', wind: 0.9 }).look(4, -19).stand(0, 1.6, 0.6).hear('sea');
  sea(s, { depth: (x, z) => -h(x, z), wave: 0.16, rip: 0.8, col: '#1f6878', shallow: '#6fb0a2', foam: 0.12 });
  // sheets of foam that run up the sand and are gone
  for (let i = 0; i < 4; i++) {
    const P = 9;
    s.water((g) => {
      const rows = Array.from({ length: 9 }, (_, a) => Array.from({ length: 121 }, (_, j) => {
        const q = (j / 120) * 2 - 1;
        const x = Math.sign(q) * Math.abs(q) ** 1.8 * 32;
        const edge = Math.sin(x * 0.9 + i * 2) * 0.34 + Math.sin(x * 2.1 + i) * 0.15 + noise(x * 0.7, i * 5) * 1.3;
        const z = line(x) + edge - (a / 8) * 1.9;
        return [x, h(x, z) + 0.03, z];
      }));
      g.col('#a8b79c', 0).sheet(rows, { sway: (u) => 0.16 + 0.74 * smooth(0.3, 0, u), shade: (u) => 0.75 * smooth(1, 0.5, u) });
    }, {
      rip: 0.3, flow: [0.1, 0.2],
      move: (t, m) => {
        const q = ((t / P + i / 4) % 1);
        const up = Math.sin(q * Math.PI);
        m.at(0, 0.008 * i + up * 0.02, -1.2 + up * 1.3).colour(1, 1, 1, smooth(0, 0.18, q) * smooth(1, 0.55, q));
      },
    });
  }
  for (const [z, w] of [[-9, 0.9], [-15, 1.2]]) s.water((g) => g.col('#4f9a94', 0.8).mat(0, 0, 0.9).sheet(Array.from({ length: 5 }, (_, a) => Array.from({ length: 50 }, (_, j) => [(j / 49 - 0.5) * 70, Math.sin((a / 4) * Math.PI) * 0.55 * w, line((j / 49 - 0.5) * 70) + (a / 4 - 0.5) * 2.2])), { sway: (u) => 0.95 * smooth(0.25, 0.6, u), shade: (u) => Math.sin(u * Math.PI) }), { rip: 0.5, move: (t, m) => { const q = (t / 11 + z * 0.06 + 9) % 1; m.at(0, 0.02, z - 5 + q * 11).colour(1, 1, 1, Math.sin(q * Math.PI)); } });
  s.add((g) => {
    pebbles(g, 90, 1, 8, '#b7a78a', (x, z) => z > line(x) - 0.4);
    scatter(g, 26, 1.2, 6, (x, z, r) => g.stand(x, z, r() * 6, 1, (k) => k.col(r.pick(['#f0dcc4', '#e8b99c', '#d9cdb6']), 0.2).lathe([[0.05, 0], [0.06, 0.012], [0.03, 0.035], [0, 0.045]], 7)), (x, z) => z > line(x));
    for (const [x, z, R] of [[-7, -5.5, 1.3], [-9.5, -7, 1.9], [8.5, -7.5, 1.6], [6.9, -4.4, 0.7]]) g.stand(x, z, 0, 1, (k) => rock(k, { R, col: '#77695a', flat: 0.8 }), 0.3);
    meadow(g, 260, 8, 22, { h: 0.5, col: '#8f9a55', tip: '#d6cf90' }, (x, z) => z > 5);
  });
  s.drift({ mode: 2, n: 150, pos: [0, 0.1, -3.2], box: [11, 0.1, 3.4], size: 0.03, col: '#ffffff', a: 0.9, wob: 0.12 });
  s.mover((g) => flock(g, { n: 5, spread: 6, col: '#efece2', s: 2 }), circling(16, 9, 0.13), { gait: 5, flap: 0.15, cast: false });
  s.mark('The foam of the sea', [0.4, 0.35, -3.6]);
}

function finger(s) {
  s.sky({ ...SKY.dawn, az: 12, el: 7, zen: '#5d76b2', hor: '#f8c89c', anti: '#a9a6cc', cover: 0.36, fog: 0.0022, sunI: 1.6, wind: 0.1, glow: 1.3 }).look(0, -13).stand(0, 1.25, 0.4).hear('sea');
  sea(s, { wave: 0.022, rip: 0.2, col: '#2b5a78', shallow: '#4f8ba0', bankA: 0 });
  s.ground((x, z) => -0.05);
  s.add((g) => {
    for (const [x, z, R] of [[-0.2, 1.0, 1.3], [1.5, 1.9, 1.1], [-1.7, 1.7, 0.9], [-3.4, 4.6, 0.8], [5, 5.6, 1]]) g.put([x, -0.2, z], 0, 1, (k) => rock(k, { R, col: '#6f6a70', flat: 0.34, n: 11 }));
  });
  const P = 6.5;
  const fall = (t) => (t % P) / P;
  const dy = (t) => { const q = fall(t); return q < 0.4 ? 1.18 : 1.18 - ((q - 0.4) / 0.14) ** 2 * 1.18; };
  s.mover((g) => g.col('#dff1f6', 1).mat(M.METAL).lathe([[0, 0], [0.03, 0.012], [0.04, 0.042], [0.028, 0.075], [0.01, 0.11], [0, 0.14]], 14), (t, m) => m.sc(0.5 + smooth(0, 0.35, fall(t)) * 0.8).at(0, dy(t), -1.7).hide(dy(t) <= 0), { cast: false });
  s.glow([0, 1, -1.7], { col: '#ffe6c0', r: 0.22, i: 0.5, move: (t) => [0, dy(t) > 0 ? dy(t) + 0.05 : -5, -1.68] });
  rings(s, () => [0, -1.7], { n: 7, gap: P, off: P * 0.54, R: 3.6, a: 0.95 });
  s.drift({ mode: 0, n: 40, box: [30, 3, 30], vel: [0.05, 0, 0.03], size: 0.012, col: '#ffe9cf', a: 0.5, add: true });
  s.mark('What the finger brings back', [0, 1.62, -1.75]).mark('The sea', [4.5, 0.6, -14]);
}

function sparrow(s) {
  s.sky({ ...SKY.morning, az: 40, el: 30, cover: 0.38, zen: '#3f86c6', hor: '#e8ecdc', fog: 0.0026, wind: 0.6 }).look(25, -16).stand(0, 1.9, 0.2).hear('sea', 'birds');
  sea(s, { wave: 0.07, rip: 0.5, col: '#1f6a80', shallow: '#4f9a9c' });
  // the boat you stand in
  s.add((g) => {
    g.ground = null;
    g.put([0, -0.12, -0.6], Math.PI / 2 - 0.25, 1, (k) => {
      hull(k, { L: 7.2, W: 2.5, H: 0.84, deck: 0.35 });
      for (const x of [-1.6, 0.5, 2.1]) k.col('#8b6239').put([x, 0.56, 0], 0, 1, (q) => q.box(0.34, 0.07, 2.0));
      k.put([-0.6, 0.3, 0.5], 0.3, 1, (q) => jar(q, { h: 0.5 }));
      k.col('#c4a870').tube(Array.from({ length: 50 }, (_, i) => [-1 + Math.cos(i * 0.5) * 0.24, 0.31 + i * 0.001, -0.55 + Math.sin(i * 0.5) * 0.24]), 0.018, 4);
    });
  }, { ground: false });
  const perch = [1.44, 0.93, -2.5];
  const sip = [2.75, 0.13, -4.5];
  const P = 9;
  // on the edge; down to the water for a peck or two; back again
  const leg = (t) => { const q = t % P; return q < 4 ? 0 : q < 4.7 ? (q - 4) / 0.7 : q < 6.4 ? 1 : q < 7.1 ? 1 - (q - 6.4) / 0.7 : 0; };
  const body = { col: '#8a5f3a', belly: '#d8c6a8', s: 1.5 };
  const place = (t, m) => {
    const k = leg(t);
    const e = k * k * (3 - 2 * k);
    const peck = k === 1 ? Math.max(0, Math.sin((t % P - 4.9) * 7)) * 0.5 : k === 0 ? Math.max(0, Math.sin(t * 1.9)) ** 8 * 0.35 : 0;
    m.rz(-peck).ry(heading(0.5, -0.6)).at(mix(perch[0], sip[0], e), mix(perch[1], sip[1], e) + Math.sin(e * Math.PI) * 0.16 - peck * 0.03, mix(perch[2], sip[2], e));
  };
  s.mover((g) => bird(g, { ...body, fly: false }), (t, m) => { place(t, m); m.hide(leg(t) !== 0); });
  s.mover((g) => bird(g, { ...body, fly: true }), (t, m) => { place(t, m); m.hide(leg(t) === 0); }, { gait: 26, flap: 0.22 });
  rings(s, () => [sip[0] + 0.12, sip[2] - 0.12], { n: 3, gap: P, off: 5.1, R: 2.4, a: 0.9, y: 0.05 });
  s.mover((g) => flock(g, { n: 5, spread: 7, col: '#e9e7de', s: 2 }), circling(30, 13, 0.09), { gait: 4, flap: 0.14, cast: false });
  s.mark('The sparrow', [1.44, 1.42, -2.5]).mark('The sea', [7, 0.7, -12]);
}

function driftwood(s) {
  const { line, h } = shore(s, { at: -3.4, earth: ['#d2b27c', '#b89460'], hills: 9 });
  s.sky({ ...SKY.dawn, az: 52, el: 26, sunI: 2.5, zen: '#5584bb', cover: 0.5, fog: 0.005 }).look(2, -21).stand(0, 1.62, 0.3).hear('sea');
  sea(s, { depth: (x, z) => -h(x, z), wave: 0.09, rip: 0.6, col: '#23647a', shallow: '#74b0a4' });
  s.add((g) => {
    g.stand(-5.4, 4.2, facing(-5.4, 4.2, 0, -2), 1, (k) => house(k, { w: 5.5, h: 2.9, open: 0.9, windows: 2 }));
    g.stand(5.2, 6.4, facing(5.2, 6.4), 1, (k) => block(k, { w: 4.5, h: 2.6, d: 4 }));
    for (const [x, z, a] of [[2.4, 1.1, 0.3], [2.5, 1.5, 0.2], [2.35, 1.3, 0.4]]) g.stand(x, z, a, 1, (k) => bundle(k, { L: 1.3, n: 18 }));
    for (const [x, z, hh] of [[-8, 1, 6.4], [7.5, 2, 7], [9.4, 4, 6]]) g.stand(x, z, 0, 1, (k) => palm(k, { h: hh, lean: 1.4 }));
    pebbles(g, 130, 1, 9, '#a8977a', (x, z) => z > line(x) - 0.5);
    meadow(g, 200, 6, 18, { h: 0.34, col: '#8f9a55', tip: '#d6cf90' }, (x, z) => z > 3.5);
    // a boat drawn up, with no one to sail it
    g.stand(8.6, -2.6, 0.5, 1, (k) => k.push().rx(0.12).at(0, -0.15, 0) && hull(k, { L: 5, W: 1.7, H: 0.95 }) && k.pop());
  });
  const loop = 34;
  const q = (t) => smooth(0, 13, t % loop) * (1 - smooth(loop - 1.5, loop - 0.1, t % loop));
  const spot = [0.5, -2.45];
  const where = (t, m) => {
    const k = q(t);
    const x = mix(5, spot[0], k);
    const z = mix(-24, spot[1], k);
    m.sc(1.25).rx((1 - k) * Math.sin(t * 1.2) * 0.12).rz((1 - k) * Math.sin(t * 1.6) * 0.07).ry(mix(0.9, 0.18, k)).at(x, Math.max(0.0, h(x, z)) + (1 - k) * Math.sin(t * 1.6) * 0.05 + 0.02, z);
  };
  s.mover((g) => {
    // the hollowed wood, its stopper out, the gold and the letter within
    g.col('#7a5a3c').tube([[-0.95, 0.17, 0], [-0.5, 0.19, 0.02], [-0.42, 0.19, 0.02]], [0.13, 0.19, 0.2], 11);
    g.tube([[0.44, 0.19, 0.02], [0.52, 0.19, 0.02], [0.96, 0.17, -0.02]], [0.2, 0.19, 0.12], 11);
    const rows = [];
    for (let i = 0; i <= 8; i++) { const a = Math.PI * (-1.08 + (i / 8) * 1.16) ; rows.push([-0.43, -0.1, 0.1, 0.45].map((x) => [x, 0.19 + Math.sin(a) * 0.2, 0.02 + Math.cos(a) * 0.2])); }
    g.sheet(rows, { colour: (v) => blend('#7a5a3c', '#a9825a', v < 0.1 || v > 0.9 ? 1 : 0.1) });
    const inn = rows.map((r) => r.map(([x, y, z]) => [x, 0.2 + (y - 0.19) * 0.82, 0.02 + (z - 0.02) * 0.82]));
    g.sheet(inn, { colour: () => '#4c3521' });
    g.col('#5b3f27').tube([[0.3, 0.3, -0.1], [0.62, 0.62, -0.28]], [0.05, 0.02], 6);
    g.put([0.02, 0.1, 0.03], 0, 1, (k) => coins(k, 70, 0.17, 0.35)).put([0.2, 0.1, 0.03], 0, 1, (k) => coins(k, 46, 0.14, 0.4)).put([-0.2, 0.1, 0.03], 0, 1, (k) => coins(k, 46, 0.14, 0.4));
    g.col('#eddcb4').tube([[-0.3, 0.26, 0.06], [0.14, 0.29, -0.03]], 0.035, 10);
    g.col('#9c3324').tube([[-0.1, 0.275, 0.018], [-0.06, 0.277, 0.01]], 0.037, 10);
  }, where);
  s.glow([0.5, 0.3, -2.4], { col: '#ffcf63', r: 0.55, i: 0.35, flick: 0.4, move: (t) => (q(t) > 0.97 ? [spot[0], h(...spot) + 0.28, spot[1]] : [0, -9, 0]) });
  s.from = 15;
  s.mark('A thousand dinars, and a letter', [0.5, 0.78, -2.45]).mark('No boat to be found', [2, 0.9, -16]);
}

function whale(s) {
  const { line, h } = shore(s, { at: -9, slope: 0.1, earth: ['#e0c896', '#cbae78'], hills: 12, wobble: 2 });
  s.sky({ ...SKY.late, az: -62, el: 20, cover: 0.3, fog: 0.004 }).look(4, 4).stand(0, 1.66, 3.2).hear('sea', 'wind');
  sea(s, { depth: (x, z) => -h(x, z), wave: 0.14, rip: 0.7, col: '#1f6878', shallow: '#6fb0a2' });
  const bone = '#e6dcc2';
  s.add((g) => {
    // one rib stood on its end, bending over
    const rib = Array.from({ length: 22 }, (_, i) => { const t = i / 21; const a = mix(-0.16, 2.72, t); return [-2.35 + (1 - Math.cos(a)) * 2.35, Math.sin(a) * 3.9 * (1 + 0.1 * t) + (t < 0.05 ? -0.3 : 0), -4.6 + Math.sin(t * 3) * 0.12]; });
    g.col(bone, 0.1).tube(rib, (t) => mix(0.24, 0.1, t) * (1 + 0.25 * smooth(0.08, 0, t)), 10, { squash: [1.5, 1] });
    for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.28; g.stand(-2.35 + Math.cos(a) * 0.42, -4.6 + Math.sin(a) * 0.42, 0, 1, (k) => rock(k, { R: 0.17, col: '#8b7a62', n: 6 })); }
    // the rest of it, half in the sand
    for (let i = 0; i < 9; i++) for (const q of [-1, 1]) {
      const z = -9.5 - i * 0.05;
      const x = 8 + i * 1.15;
      const H = 2.6 * Math.sin(((i + 1.5) / 11) * Math.PI);
      g.stand(x, z, 0, 1, (k) => k.col(blend(bone, '#b6a582', k.r() * 0.5)).tube(Array.from({ length: 9 }, (_, j) => { const a = (j / 8) * 2.3; return [(j / 8) * 0.5, Math.sin(a) * H - 0.2, q * (0.2 + (1 - Math.cos(a)) * 1.0)]; }), (t) => mix(0.13, 0.05, t), 7), 0.1);
    }
    for (let i = 0; i < 14; i++) g.stand(7.4 + i * 0.85, -9.6, 0, 1, (k) => k.col(bone).put([0, 0.1, 0], 0, [1, 1, 1.3], (q) => q.ball(0.26 + Math.sin((i / 13) * 3.1) * 0.16, { n: 8 })));
    pebbles(g, 130, 1, 10, '#b3a283', (x, z) => z > line(x));
    meadow(g, 240, 9, 26, { h: 0.5, col: '#8f9a55', tip: '#d6cf90' }, (x, z) => z > 7);
    for (const [x, z] of [[-9, 9], [7, 11], [-14, 3]]) g.stand(x, z, 0, 1, (k) => tree(k, { h: 3.6, spread: 2.4, shape: 'flat', leaf: '#77803f', light: '#b6ab62' }));
  });
  // a camel that passes beneath and comes back
  const T = 30;
  const way = course([[-11, -6.6], [-5, -6.8], [-1, -6.2], [0.3, -4.6], [0.9, -2.9], [3.2, -0.6], [7, 1.2]], 60).L; // along the sand, under it, and off to the side
  s.mover((g) => camel(g, { walk: true, saddle: '#8f3a2a' }), (t, m) => { const q = (t % T) / T; const on = q < 0.5; const k = (on ? q * 2 : 2 - q * 2) * (way.length - 1.001); const c = way[Math.floor(k)]; const d = way[Math.floor(k) + 1]; const x = mix(c[0], d[0], k % 1); const z = mix(c[1], d[1], k % 1); const e = on ? 1 : -1; m.ry(heading((d[0] - c[0]) * e, (d[1] - c[1]) * e)).at(x, h(x, z), z); }, { gait: 4.4, step: 0.26 });
  s.live = true;
  s.from = 5;
  s.mover((g) => flock(g, { n: 6, spread: 6, col: '#efece2', s: 2 }), circling(20, 10, 0.12), { gait: 5, flap: 0.15, cast: false });
  s.mark('One of its ribs', [0.6, 4.6, -4.6]).mark('What the sea cast up', [11.5, 3.4, -9.5]);
}

function fleet(s) {
  s.sky({ ...SKY.morning, az: -66, el: 24, cover: 0.58, zen: '#3a7cc0', hor: '#efe2c0', fog: 0.0032, wind: 1 }).look(2, 2).stand(0, 3.0, 1.2).hear('sea', 'wind');
  sea(s, { wave: 0.3, rip: 0.8, col: '#1c6474', shallow: '#3f8f92', foam: 0.1 });
  // the bow you stand at
  const w = (z) => 2.3 * Math.pow(clamp((z + 5.05) / 6), 0.6);
  s.add((g) => { g.ground = null; deck(g, { y: 1.3, z0: -5, z1: 5, w }); g.col('#5e4128').tube([[0, 1.4, -4.6], [0, 2.9, -6.2]], [0.13, 0.07], 7); g.put([-1.1, 1.3, -1.9], 0, 1, (k) => jar(k, { h: 0.6 })); g.put([1.15, 1.3, -1.6], 0, 1, (k) => sack(k, {})); }, { ground: false });
  const put = [[-4.8, -15, 1, '#ead9b0'], [5.4, -20, 1.05, '#c9543a'], [-0.5, -32, 1.1, '#d9a94a'], [-20, -30, 1, '#d9a94a'], [18, -12, 0.95, '#ead9b0'], [22, -40, 1.1, '#4f7f8c'], [-15, 6, 1, '#ead9b0'], [14, 15, 1, '#c9543a'], [-34, -12, 1.1, '#c9543a'], [-3, 26, 1, '#d9a94a']];
  put.forEach(([x, z, k, col], i) =>
    s.mover((g) => { g.put([0, -0.55, 0], 0, k * 1.15, (q) => { hull(q, { L: 9, W: 2.7, H: 1.7, deck: 0.62 }); q.put([0.4, 1.0, 0], 0, 1, (e) => sail(e, { h: 7.6, w: 6.6, col, puff: 0.9 })); }); }, (t, m) => m.rx(Math.sin(t * 0.8 + i * 1.7) * 0.05).rz(Math.sin(t * 0.63 + i * 2.3) * 0.045).ry(heading(0.35 + 0.1 * Math.sin(i), -1)).at(x + Math.sin(t * 0.07 + i) * 1.2, 0.1 + Math.sin(t * 0.9 + i) * 0.22, z + Math.cos(t * 0.06 + i) * 1.4), { cast: i < 5 }),
  );
  s.drift({ mode: 1, n: 70, pos: [0, 0.7, -5.6], box: [1.6, 0.3, 1.4], vel: [0, 1.5, 1.4], life: 1.1, size: 0.05, col: '#ffffff', a: 0.6, spread: 2 });
  s.mover((g) => flock(g, { n: 7, spread: 8, col: '#efece2', s: 2 }), circling(22, 13, 0.1), { gait: 5, flap: 0.15, cast: false });
  s.mark('Riding the midst of the sea', [-1, 9, -34]);
}

function twoMountains(s) {
  const c = course([[0.3, 3], [0, -2], [0.8, -8], [-0.6, -18], [1, -34], [0, -70]]);
  ground(s, { earth: ['#a98d63', '#8f744e'], hills: 5, from: 40, bump: 0.35, green: (x, z) => 0.45 * noise(x * 0.15, z * 0.15), tint: (x, z, y, k) => blend('#c7ab7c', k, smooth(0.5, 1.5, c.near(x, z)[0])) });
  s.sky({ ...SKY.late, az: -118, el: 20, cover: 0.42, zen: '#4577b4', hor: '#f2dcb4', fog: 0.0036, fogPow: 1.1 }).look(0, 5).stand(0, 1.66, 0.8).hear('wind', 'birds');
  s.add((g) => {
    g.put([-52, -2, -118], 0, 1, (k) => crag(k, { R: 66, h: 62, n: 72, rings: 26, col: '#75685c', top: '#e9e4da', foot: '#8c7a5c', seed: 4, peak: 1.15, rug: 0.8 }));
    g.put([56, -2, -126], 0, 1, (k) => crag(k, { R: 72, h: 70, n: 72, rings: 26, col: '#6d6159', top: '#f0ece4', foot: '#8c7a5c', seed: 11, peak: 1.15, rug: 0.8 }));
  });
  s.add((g) => {
    // plain graves of earth, a stone at the head of each
    for (let i = 0; i < 26; i++) {
      const row = Math.floor(i / 6);
      const x = (i % 6 - 2.5) * 2.5 + (g.r() - 0.5) * 0.5;
      const z = -4.2 - row * 3.1 + (g.r() - 0.5) * 0.4;
      if (Math.abs(x - c.L[14][0]) < 0.9) continue;
      g.stand(x, z, 0.35 + (g.r() - 0.5) * 0.1, 1, (k) => {
        k.col(i === 8 ? '#8d6a44' : '#a98e66').put([0, -0.05, 0], 0, [1, 0.5, 2.2], (q) => q.ball(0.42, { n: 12, bump: (a, b, d) => noise(a * 4, d * 4) * 0.12 }));
        k.put([0, 0, -1.05], 0, 1, (q) => q.col('#8f8370').box(0.3, 0.42, 0.12, { soft: 0.07, taper: 0.85 }));
      });
    }
    meadow(g, 900, 2.4, 20, { h: 0.2, n: 5 }, (x, z) => c.near(x, z)[0] > 0.9);
    pebbles(g, 130, 1, 9, '#a1906f');
    fence(g, [-9, -2.6], [-9, -17], { h: 0.6 });
    fence(g, [9, -2.6], [9, -17], { h: 0.6 });
    for (const [x, z] of [[-11, -6], [12, -10], [-13, 6]]) g.stand(x, z, 0, 1, (k) => tree(k, { h: 4.4, spread: 2.4, shape: 'olive', leaf: '#6f8050', light: '#aab47e' }));
    town(g, { n: 7, from: 150, to: 215, near: 16, far: 26 });
  });
  s.mark('One qirat: until the prayer', [-44, 40, -100]).mark('A second: until the burial', [48, 46, -106]);
}

function uhud(s) {
  ground(s, { earth: ['#b48a5e', '#96714a'], hills: 4, from: 60, bump: 0.3, green: (x, z) => smooth(16, 8, Math.abs(z + 20)) * smooth(0.25, 0.5, noise(x * 0.08, z * 0.1)) * 0.9 });
  s.sky({ zen: '#3f74b6', hor: '#f4d8ae', cover: 0.4, wind: 0.6, fogPow: 1.1 }).look(0, 4).stand(0, 2.6, 0).hear('birds', 'wind');
  s.day(48, [[0, { ...SKY.morning, az: 78, el: 20, fog: 0.0034 }], [14, { ...SKY.noon, az: 150, el: 56, fog: 0.003 }], [26, { ...SKY.late, az: -98, el: 22, fog: 0.0034 }], [38, { ...SKY.dusk, az: -104, el: 6, fog: 0.0042 }]]);
  s.add((g) => {
    // the long red ridge, seen from the side of Madinah
    longRidge(g, { x0: -118, x1: 124, z: -150, deep: 74, h: 62, seed: 5 });
    longRidge(g, { x0: -40, x1: 52, z: -112, deep: 34, h: 24, seed: 9, n: 90, rows: 14, col: '#97523a' });
  });
  s.add((g) => {
    for (let i = 0; i < 50; i++) { const x = (g.r() - 0.5) * 84; const z = -12 - g.r() * 22; if (Math.abs(x) > 3 || z < -20) g.stand(x, z, 0, 1, (k) => palm(k, { h: 4 + k.r() * 2.4, far: i > 12, fronds: 13 })); }
    meadow(g, 1800, 6, 30, { h: 0.3 }, (x, z) => z < -8 && noise(x * 0.08, z * 0.1) > 0.3);
    for (const [x, z, w, h] of [[-6.4, -5.5, 4.6, 2.5], [6.2, -6.4, 4.4, 2.3], [-9.5, -1, 5, 2.6], [9.8, -1.6, 4.6, 2.7]]) g.stand(x, z, facing(x, z), 1, (k) => block(k, { w, h, d: 4.2 }));
    fence(g, [-4, -7.4], [4, -7.8], { stone: false, h: 0.8, col: '#b9935f' });
    town(g, { n: 16, from: 70, to: 290, near: 11, far: 30 });
    pebbles(g, 120, 1.5, 9, '#a98a66');
    g.stand(-1.9, -4.2, 0, 1, (k) => jar(k, { h: 0.7 }));
  });
  s.mover((g) => flock(g, { n: 9, spread: 7 }), circling(26, 14, 0.12), { gait: 10, flap: 0.17, cast: false });
  s.mark('Uhud', [-2, 46, -140]);
}

function cave(s) {
  // inside; the rock moves off the mouth in three steps
  const mouth = [0, 1.35, -5.2];
  const P = 40;
  s.still = 20;
  const step = (t) => { const q = t % P; return (smooth(5, 8, q) + smooth(14, 17, q) + smooth(23, 26, q)) * (1 - smooth(P - 2, P - 0.3, q)) / 3; };
  // whether a point of the wall lies in the mouth, as the eye sees it
  const open = (x, y, z) => { const k = 6.4 / Math.max(0.5, 1.2 - z); return z < -1.5 && Math.hypot((x * k) / 1.35, (1.55 + (y - 1.55) * k - 1.15) / 1.3) < 1 ? 1 : 0; };
  ground(s, { earth: ['#8c7a5f', '#75644c'], hills: 20, from: 12, bump: 0.3, ridged: true, rough: 0.02, green: (x, z) => smooth(-7, -10, z) * 0.9, tint: (x, z, y, c) => blend(c, '#4a4036', smooth(-6, -4.6, z) * smooth(8, 5, Math.hypot(x, z)) * 0.7) });
  s.sky({ ...SKY.grey, sunI: 1.9, ambI: 0.95, az: 8, el: 30, cover: 0.7, zen: '#7f93a8', hor: '#e8e6d6', fog: 0.008 }).look(0, 2).stand(0, 1.55, 1.2).hear('drips', 'wind');
  s.add((g) => {
    g.ground = null;
    const rows = [];
    for (let i = 0; i <= 26; i++) {
      const v = (i / 26) * 0.56 * Math.PI;
      rows.push(Array.from({ length: 57 }, (_, j) => {
        const a = (j / 56) * Math.PI * 2;
        const d = [Math.sin(v) * Math.sin(a), Math.cos(v), -Math.sin(v) * Math.cos(a)];
        const k = 1 + (noise(d[0] * 3 + 5, d[2] * 3 + d[1] * 2) - 0.5) * 0.5 + (noise(d[0] * 8, d[2] * 8 + d[1] * 6) - 0.5) * 0.16;
        return [d[0] * 5 * k, d[1] * 3.9 * k - 0.1, d[2] * 5.2 * k];
      }));
    }
    const hole = (p) => open(...p) > 0.5;
    // the wall is left out where the mouth is
    const first = g.n;
    const col = (p) => blend('#6b5a48', '#8a765c', noise(p[0] * 1.3 + 2, p[1] * 2 + p[2]));
    for (const r of rows) for (const p of r) { const d = [-p[0], 1.2 - p[1], -p[2]]; const near = smooth(6, 0.8, Math.hypot(p[0], p[1] - 1.2, p[2] + 5)); g.vert(p[0], p[1], p[2], d[0], d[1], d[2], col(p), 0, 0.22 + near * 0.3); }
    for (let i = 0; i < 26; i++) for (let j = 0; j < 56; j++) { const q = [rows[i][j], rows[i][j + 1], rows[i + 1][j], rows[i + 1][j + 1]]; if (q.some(hole)) continue; const a = first + i * 57 + j; g.face(a, a + 1, a + 57); g.face(a + 1, a + 58, a + 57); }
    // the lip of the mouth: rough stones all round
    for (let i = 0; i < 24; i++) { const a = (i / 24) * 6.28; const y = 1.2 + Math.sin(a) * 1.72; if (y < -0.1) continue; g.put([Math.cos(a) * 1.86, y, -5.3 + g.r() * 0.3], 0, 1, (k) => k.shade(0.55) && rock(k, { R: 0.52 + k.r() * 0.22, col: '#75644f', flat: 0.9 })); }
    scatter(g, 46, 1.2, 4.3, (x, z, r) => g.put([x, 0, z], 0, 1, (k) => k.shade(0.4) && rock(k, { R: 0.08 + r() * 0.25, col: '#6b5b48' })));
  }, { ground: false });
  s.add((g) => {
    meadow(g, 2400, 7, 26, { h: 0.34, col: '#5f8434', tip: '#b4c566' }, (x, z) => z < -7.4);
    for (const [x, z] of [[-3.5, -13], [3, -16], [-8, -20], [7, -12], [0.4, -24]]) g.stand(x, z, 0, 1, (k) => tree(k, { h: 4.5 + k.r() * 2, spread: 2.5 }));
  });
  // the rock that came down
  s.mover((g) => g.put([0, 0, 0], 0, 1, (k) => rock(k, { R: 1.95, col: '#7d6b55', flat: 0.96, n: 15 })), (t, m) => { const q = step(t); m.rz(-q * 2.1).at(0.05 + q * 3.7, 1.25 + Math.sin(t * 40) * 0.008 * (q > 0.01 && q < 0.99 ? 1 : 0), -6.5); });
  s.live = true;
  s.lamp([0, 1.5, -4.6], { col: '#dfe8f0', i: 9, r: 8, glow: 0, flick: 0 });
  s.tick((t, p) => { p.lamps[0].k = 0.3 + step(t) * 0.95; });
  s.veil((g) => { for (let i = 0; i < 7; i++) { const a = (i / 7) * 6.28; const e = (a2, r, z) => [Math.cos(a2) * r, 1.25 + Math.sin(a2) * r * (z > -3 ? 0.9 : 1) - (z > -3 ? 0.5 : 0), z]; g.col('#e9edf0', 0).quad(e(a, 1.25, -5), e(a + 0.9, 1.25, -5), e(a + 0.9, 2.1, 1.4), e(a, 2.1, 1.4), null, [0.8, 0.8, 0, 0]); } }, { alpha: 0.11, move: (t, m) => m.colour(1, 1, 1, step(t)) });
  s.drift({ mode: 2, n: 90, pos: [0, 1.4, -2.6], box: [2.6, 2.4, 4], size: 0.01, col: '#ffffff', a: 0.8, add: true, fade: step });
  s.from = 3;
  s.mark('The rock', (t) => [0.05 + step(t) * 3.7, 1.9, -5.0]).mark('A way out', (t) => (step(t) > 0.3 ? [-0.5, 1.9, -9] : null));
}

export default { ship, foam, finger, sparrow, driftwood, whale, fleet, twoMountains, uhud, cave };
