// Everything that stands in the hundred scenes, drawn small and by hand: trees, houses, wells, tents, vessels, animals.
// Each is a function of the builder (geo.js), drawn standing at 0,0,0. Houses and things with a front face +z;
// animals face +x. Nothing here is a person, and nothing of the unseen.
import { M, TAU, blend, clamp, fbm, hex, mix, noise, norm, smooth } from './geo.js';

const P2 = Math.PI / 2;
/** The turn that makes a front at x, z look at the middle (or at tx, tz). */
export const facing = (x, z, tx = 0, tz = 0) => Math.atan2(tx - x, tz - z);
/** The turn that makes an animal walk toward dx, dz. */
export const heading = (dx, dz) => Math.atan2(-dz, dx);

// ── plants ─────────────────────────────────────────────────────────────────────────────────────────────────────

/** A date palm. `h` height, `fronds`, `dates` colour or null, `far` draws it cheaply. */
export function palm(g, { h = 7, lean = 0.5, fronds = 17, dates = '#c8741f', leaf = '#5d7f35', trunk = '#8a6a45', far = false, len = 2.9, dry = 0.15 } = {}) {
  const r = g.r;
  const a = r() * TAU;
  const lx = Math.cos(a) * lean;
  const lz = Math.sin(a) * lean;
  const ph = r();
  const pts = [];
  const N = far ? 4 : 9;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    pts.push([lx * t * t, h * t, lz * t * t]);
  }
  g.col(trunk).mat(M.MATTE, 0, ph);
  g.tube(pts, (t) => mix(0.24, 0.15, t) * (t < 0.06 ? 1.35 : 1) * (far ? 1 : 1 + 0.1 * Math.sin(t * h * 9)), far ? 5 : 8, { sways: pts.map((_, i) => 0.25 * (i / N) ** 2) });
  if (!far) {
    // the stubs of old fronds
    g.col(blend(trunk, '#5b4028', 0.4));
    for (let y = h * 0.35; y < h * 0.97; y += 0.24) {
      const t = y / h;
      const q = r() * TAU;
      const c = Math.cos(q);
      const s = Math.sin(q);
      const R = mix(0.24, 0.15, t);
      const X = lx * t * t;
      const Z = lz * t * t;
      g.tri([X + c * R - s * 0.08, y, Z + s * R + c * 0.08], [X + c * R + s * 0.08, y, Z + s * R - c * 0.08], [X + c * (R + 0.12), y + 0.2, Z + s * (R + 0.12)]);
    }
  }
  const top = [lx, h, lz];
  const old = Math.round(fronds * dry);
  for (let i = 0; i < fronds; i++) {
    const q = (i / fronds) * TAU * 2.618 + r() * 0.4;
    const age = i / fronds; // the first ones hang, the last stand
    const rise = i < old ? -0.9 : mix(0.05, 1.25, age) + r() * 0.12;
    const L = len * mix(0.85, 1.1, r()) * (i < old ? 0.75 : 1);
    const c = Math.cos(q);
    const s = Math.sin(q);
    const seg = far ? 6 : 9;
    const spine = [];
    for (let k = 0; k <= seg; k++) {
      const t = k / seg;
      const out = L * (t * 0.95 - t * t * 0.14);
      const y = Math.sin(rise) * L * t - (1.35 - age * 0.45) * L * 0.42 * t * t;
      spine.push([top[0] + c * out * Math.cos(rise * 0.55), top[1] + y, top[2] + s * out * Math.cos(rise * 0.55)]);
    }
    const tone = i < old ? '#9c8350' : blend(leaf, '#9fb05a', age * 0.55);
    g.col(tone, 0.1).mat(M.LEAF, 0.5, ph + r() * 0.2);
    for (let k = 0; k < seg; k++) {
      const A = spine[k];
      const B = spine[k + 1];
      const t0 = k / seg;
      const t1 = (k + 1) / seg;
      const w = (t) => (far ? 0.42 : 0.52) * Math.sin(Math.PI * clamp(t * 0.86 + 0.14)) * (L / 2.9) + 0.05;
      const sw = (t) => 0.25 + 0.55 * t;
      for (const side of [-1, 1]) {
        const ox = -s * side;
        const oz = c * side;
        {
          for (const f of far ? [0.1] : [0, 0.5]) {
            const t = t0 + f / seg;
            const p = [mix(A[0], B[0], f), mix(A[1], B[1], f), mix(A[2], B[2], f)];
            const q = far ? 0.72 : 0.34;
            const e = [mix(A[0], B[0], f + q), mix(A[1], B[1], f + q), mix(A[2], B[2], f + q)];
            const d = w(t) * (0.9 + r() * 0.3);
            g.tri(p, e, [p[0] + ox * d + (B[0] - A[0]) * 0.95, p[1] - d * 0.6 + (B[1] - A[1]) * 0.9, p[2] + oz * d + (B[2] - A[2]) * 0.95], [sw(t), sw(t), sw(t) + 0.2], [0.72, 0.72, 1]);
          }
        }
      }
    }
  }
  if (dates) {
    for (let i = 0; i < (far ? 2 : 5); i++) {
      const q = r() * TAU;
      const x = top[0] + Math.cos(q) * 0.42;
      const z = top[2] + Math.sin(q) * 0.42;
      g.col(dates, 0.35).mat(M.MATTE, 0.3, ph);
      if (far) g.put([x, h - 0.75, z], 0, [0.2, 0.42, 0.2], (k) => k.ball(1, { n: 6 }));
      else
        for (let k = 0; k < 16; k++) {
          const t = r();
          g.put([x + (r() - 0.5) * 0.34 * (1.2 - t * 0.6), h - 0.35 - t * 0.85, z + (r() - 0.5) * 0.34 * (1.2 - t * 0.6)], 0, [0.05, 0.075, 0.05], (b) => b.ball(1, { n: 5 }));
        }
    }
  }
}

/** One soft mass of leaves: a dark heart under many small leaves, each lit as part of the whole. */
export function tuft(g, x, y, z, R, { leaf = '#5f7d34', light = '#a3b557', sway = 0.35, loose = 60, squash = 0.8, n = 8, size = 1 } = {}) {
  const r = g.r;
  const s = r() * 50;
  const ph = r();
  const dark = blend(leaf, '#1f2d17', 0.5);
  const tone = (k) => (k < 0.5 ? blend(dark, leaf, k * 2) : blend(leaf, light, (k - 0.5) * 1.8));
  g.push().at(x, y, z);
  g.mat(M.LEAF, sway * 0.8, ph);
  g.paint = (a, b, c) => tone(smooth(-R * 0.8, R * 1.1, b + (noise(a * 4 + s, b * 4 + c * 3) - 0.5) * R * 0.8) * 0.75);
  g.col(leaf).ball(R * 0.84, { n, sy: squash, bump: (a, b, c) => (noise(a * 2.3 + s, c * 2.3 + b * 2.1) - 0.5) * 0.6 });
  g.paint = null;
  const w0 = (0.075 + R * 0.12) * size;
  for (let i = 0; i < loose; i++) {
    const u = r() * TAU;
    const v = Math.acos(mix(-0.8, 1, r()));
    const d = [Math.sin(v) * Math.cos(u), Math.cos(v), Math.sin(v) * Math.sin(u)];
    const k = R * (0.72 + r() * 0.42) * (1 + (noise(d[0] * 2.3 + s, d[2] * 2.3 + d[1] * 2.1) - 0.5) * 0.6);
    const p = [d[0] * k, d[1] * k * squash, d[2] * k];
    const q = r() * TAU;
    const w = w0 * (0.7 + r() * 0.7);
    const a = [Math.cos(q) * w, (r() - 0.35) * w, Math.sin(q) * w];
    const b = [-a[2] * 0.55, w * (r() - 0.3) * 0.9, a[0] * 0.55];
    const c = tone(clamp(0.5 + d[1] * 0.38 + (r() - 0.5) * 0.45));
    const e = [[p[0] - a[0], p[1] - a[1], p[2] - a[2]], [p[0] + b[0], p[1] + b[1], p[2] + b[2]], [p[0] + a[0], p[1] + a[1], p[2] + a[2]], [p[0] - b[0], p[1] - b[1], p[2] - b[2]]];
    const f = e.map((t) => g.vert(t[0], t[1], t[2], d[0], d[1] + 0.25, d[2], c, sway, 0.72 + 0.28 * smooth(-0.6, 0.6, d[1])));
    g.face(f[0], f[1], f[2]);
    g.face(f[0], f[2], f[3]);
  }
  g.pop();
}

/** A broad tree. `shape`: 'round' | 'flat' (an acacia's table) | 'olive' | 'bare' */
export function tree(g, { h = 5, spread = 2.4, shape = 'round', leaf = '#5f7d34', light = '#a3b557', bark = '#6d5138', n = 7, loose = 64, detail = 8, fruit = null } = {}) {
  const r = g.r;
  const flat = shape === 'flat';
  const th = h * (flat ? 0.62 : 0.45);
  const lean = (r() - 0.5) * 0.5;
  g.col(bark).mat(M.MATTE, 0);
  const thick = h * (shape === 'olive' ? 0.065 : 0.042);
  g.tube([[0, -0.1, 0], [lean * 0.2, th * 0.35, 0.05], [lean * 0.6, th * 0.7, -0.05], [lean, th, 0]], [thick * 1.5, thick, thick * 0.85, thick * 0.7], 7);
  const tips = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + r() * 0.7;
    const d = spread * (flat ? 0.35 + 0.55 * Math.sqrt(r()) : 0.28 + 0.4 * r());
    const y = flat ? h * 0.9 + (r() - 0.5) * 0.3 : th + (h - th) * (0.25 + 0.55 * r());
    const p = [lean + Math.cos(a) * d, y, Math.sin(a) * d];
    tips.push(p);
    g.tube([[lean * 0.8, th * 0.85, 0], [mix(lean, p[0], 0.5), mix(th, y, flat ? 0.65 : 0.45), p[2] * 0.5], p], [thick * 0.6, thick * 0.38, thick * 0.16], 5, { cap: false });
  }
  if (shape === 'bare') return;
  tips.push([lean, flat ? h * 0.95 : h * 0.86, 0]);
  for (const p of tips) {
    const R = spread * (flat ? 0.42 : 0.44) * (0.8 + r() * 0.4);
    tuft(g, p[0], p[1], p[2], R, { leaf, light, squash: flat ? 0.3 : 0.78, loose, n: detail });
    if (fruit)
      for (let i = 0; i < 5; i++) {
        const u = r() * TAU;
        g.col(fruit, 0.4).mat(M.MATTE, 0.3);
        g.put([p[0] + Math.cos(u) * R * 0.95, p[1] - R * 0.2 + r() * R * 0.5, p[2] + Math.sin(u) * R * 0.95], 0, 0.085, (k) => k.ball(1, { n: 6 }));
      }
  }
}

/** A tall evergreen, layer on layer. */
export function cedar(g, { h = 11, w = 2.6, leaf = '#3c5a38', light = '#7c9556', bark = '#5b4331' } = {}) {
  const r = g.r;
  g.col(bark).mat(M.MATTE, 0);
  g.tube([[0, -0.1, 0], [0, h * 0.5, 0], [0, h * 0.97, 0]], [h * 0.032, h * 0.021, 0.03], 7);
  const N = 9;
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1);
    const y = h * mix(0.2, 0.95, t);
    const R = w * mix(1, 0.14, t) * (0.9 + r() * 0.2);
    const k = 11;
    const c = blend(leaf, light, 0.15 + 0.45 * t);
    const off = r() * TAU;
    g.col(c).mat(M.LEAF, 0.05 + 0.12 * t);
    for (let j = 0; j < k; j++) {
      const a = off + (j / k) * TAU;
      const b = off + ((j + 1) / k) * TAU;
      const q = R * (0.75 + r() * 0.45);
      const mid = (a + b) / 2;
      const d = h * 0.05 * (1.2 + r() * 0.5);
      g.tri([0, y + h * 0.085, 0], [Math.cos(a) * R * 0.5, y - d * 0.35, Math.sin(a) * R * 0.5], [Math.cos(mid) * q, y - d, Math.sin(mid) * q], null, [0.55, 0.75, 1]);
      g.tri([0, y + h * 0.085, 0], [Math.cos(mid) * q, y - d, Math.sin(mid) * q], [Math.cos(b) * R * 0.5, y - d * 0.35, Math.sin(b) * R * 0.5], null, [0.55, 1, 0.75]);
    }
  }
}

