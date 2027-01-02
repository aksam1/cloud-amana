// What the hundred places share: hours of the day, rolling ground, rooms to stand in.
import { M, blend, clamp, fbm, mix, noise, ridge, smooth } from '../geo.js';
import { facing, hungLantern, pillar, wall } from '../props.js';

export const SKY = {
  dawn: { az: 70, el: 6, sun: '#ffb27a', sunI: 2.0, tint: '#ff9f62', zen: '#4a6aa6', hor: '#f4ba8a', anti: '#8d9ac0', ambS: '#8fa3cc', ambI: 0.78, ambG: '#866848', cLit: '#ffd9b8', cShade: '#7c7a98', fog: 0.007, expo: 0.95, glow: 1.25, cover: 0.42 },
  morning: { az: 55, el: 30, sun: '#ffe7c0', sunI: 2.4, tint: '#ffe0ae', zen: '#4583c6', hor: '#f2e2bf', anti: '#c2d4e2', ambS: '#a9c3e0', ambI: 0.95, ambG: '#8d7048', cLit: '#ffffff', cShade: '#a8b2c2', fog: 0.0042, expo: 0.78, glow: 1, cover: 0.45 },
  noon: { az: 25, el: 64, sun: '#fff1d6', sunI: 2.4, tint: '#ffe9c0', zen: '#3678c6', hor: '#e6e3d2', anti: '#c8d8e4', ambS: '#b0c9e4', ambI: 0.98, ambG: '#98784e', cLit: '#ffffff', cShade: '#a8b6c6', fog: 0.0036, expo: 0.7, glow: 0.8, cover: 0.3 },
  late: { az: -50, el: 24, sun: '#ffd596', sunI: 2.5, tint: '#ffcd84', zen: '#4379ba', hor: '#f4d9a8', anti: '#b4c6d6', ambS: '#a4bad8', ambI: 0.9, ambG: '#8d6c44', cLit: '#fff0d6', cShade: '#a59fa8', fog: 0.005, expo: 0.8, glow: 1.15, cover: 0.45 },
  dusk: { az: -70, el: 5, sun: '#ff914e', sunI: 1.9, tint: '#ff7a3c', zen: '#39477e', hor: '#f09a5c', anti: '#5c5f8c', ambS: '#8186b6', ambI: 0.75, ambG: '#6a4a3c', cLit: '#ffb888', cShade: '#5f5577', stars: 0.12, fog: 0.007, expo: 1.0, glow: 1.5, cover: 0.5 },
  night: { az: -40, el: 38, sun: '#a9c0f0', sunI: 0.75, tint: '#5a6ea8', zen: '#091028', hor: '#26365e', anti: '#182342', ambS: '#4a5f92', ambI: 0.55, ambG: '#1c2238', cLit: '#56668e', cShade: '#1a2240', stars: 1, disc: 0, fog: 0.006, expo: 1.35, glow: 0.25, cover: 0.3 },
  grey: { az: 30, el: 46, sun: '#dfe4ea', sunI: 0.9, tint: '#c6ced8', zen: '#7a8796', hor: '#c3c8c8', anti: '#a7b0b8', ambS: '#b9c4d0', ambI: 1.15, ambG: '#7a6a52', cLit: '#dfe3e6', cShade: '#717c88', fog: 0.011, expo: 0.82, glow: 0.3, disc: 0, cover: 0.95, soft: 0.5, cSpeed: 0.003 },
  storm: { az: 40, el: 40, sun: '#b9c6d8', sunI: 0.7, tint: '#8c9ab0', zen: '#39424f', hor: '#8b9296', anti: '#5d666f', ambS: '#8796aa', ambI: 0.95, ambG: '#4e463c', cLit: '#a3abb3', cShade: '#343c48', fog: 0.014, expo: 0.95, glow: 0.2, disc: 0, cover: 1.0, soft: 0.55, cSpeed: 0.006 },
};
/** A moon and its light at the same place in the sky. */
export const moonlit = (az, el, size = 0.04, phase = 0.999, more = {}) => ({ ...SKY.night, az, el, moon: size, moonAz: az, moonEl: el, moonPhase: phase, ...more });

