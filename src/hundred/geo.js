// The mesh builder for the hundred hadith scenes: small painted shapes (boxes, lathes, tubes, ground) gathered into
// one vertex list, so a whole place is drawn in a handful of calls and stays light on a phone. No library.
//
// Every vertex is 24 bytes: position (3 floats), normal (4 bytes), colour and gloss (4), and (4) sway, phase,
// material, shade. Colours are written as sRGB and turned linear in the shader.

export const M = { MATTE: 0, LEAF: 1, METAL: 2, EMIT: 3, CLOTH: 4, WALK: 5, FLAP: 6, SNOW: 7 };

export const TAU = Math.PI * 2;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a, b, k) => a + (b - a) * k;
export const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const hex = (c) => {
  if (Array.isArray(c)) return c;
  const n = parseInt(c.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};
export const blend = (a, b, k) => {
  const p = hex(a);
  const q = hex(b);
  return [mix(p[0], q[0], k), mix(p[1], q[1], k), mix(p[2], q[2], k)];
};
/** A direction from a compass turn (0 is ahead, 90 to the right) and a height, both in degrees. */
export const dirOf = (az, el) => {
  const a = (az * Math.PI) / 180;
  const e = (el * Math.PI) / 180;
  return [Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)];
};
/** A place on the ground from a compass turn in degrees and a distance. */
export const polar = (az, r) => {
  const a = (az * Math.PI) / 180;
  return [Math.sin(a) * r, -Math.cos(a) * r];
};

/** A seeded random: the same place every time it is opened. */
export function rng(seed) {
  let s = seed >>> 0 || 1;
  const f = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  f.range = (a, b) => a + (b - a) * f();
  f.pick = (list) => list[Math.floor(f() * list.length)];
  f.sign = () => (f() < 0.5 ? -1 : 1);
  return f;
}

const hash2 = (x, y) => {
  let h = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
/** Smooth noise, 0 to 1. */
export function noise(x, y) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const u = (x - xi) * (x - xi) * (3 - 2 * (x - xi));
  const v = (y - yi) * (y - yi) * (3 - 2 * (y - yi));
  return mix(mix(hash2(xi, yi), hash2(xi + 1, yi), u), mix(hash2(xi, yi + 1), hash2(xi + 1, yi + 1), u), v);
}
export const fbm = (x, y, n = 4) => {
  let a = 0.5;
  let s = 0;
  let t = 0;
  for (let i = 0; i < n; i++) {
    s += a * noise(x, y);
    t += a;
    a *= 0.5;
    x = x * 2.03 + 17.1;
    y = y * 2.03 + 9.7;
  }
  return s / t;
};
/** Noise folded into ridges, for mountains. */
export const ridge = (x, y, n = 4) => {
  let a = 0.5;
  let s = 0;
  let t = 0;
  for (let i = 0; i < n; i++) {
    const v = 1 - Math.abs(noise(x, y) * 2 - 1);
    s += a * v * v;
    t += a;
    a *= 0.5;
    x = x * 2.05 + 5.3;
    y = y * 2.05 + 1.9;
  }
  return s / t;
};

// ── 4×4 matrices, column by column ─────────────────────────────────────────────────────────────────────────────