/** A tuft of grass or standing corn: a few blades, dark at the foot. */
export function grass(g, { h = 0.35, n = 7, w = 0.022, spread = 0.13, col = '#6f8f3a', tip = '#b9c36a', sway = 0.5, ear = null } = {}) {
  const r = g.r;
  const ph = r();
  g.mat(M.LEAF, 0, ph);
  for (let i = 0; i < n; i++) {
    const a = r() * TAU;
    const d = r() * spread;
    const x = Math.cos(a) * d;
    const z = Math.sin(a) * d;
    const H = h * (0.6 + r() * 0.6);
    const b = r() * TAU;
    const lx = Math.cos(b) * H * 0.35;
    const lz = Math.sin(b) * H * 0.35;
    const wx = -Math.sin(b) * w;
    const wz = Math.cos(b) * w;
    const c0 = blend(col, '#2f3b1c', 0.35);
    const N = [lx * 0.3, 1, lz * 0.3];
    const A = g.vert(x - wx, 0, z - wz, N[0], N[1], N[2], c0, 0, 0.7);
    const B = g.vert(x + wx, 0, z + wz, N[0], N[1], N[2], c0, 0, 0.7);
    const C = g.vert(x + lx * 0.4 + wx * 0.7, H * 0.6, z + lz * 0.4 + wz * 0.7, N[0], N[1], N[2], hex(col), sway * 0.45, 0.95);
    const D = g.vert(x + lx * 0.4 - wx * 0.7, H * 0.6, z + lz * 0.4 - wz * 0.7, N[0], N[1], N[2], hex(col), sway * 0.45, 0.95);
    const E = g.vert(x + lx, H, z + lz, N[0], N[1], N[2], hex(tip), sway, 1);
    g.face(A, B, C);
    g.face(A, C, D);
    g.face(D, C, E);
    if (ear) {
      g.col(ear).mat(M.LEAF, sway, ph);
      g.put([x + lx, H, z + lz], b, [0.022, 0.085, 0.022], (k) => k.ball(1, { n: 5 }));
    }
  }
}
/** Scatter: calls fn(x, z, r) n times between two rings, skipping where `ok` says no. */
export function scatter(g, n, near, far, fn, ok = null) {
  for (let i = 0; i < n; i++) {
    const a = g.r() * TAU;
    const d = Math.sqrt(mix(near * near, far * far, g.r()));
    const x = Math.cos(a) * d;
    const z = Math.sin(a) * d;
    if (ok && !ok(x, z)) continue;
    fn(x, z, g.r);
  }
}
export function meadow(g, n, near, far, opt = {}, ok = null) {
  scatter(g, n, near, far, (x, z, r) => g.stand(x, z, 0, 0.75 + r() * 0.6 + Math.hypot(x, z) * 0.03, (k) => grass(k, { n: 6, ...opt })), ok);
}
export function bush(g, { R = 0.6, leaf = '#6c7f42', light = '#a9b06a' } = {}) {
  for (let i = 0; i < 3; i++) tuft(g, (g.r() - 0.5) * R, R * 0.45, (g.r() - 0.5) * R, R * (0.6 + g.r() * 0.3), { leaf, light, loose: 34, n: 6, sway: 0.2 });
}
/** A dry thorn bush: a ball of bent twigs. */
export function thorn(g, { R = 0.5, col = '#8b7350', n = 22 } = {}) {
  const r = g.r;
  g.col(col).mat(M.MATTE, 0.15, r());
  for (let i = 0; i < n; i++) {
    const a = r() * TAU;
    const e = r() * 1.3;
    const q = [Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)];
    const m = [q[0] * R * 0.5 + (r() - 0.5) * R * 0.3, q[1] * R * 0.5, q[2] * R * 0.5 + (r() - 0.5) * R * 0.3];
    g.tube([[0, 0, 0], m, [q[0] * R, q[1] * R, q[2] * R]], [0.014, 0.01, 0.004], 3, { cap: false });
  }
}
export function flower(g, { h = 0.3, col = '#e8d9b0', heart = '#c98a2a', petals = 6, size = 0.05, leaf = '#6f8f3a' } = {}) {
  const r = g.r;
  const ph = r();
  const lx = (r() - 0.5) * 0.12;
  g.col(leaf).mat(M.LEAF, 0.3, ph).tube([[0, 0, 0], [lx, h, 0]], [0.006, 0.004], 3, { cap: false, sways: [0, 0.5] });
  g.col(col).mat(M.LEAF, 0.5, ph);
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * TAU;
    const b = a + (TAU / petals) * 0.5;
    g.tri([lx, h, 0], [lx + Math.cos(a) * size, h + size * 0.25, Math.sin(a) * size], [lx + Math.cos(b) * size * 1.1, h + size * 0.3, Math.sin(b) * size * 1.1]);
    g.tri([lx, h, 0], [lx + Math.cos(b) * size * 1.1, h + size * 0.3, Math.sin(b) * size * 1.1], [lx + Math.cos(a + TAU / petals) * size, h + size * 0.25, Math.sin(a + TAU / petals) * size]);
  }
  g.col(heart).put([lx, h + 0.01, 0], 0, size * 0.28, (k) => k.ball(1, { n: 5 }));
}
export function reeds(g, { h = 1.5, n = 9 } = {}) {
  grass(g, { h, n, w: 0.03, spread: 0.35, col: '#7d8f45', tip: '#c9bd7a', sway: 0.6 });
}

// ── stone and earth ────────────────────────────────────────────────────────────────────────────────────────────

export function rock(g, { R = 0.5, col = '#9a8a70', flat = 0.7, n = 8 } = {}) {
  const s = g.r() * 60;
  g.col(col).mat(M.MATTE, 0).rough(0.07);
  g.ball(R, { n, sy: flat, flat: true, bump: (a, b, c) => (noise(a * 1.7 + s, c * 1.7 + b * 1.3) - 0.5) * 0.85 });
}
export function pebbles(g, n, near, far, col = '#a39378', ok = null, size = 0.06) {
  scatter(g, n, near, far, (x, z, r) => {
    const k = size * (0.4 + r() * 1.5) * (1 + Math.hypot(x, z) * 0.05);
    g.stand(x, z, r() * 6, 1, (q) => q.put([0, k * 0.15, 0], 0, 1, (e) => rock(e, { R: k, col: blend(col, '#6d5f4a', r() * 0.5), n: 5, flat: 0.55 })));
  }, ok);
}
/** A hill or mountain that stands on its own: a heap of folded rock. */
export function crag(g, { R = 20, h = 14, col = '#8f7c62', top = '#b8a483', foot = null, n = 42, rings = 16, rug = 0.9, seed = 3, peak = 1.25 } = {}) {
  const H = (x, z) => {
    const d = Math.hypot(x, z) / R;
    if (d >= 1) return -1.2;
    const q = 1 - Math.abs(noise(x / R * 2.6 + seed, z / R * 2.6) * 2 - 1);
    const q2 = 1 - Math.abs(noise(x / R * 6.1 + seed * 2, z / R * 6.1) * 2 - 1);
    return h * Math.pow(1 - d, peak) * (1 - rug * 0.5 + rug * 0.5 * q + rug * 0.24 * q2) * 1.05 - 0.6 * d;
  };
  const rows = [];
  for (let i = 0; i <= rings; i++) {
    const row = [];
    for (let j = 0; j <= n; j++) {
      const a = ((j % n) / n) * TAU;
      const d = (i / rings) * R * (0.9 + 0.1 * noise(j * 0.6 + seed, 2));
      row.push([Math.cos(a) * d, H(Math.cos(a) * d, Math.sin(a) * d), Math.sin(a) * d]);
    }
    rows.push(row);
  }
  const keep = g.ground;
  g.ground = null;
  g.mat(M.MATTE, 0);
  g.sheet(rows, { colour: (u, v, p) => blend(foot && p[1] < h * 0.16 ? foot : col, top, clamp(p[1] / h + (noise(p[0] * 0.6, p[2] * 0.6 + p[1]) - 0.5) * 0.7)), shade: (u, v, p) => 0.72 + 0.28 * smooth(0, h * 0.5, p[1]) });
  g.ground = keep;
}

/** A long ridge of bare rock across the view, from x0 to x1 at z, folded all along its face. */
export function longRidge(g, { x0 = -120, x1 = 120, z = -150, deep = 60, h = 45, col = '#8e4a33', top = '#c98560', foot = '#a8774e', seed = 3, n = 150, rows = 20, ends = 0.16 } = {}) {
  const R = [];
  for (let i = 0; i <= rows; i++) {
    const v = i / rows;
    R.push(Array.from({ length: n + 1 }, (_, j) => {
      const u = j / n;
      const x = mix(x0, x1, u);
      const crest = h * (0.5 + 0.5 * fbm(x * 0.022 + seed, seed, 4)) * (1 - 0.35 * Math.abs(noise(x * 0.06, seed + 4) * 2 - 1)) * smooth(0, ends, u) * smooth(1, 1 - ends, u);
      const fold = 1 - Math.abs(noise(x * 0.085 + v * 0.7 + seed, v * 2.2) * 2 - 1);
      const fold2 = 1 - Math.abs(noise(x * 0.21 + seed * 3, v * 4) * 2 - 1);
      const up = v < 0.72 ? Math.pow(v / 0.72, 0.82) : 1 - ((v - 0.72) / 0.28) ** 2;
      const out = Math.sin(Math.min(1, v / 0.72) * Math.PI) * (fold * 0.7 + fold2 * 0.3 - 0.4) * deep * 0.34;
      return [x, crest * up * (0.86 + 0.2 * fold2) - 2, z + deep * (0.5 - v) + out];
    }));
  }
  const keep = g.ground;
  g.ground = null;
  g.mat(M.MATTE, 0).sheet(R, { colour: (v, u, p) => blend(v < 0.12 ? foot : col, top, clamp(p[1] / h + (noise(p[0] * 0.12, p[1] * 0.3) - 0.5) * 0.8)), shade: (v) => 0.75 + 0.25 * v });
  g.ground = keep;
}

// ── buildings ──────────────────────────────────────────────────────────────────────────────────────────────────