const EARTH = { sand: ['#c8a46c', '#b08a56'], earth: ['#b39163', '#98764b'], red: ['#b97648', '#9c5c38'], black: ['#5d534b', '#463e39'], pale: ['#d3c1a0', '#bba786'], stone: ['#a8987c', '#8c7c63'] };

/**
 * Rolling ground all around. `hills` is how high the far land rises, `from` where it starts to; `shape(x, z, y)`
 * reworks the height, `tint(x, z, y, colour, slope)` the colour; `green(x, z)` is 0 to 1.
 */
export function ground(s, { bump = 0.5, flat = 3, hills = 10, from = 22, rough = 0.015, ridged = false, earth = 'earth', seed = 0, shape = null, tint = null, green = null, g1 = '#6f7f3c', g2 = '#8d9a4c', rock = '#a08c6c', far = 420, rings, turn } = {}) {
  const f = (x, z) => {
    const d = Math.hypot(x, z);
    const k = smooth(from, from + 90, d);
    let y = (fbm(x * 0.09 + seed, z * 0.09) - 0.48) * 2 * bump * smooth(flat, flat + 7, d);
    if (k > 0 && hills) y += k * hills * Math.pow(ridged ? ridge(x * rough + seed, z * rough, 5) : fbm(x * rough + seed + 4, z * rough), 1.5) * 1.5;
    return shape ? shape(x, z, y) : y;
  };
  s.ground(f);
  const [a, b] = Array.isArray(earth) ? earth : EARTH[earth];
  s.add(
    (g) =>
      g.land({
        h: f,
        far,
        ...(rings && { rings }),
        ...(turn && { turn }),
        c: (x, z, y, sl) => {
          const n = fbm(x * 0.35 + seed, z * 0.35);
          let c = blend(a, b, clamp(n * 1.4 - 0.2));
          if (green) {
            const q = green(x, z);
            if (q > 0) c = blend(c, blend(g1, g2, n), clamp(q));
          }
          if (sl > 0.4) c = blend(c, rock, smooth(0.4, 1.1, sl));
          return tint ? tint(x, z, y, c, sl) : c;
        },
      }),
    { cast: hills > 0 || !!shape },
  );
  return f;
}

/**
 * A room to stand in: four walls, a floor and a roof on beams. `doors`/`windows` are cut by side: 0 ahead (−z),
 * 1 right, 2 behind, 3 left; each {side, x, y, w, h}. `roof`: 'beams' | 'palm' | 'open'.
 */