export const mat4 = {
  id: () => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
  mul(a, b, out = new Float32Array(16)) {
    const r = out === a || out === b ? new Float32Array(16) : out;
    for (let c = 0; c < 4; c++)
      for (let i = 0; i < 4; i++) r[c * 4 + i] = a[i] * b[c * 4] + a[4 + i] * b[c * 4 + 1] + a[8 + i] * b[c * 4 + 2] + a[12 + i] * b[c * 4 + 3];
    if (r !== out) out.set(r);
    return out;
  },
  persp(fov, asp, n, f) {
    const t = 1 / Math.tan(fov / 2);
    return new Float32Array([t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, (2 * f * n) / (n - f), 0]);
  },
  ortho: (r, t, n, f) => new Float32Array([1 / r, 0, 0, 0, 0, 1 / t, 0, 0, 0, 0, -2 / (f - n), 0, 0, 0, -(f + n) / (f - n), 1]),
  look(eye, dir, up = [0, 1, 0]) {
    const z = norm([-dir[0], -dir[1], -dir[2]]);
    const x = norm(cross(up, z));
    const y = cross(z, x);
    return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1]);
  },
  invert(m) {
    const o = new Float32Array(16);
    const [a, b, c, d, e, f, g, h, i, j, k, l, n, p, q, r] = m;
    const A = a * f - b * e;
    const B = a * g - c * e;
    const C = a * h - d * e;
    const D = b * g - c * f;
    const E = b * h - d * f;
    const F = c * h - d * g;
    const G = i * p - j * n;
    const H = i * q - k * n;
    const I = i * r - l * n;
    const J = j * q - k * p;
    const K = j * r - l * p;
    const L = k * r - l * q;
    const t = 1 / (A * L - B * K + C * J + D * I - E * H + F * G);
    o[0] = (f * L - g * K + h * J) * t;
    o[1] = (c * K - b * L - d * J) * t;
    o[2] = (p * F - q * E + r * D) * t;
    o[3] = (k * E - j * F - l * D) * t;
    o[4] = (g * I - e * L - h * H) * t;
    o[5] = (a * L - c * I + d * H) * t;
    o[6] = (q * C - n * F - r * B) * t;
    o[7] = (i * F - k * C + l * B) * t;
    o[8] = (e * K - f * I + h * G) * t;
    o[9] = (b * I - a * K - d * G) * t;
    o[10] = (n * E - p * C + r * A) * t;
    o[11] = (j * C - i * E - l * A) * t;
    o[12] = (f * H - e * J - g * G) * t;
    o[13] = (a * J - b * H + c * G) * t;
    o[14] = (p * B - n * D - q * A) * t;
    o[15] = (i * D - j * B + k * A) * t;
    return o;
  },
};
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const norm = (a) => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];

// ── the builder ────────────────────────────────────────────────────────────────────────────────────────────────

const STRIDE = 24;

export class Geo {
  constructor({ ground = null, seed = 7 } = {}) {
    this.cap = 4096;
    this.buf = new ArrayBuffer(this.cap * STRIDE);
    this.f = new Float32Array(this.buf);
    this.b = new Uint8Array(this.buf);
    this.i8 = new Int8Array(this.buf);
    this.n = 0;
    this.idx = [];
    this.m = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
    this.stack = [];
    this.c = [1, 1, 1];
    this.gl = 0;
    this.mt = 0;
    this.sw = 0;
    this.ph = 0;
    this.sh = 1;
    this.jit = 0.04;
    this.ground = ground; // the height of the ground, so the foot of everything is shaded where it stands
    this.r = rng(seed);
    this.paint = null; // (x, y, z, colour) => colour, in the shape's own space
    this.bend = null; // (x, y, z) => [x, y, z], in the shape's own space
  }

  grow() {
    this.cap *= 2;
    const b = new ArrayBuffer(this.cap * STRIDE);
    new Uint8Array(b).set(this.b);
    this.buf = b;
    this.f = new Float32Array(b);
    this.b = new Uint8Array(b);
    this.i8 = new Int8Array(b);
  }