const MUD = '#c9a574';
/** A flat piece of wall with openings cut in: openings = [{x, y, w, h}], x from the middle. Faces +z. */
export function wall(g, { w = 4, h = 2.8, d = 0.35, holes = [], col = MUD, soft = 0.03, top = 0.1 } = {}) {
  g.col(col).mat(M.MATTE, 0);
  const xs = [-w / 2, ...holes.flatMap((o) => [o.x - o.w / 2, o.x + o.w / 2]), w / 2].sort((a, b) => a - b);
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i];
    const b = xs[i + 1];
    if (b - a < 0.01) continue;
    const m = (a + b) / 2;
    const o = holes.find((q) => m > q.x - q.w / 2 && m < q.x + q.w / 2);
    const col2 = (y0, y1) => y1 - y0 > 0.01 && g.put([m, y0, 0], 0, 1, (k) => k.box(b - a + 0.005, y1 - y0, d, { soft: 0 }));
    if (o) {
      col2(0, o.y);
      col2(o.y + o.h, h);
    } else col2(0, h);
  }
  if (top) {
    // the worn lip of a mud wall
    const n = Math.max(3, Math.round(w / 0.55));
    for (let i = 0; i < n; i++) g.put([-w / 2 + ((i + 0.5) * w) / n, h - 0.04, 0], 0, 1, (k) => k.box(w / n + 0.02, top * (0.5 + g.r() * 0.9), d * 1.06, { soft: soft * 2, taper: 0.93 }));
  }
}
/** Planks for a door, hinged at its left edge; `open` is how far it stands open. */
export function door(g, { w = 1, h = 2, open = 0, col = '#7a5433' } = {}) {
  g.push().at(-w / 2, 0, 0).ry(-open).at(w / 2, 0, 0);
  const n = 5;
  for (let i = 0; i < n; i++) g.put([-w / 2 + ((i + 0.5) * w) / n, 0, 0], 0, 1, (k) => k.col(blend(col, '#4f3520', g.r() * 0.4)).box(w / n - 0.012, h, 0.05));
  g.col('#4f3520');
  for (const y of [0.25, 0.55, 0.85]) g.put([0, h * y, 0.035], 0, 1, (k) => k.box(w * 0.96, 0.09, 0.04));
  g.col('#c29a4c').mat(M.METAL).put([w * 0.34, h * 0.48, 0.07], 0, 0.045, (k) => k.ball(1, { n: 7 }));
  g.mat(M.MATTE, 0);
  g.pop();
}
/** A mud-brick house you look at from outside. */
export function house(g, { w = 5, h = 3, d = 4.5, col = MUD, doorAt = 0, open = 0, windows = 1, lit = null, beams = true, roof = 'flat', step = true, dh = 2, room = false } = {}) {
  const r = g.r;
  const c = blend(col, '#e3c79a', r() * 0.35);
  const dark = '#2a1d14';
  const holes = [{ x: doorAt, y: 0, w: 1, h: dh }];
  const side = w / 2 - 0.75;
  if (windows) for (const s of windows > 1 ? [-1, 1] : [doorAt > 0 ? -1 : 1]) if (Math.abs(s * side - doorAt) > 1) holes.push({ x: s * side, y: 1.35, w: 0.5, h: 0.62 });
  g.put([0, 0, d / 2 - 0.16], 0, 1, (k) => wall(k, { w, h, d: 0.32, holes, col: c }));
  g.put([0, 0, -d / 2 + 0.16], 0, 1, (k) => wall(k, { w, h, d: 0.32, col: c }));
  for (const s of [-1, 1]) g.put([s * (w / 2 - 0.16), 0, 0], P2, 1, (k) => wall(k, { w: d - 0.64, h, d: 0.32, col: c }));
  // what is seen through the openings
  if (!room) g.col(lit ? '#6b4a26' : dark).put([0, 0.02, d / 2 - 0.95], 0, 1, (k) => k.box(w - 0.7, h - 0.3, 0.05));
  g.col(c).put([0, h - 0.34, 0], 0, 1, (k) => k.box(w - 0.5, 0.14, d - 0.5));
  if (roof === 'palm') {
    g.col('#8a7040').mat(M.MATTE, 0);
    for (let i = 0; i < 26; i++) g.put([(r() - 0.5) * w, h - 0.06 + r() * 0.12, 0], (r() - 0.5) * 0.14, 1, (k) => k.col(blend('#a58a50', '#6d5631', r())).box(0.3, 0.05, d + 0.5 + r() * 0.3, { soft: 0.05 }));
  }
  if (beams) {
    g.col('#6b4a2e');
    const n = Math.floor(w / 0.75);
    for (let i = 0; i < n; i++) g.put([-w / 2 + 0.45 + (i * (w - 0.9)) / (n - 1), h - 0.42, d / 2 + 0.12], 0, 1, (k) => k.push().rx(P2).cyl(0.07, 0.06, 0.34, 6).pop());
  }
  g.put([doorAt, 0, d / 2 - 0.1], 0, 1, (k) => door(k, { w: 1, h: dh, open }));
  g.col('#6b4a2e').put([doorAt, dh, d / 2 + 0.02], 0, 1, (k) => k.box(1.3, 0.14, 0.36));
  for (const o of holes.slice(1)) {
    g.col('#6b4a2e');
    for (const q of [-0.14, 0, 0.14]) g.put([o.x + q, o.y, d / 2 - 0.1], 0, 1, (k) => k.box(0.045, o.h, 0.045));
    if (lit) g.col(lit, 0.25).mat(M.EMIT).put([o.x, o.y, d / 2 - 0.3], 0, 1, (k) => k.box(o.w, o.h, 0.03)).mat(M.MATTE, 0);
  }
  if (lit && open > 0.3) g.col(lit, 0.2).mat(M.EMIT).put([doorAt, 0.03, d / 2 - 0.9], 0, 1, (k) => k.box(0.98, dh - 0.05, 0.03)).mat(M.MATTE, 0);
  if (step) g.col('#a88f6a').put([doorAt, 0, d / 2 + 0.3], 0, 1, (k) => k.box(1.5, 0.16, 0.6, { soft: 0.05 }));
}
/** A plain block of a house for the distance. */
export function block(g, { w = 5, h = 3, d = 5, col = MUD, lit = null, dome = false } = {}) {
  const r = g.r;
  const c = blend(col, r() < 0.5 ? '#e0c396' : '#a98660', r() * 0.5);
  g.col(c).mat(M.MATTE, 0).box(w, h, d, { taper: 0.97 });
  g.col(blend(c, '#7d6445', 0.35)).put([0, h, 0], 0, 1, (k) => k.box(w * 0.97, 0.18, d * 0.97, { taper: 0.96 }));
  for (const s of [0, 1, 2, 3]) {
    g.push().ry((s * Math.PI) / 2);
    const W = s % 2 ? d : w;
    const D = (s % 2 ? w : d) / 2;
    for (let i = 0; i < Math.max(1, Math.round(W / 2.4)); i++) {
      const x = (i + 0.5 - Math.round(W / 2.4) / 2) * 1.9 + (r() - 0.5) * 0.4;
      const on = lit && r() < 0.5;
      if (on) g.col(lit, 0.3).mat(M.EMIT);
      else g.col('#3a2a1c').mat(M.MATTE, 0);
      g.put([x, h * 0.48, D * 0.985], 0, 1, (k) => k.box(0.42, 0.6, 0.06));
      g.mat(M.MATTE, 0);
    }
    g.pop();
  }
  if (dome) g.col(blend(c, '#efe0bf', 0.4)).put([0, h + 0.1, 0], 0, 1, (k) => k.lathe([[w * 0.3, 0], [w * 0.3, 0.25], [w * 0.27, w * 0.14], [w * 0.17, w * 0.25], [0, w * 0.3]], 12));
}
/** A little town on a ring: blocks of house at a distance. */
export function town(g, { n = 20, from = -60, to = 60, near = 26, far = 48, lit = null, col = MUD, palms = 0.5 } = {}) {
  const r = g.r;
  for (let i = 0; i < n; i++) {
    const a = ((from + ((i + r() * 0.8) / n) * (to - from)) * Math.PI) / 180;
    const d = mix(near, far, r());
    const x = Math.sin(a) * d;
    const z = -Math.cos(a) * d;
    g.stand(x, z, facing(x, z) + (r() - 0.5) * 0.5, 1, (k) => block(k, { w: 3.5 + r() * 3.5, h: 2.6 + r() * 2.4, d: 3.5 + r() * 2.5, lit, col }), 0.3);
    if (r() < palms) {
      const q = d - 3 - r() * 4;
      g.stand(Math.sin(a + 0.06) * q, -Math.cos(a + 0.06) * q, 0, 1, (k) => palm(k, { h: 5 + r() * 4, far: true, fronds: 11 }));
    }
  }
}
/** A low wall of earth or stacked stones from a to b. */
export function fence(g, a, b, { h = 0.9, stone = true, col = '#a8967a', w = 0.45 } = {}) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const t = Math.atan2(-(b[1] - a[1]), b[0] - a[0]);
  const r = g.r;
  const step = stone ? 0.34 : 0.9;
  for (let x = 0; x < L; x += step) {
    const px = mix(a[0], b[0], x / L);
    const pz = mix(a[1], b[1], x / L);
    g.stand(px, pz, t, 1, (k) => {
      if (stone) for (let y = 0; y < h; y += 0.24) k.put([(r() - 0.5) * 0.08, y, (r() - 0.5) * 0.08], (r() - 0.5) * 0.2, 1, (q) => q.col(blend(col, '#7b6c55', r() * 0.6)).box(step * 1.1, 0.25, w * (1 - (y / h) * 0.3), { soft: 0.07 }));
      else k.col(col).box(step + 0.03, h * (0.94 + r() * 0.1), w, { soft: 0.03, taper: 0.94 });
    }, 0.05);
  }
}
/** A pointed or round arch standing in a wall of width w. */
export function arch(g, { w = 3, h = 4, open = 1.7, rise = 2.9, d = 0.6, col = '#d3b98f', point = 0.25, n = 10 } = {}) {
  g.col(col).mat(M.MATTE, 0);
  const spring = rise - open / 2;
  for (const s of [-1, 1]) g.put([(s * (open / 2 + w / 2)) / 2, 0, 0], 0, 1, (k) => k.box((w - open) / 2, spring, d));
  const curve = (t) => {
    const a = Math.PI * t;
    const x = (-Math.cos(a) * open) / 2;
    return [x, spring + Math.sin(a) * (open / 2) * (1 + point * (1 - Math.abs((2 * x) / open)))];
  };
  for (let i = 0; i < n; i++) {
    const p = curve(i / n);
    const q = curve((i + 1) / n);
    for (const z of [d / 2, -d / 2]) g.quad([p[0], p[1], z], [q[0], q[1], z], [mix(-w / 2, w / 2, (i + 1) / n), h, z], [mix(-w / 2, w / 2, i / n), h, z]);
    g.quad([p[0], p[1], d / 2], [q[0], q[1], d / 2], [q[0], q[1], -d / 2], [p[0], p[1], -d / 2]);
  }
  for (const s of [-1, 1]) for (const z of [d / 2, -d / 2]) g.tri([(s * open) / 2, spring, z], [(s * w) / 2, h, z], [(s * w) / 2, spring, z]);
  for (const s of [-1, 1]) g.quad([(s * w) / 2, spring, d / 2], [(s * w) / 2, h, d / 2], [(s * w) / 2, h, -d / 2], [(s * w) / 2, spring, -d / 2]);
  g.quad([-w / 2, h, d / 2], [w / 2, h, d / 2], [w / 2, h, -d / 2], [-w / 2, h, -d / 2]);
}
export function pillar(g, { h = 3, r = 0.17, col = '#8a6a45', palm: isPalm = true } = {}) {
  g.col(col).mat(M.MATTE, 0);
  const pts = [];
  const N = isPalm ? 26 : 8;
  for (let i = 0; i <= N; i++) pts.push([r * (isPalm ? 1 + 0.12 * Math.sin(i * 2.3) : i < 1 || i > N - 1 ? 1.4 : 1) * mix(1.1, 0.92, i / N), (h * i) / N]);
  g.lathe(pts, 9, { wob: isPalm ? 0.05 : 0 });
}
/** The Kaaba, plain: a tall block of stone under a dark cloth, a door raised above the ground. */
export function kaaba(g, { h = 13, w = 11, d = 12.5, cloth = '#17130f', band = '#b98f3e', bare = false } = {}) {
  if (bare) {
    for (let y = 0; y < h; y += h / 9) g.put([0, y, 0], 0, 1, (k) => k.col(blend('#8f8472', '#6c6355', g.r() * 0.7)).box(w, h / 9 + 0.01, d, { soft: 0.06 }));
  } else {
    g.col('#9b907e').box(w + 0.9, 0.5, d + 0.9);
    g.col(cloth, 0.12).mat(M.MATTE, 0).put([0, 0.5, 0], 0, 1, (k) => k.box(w, h - 0.5, d));
    g.col(band).mat(M.METAL).put([0, h * 0.68, 0], 0, 1, (k) => k.box(w + 0.06, h * 0.07, d + 0.06));
  }
  g.col(bare ? '#5b4029' : '#c89b45').mat(bare ? M.MATTE : M.METAL).put([-w * 0.22, 2.1, d / 2 + 0.02], 0, 1, (k) => k.box(1.9, 3.1, 0.14));
  g.mat(M.MATTE, 0);
}

// ── cloth ──────────────────────────────────────────────────────────────────────────────────────────────────────

/** A black hair tent, open in front. */
export function tent(g, { w = 5, d = 3.4, h = 2, col = '#3a2f28', stripe = '#8d6f4b', open = true, lit = null } = {}) {
  const r = g.r;
  const ph = r();
  const ridge = (x) => h * (1 - 0.1 * Math.abs(Math.sin(((x / w) * 3 + 0.5) * Math.PI))) - 0.18 * (1 - Math.abs(Math.cos(((x / w) * 2) * Math.PI)));
  const rows = [];
  const N = 12;
  const line = [
    [d * 0.5, h * 0.72],
    [d * 0.27, h * 0.86],
    [0, h],
    [-d * 0.27, h * 0.72],
    [-d * 0.5, h * 0.34],
    [-d * 0.58, 0],
  ];
  for (const [z, y] of line) {
    const row = [];
    for (let i = 0; i <= N; i++) {
      const x = -w / 2 + (i / N) * w;
      row.push([x, y * (ridge(x) / h), z + Math.sin(i * 1.7 + ph * 9) * 0.05]);
    }
    rows.push(row);
  }
  g.mat(M.CLOTH, 0, ph);
  g.sheet(rows, { sway: (v, u) => (v > 0.1 ? 0.28 : 0.5) * (0.4 + 0.6 * Math.abs(Math.sin(u * Math.PI * 3))), colour: (v, u) => (Math.abs(v - 0.3) < 0.06 || Math.abs(v - 0.7) < 0.05 ? stripe : blend(col, '#5a483a', noise(u * 9, v * 9) * 0.6)) });
  for (const s of [-1, 1]) g.col(blend(col, '#5a483a', 0.3)).quad([(s * w) / 2, h * 0.9, 0], [(s * w) / 2, 0, -d * 0.58], [(s * w) / 2, 0, d * 0.1], [(s * w) / 2, h * 0.62, d * 0.3], [0.1, 0, 0, 0.3]);
  g.mat(M.MATTE, 0).col('#7a5a3a');
  for (const x of [-w / 2, -w / 6, w / 6, w / 2]) {
    g.put([x, 0, d * 0.5], 0, 1, (k) => k.cyl(0.035, 0.03, h * 0.74, 5));
    g.put([x, 0, 0], 0, 1, (k) => k.cyl(0.035, 0.03, h * 0.98, 5));
    g.col('#b59b6d').tube([[x, h * 0.72, d * 0.5], [x * 1.12, 0, d * 0.5 + 1.1]], 0.012, 3).col('#7a5a3a');
  }
  if (lit) g.col(lit, 0.12).mat(M.EMIT).put([0, 0.03, -d * 0.42], 0, 1, (k) => k.box(w * 0.9, h * 0.34, 0.03)).mat(M.MATTE, 0);
}
/** Cloth stretched for shade on four poles. */
export function awning(g, { w = 3, d = 2.4, h = 2.3, a = '#a5442d', b = '#e7d3a4', stripes = 6, sag = 0.25 } = {}) {
  const ph = g.r();
  g.mat(M.MATTE, 0).col('#7a5a3a');
  for (const x of [-1, 1]) for (const z of [-1, 1]) g.put([(x * w) / 2, 0, (z * d) / 2], 0, 1, (k) => k.cyl(0.04, 0.035, h + (z < 0 ? 0.25 : 0), 5));
  const rows = [];
  for (let i = 0; i <= 6; i++) {
    const v = i / 6;
    const row = [];
    for (let j = 0; j <= stripes * 2; j++) {
      const u = j / (stripes * 2);
      row.push([(u - 0.5) * w * 1.06, h + 0.25 * (1 - v) - sag * Math.sin(Math.PI * u) * Math.sin(Math.PI * v), (v - 0.5) * d * 1.06]);
    }
    rows.push(row);
  }
  g.mat(M.CLOTH, 0, ph).sheet(rows, { sway: (v, u) => 0.25 + 0.3 * Math.sin(Math.PI * u), colour: (v, u) => (Math.floor(u * stripes - 0.001) % 2 ? a : b) });
  for (let j = 0; j < stripes; j++) {
    const u0 = (j / stripes - 0.5) * w * 1.06;
    const u1 = ((j + 1) / stripes - 0.5) * w * 1.06;
    g.col(j % 2 ? a : b).quad([u0, h, d * 0.53], [u1, h, d * 0.53], [u1, h - 0.22, d * 0.55], [u0, h - 0.22, d * 0.55], [0.3, 0.3, 0.7, 0.7]);
  }
  g.mat(M.MATTE, 0);
}
/** A rug or mat lying on the ground. */
export function rug(g, { w = 1, l = 1.7, a = '#8c2f22', b = '#dcc08a', c = '#2e3f5c', plain = false, y = 0.015, fringe = true } = {}) {
  const N = plain ? 12 : Math.round(clamp(w * 14, 12, 26));
  const Q = plain ? 20 : Math.round(clamp(l * 40, 40, 110));
  const rows = [];
  for (let i = 0; i <= Q; i++) {
    const row = [];
    for (let j = 0; j <= N; j++) row.push([(j / N - 0.5) * w, y + noise(i * 0.7, j * 0.7) * 0.012, (i / Q - 0.5) * l]);
    rows.push(row);
  }
  g.mat(M.MATTE, 0).sheet(rows, {
    colour: (v, u) => {
      if (plain) return Math.min(u, 1 - u) * w < 0.05 || Math.min(v, 1 - v) * l < 0.05 ? blend(a, '#5c4322', 0.55) : blend(a, b, Math.round(v * Q) % 2 ? 0.3 : 0.62);
      const e = Math.min(u, 1 - u) * w;
      const f = Math.min(v, 1 - v) * l;
      const m = Math.min(e, f);
      if (m < 0.04) return b;
      if (m < 0.11) return c;
      if (m < 0.15) return b;
      // plain bands across its width, and nothing else
      const k = Math.max(3, Math.round(l / 0.34));
      const band = (v * k) % 1;
      if (band < 0.1 || (band > 0.34 && band < 0.44)) return b;
      if (band < 0.34) return Math.floor(v * k) % 2 ? c : blend(a, '#c8742f', 0.75);
      return a;
    },
    shade: () => 1,
  });
  if (fringe) for (const s of [-1, 1]) for (let x = -w / 2; x <= w / 2; x += 0.05) g.col(b).tri([x - 0.012, y, (s * l) / 2], [x + 0.012, y, (s * l) / 2], [x, y - 0.005, s * (l / 2 + 0.07)]);
}