export function room(s, { w = 6, d = 7, h = 3, col = '#c6a273', floor = '#a98658', holes = [], roof = 'beams', thick = 0.4, at = [0, 0], warm = 4 } = {}) {
  if (warm) s.lamp([at[0] + w * 0.15, h * 0.62, at[1] + d * 0.1], { col: '#ffd8a0', i: warm, r: Math.max(w, d) * 1.15, glow: 0, flick: 0 }); // daylight thrown back by the walls
  s.add(
    (g) => {
      g.at(at[0], 0, at[1]);
      const r = g.r;
      const sides = [
        [0, -d / 2 - thick / 2, 0, w + thick * 2],
        [w / 2 + thick / 2, 0, -Math.PI / 2, d],
        [0, d / 2 + thick / 2, Math.PI, w + thick * 2],
        [-w / 2 - thick / 2, 0, Math.PI / 2, d],
      ];
      sides.forEach(([x, z, a, L], i) => g.put([x, 0, z], a, 1, (k) => wall(k, { w: L, h, d: thick, col: blend(col, '#a98660', r() * 0.15), top: 0, holes: holes.filter((o) => o.side === i) })));
      g.col(floor).rough(0.05);
      const n = 7;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) g.put([-w / 2 + ((i + 0.5) * w) / n, -0.1, -d / 2 + ((j + 0.5) * d) / n], 0, 1, (k) => k.box(w / n, 0.1, d / n));
      for (const o of holes) {
        // the frame of an opening
        const [x, z, a] = sides[o.side];
        g.put([x, 0, z], a, 1, (k) => {
          k.col('#6b4a2e');
          k.put([o.x, o.y + o.h, 0], 0, 1, (q) => q.box(o.w + 0.3, 0.13, thick + 0.06));
          if (o.y > 0.1) k.put([o.x, o.y - 0.08, 0], 0, 1, (q) => q.box(o.w + 0.16, 0.08, thick + 0.1));
          if (o.bars) for (let b = 1; b <= o.bars; b++) k.put([o.x - o.w / 2 + (b * o.w) / (o.bars + 1), o.y, 0], 0, 1, (q) => q.box(0.045, o.h, 0.045));
        });
      }
      if (roof !== 'open') {
        g.col('#6f4d30');
        const m = Math.round(d / 0.8);
        for (let i = 0; i < m; i++) g.put([0, h - 0.24, -d / 2 + ((i + 0.5) * d) / m], 0, 1, (k) => k.push().at(-w / 2 - 0.1, 0.1, 0).rz(-Math.PI / 2).cyl(0.085, 0.075, w + 0.2, 7).pop());
        if (roof === 'palm') for (let i = 0; i < 60; i++) g.put([-w / 2 + r() * w, h - 0.05 + r() * 0.09, 0], (r() - 0.5) * 0.1, 1, (k) => k.col(blend('#a08a50', '#6a5a32', r())).box(0.22, 0.03, d + 0.5, { soft: 0.04 }));
        else g.col('#8a6a45').put([0, h - 0.04, 0], 0, 1, (k) => k.box(w + thick * 2, 0.16, d + thick * 2));
      }
    },
    { ground: false },
  );
}
/** A lantern that hangs and lights its surroundings. */
export function lit(s, x, y, z, top, opt = {}) {
  s.add((g) => hungLantern(g, x, y, z, top), { ground: false, cast: false });
  s.lamp([x, y + 0.15, z], { col: '#ffb25a', i: 5, r: 8, glow: 0.34, glowI: 0.5, ...opt });
}
/** A slanting shaft of daylight from an opening. `a` and `b` are its two upper corners, `d` the way it falls. */
export function shaft(s, a, b, tall, d, { col = '#ffdfa6', alpha = 0.16 } = {}) {
  s.veil((g) => {
    const L = 5;
    // slices that are bright at heart and fade to nothing at every edge
    const slice = (at) => g.col(col, 0).sheet([0, 0.25, 0.5, 0.75, 1].map((v) => [0, 0.25, 0.6, 1].map((u) => { const p = at(v); return [p[0] + d[0] * L * u, p[1] + d[1] * L * u, p[2] + d[2] * L * u]; })), { shade: (v, u) => Math.sin(v * Math.PI) * (1 - u) });
    for (const k of [0.1, 0.3, 0.5, 0.7, 0.9]) slice((v) => [mix(a[0], b[0], k), a[1] - tall * v, mix(a[2], b[2], k)]);
    for (const k of [0.2, 0.5, 0.8]) slice((v) => [mix(a[0], b[0], v), a[1] - tall * k, mix(a[2], b[2], v)]);
  }, { alpha });
  s.drift({ mode: 2, n: 60, pos: [a[0] + d[0] * 2, a[1] + d[1] * 2 - tall / 2, a[2] + d[2] * 2], box: [2.4, 2, 2.4], size: 0.008, col: '#ffe9bd', a: 0.8, add: true, wob: 0.3 });
}
// ── water ──────────────────────────────────────────────────────────────────────────────────────────────────────