  // where things stand
  push() {
    this.stack.push(this.m.slice());
    return this;
  }
  pop() {
    this.m = this.stack.pop();
    return this;
  }
  by(t) {
    const a = this.m;
    const r = new Array(16);
    for (let c = 0; c < 4; c++) for (let i = 0; i < 4; i++) r[c * 4 + i] = a[i] * t[c * 4] + a[4 + i] * t[c * 4 + 1] + a[8 + i] * t[c * 4 + 2] + a[12 + i] * t[c * 4 + 3];
    this.m = r;
    return this;
  }
  at(x, y = 0, z = 0) {
    return this.by([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]);
  }
  ry(a) {
    const c = Math.cos(a);
    const s = Math.sin(a);
    return this.by([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]);
  }
  rx(a) {
    const c = Math.cos(a);
    const s = Math.sin(a);
    return this.by([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]);
  }
  rz(a) {
    const c = Math.cos(a);
    const s = Math.sin(a);
    return this.by([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  }
  sc(x, y = x, z = x) {
    return this.by([x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1]);
  }
  /** Draw `fn` at a place, then come back: put([x, y, z], turn, size, fn). */
  put(p, turn, size, fn) {
    this.push().at(p[0], p[1], p[2]);
    if (turn) this.ry(turn);
    if (size !== 1) Array.isArray(size) ? this.sc(...size) : this.sc(size);
    const keep = [this.c, this.gl, this.mt, this.sw, this.ph, this.sh, this.paint, this.bend, this.jit];
    fn(this);
    [this.c, this.gl, this.mt, this.sw, this.ph, this.sh, this.paint, this.bend, this.jit] = keep;
    return this.pop();
  }
  /** Draw `fn` standing on the ground at x, z. */
  stand(x, z, turn, size, fn, sink = 0) {
    return this.put([x, (this.ground ? this.ground(x, z) : 0) - sink, z], turn, size, fn);
  }

  // what they look like
  col(c, gloss = 0) {
    this.c = hex(c);
    this.gl = gloss;
    return this;
  }
  mat(m, sway = 0, phase = null) {
    this.mt = m;
    this.sw = sway;
    if (phase !== null) this.ph = phase;
    return this;
  }
  shade(s) {
    this.sh = s;
    return this;
  }
  rough(j) {
    this.jit = j;
    return this;
  }

  vert(x, y, z, nx, ny, nz, c = this.c, sway = this.sw, shade = this.sh) {
    if (this.n >= this.cap) this.grow();
    if (this.bend) [x, y, z] = this.bend(x, y, z);
    if (this.paint) c = this.paint(x, y, z, c);
    const m = this.m;
    const X = m[0] * x + m[4] * y + m[8] * z + m[12];
    const Y = m[1] * x + m[5] * y + m[9] * z + m[13];
    const Z = m[2] * x + m[6] * y + m[10] * z + m[14];
    // normals under uneven scaling: near enough for these shapes
    let NX = m[0] * nx + m[4] * ny + m[8] * nz;
    let NY = m[1] * nx + m[5] * ny + m[9] * nz;
    let NZ = m[2] * nx + m[6] * ny + m[10] * nz;
    const l = Math.hypot(NX, NY, NZ) || 1;
    if (this.ground) shade *= 0.58 + 0.42 * smooth(-0.05, 0.75, Y - this.ground(X, Z));
    const i = this.n++;
    const o = i * 6;
    this.f[o] = X;
    this.f[o + 1] = Y;
    this.f[o + 2] = Z;
    const k = i * STRIDE;
    this.i8[k + 12] = (NX / l) * 127;
    this.i8[k + 13] = (NY / l) * 127;
    this.i8[k + 14] = (NZ / l) * 127;
    this.b[k + 16] = clamp(c[0]) * 255;
    this.b[k + 17] = clamp(c[1]) * 255;
    this.b[k + 18] = clamp(c[2]) * 255;
    this.b[k + 19] = clamp(this.gl) * 255;
    this.b[k + 20] = clamp(sway) * 255;
    this.b[k + 21] = (((this.ph % 1) + 1) % 1) * 255;
    this.b[k + 22] = this.mt;
    this.b[k + 23] = clamp(shade) * 255;
    return i;
  }
  face(a, b, c) {
    this.idx.push(a, b, c);
  }
  tint(j = this.jit) {
    if (!j) return this.c;
    const k = 1 + (this.r() - 0.5) * 2 * j;
    return [this.c[0] * k, this.c[1] * k, this.c[2] * k];
  }

  tri(a, b, c, sways = null, shades = null) {
    const n = norm(cross(sub(b, a), sub(c, a)));
    const t = this.tint();
    const v = [a, b, c].map((p, i) => this.vert(p[0], p[1], p[2], n[0], n[1], n[2], t, sways ? sways[i] : this.sw, shades ? shades[i] : this.sh));
    this.face(v[0], v[1], v[2]);
    return this;
  }
  quad(a, b, c, d, sways = null, shades = null) {
    const n = norm(cross(sub(c, a), sub(d, b)));
    const t = this.tint();
    const v = [a, b, c, d].map((p, i) => this.vert(p[0], p[1], p[2], n[0], n[1], n[2], t, sways ? sways[i] : this.sw, shades ? shades[i] : this.sh));
    this.face(v[0], v[1], v[2]);
    this.face(v[0], v[2], v[3]);
    return this;
  }

  /** A box standing on its base, centred on x and z. `taper` draws the top in; `soft` lets its corners wander. */
  box(w, h, d, { taper = 1, soft = 0, lift = 0 } = {}) {
    const r = () => (soft ? (this.r() - 0.5) * soft : 0);
    const p = [];
    for (const [y, k] of [
      [lift, 1],
      [lift + h, taper],
    ])
      for (const [sx, sz] of [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ])
        p.push([(sx * w * k) / 2 + r(), y + (y > lift ? r() : 0), (sz * d * k) / 2 + r()]);
    const q = (a, b, c, e) => this.quad(p[a], p[b], p[c], p[e]);
    q(1, 0, 4, 5);
    q(2, 1, 5, 6);
    q(3, 2, 6, 7);
    q(0, 3, 7, 4);
    q(4, 7, 6, 5);
    q(0, 1, 2, 3);
    return this;
  }

  /** A shape turned on a wheel: [[radius, height], …] from the foot up. */
  lathe(pts, n = 12, { flat = false, wob = 0, arc = TAU, from = 0 } = {}) {
    const seam = this.r() * 9;
    const at = (i, j) => {
      const a = from + (j / n) * arc;
      const k = wob ? 1 + (noise(Math.cos(a) * 1.3 + seam + pts[i][1], Math.sin(a) * 1.3 + i * 0.7) - 0.5) * 2 * wob : 1;
      return [Math.cos(a) * pts[i][0] * k, pts[i][1], Math.sin(a) * pts[i][0] * k];
    };
    if (flat) {
      for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < n; j++) this.quad(at(i, j + 1), at(i, j), at(i + 1, j), at(i + 1, j + 1));
      return this;
    }
    const first = this.n;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[Math.max(0, i - 1)];
      const b = pts[Math.min(pts.length - 1, i + 1)];
      const ny = a[0] - b[0];
      const nr = b[1] - a[1];
      const t = this.tint(this.jit * 0.5);
      for (let j = 0; j <= n; j++) {
        const g = from + (j / n) * arc;
        const p = at(i, j % (arc >= TAU ? n : n + 1));
        this.vert(p[0], p[1], p[2], Math.cos(g) * nr, ny, Math.sin(g) * nr, t);
      }
    }
    for (let i = 0; i < pts.length - 1; i++)
      for (let j = 0; j < n; j++) {
        const a = first + i * (n + 1) + j;
        this.face(a, a + n + 1, a + 1);
        this.face(a + 1, a + n + 1, a + n + 2);
      }
    return this;
  }
  cyl(r0, r1, h, n = 10, opt = {}) {
    return this.lathe([[r0, 0], [r1, h], [0, h]], n, { flat: false, ...opt });
  }