// ── water and wells ────────────────────────────────────────────────────────────────────────────────────────────

/** A stone well with a beam, a wheel and a rope; the bucket is left to the scene. */
export function well(g, { R = 0.95, h = 0.75, frame = true, col = '#a59578' } = {}) {
  const r = g.r;
  const n = 15;
  for (let y = 0; y < h - 0.01; y += h / 3)
    for (let i = 0; i < n; i++) {
      const a = ((i + (Math.round((y / h) * 3) % 2) * 0.5) / n) * TAU;
      g.put([Math.cos(a) * R, y, Math.sin(a) * R], -a + P2, 1, (k) => k.col(blend(col, '#7a6b54', r() * 0.6)).box((TAU * R) / n + 0.04, h / 3 + 0.01, 0.3, { soft: 0.06 }));
    }
  g.col('#16110d').put([0, h * 0.34, 0], 0, 1, (k) => k.lathe([[R - 0.1, 0], [0, 0]], 14));
  if (frame) {
    g.col('#76532f');
    for (const s of [-1, 1]) {
      for (const z of [-0.34, 0.34]) g.tube([[s * (R + 0.14), 0, z], [s * (R + 0.02), 2.12, z * 0.12]], [0.07, 0.055], 6);
    }
    g.tube([[-R * 1.12, 2.17, 0], [R * 1.12, 2.19, 0]], 0.07, 7);
    g.put([0, 2.02, 0], 0, 1, (k) => k.col('#5b4028').box(0.05, 0.16, 0.05));
    g.push().at(0, 1.9, 0).rz(P2).at(0, -0.06, 0).col('#8f6a3f').lathe([[0.05, 0], [0.23, 0], [0.19, 0.06], [0.23, 0.12], [0.05, 0.12]], 14).pop();
  }
}
export function bucket(g, { R = 0.16, h = 0.24, water = true } = {}) {
  g.col('#7b532f').mat(M.MATTE, 0).lathe([[R * 0.72, 0], [R * 0.9, h * 0.6], [R, h], [R * 0.9, h], [R * 0.84, h * 0.75]], 12);
  g.col('#4b3320').lathe([[R * 0.93, h * 0.62], [R * 1.0, h * 0.64], [R * 1.0, h * 0.76], [R * 0.95, h * 0.78]], 12);
  if (water) g.col('#5f8c96', 0.9).put([0, h * 0.8, 0], 0, 1, (k) => k.lathe([[R * 0.88, 0], [0, 0.001]], 12));
  g.col('#b59b6d').tube([[-R, h, 0], [-R * 0.6, h + R * 1.3, 0], [0, h + R * 1.7, 0], [R * 0.6, h + R * 1.3, 0], [R, h, 0]], 0.012, 4);
}

// ── vessels, lamps, food, tools ────────────────────────────────────────────────────────────────────────────────

const CLAY = '#b5683d';
export function jar(g, { h = 0.7, r = 0.24, col = CLAY, handles = true, lid = false, broken = false } = {}) {
  g.col(blend(col, '#d9a066', g.r() * 0.4), 0.18).mat(M.MATTE, 0);
  const p = [[r * 0.42, 0], [r * 0.72, h * 0.12], [r, h * 0.42], [r * 0.93, h * 0.62], [r * 0.5, h * 0.82], [r * 0.42, h * 0.9], [r * 0.56, h]];
  g.lathe(broken ? p.slice(0, 5) : [...p, [r * 0.44, h * 0.985], [r * 0.34, h * 0.88]], 16);
  if (handles && !broken) for (const s of [-1, 1]) g.tube([[s * r * 0.45, h * 0.9, 0], [s * r * 0.85, h * 0.88, 0], [s * r * 0.88, h * 0.66, 0]], r * 0.09, 5);
  if (lid) g.col('#8d6f4b').put([0, h, 0], 0, 1, (k) => k.lathe([[r * 0.6, 0], [r * 0.6, 0.03], [r * 0.2, 0.06], [r * 0.12, 0.11], [0, 0.13]], 12));
}
export function bowl(g, { r = 0.2, h = 0.1, col = '#9c6a3c', fill = null, gloss = 0.15, level = 0.78 } = {}) {
  g.col(col, gloss).mat(M.MATTE, 0).lathe([[r * 0.45, 0], [r * 0.5, h * 0.12], [r * 0.85, h * 0.5], [r, h], [r * 0.93, h], [r * 0.78, h * 0.55], [r * 0.4, h * 0.2], [0, h * 0.16]], 20);
  if (fill) g.col(fill, 0.5).put([0, h * level, 0], 0, 1, (k) => k.lathe([[r * mix(0.55, 0.92, level), 0], [r * 0.4, 0.004], [0, 0.006]], 18));
}
export function plate(g, { r = 0.5, col = '#b08a4c', metal = true } = {}) {
  g.col(col, 0.3).mat(metal ? M.METAL : M.MATTE).lathe([[r * 0.6, 0], [r * 0.72, 0.012], [r, 0.055], [r * 0.98, 0.07], [r * 0.7, 0.03], [0, 0.026]], 28).mat(M.MATTE, 0);
}
export function dates(g, n = 20, R = 0.15, { col = '#6e3a1c', y = 0, pile = 0.5 } = {}) {
  const r = g.r;
  for (let i = 0; i < n; i++) {
    const a = r() * TAU;
    const d = Math.sqrt(r()) * R;
    const up = (1 - d / R) * R * pile;
    g.put([Math.cos(a) * d, y + 0.014 + up * (0.6 + r() * 0.4), Math.sin(a) * d], r() * 6, 1, (k) => k.push().rz((r() - 0.5) * 0.9).col(blend(col, '#a55f2a', r() * 0.7), 0.5).ball(0.014, { n: 7, sx: 1.75 }).pop());
  }
}
export function bread(g, { r = 0.15, y = 0 } = {}) {
  g.put([0, y, 0], g.r() * 6, 1, (k) => {
    k.paint = (a, b, c) => blend('#d9ab68', '#a86a34', clamp(noise(a * 30, c * 30) * 1.5 - 0.35));
    k.col('#d9ab68').lathe([[r, 0.005], [r * 1.02, 0.016], [r * 0.9, 0.03], [r * 0.4, 0.034], [0, 0.032]], 16, { wob: 0.05 });
  });
}
export function basket(g, { r = 0.28, h = 0.24, col = '#b8935a', fill = null } = {}) {
  const n = 18;
  g.mat(M.MATTE, 0);
  for (let i = 0; i < 6; i++) {
    const t0 = i / 6;
    const t1 = (i + 1) / 6;
    const R = (t) => r * mix(0.72, 1, Math.sin(t * P2));
    g.col(i % 2 ? col : blend(col, '#7d5c33', 0.35)).lathe([[R(t0), h * t0], [R(t0) + 0.014, h * (t0 + t1) * 0.5], [R(t1), h * t1]], n);
  }
  g.col(blend(col, '#7d5c33', 0.5)).lathe([[r, h], [r + 0.02, h + 0.012], [r, h + 0.024], [r * 0.95, h], [r * 0.7, h * 0.1], [0, h * 0.1]], n);
  if (fill) fill(g, h);
}
export function sack(g, { r = 0.3, h = 0.55, col = '#b89a6a', open = null } = {}) {
  g.col(col).mat(M.MATTE, 0);
  if (open) {
    g.lathe([[r * 0.85, 0], [r * 1.08, h * 0.25], [r, h * 0.7], [r * 0.95, h], [r * 1.06, h * 1.02], [r * 0.98, h * 1.06], [r * 0.85, h * 0.95]], 13, { wob: 0.07 });
    g.col(open).put([0, h * 0.93, 0], 0, 1, (k) => k.lathe([[r * 0.9, 0], [r * 0.5, 0.08], [0, 0.13]], 13, { wob: 0.05 }));
  } else {
    g.lathe([[r * 0.85, 0], [r * 1.1, h * 0.22], [r * 0.95, h * 0.68], [r * 0.3, h * 0.9], [r * 0.16, h * 0.94], [r * 0.34, h * 1.08], [0, h * 1.02]], 13, { wob: 0.09 });
    g.col('#6b4a2e').put([0, h * 0.91, 0], 0, 1, (k) => k.lathe([[r * 0.2, 0], [r * 0.24, 0.02], [r * 0.2, 0.04]], 10));
  }
}
export function waterskin(g, { s = 1, col = '#6d4a30' } = {}) {
  g.put([0, 0, 0], 0, s, (k) => {
    k.col(col, 0.25).mat(M.MATTE, 0.1).tube([[0.04, 0, 0], [0, -0.12, 0], [-0.03, -0.32, 0], [0.02, -0.55, 0], [0.05, -0.66, 0]], [0.04, 0.09, 0.18, 0.16, 0.05], 9);
    k.col('#b59b6d').tube([[0.04, 0.02, 0], [0.02, 0.2, 0]], 0.01, 4);
    for (const q of [-1, 1]) k.col(col).tube([[0.02, -0.5, 0], [0.04, -0.62, q * 0.14]], [0.03, 0.015], 5);
  });
}
/** A small clay lamp; the flame is an emitting drop. */
export function oilLamp(g, { on = true, s = 1, col = CLAY } = {}) {
  g.put([0, 0, 0], 0, s, (k) => {
    k.col(col, 0.2).mat(M.MATTE, 0).lathe([[0.04, 0], [0.06, 0.008], [0.075, 0.03], [0.05, 0.05], [0.02, 0.046], [0, 0.03]], 14);
    k.tube([[0.05, 0.03, 0], [0.09, 0.034, 0], [0.12, 0.045, 0]], [0.03, 0.022, 0.016], 7);
    k.tube([[-0.06, 0.04, 0], [-0.11, 0.05, 0], [-0.1, 0.02, 0], [-0.065, 0.015, 0]], 0.009, 5);
    if (on) flame(k, [0.125, 0.05, 0], 0.045);
  });
}
export function flame(g, at, h = 0.1) {
  g.put(at, 0, 1, (k) => k.col('#ffb648', 0.8).mat(M.EMIT, 0, g.r()).lathe([[0, 0], [h * 0.2, h * 0.2], [h * 0.16, h * 0.5], [0, h]], 7).col('#fff0b8', 1).lathe([[0, h * 0.04], [h * 0.1, h * 0.2], [0, h * 0.55]], 6).mat(M.MATTE, 0));
}
export function lantern(g, { on = true, s = 1 } = {}) {
  g.put([0, 0, 0], 0, s, (k) => {
    k.col('#6b5233').mat(M.METAL).lathe([[0.1, 0], [0.11, 0.02], [0.08, 0.03]], 8).put([0, 0.25, 0], 0, 1, (q) => q.lathe([[0.1, 0], [0.11, 0.015], [0.05, 0.09], [0.02, 0.1], [0, 0.13]], 8));
    for (let i = 0; i < 4; i++) k.put([Math.cos((i * TAU) / 4 + 0.4) * 0.085, 0.02, Math.sin((i * TAU) / 4 + 0.4) * 0.085], 0, 1, (q) => q.cyl(0.006, 0.006, 0.24, 4));
    if (on) k.col('#ffcf7a', 0.35).mat(M.EMIT).put([0, 0.04, 0], 0, 1, (q) => q.lathe([[0.05, 0], [0.065, 0.08], [0.05, 0.18], [0, 0.19]], 8));
    k.mat(M.MATTE, 0);
  });
}
/** A lantern on a chain from a beam: `top` is where the chain is fixed. Light it with place.lamp at the same spot. */
export function hungLantern(g, x, y, z, top, s = 1.25) {
  g.col('#4f3f2b').mat(M.METAL).tube([[x, y + 0.37 * s, z], [x, top, z]], 0.008, 4).mat(M.MATTE, 0);
  g.put([x, y, z], 0.3, s, (k) => lantern(k));
}
/** A fire on the ground: logs and stones; flames are left to the scene's lamp and embers unless `lit`. */
export function campfire(g, { r = 0.5, lit = true, stones = 9, h = 0.5 } = {}) {
  for (let i = 0; i < stones; i++) {
    const a = (i / stones) * TAU;
    g.put([Math.cos(a) * r, 0.05, Math.sin(a) * r], i, 1, (k) => rock(k, { R: 0.13, col: '#6f6558', n: 6 }));
  }
  g.col('#3b2a1e');
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + 0.3;
    g.tube([[Math.cos(a) * r * 0.85, 0.04, Math.sin(a) * r * 0.85], [Math.cos(a + 2.6) * 0.1, 0.24, Math.sin(a + 2.6) * 0.1]], [0.05, 0.035], 6);
  }
  if (lit) {
    g.col('#ff8a2e', 0.35).mat(M.EMIT).put([0, 0.05, 0], 0, 1, (k) => k.ball(r * 0.34, { n: 8, sy: 0.35 }));
    for (let i = 0; i < 7; i++) {
      const a = i * 2.4;
      const d = i ? r * 0.26 : 0;
      flame(g, [Math.cos(a) * d, 0.1, Math.sin(a) * d], h * (i ? 0.55 + g.r() * 0.4 : 1));
    }
  }
}
/** A pot standing on three stones. */
export function cookpot(g, { r = 0.3, h = 0.36, fill = '#a8703a', fire = true, col = '#4a4038' } = {}) {
  for (let i = 0; i < 3; i++) g.put([Math.cos((i * TAU) / 3) * r * 0.9, 0, Math.sin((i * TAU) / 3) * r * 0.9], i, 1, (k) => k.at(0, 0.1, 0) && rock(k, { R: 0.16, col: '#75695a', n: 6, flat: 1 }));
  g.put([0, 0.22, 0], 0, 1, (k) => {
    k.col(col, 0.3).mat(M.MATTE, 0).lathe([[r * 0.4, 0], [r * 0.9, h * 0.2], [r * 1.05, h * 0.5], [r * 0.9, h * 0.85], [r * 0.95, h], [r * 0.87, h], [r * 0.82, h * 0.85]], 18);
    if (fill) k.col(fill, 0.6).put([0, h * 0.84, 0], 0, 1, (q) => q.lathe([[r * 0.84, 0], [0, 0.008]], 16));
    for (const s of [-1, 1]) k.col(col).tube([[s * r * 0.95, h * 0.8, -0.05], [s * r * 1.2, h * 0.8, 0], [s * r * 0.95, h * 0.8, 0.05]], 0.016, 5);
  });
  if (fire) {
    g.col('#ff7a26', 0.5).mat(M.EMIT).put([0, 0.03, 0], 0, 1, (k) => k.ball(r * 0.5, { n: 8, sy: 0.25 }));
    for (let i = 0; i < 5; i++) flame(g, [Math.cos(i * 1.3) * r * 0.42, 0.04, Math.sin(i * 1.3) * r * 0.42], 0.2 + g.r() * 0.1);
    g.col('#3b2a1e');
    for (let i = 0; i < 4; i++) g.tube([[Math.cos(i * 1.57 + 0.5) * r * 1.9, 0.03, Math.sin(i * 1.57 + 0.5) * r * 1.9], [Math.cos(i * 1.57 + 0.5) * r * 0.3, 0.07, Math.sin(i * 1.57 + 0.5) * r * 0.3]], 0.03, 5);
  }
}
export function sandals(g, { col = '#7a4f2c', gap = 0.13, turn = 0.12 } = {}) {
  for (const s of [-1, 1])
    g.put([s * gap, 0, 0], s * turn, 1, (k) => {
      const out = [];
      for (let i = 0; i <= 14; i++) {
        const t = i / 14;
        out.push([0.048 * (0.72 + 0.5 * Math.sin(t * Math.PI * 1.25 + 0.35)) , (t - 0.5) * 0.27]);
      }
      k.col(col);
      for (let i = 0; i < 14; i++) {
        const [w0, z0] = out[i];
        const [w1, z1] = out[i + 1];
        k.quad([-w0, 0.022, z0], [w0, 0.022, z0], [w1, 0.022, z1], [-w1, 0.022, z1]);
        for (const q of [-1, 1]) k.quad([q * w0, 0, z0], [q * w1, 0, z1], [q * w1, 0.022, z1], [q * w0, 0.022, z0]);
      }
      k.col(blend(col, '#3f2817', 0.5));
      // the strap: from between the toes over the foot to either side, and a band across
      const bow = (a, b, c) => Array.from({ length: 9 }, (_, i) => { const t = i / 8; return a.map((v, j) => v * (1 - t) ** 2 + 2 * b[j] * t * (1 - t) + c[j] * t * t); });
      for (const q of [-1, 1]) k.tube(bow([0, 0.022, -0.088], [q * 0.012, 0.085, -0.02], [q * 0.05, 0.016, 0.045]), (t) => 0.006 + 0.003 * Math.sin(t * Math.PI), 6, { squash: [1.5, 0.7] });
      k.tube(bow([-0.05, 0.016, 0.045], [0, 0.105, 0.05], [0.05, 0.016, 0.045]), 0.0085, 6, { squash: [1.6, 0.6] });
    });
}
/** A bundle tied with a rope: firewood, reeds. */
export function bundle(g, { L = 1.2, R = 0.2, n = 26, col = '#8b6a45' } = {}) {
  const r = g.r;
  for (let i = 0; i < n; i++) {
    const a = r() * TAU;
    const d = Math.sqrt(r()) * R * 0.85;
    const y = R + Math.sin(a) * d;
    const z = Math.cos(a) * d;
    const l = L * (0.8 + r() * 0.35);
    g.col(blend(col, '#5b4128', r() * 0.7)).tube([[-l / 2, y + (r() - 0.5) * 0.05, z + (r() - 0.5) * 0.05], [0, y, z], [l / 2, y + (r() - 0.5) * 0.07, z + (r() - 0.5) * 0.07]], [0.02, 0.024, 0.014], 5);
  }
  g.col('#cbb07a');
  for (const x of [-L * 0.24, L * 0.24]) {
    const ring = [];
    for (let i = 0; i <= 14; i++) ring.push([x + Math.sin(i) * 0.01, R + Math.sin((i / 14) * TAU) * (R + 0.02), Math.cos((i / 14) * TAU) * (R + 0.02)]);
    g.tube(ring, 0.016, 4);
  }
}
export function rope(g, pts, r = 0.014, col = '#c4a870') {
  g.col(col).mat(M.MATTE, 0).tube(pts, r, 5);
}
/** A line that hangs between two points. */
export function hang(a, b, sag = 0.3, n = 10) {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    return [mix(a[0], b[0], t), mix(a[1], b[1], t) - sag * 4 * t * (1 - t), mix(a[2], b[2], t)];
  });
}
export function coins(g, n = 30, R = 0.2, pile = 0.5) {
  const r = g.r;
  for (let i = 0; i < n; i++) {
    const a = r() * TAU;
    const d = Math.sqrt(r()) * R;
    g.put([Math.cos(a) * d, 0.006 + (1 - d / R) * R * pile * (0.5 + r() * 0.5), Math.sin(a) * d], 0, 1, (k) => k.push().rx((r() - 0.5) * 0.9).rz((r() - 0.5) * 0.9).col('#e7b640', 0.6).mat(M.METAL).lathe([[0.02, 0], [0.021, 0.002], [0.02, 0.004], [0, 0.004]], 10).pop());
  }
  g.mat(M.MATTE, 0);
}
/** An open book on a low stand. */
export function book(g, { w = 0.34, stand = true } = {}) {
  if (stand) for (const s of [-1, 1]) g.push().at(0, 0, 0).rx(s * 0.72).col('#6b4426').put([0, 0, 0], 0, 1, (k) => k.box(w * 1.1, 0.42, 0.02)).pop();
  g.push().at(0, stand ? 0.3 : 0.02, 0);
  for (const s of [-1, 1]) {
    const rows = [];
    for (let i = 0; i <= 4; i++) rows.push(Array.from({ length: 7 }, (_, j) => [(i / 4 - 0.5) * w * 0.95, 0.035 * Math.sin(Math.min(1, (j / 6) * 2.2) * P2) + (stand ? (j / 6) * 0.14 : 0), s * (j / 6) * w * 0.68]));
    g.col('#7a2f20').quad(...[[-0.52, 0], [0.52, 0], [0.52, 0.72], [-0.52, 0.72]].map(([x, z]) => [x * w, (stand ? z * 0.2 : 0) - 0.005, s * z * w]));
    g.sheet(rows, { colour: (u, v) => (v > 0.14 && v < 0.9 && u > 0.1 && u < 0.9 && Math.abs(((v * 9) % 1) - 0.5) < 0.16 ? '#8a7656' : '#f2e6c8') });
  }
  g.pop();
}