/** A smooth line through points on the ground, and how far any place is from it. */
export function course(pts, n = 64) {
  const L = [];
  const P = (i) => pts[clamp(i, 0, pts.length - 1)];
  for (let k = 0; k <= n; k++) {
    const u = (k / n) * (pts.length - 1);
    const i = Math.min(pts.length - 2, Math.floor(u));
    const t = u - i;
    L.push([0, 1].map((c) => {
      const [a, b, d, e] = [P(i - 1)[c], P(i)[c], P(i + 1)[c], P(i + 2)[c]];
      return 0.5 * (2 * b + (d - a) * t + (2 * a - 5 * b + 4 * d - e) * t * t + (3 * b - a - 3 * d + e) * t * t * t);
    }));
  }
  const near = (x, z) => {
    let best = 1e9;
    let at = 0;
    for (let i = 0; i < L.length - 1; i++) {
      const [ax, az] = L[i];
      const dx = L[i + 1][0] - ax;
      const dz = L[i + 1][1] - az;
      const k = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1));
      const d = (x - ax - dx * k) ** 2 + (z - az - dz * k) ** 2;
      if (d < best) {
        best = d;
        at = (i + k) / (L.length - 1);
      }
    }
    return [Math.sqrt(best), at];
  };
  return { L, near };
}
/** The tint of a beaten road along a course, for ground(): road(c, 1.3). */
export const road = (c, half = 1.2, col = '#d0b27e', edge = 0.7) => (x, z, y, k) => {
  const [d] = c.near(x, z);
  const n = noise(x * 1.4, z * 1.4);
  const rut = smooth(0.16, 0.05, Math.abs(Math.abs(d) - half * 0.45)) * 0.35;
  return blend(k, blend(col, '#8f7148', rut), smooth(half + edge, half - 0.1, d + (n - 0.5) * 0.5));
};
/** Water along a course. `half(t)` is half its width, `y(t)` its level. */
export function stream(s, c, { half = () => 1, y = () => 0, deep = 0.7, col = '#2c6a72', edge = '#5b7a5c', foam = 0.35, across = 8, every = 1, head = false, ...opt } = {}) {
  s.water((g) => {
    const rows = [];
    const L = c.L;
    for (let i = 0; i < L.length; i += every) {
      const a = L[Math.max(0, i - 1)];
      const b = L[Math.min(L.length - 1, i + 1)];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const nx = -(b[1] - a[1]) / l;
      const nz = (b[0] - a[0]) / l;
      const t = i / (L.length - 1);
      rows.push(Array.from({ length: across + 1 }, (_, j) => {
        const k = ((j / across) * 2 - 1) * half(t) * (head ? Math.sqrt(smooth(-0.004, 0.035, t)) : 1);
        return [L[i][0] + nx * k, y(t), L[i][1] + nz * k];
      }));
    }
    g.col(col, deep).sheet(rows, { colour: (u, v) => blend(edge, col, smooth(0, 0.35, Math.min(v, 1 - v))), sway: (u, v) => foam * smooth(0.24, 0.06, Math.min(v, 1 - v)) });
  }, opt);
}
/** A still pool: a disc of water, `wob` lets its edge wander. */
export function pool(s, x, y, z, R, { deep = 0.75, col = '#2f6f78', edge = '#5f7f66', foam = 0.15, n = 30, rx = 1, rz = 1, wob = 0, alpha = 1, ...opt } = {}) {
  s.water((g) => {
    const rows = [0.02, 0.3, 0.6, 0.85, 1].map((k) => Array.from({ length: n + 1 }, (_, j) => {
      const a = ((j % n) / n) * Math.PI * 2;
      const q = R * k * (1 + wob * (noise(Math.cos(a) * 1.5 + x, Math.sin(a) * 1.5 + z) - 0.5) * 2);
      return [x + Math.cos(a) * q * rx, y, z + Math.sin(a) * q * rz];
    }));
    g.col(col, deep).sheet(rows, { colour: (u) => blend(col, edge, u), sway: (u) => foam * smooth(0.7, 1, u), shade: () => alpha });
  }, { rip: 0.25, ...opt });
}
/** The open sea all around. `land(x, z)` is how deep the ground lies under it (for the shore); `calm` near the eye. */
export function sea(s, { y = 0, col = '#1f5f74', shallow = '#4f9a94', wave = 0.22, rip = 0.75, depth = null, foam = 0, far = 760, rings = 62, turn = 110, lift = 1, ...opt } = {}) {
  s.water((g) => {
    g.col(col, 0.95).mat(M.MATTE, 0, 0.996);
    const at = [];
    g.land({
      h: () => y,
      far,
      rings,
      turn,
      power: 2.4,
      c: (x, z) => {
        const d = depth ? depth(x, z) : 9;
        at.push(d);
        return blend(shallow, col, smooth(0.1, 2.6, d));
      },
      s: (x, z) => (depth ? smooth(-0.35, 0.05, depth(x, z)) : 1),
    });
    const B = g.b;
    at.forEach((d, i) => {
      B[i * 24 + 20] = clamp(Math.max(foam, depth ? smooth(0.26, 0.02, d) * 0.62 : 0)) * 255;
      B[i * 24 + 21] = (depth ? smooth(0.1, 3, d) : 1) * 254 * lift;
      B[i * 24 + 19] = clamp(0.25 + d * 0.5) * 255;
    });
  }, { wave, rip, ripS: 0.55, flow: [0.25, 0.35], bank: '#2a4a55', bankA: 0.15, ...opt });
}
/** Rings that spread where something touched the water. `at(t)` gives [x, z]; every `gap` seconds. */
export function rings(s, at, { y = 0.01, n = 3, gap = 4, R = 1.6, a = 0.8, off = 0, on = () => 1 } = {}) {
  for (let i = 0; i < n; i++)
    s.water((g) => g.col('#dcebee', 0.1).sheet([0.9, 0.95, 1].map((k) => Array.from({ length: 41 }, (_, j) => [Math.cos((j / 40) * 6.2832) * k, 0, Math.sin((j / 40) * 6.2832) * k])), { sway: (u) => 0.9 * Math.sin(u * Math.PI), shade: (u) => Math.sin(u * Math.PI) }), {
      rip: 0.02,
      move: (t, m) => {
        const q = (((t - off) / gap - i * 0.13) % 1 + 1) % 1;
        const p = at(t);
        m.sc(0.04 + q * R).at(p[0], y + i * 0.002, p[1]).colour(1, 1, 1, a * (1 - q) ** 1.5 * on(t));
      },
    });
}
/** Rain around the reader, or over one place when `pos` is given. */
export function rain(s, { n = 700, box = [18, 9, 18], pos = null, vel = [0.8, -11, 0.3], a = 0.5, size = 0.008, long = 26, col = '#dfe8f0', splash = 130, y = 0.03, fade = null, R = 12 } = {}) {
  s.drift({ mode: 0, n, box, pos, vel, size, long, shape: 1, a, col, wob: 0, lit: 0, fade });
  if (splash) s.drift({ mode: 1, n: splash, pos: [pos ? pos[0] : 0, y, pos ? pos[2] : 0], box: [pos ? box[0] : R, 0.01, pos ? box[2] : R], vel: [0, 0.55, 0], life: 0.5, size: 0.016, col: '#eef4f8', a: 0.7, spread: 0.07, wob: 0, fade });
}
/** A soft heap of cloud near enough to walk under. */
export function cloudHeap(s, at, { box = [14, 2.4, 9], n = 70, size = 3.6, col = '#b9c0c8', col2 = '#7d8794', a = 0.55, move = null } = {}) {
  s.drift({ mode: 1, n, pos: at, box, vel: [0.1, 0.04, 0], life: 26, size, shape: 3, col, col2, a, wob: 0.6, spread: 0.5, lit: 0.25, move });
}
/** Rises from the ground between two moments, and sinks again before the loop comes round. */
export const grow = (t, loop, from, to, end = loop - 2) => {
  const q = t % loop;
  return smooth(from, to, q) * (1 - smooth(end, loop - 0.2, q));
};
/** Dust or light hanging in the air around the reader. */
export const motes = (s, { col = '#ffeec2', a = 0.5, n = 70, size = 0.011, vel = [0.25, 0.02, 0.1] } = {}) => s.drift({ mode: 0, n, box: [18, 5, 18], vel, size, col, a, add: true, wob: 0.5 });
export { M, blend, clamp, fbm, mix, noise, ridge, smooth, facing, pillar };