  /** A ball: `bump(x, y, z)` pushes its skin in and out; sx, sy, sz stretch it. */
  ball(r, { n = 10, sx = 1, sy = 1, sz = 1, bump = null, flat = false } = {}) {
    const rows = Math.max(4, Math.round(n * 0.6));
    const P = [];
    for (let i = 0; i <= rows; i++) {
      const v = (i / rows) * Math.PI;
      for (let j = 0; j <= n; j++) {
        const u = ((j % n) / n) * TAU;
        const d = [Math.sin(v) * Math.cos(u), Math.cos(v), Math.sin(v) * Math.sin(u)];
        const k = r * (bump ? 1 + bump(d[0], d[1], d[2]) : 1);
        P.push([d[0] * k * sx, d[1] * k * sy, d[2] * k * sz, d]);
      }
    }
    const w = n + 1;
    if (flat) {
      for (let i = 0; i < rows; i++)
        for (let j = 0; j < n; j++) {
          const a = P[i * w + j];
          const b = P[i * w + j + 1];
          const c = P[(i + 1) * w + j + 1];
          const e = P[(i + 1) * w + j];
          if (i === 0) this.tri(a, c, e);
          else if (i === rows - 1) this.tri(a, b, c);
          else this.quad(a, b, c, e);
        }
      return this;
    }
    const first = this.n;
    for (const p of P) this.vert(p[0], p[1], p[2], p[3][0] / sx, p[3][1] / sy, p[3][2] / sz, this.tint(this.jit * 0.6));
    for (let i = 0; i < rows; i++)
      for (let j = 0; j < n; j++) {
        const a = first + i * w + j;
        this.face(a, a + 1, a + w);
        this.face(a + 1, a + w + 1, a + w);
      }
    return this;
  }