// ── boats ──────────────────────────────────────────────────────────────────────────────────────────────────────

/** A wooden hull along x, its bow at +x. Returns nothing; decks and masts are added by `ship`. */
export function hull(g, { L = 8, W = 2.4, H = 1.5, col = '#7d5533', n = 16, deck = 0.62, inner = '#5c3e25' } = {}) {
  const sec = (t) => {
    const k = Math.pow(Math.sin(Math.PI * clamp(t * 0.94 + 0.03)), 0.62);
    return { w: (W / 2) * k, y0: 0.25 * H * Math.pow(Math.abs(t * 2 - 1), 3), y1: H * (1 + 0.42 * Math.pow(Math.abs(t * 2 - 1), 2.4)), x: (t - 0.5) * L };
  };
  for (const s of [-1, 1]) {
    const rows = [];
    for (let i = 0; i <= 7; i++) {
      const v = i / 7;
      rows.push(Array.from({ length: n + 1 }, (_, j) => {
        const q = sec(j / n);
        return [q.x * mix(0.9, 1, v), mix(q.y0, q.y1, v), s * q.w * Math.pow(Math.sin(v * P2), 0.7)];
      }));
    }
    g.mat(M.MATTE, 0).sheet(rows, { colour: (v) => (Math.floor(v * 7 + 0.01) % 2 ? col : blend(col, '#4e331d', 0.35)), shade: (v) => 0.6 + 0.4 * v });
    g.col(blend(col, '#c49a62', 0.3)).tube(rows[7].map((p) => [p[0], p[1] + 0.03, p[2]]), 0.06, 5);
  }
  // the two ends, closed by a stem
  for (const j of [0, n]) {
    const q = sec(j / n);
    const rows = Array.from({ length: 8 }, (_, i) => { const v = i / 7; const w = q.w * Math.pow(Math.sin(v * P2), 0.7); const y = mix(q.y0, q.y1, v); const x = q.x * mix(0.9, 1, v); return [[x, y, -w], [x * 1.03, y + 0.01, 0], [x, y, w]]; });
    g.mat(M.MATTE, 0).sheet(rows, { colour: (v) => (Math.floor(v * 7 + 0.01) % 2 ? col : blend(col, '#4e331d', 0.35)) });
    g.col(blend(col, '#4e331d', 0.5)).tube(rows.map((r) => [r[1][0] * 1.01, r[1][1] + 0.05, 0]), 0.08, 6);
  }
  if (deck !== null) {
    const y = H * deck;
    for (let j = 0; j < n; j++) {
      const a = sec(j / n);
      const b = sec((j + 1) / n);
      g.col(blend('#a47c4e', '#7d5a36', g.r() * 0.6)).quad([a.x * 0.97, y, -a.w * 0.9], [a.x * 0.97, y, a.w * 0.9], [b.x * 0.97, y, b.w * 0.9], [b.x * 0.97, y, -b.w * 0.9]);
    }
  }
  return g;
}
/** A slanting sail on a mast. */
export function sail(g, { h = 6, w = 5, col = '#ead9b0', x = 0, puff = 0.5, side = 1 } = {}) {
  g.col('#6b4a2e').mat(M.MATTE, 0).tube([[x, 0, 0], [x, h * 0.86, 0]], [0.1, 0.06], 7);
  const a = [x - w * 0.52, h * 0.98, 0];
  const b = [x + w * 0.5, h * 0.24, 0];
  g.tube([[a[0] - 0.3, a[1] + 0.22, 0], [x, h * 0.62 + 0.05, 0], [b[0] + 0.2, b[1] - 0.15, 0]], [0.035, 0.06, 0.035], 6);
  const foot = [x - w * 0.5, h * 0.2, 0];
  const rows = [];
  for (let i = 0; i <= 10; i++) {
    const v = i / 10;
    const p = [mix(a[0], b[0], v), mix(a[1], b[1], v)];
    const q = [mix(a[0], foot[0], v), mix(a[1], foot[1], v)];
    rows.push(Array.from({ length: 9 }, (_, j) => {
      const u = j / 8;
      return [mix(p[0], q[0], u), mix(p[1], q[1], u), side * puff * Math.sin(Math.PI * u) * Math.sin(Math.PI * Math.min(1, v * 1.1)) * 1.1];
    }));
  }
  g.mat(M.CLOTH, 0.15, g.r()).sheet(rows, { colour: (v) => (Math.floor(v * 8) % 2 ? col : blend(col, '#cdb588', 0.35)), sway: () => 0.12 }).mat(M.MATTE, 0);
}

// ── animals (they face +x) ─────────────────────────────────────────────────────────────────────────────────────

const legs = (g, list, { col, walk = false, hoof = '#3a2c20', skip = null }) => {
  // each leg: [x, z, hip height, thickness, knee bend, phase]
  for (const [i, [x, z, h, t, k, p]] of list.entries()) {
    if (i === skip) continue;
    g.col(col).mat(walk ? M.WALK : M.MATTE, 0, p);
    g.tube([[x, h, z], [x + k, h * 0.5, z], [x - k * 0.3, h * 0.09, z]], [t * 1.35, t * 0.82, t * 0.62], 6, { sways: walk ? [0, 0.5, 1] : null });
    g.col(hoof);
    g.tube([[x - k * 0.3, h * 0.1, z], [x - k * 0.15, 0, z]], [t * 0.72, t * 0.95], 6, { sways: walk ? [1, 1] : null });
  }
  g.mat(M.MATTE, 0);
};

