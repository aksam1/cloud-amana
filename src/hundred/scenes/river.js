// The river at the door (Sahih al-Bukhari 528): the light goes through the five prayers of one day while the river
// runs past the step and carries the dust away.
import { M, blend, fbm, mix, noise, smooth } from '../geo.js';
import { lit } from './kit.js';
import { block, bird, circling, flock, grass, house, jar, meadow, palm, pebbles, reeds, rock, rug, scatter, town, tree, hang, rope } from '../props.js';

// the river runs across the view, a few steps from the door
export const mid = (x) => -8.9 + Math.sin(x * 0.07) * 1.6 + Math.sin(x * 0.021 + 1) * 3;
const half = (x) => 2.9 + Math.sin(x * 0.11 + 2) * 0.5 + Math.abs(x) * 0.012;

export default function river(s) {
  const land = (x, z) => {
    const d = Math.abs(z - mid(x));
    const bed = smooth(half(x) + 1.0, half(x) - 0.9, d);
    const far = smooth(16, 120, Math.hypot(x, z));
    return (fbm(x * 0.09, z * 0.09) - 0.45) * 0.5 * smooth(3, 9, Math.hypot(x, z)) + far * 13 * Math.pow(fbm(x * 0.014 + 4, z * 0.014), 1.6) * (z < 0 ? 1.4 : 0.5) - bed * 1.35;
  };
  s.ground(land).stand(0, 1.62, 0.6).look(-16, -9).hear('water', 'birds');
  const dawn = { az: 62, el: 7, sun: '#ffb27a', sunI: 2.1, tint: '#ff9f62', zen: '#4c6ea8', hor: '#f6bd8e', anti: '#8e9cc0', ambS: '#8fa3cc', ambI: 0.75, cLit: '#ffd9b8', cShade: '#7c7a98', stars: 0.0, fog: 0.008, expo: 0.95, glow: 1.3 };
  const noon = { az: 30, el: 62, sun: '#fff0d2', sunI: 2.35, tint: '#ffe9c0', zen: '#3577c6', hor: '#dfe6dc', anti: '#c4d8e6', ambS: '#b2cbe6', ambI: 1.0, cLit: '#ffffff', cShade: '#a8b6c6', fog: 0.0036, expo: 0.7, glow: 0.8 };
  const asr = { az: -48, el: 27, sun: '#ffd79a', sunI: 2.5, tint: '#ffd08a', zen: '#4079bc', hor: '#f4dcae', anti: '#b6cad8', ambS: '#a6bcd8', ambI: 0.9, cLit: '#fff3dc', cShade: '#a59fa8', fog: 0.0048, expo: 0.78, glow: 1.1 };
  const dusk = { az: -72, el: 4, sun: '#ff8a4a', sunI: 1.9, tint: '#ff7a3c', zen: '#39477e', hor: '#f09a5c', anti: '#5c5f8c', ambS: '#7e84b4', ambI: 0.7, cLit: '#ffb888', cShade: '#5f5577', stars: 0.15, fog: 0.008, expo: 1.0, glow: 1.5 };
  const night = { az: -96, el: 34, sun: '#a9c0f0', sunI: 0.62, tint: '#5a6ea8', zen: '#0a1230', hor: '#2a3a62', anti: '#1b2748', ambS: '#4a5f92', ambI: 0.5, cLit: '#56668e', cShade: '#1e2744', stars: 1, fog: 0.007, expo: 1.35, glow: 0.3 };
  s.sky({ cover: 0.45, wind: 0.5, windAz: 80, ambG: '#8a7048', disc: 0.03 });
  s.day(70, [[0, dawn], [10, dawn], [17, noon], [27, noon], [34, asr], [43, asr], [50, dusk], [56, dusk], [62, night], [68, night]]);

  const wet = '#8d7048';
  s.add((g) =>
    g.land({
      h: land,
      c: (x, z, y, sl) => {
        const d = Math.abs(z - mid(x)) - half(x);
        const n = fbm(x * 0.35, z * 0.35);
        const green = blend('#6c7c3a', '#8a9549', n);
        const earth = blend('#b08f60', '#9a7a50', n);
        let c = blend(green, earth, smooth(3.2, 6.5, d + n * 3) * (z > 0 ? 1 : 0.55));
        if (z > -1.4 && Math.abs(x) < 7) c = blend(c, earth, smooth(-2.4, -0.8, z + (n - 0.5) * 2));
        c = blend(wet, c, smooth(-0.1, 1.0, d + (n - 0.5) * 0.5));
        if (d < 0) c = blend('#5f5334', wet, smooth(-1.6, 0, d));
        return blend(c, '#a08a68', smooth(0.45, 1, sl));
      },
    }),
  );
  // the house whose door the river passes: you stand on its step
  s.add((g) => {
    g.put([0, land(0, 2.6) - 0.05, 4.0], Math.PI, 1, (k) => house(k, { w: 7.5, h: 3.1, d: 5, open: 1.5, windows: 2, doorAt: 0.0, room: true }));
    g.put([0, land(0, 4) + 0.02, 4.1], 0, 1, (k) => rug(k, { w: 2.2, l: 3.2 }));
    g.stand(1.9, 5.4, 0.4, 1, (k) => jar(k, { h: 0.9, r: 0.3 }));
    g.stand(-1.4, 5.7, 0.4, 1, (k) => k.col('#8b6239').box(1.3, 0.5, 0.45));
    g.stand(5.6, 5.4, -0.2, 1, (k) => block(k, { w: 4.2, h: 2.5, d: 4.4 }));
    g.stand(-6.6, 6.4, 0.3, 1, (k) => block(k, { w: 4.6, h: 3.4, d: 5, dome: false }));
    // steps of flat stone going down into the water
    for (let i = 0; i < 9; i++) {
      const z = -0.9 - i * 0.56;
      const y = Math.min(land(0.2, z), land(0, z + 0.3)) ;
      g.put([0.15 + (g.r() - 0.5) * 0.12, Math.max(y, -0.62) - 0.05, z], (g.r() - 0.5) * 0.12, 1, (k) => k.col(blend('#b3a080', '#97866a', g.r())).box(1.75 - i * 0.06, 0.19, 0.58, { soft: 0.05 }));
    }
    g.stand(1.75, 0.75, 0.4, 1, (k) => jar(k, { h: 0.72 }));
    g.stand(2.15, 1.05, 1.4, 0.72, (k) => jar(k, { h: 0.66, col: '#a4562f' }));
    g.stand(-1.55, 0.95, 0.1, 1, (k) => k.col('#8b6239').box(1.15, 0.34, 0.42, { soft: 0.02 }));
    // washing on a line, drying
    for (const x of [-4.4, -1.9]) g.stand(x, -0.7, 0, 1, (k) => k.col('#76532f').cyl(0.045, 0.035, 2, 6));
    const y = land(-3, -0.7) + 1.93;
    rope(g, hang([-4.4, y, -0.7], [-1.9, y, -0.7], 0.16), 0.01);
    g.mat(M.CLOTH, 0, 0.3);
    for (const [x0, x1, c, l] of [[-4.05, -3.2, '#efe3c6', 1.05], [-3.02, -2.3, '#a9542f', 0.85]]) {
      const rows = Array.from({ length: 6 }, (_, i) => Array.from({ length: 6 }, (_, j) => [mix(x0, x1, j / 5), y - 0.12 - (i / 5) * l, -0.7 + Math.sin(j * 1.9) * 0.03]));
      g.sheet(rows, { sway: (v) => v * 0.8, colour: (v) => (c === '#a9542f' && (v > 0.84 || v < 0.1) ? '#e7c98f' : c) });
    }
    g.mat(M.MATTE, 0);
  });
  const dry = (x, z) => Math.abs(z - mid(x)) > half(x) + 0.75 && !(z > -1.3 && Math.abs(x) < 4.6) && !(z > 1);
  s.add((g) => {
    for (const [x, z, h, l] of [[-5.6, -15.2, 8, 1.2], [-8.4, -16.4, 6.6, 0.5], [2.6, -15.4, 7.4, 0.9], [5.4, -14.4, 5.4, 0.7], [10.5, -16.5, 8.6, 1], [-14, -15.4, 7.6, 1.1], [8.4, -3.4, 7, 0.8], [-9.6, -2.4, 7.6, 1.1]]) g.stand(x, z, 0, 1, (k) => palm(k, { h, lean: l }));
    for (let i = 0; i < 26; i++) {
      const a = g.r() * 6.28;
      const d = 19 + g.r() * 34;
      const x = Math.cos(a) * d;
      const z = Math.sin(a) * d;
      if (dry(x, z) || (z > 9 && Math.abs(z - mid(x)) > 6)) g.stand(x, z, 0, 1, (k) => palm(k, { h: 5 + g.r() * 4, far: true, fronds: 12 }));
    }
    g.stand(8.2, -14.6, 0, 1, (k) => tree(k, { h: 4.6, spread: 2.3, shape: 'olive', leaf: '#6b7f4a', light: '#b3bd7c' }));
    g.stand(-15.5, -13.5, 0, 1, (k) => tree(k, { h: 5.2, spread: 2.7 }));
    town(g, { n: 9, from: 120, to: 238, near: 20, far: 36, palms: 0.7 });
  });
  s.add((g) => {
    meadow(g, 3200, 2.2, 21, { h: 0.24, n: 5, col: '#66793a', tip: '#a3aa5a' }, dry);
    for (let x = -24; x < 24; x += 0.55) for (const q of [-1, 1]) {
      if (q > 0 && x > -1.6 && x < 2.2) continue;
      if (noise(x * 0.5 + q * 9, 3) < 0.44) continue;
      const z = mid(x) + q * (half(x) + 0.25 + g.r() * 0.4);
      g.stand(x, z, g.r() * 6, 0.6 + g.r() * 0.6, (k) => reeds(k, { n: 7 }));
    }
    pebbles(g, 240, 1.2, 9, '#b0a184', (x, z) => z < 2 && Math.abs(z - mid(x)) > half(x) - 0.3);
    scatter(g, 26, 3, 16, (x, z) => g.stand(x, z, 0, 1, (k) => rock(k, { R: 0.16 + g.r() * 0.3 }), 0.05), (x, z) => Math.abs(Math.abs(z - mid(x)) - half(x)) < 0.7 && !(Math.abs(x) < 2));
  });
  s.water(
    (g) => {
      const rows = [];
      for (let i = 0; i <= 90; i++) {
        const t = (i / 90) * 2 - 1;
        const x = Math.sign(t) * Math.pow(Math.abs(t), 1.7) * 120;
        rows.push(Array.from({ length: 13 }, (_, j) => [x, -0.42, mid(x) + (j / 12 - 0.5) * 2 * (half(x) + 1.3)]));
      }
      g.sheet(rows, {
        colour: (u, v) => blend('#4c6b52', '#1f5560', smooth(0, 0.34, Math.min(v, 1 - v))),
        sway: (u, v, p) => smooth(0.19, 0.08, Math.min(v, 1 - v)) * 0.75 + 0.22 * smooth(1.9, 0.4, Math.hypot(p[0] - 0.2, p[2] + 5.4)),
      });
      const B = g.b;
      for (let i = 0; i < g.n; i++) B[i * 24 + 19] = 200;
    },
    { flow: [1.5, 0.1], rip: 0.42, ripS: 1, bank: '#2c3a22', bankA: 0.55 },
  );
  // what is washed away: specks that leave the step and thin out down the river
  s.drift({ mode: 1, n: 46, pos: [0.3, -0.38, -5.9], box: [1.0, 0.02, 1.1], vel: [1.35, 0, -0.06], life: 5.2, size: 0.045, col: '#6b4a2c', col2: '#8a6b45', a: 0.85, lit: 1, wob: 0.25, spread: 0.25 });
  s.drift({ mode: 0, n: 70, box: [22, 5, 22], vel: [0.25, 0.02, 0.1], size: 0.012, col: '#ffeec2', a: 0.5, add: true, wob: 0.5 });
  s.mover((g) => flock(g, { n: 7, spread: 5 }), circling(26, 11, 0.13), { gait: 11, flap: 0.16, cast: false });
  lit(s, 0.2, 1.85, 4.6, 2.72);
  s.mark('The river', [-4.6, 0.1, -8.6]).mark('The door', [0, 2.35, 1.65]).mark('What it washes away', [3.4, -0.2, -6.4]);
}