  /** A tube along points; `r` is one radius, a list, or a function of 0..1; `flat` squashes it ([across, up]). */
  tube(pts, r, n = 7, { cap = true, squash = null, sways = null } = {}) {
    const R = (i) => {
      const t = i / (pts.length - 1);
      return typeof r === 'function' ? r(t) : Array.isArray(r) ? r[i] : r;
    };
    const first = this.n;
    let up = null;
    const t = this.tint(this.jit);
    for (let i = 0; i < pts.length; i++) {
      const d = norm(sub(pts[Math.min(pts.length - 1, i + 1)], pts[Math.max(0, i - 1)]));
      if (!up) up = Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
      const x = norm(cross(up, d));
      up = cross(d, x);
      const [a, b] = squash || [1, 1];
      for (let j = 0; j <= n; j++) {
        const g = (j / n) * TAU;
        const c = Math.cos(g);
        const s = Math.sin(g);
        const nx = [x[0] * c + up[0] * s, x[1] * c + up[1] * s, x[2] * c + up[2] * s];
        const q = R(i);
        this.vert(pts[i][0] + (x[0] * c * a + up[0] * s * b) * q, pts[i][1] + (x[1] * c * a + up[1] * s * b) * q, pts[i][2] + (x[2] * c * a + up[2] * s * b) * q, nx[0], nx[1], nx[2], t, sways ? sways[i] : this.sw);
      }
    }
    for (let i = 0; i < pts.length - 1; i++)
      for (let j = 0; j < n; j++) {
        const a = first + i * (n + 1) + j;
        this.face(a, a + 1, a + n + 1);
        this.face(a + 1, a + n + 2, a + n + 1);
      }
    if (cap)
      for (const i of [0, pts.length - 1]) {
        const d = norm(sub(pts[i], pts[i ? i - 1 : 1]));
        const c = this.vert(pts[i][0], pts[i][1], pts[i][2], d[0], d[1], d[2], t, sways ? sways[i] : this.sw);
        for (let j = 0; j < n; j++) this.face(c, first + i * (n + 1) + j, first + i * (n + 1) + j + 1);
      }
    return this;
  }

  /** A sheet between rows of points, smooth across it: cloth, sails, water, banks. */
  sheet(rows, { sway = null, colour = null, shade = null } = {}) {
    const first = this.n;
    const H = rows.length;
    const W = rows[0].length;
    for (let i = 0; i < H; i++)
      for (let j = 0; j < W; j++) {
        const p = rows[i][j];
        const a = sub(rows[i][Math.min(W - 1, j + 1)], rows[i][Math.max(0, j - 1)]);
        const b = sub(rows[Math.min(H - 1, i + 1)][j], rows[Math.max(0, i - 1)][j]);
        const n = norm(cross(b, a));
        this.vert(p[0], p[1], p[2], n[0], n[1], n[2], colour ? hex(colour(i / (H - 1), j / (W - 1), p)) : this.tint(this.jit * 0.5), sway ? sway(i / (H - 1), j / (W - 1), p) : this.sw, shade ? shade(i / (H - 1), j / (W - 1), p) : this.sh);
      }
    for (let i = 0; i < H - 1; i++)
      for (let j = 0; j < W - 1; j++) {
        const a = first + i * W + j;
        this.face(a, a + W, a + 1);
        this.face(a + 1, a + W, a + W + 1);
      }
    return this;
  }

  /**
   * The ground all around the viewer: rings that widen with distance, so what is near is fine and what is far is
   * cheap. `h(x, z)` is its height, `c(x, z, y, slope)` its colour, `s` its shade.
   */
  land({ h, c, s = null, far = 420, rings = 78, turn = 132, near = 0, power = 2.7 }) {
    const keep = this.ground;
    this.ground = null;
    const first = this.n;
    const e = 0.18;
    for (let i = 0; i <= rings; i++) {
      const r = near + (far - near) * Math.pow(i / rings, power);
      for (let j = 0; j <= turn; j++) {
        const a = ((j % turn) / turn) * TAU;
        const x = Math.sin(a) * r;
        const z = -Math.cos(a) * r;
        const y = h(x, z);
        const d = e + r * 0.012;
        const nx = (h(x - d, z) - h(x + d, z)) / (2 * d);
        const nz = (h(x, z - d) - h(x, z + d)) / (2 * d);
        const slope = Math.hypot(nx, nz);
        this.vert(x, y, z, nx, 1, nz, hex(c(x, z, y, slope)), 0, s ? s(x, z, y) : 1);
      }
    }
    for (let i = 0; i < rings; i++)
      for (let j = 0; j < turn; j++) {
        const a = first + i * (turn + 1) + j;
        this.face(a, a + turn + 1, a + 1);
        this.face(a + 1, a + turn + 1, a + turn + 2);
      }
    this.ground = keep;
    return this;
  }

  data() {
    return { verts: new Uint8Array(this.buf, 0, this.n * STRIDE), index: new Uint32Array(this.idx), count: this.idx.length };
  }
}