export function sheep(g, { col = '#e9dfc8', face = '#5b4637', eat = false, lie = false, walk = false, horns = false, s = 1 } = {}) {
  g.put([0, 0, 0], 0, s, (k) => {
    const r = k.r;
    const seed = r() * 40;
    const y = lie ? 0.27 : 0.56;
    if (!lie) legs(k, [[0.24, 0.12, 0.42, 0.035, 0.02, 0], [0.24, -0.12, 0.42, 0.035, 0.02, 0.5], [-0.25, 0.12, 0.42, 0.038, -0.03, 0.5], [-0.25, -0.12, 0.42, 0.038, -0.03, 0]], { col: face, walk });
    k.put([0, y, 0], 0, 1, (q) => q.col(col).rough(0.05).ball(0.3, { n: 12, sx: 1.45, sy: 0.92, flat: true, bump: (a, b, c) => (noise(a * 5 + seed, c * 5 + b * 4) - 0.5) * 0.3 }));
    const hx = eat ? 0.52 : 0.55;
    const hy = eat ? 0.17 : y + 0.22;
    k.col(col).tube([[0.3, y + 0.06, 0], [0.45, mix(y + 0.1, hy, 0.5), 0], [hx - 0.03, hy + 0.03, 0]], [0.16, 0.12, 0.085], 8);
    k.col(face).tube(eat ? [[hx - 0.04, hy + 0.08, 0], [hx + 0.05, hy - 0.06, 0], [hx + 0.09, hy - 0.14, 0]] : [[hx - 0.05, hy + 0.05, 0], [hx + 0.08, hy + 0.01, 0], [hx + 0.19, hy - 0.06, 0]], [0.075, 0.07, 0.042], 8);
    for (const z of [-1, 1]) k.tri([hx - 0.03, hy + 0.08, z * 0.05], [hx + 0.02, hy + 0.06, z * 0.06], [hx - 0.06, hy + 0.01, z * 0.17]);
    if (horns) for (const z of [-1, 1]) k.col('#c9b48a').tube(Array.from({ length: 10 }, (_, i) => { const a = i * 0.62; const R = 0.11 * (1 - i * 0.045); return [hx - 0.06 - Math.sin(a) * R, hy + 0.04 + Math.cos(a) * R, z * (0.06 + i * 0.014)]; }), (t) => 0.032 * (1 - t * 0.8), 6);
    k.col(col).tube([[-0.4, y + 0.06, 0], [-0.47, y - 0.08, 0]], [0.06, 0.035], 6);
  });
}
export function camel(g, { col = '#c19a66', lie = false, walk = false, eat = false, saddle = null, s = 1, neck = 0, look = 0 } = {}) {
  g.put([0, 0, 0], 0, s, (k) => {
    const dark = blend(col, '#6f4d2d', 0.5);
    const Y = lie ? 0.55 : 1.45;
    if (lie) {
      for (const z of [-1, 1]) {
        k.col(col).tube([[0.62, 0.42, z * 0.24], [0.95, 0.12, z * 0.25], [0.45, 0.08, z * 0.25]], [0.13, 0.085, 0.06], 7);
        k.tube([[-0.62, 0.45, z * 0.26], [-0.2, 0.14, z * 0.32], [-0.75, 0.08, z * 0.3]], [0.17, 0.1, 0.06], 7);
      }
    } else legs(k, [[0.62, 0.2, 1.35, 0.075, 0.05, 0], [0.62, -0.2, 1.35, 0.075, 0.05, 0.5], [-0.66, 0.2, 1.4, 0.085, -0.1, 0.25], [-0.66, -0.2, 1.4, 0.085, -0.1, 0.75]], { col, walk, hoof: dark });
    // the body, its hump, the long curve of the neck
    k.col(col).tube([[-0.98, Y + 0.06, 0], [-0.78, Y + 0.12, 0], [-0.35, Y + 0.16, 0], [0.1, Y + 0.14, 0], [0.55, Y + 0.05, 0], [0.86, Y + 0.02, 0]], [0.14, 0.34, 0.42, 0.43, 0.36, 0.2], 11, { squash: [0.78, 1] });
    k.put([-0.12, Y + 0.42, 0], 0, 1, (q) => q.col(blend(col, '#8a653c', 0.3)).ball(0.34, { n: 10, sx: 1.25, sy: 1.15, sz: 0.66 }));
    const up = eat ? [[0.7, Y + 0.12, 0], [1.1, Y - 0.1, look * 0.1], [1.45, Y - 0.6, look * 0.25], [1.62, Y - 1.0, look * 0.4]] : [[0.7, Y + 0.08, 0], [1.08, Y - 0.02, look * 0.1], [1.36, Y + 0.3, look * 0.25], [1.42, Y + 0.72 + neck, look * 0.35]];
    k.col(col).tube([up[0], [mix(up[0][0], up[1][0], 0.6), mix(up[0][1], up[1][1], 0.8), up[1][2] * 0.5], up[1], up[2], up[3]], [0.22, 0.17, 0.14, 0.11, 0.1], 9);
    const H = up[3];
    k.tube([[H[0] - 0.1, H[1] + 0.03, H[2]], [H[0] + 0.08, H[1] + 0.06 - (eat ? 0.08 : 0), H[2] * 1.05], [H[0] + 0.28, H[1] - (eat ? 0.18 : 0.02), H[2] * 1.1], [H[0] + 0.4, H[1] - (eat ? 0.28 : 0.08), H[2] * 1.15]], [0.1, 0.125, 0.09, 0.06], 9);
    for (const z of [-1, 1]) k.col(dark).tri([H[0] - 0.06, H[1] + 0.12, H[2] + z * 0.06], [H[0] + 0.02, H[1] + 0.12, H[2] + z * 0.08], [H[0] - 0.05, H[1] + 0.22, H[2] + z * 0.1]);
    k.col(dark).mat(M.MATTE, 0.12).tube([[-1.02, Y + 0.05, 0], [-1.12, Y - 0.2, 0], [-1.1, Y - 0.5, 0]], [0.035, 0.022, 0.045], 5).mat(M.MATTE, 0);
    if (saddle) {
      const rows = [];
      for (let i = 0; i <= 8; i++) {
        const a = (i / 8 - 0.5) * 2.5;
        rows.push(Array.from({ length: 7 }, (_, j) => [-0.62 + (j / 6) * 0.95, Y + 0.16 + Math.cos(a) * 0.5 * (1 + 0.35 * Math.sin((j / 6) * Math.PI)), Math.sin(a) * 0.42]));
      }
      k.sheet(rows, { colour: (v, u) => (Math.abs(v - 0.16) < 0.06 || Math.abs(v - 0.84) < 0.06 || u < 0.08 || u > 0.92 ? '#e0c48a' : saddle) });
      for (const z of [-1, 1]) for (let j = 0; j < 7; j++) k.col('#e0c48a').tri([-0.6 + j * 0.15, Y + 0.32, z * 0.41], [-0.55 + j * 0.15, Y + 0.32, z * 0.41], [-0.575 + j * 0.15, Y + 0.16, z * 0.43]);
    }
  });
}
export function horse(g, { col = '#7a4a2a', mane = '#2b1c12', eat = false, walk = false, s = 1, rear = 0, lie = false, skip = null } = {}) {
  g.put([0, lie ? -0.74 * s : 0, 0], 0, s, (k) => {
    if (rear) k.push().at(-0.5, 0, 0).rz(rear).at(0.5, 0, 0);
    if (lie) {
      for (const z of [-1, 1]) k.col(col).tube([[0.5, 0.95, z * 0.14], [0.86, 0.8, z * 0.2], [0.62, 0.78, z * 0.24]], [0.08, 0.05, 0.035], 6).tube([[-0.5, 0.98, z * 0.18], [-0.1, 0.82, z * 0.28], [-0.62, 0.78, z * 0.3]], [0.12, 0.06, 0.035], 6);
    } else legs(k, [[0.48, 0.14, 0.92, 0.058, rear ? 0.18 : 0.03, 0], [0.48, -0.14, 0.92, 0.058, rear ? 0.26 : 0.03, 0.5], [-0.52, 0.15, 0.98, 0.066, -0.08, 0.5], [-0.52, -0.15, 0.98, 0.066, -0.08, 0]], { col, walk, skip });
    k.col(col, 0.25).tube([[-0.78, 1.14, 0], [-0.6, 1.14, 0], [-0.2, 1.08, 0], [0.2, 1.06, 0], [0.5, 1.1, 0], [0.66, 1.12, 0]], [0.12, 0.27, 0.28, 0.29, 0.27, 0.16], 11, { squash: [0.82, 1] });
    const n = eat ? [[0.5, 1.2, 0], [0.82, 1.0, 0], [1.02, 0.6, 0]] : [[0.48, 1.22, 0], [0.72, 1.48, 0], [0.9, 1.74, 0]];
    k.tube(n, [0.21, 0.15, 0.105], 9, { squash: [0.7, 1] });
    const H = n[2];
    k.tube(eat ? [[H[0] - 0.03, H[1] + 0.1, 0], [H[0] + 0.1, H[1] - 0.14, 0], [H[0] + 0.2, H[1] - 0.4, 0]] : [[H[0] - 0.08, H[1] + 0.05, 0], [H[0] + 0.14, H[1] - 0.04, 0], [H[0] + 0.38, H[1] - 0.22, 0]], [0.1, 0.11, 0.06], 9);
    for (const z of [-1, 1]) k.tri([H[0] - 0.06, H[1] + 0.1, z * 0.03], [H[0] + 0.0, H[1] + 0.1, z * 0.07], [H[0] - 0.04, H[1] + 0.24, z * 0.05]);
    k.col(mane).mat(M.CLOTH, 0.3, k.r());
    for (let i = 0; i < 12; i++) {
      const t = i / 11;
      const a = t < 0.5 ? n[0].map((v, j) => mix(v, n[1][j], t * 2)) : n[1].map((v, j) => mix(v, n[2][j], t * 2 - 1));
      const d = norm([n[2][0] - n[0][0], n[2][1] - n[0][1], 0]);
      const w = mix(0.2, 0.11, t);
      const p = [a[0] - d[1] * w, a[1] + d[0] * w, 0];
      k.tri([p[0] - 0.05, p[1] - 0.02, 0], [p[0] + 0.05, p[1] + 0.03, 0], [p[0] - 0.12, p[1] - 0.16, 0.1], [0, 0, 0.5]);
    }
    k.tube([[-0.8, 1.2, 0], [-0.98, 1.05, 0], [-1.02, 0.62, 0], [-0.96, 0.36, 0]], [0.05, 0.085, 0.075, 0.01], 6, { sways: [0, 0.2, 0.5, 0.8] });
    k.mat(M.MATTE, 0);
    if (rear) k.pop();
  });
}
/** One foreleg of a horse, hung from its shoulder at 0,0,0 and bent at the knee by `bend`. */
export function foreleg(g, { col = '#7a4a2a', bend = 0.9 } = {}) {
  const k = [0.06, -0.44, 0];
  const h = [k[0] - Math.sin(bend) * 0.42, k[1] - Math.cos(bend) * 0.42, 0];
  g.col(col).mat(M.MATTE, 0).tube([[0, 0.06, 0], k, h], [0.085, 0.05, 0.036], 7);
  g.col('#3a2c20').tube([h, [h[0] - Math.sin(bend) * 0.09 + 0.02, h[1] - Math.cos(bend) * 0.09, 0]], [0.042, 0.055], 7);
}
/** A camel for the far side of a herd, in a few strokes. */
export function camelFar(g, { col = '#c19a66', lie = false } = {}) {
  const y = lie ? 0.5 : 1.45;
  g.col(col).mat(M.MATTE, 0);
  if (!lie) for (const [x, z] of [[0.6, 0.2], [0.6, -0.2], [-0.65, 0.2], [-0.65, -0.2]]) g.tube([[x, 1.35, z], [x + 0.02, 0, z]], [0.1, 0.055], 4, { cap: false });
  g.tube([[-0.98, y + 0.06, 0], [-0.45, y + 0.16, 0], [0.5, y + 0.06, 0], [0.86, y, 0]], [0.12, 0.42, 0.38, 0.18], 6, { squash: [0.78, 1] });
  g.put([-0.12, y + 0.42, 0], 0, [1.25, 1.15, 0.66], (k) => k.ball(0.34, { n: 6 }));
  g.tube([[0.7, y + 0.08, 0], [1.12, y + 0.02, 0], [1.4, y + 0.72, 0], [1.72, y + 0.68, 0]], [0.21, 0.14, 0.11, 0.07], 5);
}
export function ant(g, { s = 1, col = '#3a2016', load = null } = {}) {
  g.put([0, 0, 0], 0, s, (k) => {
    k.col(col, 0.6).mat(M.MATTE, 0);
    k.put([-0.055, 0.03, 0], 0, [1.5, 1, 1], (q) => q.ball(0.026, { n: 9 })).put([0, 0.03, 0], 0, [1.3, 0.9, 0.8], (q) => q.ball(0.017, { n: 7 })).put([0.046, 0.034, 0], 0, 1, (q) => q.ball(0.021, { n: 8 }));
    for (const z of [-1, 1]) {
      for (let i = 0; i < 3; i++) { const x = 0.016 - i * 0.016; const o = (1 - i) * 0.035; k.mat(M.WALK, 0, (i % 2) * 0.5 + (z > 0 ? 0.25 : 0)).tube([[x, 0.03, z * 0.012], [x + o * 0.6, 0.048, z * 0.04], [x + o * 1.3, 0, z * 0.066]], [0.005, 0.004, 0.002], 3, { cap: false, sways: [0, 0.3, 1] }); }
      k.mat(M.MATTE, 0).tube([[0.06, 0.045, z * 0.008], [0.085, 0.062, z * 0.025], [0.11, 0.05, z * 0.035]], 0.0025, 3, { cap: false });
    }
    if (load) k.col(load).put([0.07, 0.07, 0], 0.4, [1, 0.8, 0.7], (q) => q.ball(0.03, { n: 6, flat: true }));
  });
}
/** A moth: two broad pale wings that beat. */
export function moth(g, { col = '#d8c49c', s = 1, phase = 0 } = {}) {
  g.put([0, 0, 0], 0, s, (k) => {
    k.col('#8a7352').mat(M.MATTE, 0).tube([[-0.05, 0, 0], [0, 0.004, 0], [0.04, 0.003, 0]], [0.006, 0.014, 0.009], 5);
    for (const z of [-1, 1]) {
      k.col(col).mat(M.FLAP, 0, phase).tri([0.03, 0.005, 0], [-0.03, 0.005, 0], [0.035, 0.02, z * 0.1], [0, 0, 1]).tri([0.005, 0.004, 0], [-0.045, 0.004, 0], [-0.05, 0.015, z * 0.075], [0, 0, 0.8]);
      k.col(blend(col, '#8a6a42', 0.5)).tri([0.025, 0.012, z * 0.06], [-0.005, 0.01, z * 0.05], [0.035, 0.021, z * 0.1], [0.6, 0.5, 1]);
    }
    k.mat(M.MATTE, 0);
  });
}
export function cow(g, { col = '#8c5a38', patch = '#e7d6b6', eat = false, s = 1, walk = false } = {}) {
  g.put([0, 0, 0], 0, s, (k) => {
    legs(k, [[0.5, 0.18, 0.78, 0.07, 0.02, 0], [0.5, -0.18, 0.78, 0.07, 0.02, 0.5], [-0.58, 0.19, 0.82, 0.075, -0.05, 0.5], [-0.58, -0.19, 0.82, 0.075, -0.05, 0]], { col, walk });
    const q = k.r() * 30;
    k.paint = (x, y, z) => (noise(x * 2.6 + q, y * 2.6 + z * 2) > 0.62 ? hex(patch) : hex(col));
    k.col(col).tube([[-0.86, 1.05, 0], [-0.7, 1.05, 0], [-0.25, 1.0, 0], [0.2, 1.0, 0], [0.52, 1.1, 0], [0.72, 1.08, 0]], [0.16, 0.31, 0.37, 0.37, 0.34, 0.2], 11, { squash: [0.8, 1] });
    k.paint = null;
    const H = eat ? [1.1, 0.42] : [1.08, 1.2];
    k.col(col).tube([[0.6, 1.1, 0], [0.86, mix(1.1, H[1], 0.45), 0], [H[0] - 0.05, H[1] + 0.02, 0]], [0.24, 0.18, 0.13], 9);
    k.tube(eat ? [[H[0] - 0.08, H[1] + 0.12, 0], [H[0] + 0.03, H[1] - 0.08, 0], [H[0] + 0.08, H[1] - 0.3, 0]] : [[H[0] - 0.1, H[1] + 0.05, 0], [H[0] + 0.1, H[1] - 0.03, 0], [H[0] + 0.3, H[1] - 0.18, 0]], [0.13, 0.13, 0.085], 9);
    for (const z of [-1, 1]) {
      k.col('#d8c9a6').tube([[H[0] - 0.08, H[1] + 0.14, z * 0.07], [H[0] - 0.05, H[1] + 0.2, z * 0.24], [H[0] + 0.02, H[1] + 0.36, z * 0.3]], [0.035, 0.028, 0.008], 6);
      k.col(col).tri([H[0] - 0.08, H[1] + 0.1, z * 0.1], [H[0] - 0.02, H[1] + 0.04, z * 0.12], [H[0] - 0.1, H[1] + 0.02, z * 0.28]);
    }
    k.col(blend(col, '#2b1c12', 0.5)).mat(M.MATTE, 0.15).tube([[-0.9, 1.1, 0], [-1.0, 0.8, 0], [-0.98, 0.42, 0]], [0.03, 0.02, 0.05], 5).mat(M.MATTE, 0);
  });
}
export function dog(g, { col = '#b08654', s = 1, lie = false, head = 0 } = {}) {
  g.put([0, 0, 0], 0, s, (k) => {
    const y = lie ? 0.16 : 0.42;
    if (!lie) legs(k, [[0.2, 0.07, 0.36, 0.028, 0.01, 0], [0.2, -0.07, 0.36, 0.028, 0.01, 0.5], [-0.22, 0.07, 0.37, 0.032, -0.05, 0.5], [-0.22, -0.07, 0.37, 0.032, -0.05, 0]], { col, hoof: blend(col, '#5b3f26', 0.4) });
    else for (const z of [-1, 1]) k.col(col).tube([[0.18, 0.1, z * 0.08], [0.4, 0.035, z * 0.09]], [0.045, 0.03], 6).tube([[-0.16, 0.12, z * 0.1], [-0.04, 0.04, z * 0.15], [-0.2, 0.03, z * 0.15]], [0.07, 0.04, 0.03], 6);
    k.col(col).tube([[-0.32, y, 0], [-0.2, y, 0], [0.05, y - 0.02, 0], [0.24, y + 0.02, 0], [0.33, y + 0.05, 0]], [0.06, 0.1, 0.095, 0.125, 0.07], 9);
    const h = [0.45, y + 0.16 + head];
    k.tube([[0.26, y + 0.05, 0], [0.37, y + 0.1 + head * 0.5, 0], [h[0] - 0.04, h[1], 0]], [0.09, 0.07, 0.065], 8);
    k.tube([[h[0] - 0.08, h[1] + 0.01, 0], [h[0], h[1], 0], [h[0] + 0.1, h[1] - 0.035, 0], [h[0] + 0.17, h[1] - 0.05, 0]], [0.055, 0.075, 0.045, 0.03], 8);
    for (const z of [-1, 1]) k.col(blend(col, '#5b3f26', 0.4)).tri([h[0] - 0.05, h[1] + 0.05, z * 0.03], [h[0] + 0.01, h[1] + 0.05, z * 0.06], [h[0] - 0.05, h[1] + 0.14, z * 0.07]);
    k.col('#c4625a').tri([h[0] + 0.12, h[1] - 0.07, -0.015], [h[0] + 0.12, h[1] - 0.07, 0.015], [h[0] + 0.15, h[1] - 0.14, 0]);
    k.col(col).mat(M.MATTE, 0.2).tube([[-0.32, y + 0.03, 0], [-0.45, y + 0.08, 0.02], [-0.52, y + 0.22, 0.03]], [0.03, 0.025, 0.012], 5).mat(M.MATTE, 0);
  });
}
export function cat(g, { col = '#c98d4e', s = 1, lie = false } = {}) {
  g.put([0, 0, 0], 0, s, (k) => {
    const st = (x, y, z) => (Math.sin(x * 60) > 0.55 && y > 0.1 ? blend(col, '#6e4421', 0.6) : hex(col));
    k.paint = st;
    if (lie) k.col(col).tube([[-0.14, 0.07, 0], [0, 0.085, 0.02], [0.12, 0.08, 0]], [0.06, 0.085, 0.06], 9);
    else {
      k.col(col).tube([[-0.12, 0.1, 0], [-0.06, 0.13, 0], [0.04, 0.2, 0], [0.08, 0.28, 0]], [0.05, 0.085, 0.07, 0.045], 9);
      for (const z of [-1, 1]) k.tube([[0.07, 0.2, z * 0.03], [0.09, 0.02, z * 0.035]], [0.025, 0.018], 6).tube([[-0.06, 0.08, z * 0.06], [0.02, 0.02, z * 0.07]], [0.045, 0.02], 6);
    }
    k.paint = null;
    const h = lie ? [0.18, 0.13] : [0.11, 0.33];
    k.put([h[0], h[1], 0], 0, 1, (q) => q.col(col).ball(0.055, { n: 9, sx: 1.05 }));
    for (const z of [-1, 1]) k.tri([h[0] - 0.01, h[1] + 0.03, z * 0.02], [h[0] + 0.01, h[1] + 0.03, z * 0.05], [h[0], h[1] + 0.095, z * 0.045]);
    k.mat(M.MATTE, 0.15).tube([[-0.14, 0.06, 0], [-0.24, 0.03, 0.06], [-0.2, 0.03, 0.15], [-0.08, 0.03, 0.17]], [0.022, 0.02, 0.017, 0.01], 6).mat(M.MATTE, 0);
  });
}
export function hen(g, { col = '#a5562c', tail = '#3c2a20', s = 1, rooster = false } = {}) {
  g.put([0, 0, 0], 0, s, (k) => {
    for (const z of [-1, 1]) k.col('#d3a03e').tube([[0, 0.14, z * 0.035], [0.01, 0.01, z * 0.04]], 0.008, 4).tube([[0.01, 0.01, z * 0.04], [0.06, 0.005, z * 0.05]], 0.006, 3);
    k.put([0, 0.2, 0], 0, 1, (q) => q.col(col).ball(0.1, { n: 10, sx: 1.35 }));
    k.tube([[0.07, 0.23, 0], [0.12, 0.31, 0], [0.13, rooster ? 0.41 : 0.36, 0]], [0.07, 0.045, 0.034], 8);
    const y = rooster ? 0.43 : 0.38;
    k.put([0.14, y, 0], 0, 1, (q) => q.ball(0.036, { n: 8 }));
    k.col('#d3a03e').tri([0.165, y + 0.012, -0.012], [0.165, y + 0.012, 0.012], [0.21, y - 0.006, 0]);
    k.col('#b3271e');
    for (let i = 0; i < (rooster ? 4 : 2); i++) k.tri([0.1 + i * 0.022, y + 0.025, 0], [0.125 + i * 0.022, y + 0.028, 0], [0.112 + i * 0.022, y + (rooster ? 0.075 : 0.05), 0]);
    k.tri([0.16, y - 0.02, 0], [0.175, y - 0.02, 0], [0.165, y - 0.06, 0]);
    k.col(tail).mat(M.MATTE, 0.15);
    for (let i = 0; i < (rooster ? 9 : 4); i++) {
      const a = (i / 8 - 0.45) * 0.9;
      const L = rooster ? 0.26 : 0.13;
      k.tube([[-0.1, 0.23, a * 0.05], [-0.17 - L * 0.25, 0.3 + L * (0.75 - Math.abs(a) * 0.3), a * 0.14], [-0.19 - L * (0.7 + (i % 3) * 0.12), 0.24 + L * (0.5 - (i % 3) * 0.2), a * 0.22]], [0.018, 0.02, 0.006], 4, { squash: [0.4, 1] });
    }
    k.mat(M.MATTE, 0);
  });
}
/** A bird with its wings out (they beat through M.FLAP), or folded and standing. */
export function bird(g, { col = '#5b5148', belly = '#c9b99a', s = 1, fly = true, phase = 0, span = 1 } = {}) {
  g.put([0, 0, 0], 0, s, (k) => {
    k.mat(M.MATTE, 0, phase);
    k.paint = (x, y) => (y < -0.005 ? hex(belly) : hex(col));
    k.col(col).tube([[-0.16, 0.01, 0], [-0.06, 0, 0], [0.04, 0.01, 0], [0.12, 0.035, 0], [0.16, 0.04, 0]], [0.012, 0.05, 0.055, 0.036, 0.022], 7);
    k.paint = null;
    k.col('#c08a3a').tri([0.175, 0.045, -0.01], [0.175, 0.045, 0.01], [0.22, 0.033, 0]);
    k.col(col).quad([-0.13, 0.01, -0.02], [-0.13, 0.01, 0.02], [-0.3, 0.02, 0.06], [-0.3, 0.02, -0.06]);
    if (fly)
      for (const z of [-1, 1]) {
        k.mat(M.FLAP, 0, phase).quad([0.06, 0.03, z * 0.03], [-0.07, 0.03, z * 0.03], [-0.1, 0.04, z * 0.2 * span], [0.05, 0.045, z * 0.22 * span], [0, 0, 0.45, 0.45]);
        k.quad([0.05, 0.045, z * 0.22 * span], [-0.1, 0.04, z * 0.2 * span], [-0.13, 0.04, z * 0.4 * span], [-0.02, 0.045, z * 0.46 * span], [0.45, 0.45, 1, 1]);
      }
    else {
      for (const z of [-1, 1]) {
        k.col(blend(col, '#2e2720', 0.3)).tri([0.05, 0.035, z * 0.045], [-0.04, -0.01, z * 0.058], [-0.22, 0.02, z * 0.025]);
        k.col('#8a5f2e').tube([[0.0, -0.04, z * 0.02], [0.01, -0.1, z * 0.022]], 0.005, 3);
      }
    }
    k.mat(M.MATTE, 0);
  });
}
/** Birds wheeling together; give it to place.mover with flock.move. */
export function flock(g, { n = 9, spread = 6, col = '#3c342c', s = 1.6 } = {}) {
  const r = g.r;
  for (let i = 0; i < n; i++) g.put([(r() - 0.5) * spread, (r() - 0.5) * spread * 0.3, (r() - 0.5) * spread], (r() - 0.5) * 0.3, 1, (k) => bird(k, { col, s, phase: r() }));
}
export const circling = (R, y, speed = 0.12, off = 0) => (t, m) => {
  const a = t * speed + off;
  m.ry(-a - P2).at(Math.cos(a) * R, y + Math.sin(t * 0.4 + off) * 0.8, Math.sin(a) * R);
};

/** Ground that has dried and split: plates of pale earth with dark between them, from x0, z0 to x1, z1. */
export function plates(g, x0, z0, x1, z1, { size = 0.8, cols = ['#dcc59a', '#cdb488', '#e3cfa6'], gap = 0.05, up = 0.02, ok = null } = {}) {
  const r = g.r;
  const nx = Math.ceil((x1 - x0) / size);
  const nz = Math.ceil((z1 - z0) / size);
  const P = Array.from({ length: nz + 1 }, () => Array.from({ length: nx + 1 }, () => [(r() - 0.5) * 0.62, (r() - 0.5) * 0.62]));
  const at = (i, j) => [x0 + (j + P[i][j][0]) * size, z0 + (i + P[i][j][1]) * size];
  const keep = g.ground;
  g.ground = null;
  for (let i = 0; i < nz; i++)
    for (let j = 0; j < nx; j++) {
      const q = [at(i, j), at(i, j + 1), at(i + 1, j + 1), at(i + 1, j)];
      const cx = (q[0][0] + q[2][0]) / 2;
      const cz = (q[0][1] + q[2][1]) / 2;
      if (ok && !ok(cx, cz)) continue;
      const mid = [(q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4];
      const e = q.map(([x, z]) => {
        const k = 1 - gap / (size * 0.55);
        const X = mix(mid[0], x, k);
        const Z = mix(mid[1], z, k);
        return [X, (keep ? keep(X, Z) : 0) + up, Z];
      });
      // one corner cut, so no two plates are the same shape
      const c = Math.floor(r() * 4);
      const o = [];
      e.forEach((v, n) => {
        if (n !== c) return o.push(v);
        const a = e[(n + 3) % 4];
        const b = e[(n + 1) % 4];
        o.push(v.map((t, k) => mix(t, a[k], 0.3)), v.map((t, k) => mix(t, b[k], 0.3)));
      });
      const m = [mid[0], (keep ? keep(...mid) : 0) + up - 0.012, mid[1]];
      g.col(r.pick(cols)).mat(M.MATTE, 0).rough(0.06);
      for (let n = 0; n < o.length; n++) g.tri(m, o[(n + 1) % o.length], o[n], null, [0.95, 1, 1]);
    }
  g.ground = keep;
}
/** A leafy plant with broad blades on coloured stalks (chard, beet). */
export function chard(g, { h = 0.5, n = 7, leaf = '#3f7a34', light = '#8fb552', stalk = '#c43a4e' } = {}) {
  const r = g.r;
  const ph = r();
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + r() * 0.5;
    const H = h * (0.7 + r() * 0.5);
    const o = 0.28 + r() * 0.35;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const P = (t) => [c * o * H * t * 0.9, H * Math.sin(Math.min(1, t) * 1.5) * (1 - 0.18 * t * t), s * o * H * t * 0.9];
    g.col(stalk, 0.2).mat(M.LEAF, 0, ph).tube([P(0), P(0.35), P(0.8)], [0.018, 0.014, 0.006], 4, { cap: false, sways: [0, 0.1, 0.3] });
    const rows = [0.3, 0.45, 0.62, 0.8, 0.95, 1.05].map((t, k) => { const w = [0.02, 0.07, 0.1, 0.095, 0.06, 0.01][k] * (h / 0.5); const p = P(t); const f = Math.sin(k * 2.6 + i) * 0.018; return [-1, 0, 1].map((q) => [p[0] - s * w * q, p[1] + Math.abs(q) * 0.03 + f * q, p[2] + c * w * q]); });
    g.sheet(rows, { colour: (v, u) => blend(Math.abs(u - 0.5) < 0.1 ? stalk : leaf, light, v * 0.6), sway: (v) => 0.15 + 0.3 * v, shade: (v) => 0.75 + 0.25 * v });
  }
}
/** A trailing vine on the ground with round striped gourds. */
export function gourds(g, { R = 1.6, n = 5, fruit = 7 } = {}) {
  const r = g.r;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + r();
    const pts = [[0, 0.03, 0]];
    for (let k = 1; k <= 6; k++) { const b = a + Math.sin(k * 1.3 + i) * 0.5; pts.push([Math.cos(b) * (k / 6) * R, 0.025, Math.sin(b) * (k / 6) * R]); }
    g.col('#7b8a45').mat(M.MATTE, 0).tube(pts, 0.012, 4);
    for (const p of pts.slice(1)) for (let q = 0; q < 2; q++) { const b = r() * TAU; const w = 0.07 + r() * 0.04; g.col(blend('#7f9556', '#a9b67a', r())).mat(M.LEAF, 0.1); for (let e = 0; e < 5; e++) { const d = b + (e - 2) * 0.45; g.tri([p[0], 0.06, p[2]], [p[0] + Math.cos(d - 0.16) * w * 1.1, 0.075, p[2] + Math.sin(d - 0.16) * w * 1.1], [p[0] + Math.cos(d + 0.16) * w * 1.6, 0.06, p[2] + Math.sin(d + 0.16) * w * 1.6]); } }
  }
  for (let i = 0; i < fruit; i++) {
    const a = (i / fruit) * TAU + r() * 0.6;
    const d = R * (0.35 + r() * 0.6);
    g.put([Math.cos(a) * d, 0.1, Math.sin(a) * d], r() * 6, 1, (k) => { k.mat(M.MATTE, 0); k.paint = (x, y, z) => (Math.abs(Math.sin(Math.atan2(z, x) * 5)) > 0.6 ? hex('#e3d27c') : hex('#6f8f3f')); k.col('#6f8f3f', 0.35).ball(0.115 + r() * 0.03, { n: 22 }); k.paint = null; });
  }
}
/** A litter: a small curtained house for the back of a camel; stands at the height of its back. */
export function litter(g, { cloth = '#a5442d', trim = '#e7d3a4', glass = false } = {}) {
  g.put([-0.12, 1.95, 0], 0, 1, (k) => {
    k.col('#7a5433').mat(M.MATTE, 0).put([0, 0, 0], 0, 1, (q) => q.box(1.5, 0.1, 1.35));
    for (const x of [-0.7, 0.7]) for (const z of [-0.62, 0.62]) k.put([x, 0.05, z], 0, 1, (q) => q.cyl(0.03, 0.03, 1.05, 5));
    k.mat(M.CLOTH, 0, k.r());
    const top = [];
    for (let i = 0; i <= 8; i++) { const a = (i / 8) * Math.PI; top.push(Array.from({ length: 7 }, (_, j) => [-0.78 + j * 0.26, 1.05 + Math.sin(a) * 0.42, Math.cos(a) * 0.72])); }
    k.sheet(top, { colour: (v, u) => (Math.floor(u * 6.01) % 2 ? cloth : trim), sway: () => 0.05 });
    for (const z of [-0.69, 0.69]) { const r = Array.from({ length: 6 }, (_, i) => Array.from({ length: 9 }, (_, j) => [-0.76 + j * 0.19, 1.08 - i * 0.2, z + Math.sin(j * 1.9) * 0.025])); k.sheet(r, { colour: (v) => (v > 0.84 || v < 0.1 ? trim : cloth), sway: (v) => v * 0.35 }); }
    for (const x of [-0.76, 0.76]) { const r = Array.from({ length: 6 }, (_, i) => Array.from({ length: 7 }, (_, j) => [x + Math.sin(j * 1.9) * 0.025, 1.08 - i * 0.2, -0.69 + j * 0.23])); k.sheet(r, { colour: (v) => (v > 0.84 || v < 0.1 ? trim : blend(cloth, '#3a1713', 0.25)), sway: (v) => v * 0.35 }); }
    k.mat(M.MATTE, 0);
  });
}
/** A clear glass vessel. */
export function glassware(g, { h = 0.3, r = 0.09, col = '#bfe3dc', long = true } = {}) {
  g.col(col, 1).mat(M.METAL, 0).lathe(long ? [[r * 0.5, 0], [r * 0.9, h * 0.08], [r, h * 0.28], [r * 0.7, h * 0.48], [r * 0.24, h * 0.62], [r * 0.2, h * 0.9], [r * 0.36, h], [r * 0.3, h * 0.98]] : [[r * 0.5, 0], [r * 0.8, h * 0.06], [r, h * 0.5], [r * 1.1, h], [r * 1.0, h], [r * 0.9, h * 0.5], [0, h * 0.1]], 16).mat(M.MATTE, 0);
}
/** A snake, head toward +z, that winds as it goes (give it gait and step). */
export function snake(g, { L = 1.1, col = '#a88a58', band = '#5b4327' } = {}) {
  const n = 30;
  for (let i = 0; i < n; i++) {
    const t = i / n;
    const r = 0.032 * Math.sin(Math.PI * Math.min(1, 0.12 + t * 0.9)) + 0.004;
    const r2 = 0.032 * Math.sin(Math.PI * Math.min(1, 0.12 + ((i + 1) / n) * 0.9)) + 0.004;
    g.col(i % 4 < 2 ? col : band, 0.4).mat(M.WALK, 1, (t * 2.2) % 1).tube([[0, 0.03, (t - 0.5) * L], [0, 0.03, (t + 1.3 / n - 0.5) * L]], [r, r2], 7, { cap: false });
  }
  g.col(col, 0.4).put([0, 0.035, L * 0.52], 0, [0.8, 0.6, 1.5], (k) => k.ball(0.034, { n: 9 })).mat(M.MATTE, 0);
}
export function scorpion(g, { s = 1, col = '#6b4a26' } = {}) {
  g.put([0, 0, 0], 0, s, (k) => {
    k.col(col, 0.5).tube([[-0.06, 0.02, 0], [0, 0.025, 0], [0.05, 0.022, 0]], [0.014, 0.022, 0.014], 7);
    k.tube([[-0.06, 0.02, 0], [-0.12, 0.03, 0], [-0.15, 0.07, 0], [-0.13, 0.115, 0], [-0.09, 0.12, 0]], [0.012, 0.01, 0.009, 0.009, 0.003], 6);
    for (const z of [-1, 1]) {
      k.tube([[0.045, 0.02, z * 0.015], [0.085, 0.03, z * 0.045], [0.12, 0.025, z * 0.04], [0.15, 0.022, z * 0.025]], [0.006, 0.006, 0.013, 0.004], 5);
      for (let i = 0; i < 4; i++) k.mat(M.WALK, 0, (i % 2) * 0.5 + (z > 0 ? 0.2 : 0)).tube([[0.03 - i * 0.022, 0.022, z * 0.014], [0.034 - i * 0.03, 0.034, z * 0.045], [0.034 - i * 0.036, 0, z * 0.075]], [0.004, 0.003, 0.002], 3, { cap: false, sways: [0, 0.3, 1] }).mat(M.MATTE, 0);
    }
  });
}
/** A clay oven, its mouth glowing toward +z. */
export function oven(g, { s = 1, lit = true } = {}) {
  g.put([0, 0, 0], 0, s, (k) => {
    k.col('#b57a4c').mat(M.MATTE, 0).lathe([[0.62, 0], [0.64, 0.3], [0.56, 0.62], [0.4, 0.84], [0.27, 0.9], [0.24, 0.86], [0.3, 0.8]], 18, { wob: 0.03 });
    k.col('#8a5836').put([0, 0.1, 0.56], 0, 1, (q) => q.ball(0.3, { n: 14, sz: 0.35 }));
    if (lit) { k.col('#ff8a34', 0.25).mat(M.EMIT).put([0, 0.1, 0.6], 0, 1, (q) => q.ball(0.22, { n: 14, sz: 0.32 })); k.put([0, 0.84, 0], 0, 1, (q) => q.lathe([[0.24, 0], [0, 0.01]], 14)); k.mat(M.MATTE, 0); }
  });
}
/** A cushion to sit on. */
export function cushion(g, { w = 0.5, col = '#9c3d28', trim = '#e0c48a' } = {}) {
  g.mat(M.MATTE, 0).col(col).put([0, 0.07, 0], 0, [1, 1, 1], (k) => { k.ball(w * 0.5, { n: 18, sy: 0.24 }); k.col(trim).put([0, 0.06, 0], 0, [1, 0.3, 1], (q) => q.ball(0.06, { n: 8 })); });
}
export function mouse(g, { s = 1, col = '#7d6a58' } = {}) {
  g.put([0, 0, 0], 0, s, (k) => {
    k.col(col).mat(M.MATTE, 0).tube([[-0.05, 0.022, 0], [-0.01, 0.028, 0], [0.03, 0.024, 0], [0.058, 0.016, 0]], [0.012, 0.027, 0.02, 0.005], 9);
    for (const z of [-1, 1]) k.col(blend(col, '#c99a8a', 0.5)).put([0.022, 0.044, z * 0.014], 0, [0.4, 1, 1], (q) => q.ball(0.011, { n: 7 }));
    k.col('#b58f80').tube([[-0.05, 0.018, 0], [-0.09, 0.008, 0.012], [-0.13, 0.008, -0.008]], [0.004, 0.003, 0.001], 4);
  });
}
/** A plough: a wooden beam with its blade in the earth, along x. */
export function plough(g) {
  g.col('#7a5433').tube([[2.1, 0.75, 0], [0.5, 0.45, 0], [0, 0.1, 0]], [0.05, 0.06, 0.07], 6).tube([[0.1, 0.12, 0], [-0.45, 0.95, 0]], [0.05, 0.035], 6).tube([[-0.45, 0.95, -0.14], [-0.45, 0.95, 0.14]], 0.025, 5);
  g.col('#7c7a76').mat(M.METAL).tri([0.25, -0.05, 0], [-0.05, 0.16, 0.09], [-0.05, 0.16, -0.09]).mat(M.MATTE, 0);
}
