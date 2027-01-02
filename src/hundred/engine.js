// The look-around viewer: stands the reader in the middle of a small painted world and draws it all around them.
// Plain WebGL 2 and nothing else, so opening a place costs a few kilobytes. A scene says what is there (see scenes/);
// this file only draws it, moves it, and turns the view under a finger.
import { Geo, TAU, clamp, dirOf, hex, mat4, norm, rng } from './geo.js';
import * as S from './shaders.js';

const LINEAR = (c) => hex(c).map((v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));

// The hour and the weather. Colours by name; the sun and moon by compass turn and height.
export const DAY = {
  zen: '#3f7cc4', hor: '#f0dfba', anti: '#c6d6e2', gnd: '#8d7a58', skyPow: 0.55,
  az: 40, el: 42, sun: '#ffe3b4', sunI: 2.3, tint: '#ffe2ad', glow: 1, disc: 0.022, realAz: null, realEl: null,
  ambS: '#a9c3e0', ambI: 0.95, ambG: '#9a7c52', ambGI: 0.6,
  fog: 0.0042, fogPow: 1.25, haze: 0.5,
  stars: 0, milk: 0.6,
  moon: 0, moonAz: 0, moonEl: 30, moonPhase: 0.999, moonCol: '#f4ecd6', moonI: 1, moonSplit: 0,
  cover: 0.42, soft: 0.28, cLit: '#ffffff', cShade: '#a3b0c0', cScale: 1, cSpeed: 0.0016, cLow: 0.16,
  holeAz: 0, holeEl: 90, hole: -2,
  ecl: 0, wind: 0.55, windAz: 90, expo: 0.8, sat: 0.98, vig: 0.34, wet: 0, grain: 1, wave: 1,
};
const COLOURS = new Set(['zen', 'hor', 'anti', 'gnd', 'sun', 'tint', 'ambS', 'ambG', 'moonCol', 'cLit', 'cShade']);

const cook = (e) => Object.fromEntries(Object.entries(e).map(([k, v]) => [k, COLOURS.has(k) ? LINEAR(v) : v]));
const between = (a, b, k) => {
  const o = {};
  for (const n in a) {
    const x = a[n];
    const y = b[n];
    o[n] = Array.isArray(x) ? x.map((v, i) => v + (y[i] - v) * k) : typeof x === 'number' && typeof y === 'number' ? x + (y - x) * k : x ?? y;
  }
  return o;
};

/** What a scene file writes to. */
export class Place {
  constructor(seed) {
    this.r = rng(seed);
    this.seed = seed;
    this.env = { ...DAY };
    this.hours = null;
    this.parts = [];
    this.waters = [];
    this.veils = [];
    this.bits = [];
    this.lamps = [];
    this.glows = [];
    this.marks = [];
    this.h = () => 0;
    this.eye = [0, 1.6, 0];
    this.view = { yaw: 0, pitch: -3 };
    this.reach = 26;
    this.centre = [0, 0, 0];
    this.sound = [];
    this.ticks = [];
    this.live = false; // moving things cast moving shadows
    this.from = 0; // the moment the place opens at
    this.still = null; // the moment of its still picture (tools/hundred-stills.mjs); a few seconds in unless it says
    this.n = 0;
  }
  /** The hour: sky(part of DAY). */
  sky(e) {
    Object.assign(this.env, e);
    return this;
  }
  /** An hour that changes: [[seconds, part of DAY], …], looping after `total` seconds. */
  day(total, list) {
    let last = { ...this.env };
    this.hours = { total, list: list.map(([t, e]) => [t, cook((last = { ...last, ...e }))]) };
    Object.assign(this.env, list[0][1]);
    return this;
  }
  /** The ground's height; everything stood on it with g.stand() follows it. */
  ground(h) {
    this.h = h;
    return this;
  }
  /** Solid things that do not travel (they may sway). */
  add(fn, opt = {}) {
    const g = new Geo({ ground: opt.ground === false ? null : this.h, seed: this.seed + ++this.n * 101 });
    fn(g, this.r);
    this.parts.push({ data: g.data(), ...opt });
    return this;
  }
  /** Something that moves: `move(t, m)` sets its place each frame: m.at(x, y, z).ry(a).sc(k). */
  mover(fn, move, opt = {}) {
    return this.add(fn, { ground: false, ...opt, move });
  }
  water(fn, opt = {}) {
    const g = new Geo({ seed: this.seed + ++this.n * 101 });
    g.rough(0);
    fn(g, this.r);
    this.waters.push({ data: g.data(), flow: [0, 0], rip: 0.5, ripS: 1, foam: 1, bank: '#1d2a1c', bankA: 0.5, wave: 0, clear: 0, ...opt });
    return this;
  }
  /** Soft light in the air. Vertex shade is its strength; gloss 0 adds light, 1 covers. */
  veil(fn, opt = {}) {
    const g = new Geo({ seed: this.seed + ++this.n * 101 });
    g.rough(0);
    fn(g, this.r);
    this.veils.push({ data: g.data(), tint: [1, 1, 1], alpha: 1, ...opt });
    return this;
  }
  /** Drifting things: rain, dust, embers, leaves. */
  drift(opt) {
    this.bits.push({ mode: 0, n: 200, box: [20, 10, 20], pos: null, vel: [0, 0, 0], size: 0.02, col: '#ffffff', col2: null, a: 0.5, add: false, lit: 0, shape: 0, spin: 0, long: 0, life: 4, spread: 0, wob: 0.2, bright: 1, ...opt });
    return this;
  }
  /** A lamp or a fire: lights what is near, and glows. */
  lamp(at, { col = '#ffb45e', i = 6, r = 9, glow = 0.5, glowI = 1, flick = 0.25, move = null } = {}) {
    this.lamps.push({ at, col: LINEAR(col), i, r, flick, move });
    if (glow) this.glows.push({ at, col: LINEAR(col), r: glow, i: glowI, flick, move });
    return this;
  }
  glow(at, { col = '#ffe0a0', r = 0.5, i = 1, flick = 0.1, move = null } = {}) {
    this.glows.push({ at, col: LINEAR(col), r, i, flick, move });
    return this;
  }
  /** A few words that hang in the scene, in the hadith's own terms. `at` may be a function of time (null: not now). */
  mark(text, at) {
    this.marks.push({ text, at });
    return this;
  }
  look(yaw, pitch = -3) {
    this.view = { yaw, pitch };
    return this;
  }
  stand(x, y, z) {
    this.eye = [x, y, z];
    return this;
  }
  tick(fn) {
    this.ticks.push(fn);
    return this;
  }
  hear(...names) {
    this.sound = names;
    return this;
  }
}

class Mover {
  constructor() {
    this.m = mat4.id();
    this.tint = [1, 1, 1, 1];
    this.show = true;
  }
  reset() {
    this.m.set([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
    this.tint = [1, 1, 1, 1];
    this.show = true;
    return this;
  }
  by(t) {
    mat4.mul(t, this.m, this.m);
    return this;
  }
  at(x, y, z) {
    return this.by([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]);
  }
  rx(a) {
    return this.by([1, 0, 0, 0, 0, Math.cos(a), Math.sin(a), 0, 0, -Math.sin(a), Math.cos(a), 0, 0, 0, 0, 1]);
  }
  ry(a) {
    return this.by([Math.cos(a), 0, -Math.sin(a), 0, 0, 1, 0, 0, Math.sin(a), 0, Math.cos(a), 0, 0, 0, 0, 1]);
  }
  rz(a) {
    return this.by([Math.cos(a), Math.sin(a), 0, 0, -Math.sin(a), Math.cos(a), 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  }
  sc(x, y = x, z = x) {
    return this.by([x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1]);
  }
  colour(r, g, b, a = 1) {
    this.tint = [r, g, b, a];
    return this;
  }
  hide(yes = true) {
    this.show = !yes;
    return this;
  }
}

// One small tile of noise does for brushwork, clouds, ripples and smoke. R: brush, G: grain, B: cloud.
function noiseTile() {
  const N = 256;
  const r = rng(11);
  const field = (cells) => {
    const g = Array.from({ length: cells * cells }, () => r());
    return (x, y) => {
      const u = (x / N) * cells;
      const v = (y / N) * cells;
      const i = Math.floor(u);
      const j = Math.floor(v);
      const a = u - i;
      const b = v - j;
      const s = a * a * (3 - 2 * a);
      const t = b * b * (3 - 2 * b);
      const q = (p, o) => g[(o % cells) * cells + (p % cells)];
      return (q(i, j) * (1 - s) + q(i + 1, j) * s) * (1 - t) + (q(i, j + 1) * (1 - s) + q(i + 1, j + 1) * s) * t;
    };
  };
  const mk = (list) => {
    const f = list.map(([c, w]) => [field(c), w]);
    const o = new Float32Array(N * N);
    let lo = 9;
    let hi = -9;
    for (let y = 0; y < N; y++)
      for (let x = 0; x < N; x++) {
        let v = 0;
        for (const [q, w] of f) v += q(x, y) * w;
        o[y * N + x] = v;
        lo = Math.min(lo, v);
        hi = Math.max(hi, v);
      }
    return o.map((v) => (v - lo) / (hi - lo));
  };
  const R = mk([[16, 1], [32, 0.7], [64, 0.45], [128, 0.25]]);
  const G = mk([[64, 1], [128, 0.8], [256, 0.4]]);
  const B = mk([[4, 1], [8, 0.55], [16, 0.3], [32, 0.16], [64, 0.08]]);
  const px = new Uint8Array(N * N * 4);
  for (let i = 0; i < N * N; i++) {
    px[i * 4] = R[i] * 255;
    px[i * 4 + 1] = G[i] * 255;
    px[i * 4 + 2] = B[i] * 255;
    px[i * 4 + 3] = 255;
  }
  return { N, px };
}

const SHADOW = 2048;

export const can3d = () => {
  try {
    return !!document.createElement('canvas').getContext('webgl2');
  } catch {
    return false;
  }
};

/**
 * A viewer on a canvas. `calm` holds everything still (reduced motion). `onMarks(list)` is called each frame with
 * where each mark falls on the screen (0 to 1 from the top left). Null when the browser has no WebGL 2.
 */
export function createViewer(canvas, { calm = false, dpr = null, onMarks = null, keep = false } = {}) {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: keep });
  if (!gl) return null;
  const progs = [];
  const program = (vs, fs) => {
    const p = gl.createProgram();
    for (const [t, s] of [
      [gl.VERTEX_SHADER, vs],
      [gl.FRAGMENT_SHADER, fs],
    ]) {
      const h = gl.createShader(t);
      gl.shaderSource(h, s);
      gl.compileShader(h);
      gl.attachShader(p, h);
      p.parts = [...(p.parts || []), h];
    }
    gl.linkProgram(p);
    const u = {};
    const o = { p, u, set: {} };
    o.ready = () => {
      if (o.done) return o;
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error((p.parts.map((h) => gl.getShaderInfoLog(h)).join('\n') || gl.getProgramInfoLog(p) || 'shader').slice(0, 900));
      const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < n; i++) {
        const a = gl.getActiveUniform(p, i);
        u[a.name.replace(/\[0\]$/, '')] = gl.getUniformLocation(p, a.name);
      }
      o.done = true;
      return o;
    };
    progs.push(o);
    return o;
  };
  const P = {
    mesh: program(S.MESH_VS, S.MESH_FS),
    depth: program(S.DEPTH_VS, S.DEPTH_FS),
    veil: program(S.MESH_VS, S.VEIL_FS),
    sky: program(S.SKY_VS, S.SKY_FS),
    water: program(S.WATER_VS, S.WATER_FS),
    bits: program(S.BITS_VS, S.BITS_FS),
    glow: program(S.GLOW_VS, S.GLOW_FS),
  };

  const tile = noiseTile();
  const noiseTex = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, noiseTex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, tile.N, tile.N, 0, gl.RGBA, gl.UNSIGNED_BYTE, tile.px);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);

  const shTex = gl.createTexture();
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, shTex);
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SHADOW, SHADOW);
  for (const [k, v] of [
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE],
    [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL],
  ])
    gl.texParameteri(gl.TEXTURE_2D, k, v);
  const shFb = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, shFb);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, shTex, 0);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  const bare = gl.createVertexArray();

  let place = null;
  let env = null;
  let owned = [];
  let yaw = 0;
  let pitch = 0;
  let vy = 0;
  let vp = 0;
  let held = false;
  let touched = false;
  let age = 0; // how long this place has been on show
  let shift = [0, 0]; // where the middle of the view sits, so a card over the picture never hides what it is about
  let shiftTo = [0, 0];
  let time = 0;
  let last = 0;
  let raf = 0;
  let ratio = dpr ?? Math.min(window.devicePixelRatio || 1, 2);
  let slow = 0;
  let heavy = 0;
  let cost = 0; // how long one picture takes such a device, in ms
  let resting = calm; // with reduced motion nothing moves by itself, so nothing needs drawing again
  let lastSun = '';
  let lost = false;
  const mover = new Mover();
  const I = mat4.id();
  let VP = I;
  let LVP = I;
  let W = 1;
  let Hh = 1;
  let axes = { right: [1, 0, 0], up: [0, 1, 0] };

  const upload = (d) => {
    const vao = gl.createVertexArray();
    const vb = gl.createBuffer();
    const ib = gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, vb);
    gl.bufferData(gl.ARRAY_BUFFER, d.verts, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, d.index, gl.STATIC_DRAW);
    [
      [3, gl.FLOAT, false, 0],
      [3, gl.BYTE, true, 12],
      [4, gl.UNSIGNED_BYTE, true, 16],
      [4, gl.UNSIGNED_BYTE, true, 20],
    ].forEach(([n, t, nz, o], i) => {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, n, t, nz, 24, o);
    });
    gl.bindVertexArray(null);
    owned.push(() => {
      gl.deleteVertexArray(vao);
      gl.deleteBuffer(vb);
      gl.deleteBuffer(ib);
    });
    return { vao, count: d.count };
  };

  const common = (u) => {
    const e = env;
    gl.uniform3fv(u.uEye, place.eye);
    gl.uniform3fv(u.uZen, e.zen);
    gl.uniform3fv(u.uHor, e.hor);
    gl.uniform3fv(u.uAnti, e.anti);
    gl.uniform3fv(u.uGndC, e.gnd);
    gl.uniform3fv(u.uSunDir, e.dir);
    gl.uniform3fv(u.uSunTint, e.tint);
    gl.uniform3fv(u.uSunC, e.sunC);
    gl.uniform3fv(u.uAmbS, e.aS);
    gl.uniform3fv(u.uAmbG, e.aG);
    gl.uniform1f(u.uSkyPow, e.skyPow);
    gl.uniform1f(u.uSunGlow, e.glow);
    gl.uniform1f(u.uFog, e.fog);
    gl.uniform1f(u.uFogPow, e.fogPow);
    gl.uniform1f(u.uHaze, e.haze);
    gl.uniform1f(u.uExpo, e.expo);
    gl.uniform1f(u.uSat, e.sat);
    gl.uniform1f(u.uVig, e.vig);
    gl.uniform1f(u.uT, time);
    gl.uniform2f(u.uRes, W, Hh);
    gl.uniform1i(u.uNoise, 0);
  };
  const lit = (u) => {
    const near = place.lamps.slice(0, 6);
    const a = new Float32Array(24);
    const c = new Float32Array(18);
    near.forEach((l, i) => {
      const p = l.move ? l.move(time) : l.at;
      const f = 1 - l.flick * (0.5 + 0.5 * Math.sin(time * 8.3 + i * 2.1) * Math.sin(time * 5.1 + i * 5));
      a.set([p[0], p[1], p[2], l.r], i * 4);
      c.set(l.col.map((v) => v * l.i * f * (l.k ?? 1)), i * 3);
    });
    if (u.uPL) gl.uniform4fv(u.uPL, a);
    if (u.uPC) gl.uniform3fv(u.uPC, c);
    if (u.uPN) gl.uniform1i(u.uPN, near.length);
  };
  const shaded = (u) => {
    gl.uniform1i(u.uShadow, 1);
    gl.uniformMatrix4fv(u.uLVP, false, LVP);
    gl.uniform1f(u.uShOn, env.sunI > 0.01 ? 1 : 0);
  };
  const windy = (u) => {
    const a = (env.windAz * Math.PI) / 180;
    gl.uniform1f(u.uWind, calm ? 0.25 : env.wind);
    gl.uniform2f(u.uWD, Math.sin(a), -Math.cos(a));
  };

  const hour = () => {
    let e;
    if (place.hours) {
      const { total, list } = place.hours;
      const t = time % total;
      let i = 0;
      while (i < list.length - 1 && list[i + 1][0] <= t) i++;
      const a = list[i];
      const b = list[i + 1] || [total, list[0][1]];
      const k = clamp((t - a[0]) / (b[0] - a[0]));
      e = between(a[1], b[1], k * k * (3 - 2 * k));
    } else e = place.cooked;
    env = { ...e };
    if (place.over) Object.assign(env, cook(place.over));
    env.dir = dirOf(env.az, env.el);
    env.real = dirOf(env.realAz ?? env.az, env.realEl ?? env.el);
    env.sunC = env.sun.map((v) => v * env.sunI);
    env.aS = env.ambS.map((v) => v * env.ambI);
    env.aG = env.ambG.map((v) => v * env.ambGI);
  };

  const shadows = () => {
    const key = `${env.az.toFixed(1)}:${env.el.toFixed(1)}`;
    if ((!place.live || resting) && key === lastSun) return;
    lastSun = key;
    const R = place.reach;
    const c = place.centre;
    const d = env.dir;
    const from = [c[0] + d[0] * 90, c[1] + d[1] * 90, c[2] + d[2] * 90];
    const v = mat4.look(from, [-d[0], -d[1], -d[2]], Math.abs(d[1]) > 0.97 ? [1, 0, 0] : [0, 1, 0]);
    LVP = mat4.mul(mat4.ortho(R, R, 1, 220), v);
    gl.bindFramebuffer(gl.FRAMEBUFFER, shFb);
    gl.viewport(0, 0, SHADOW, SHADOW);
    // set here too: this runs before anything else in the first picture, and a place whose sun stands still keeps what is drawn now
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.depthMask(true);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.POLYGON_OFFSET_FILL);
    gl.polygonOffset(1.6, 3);
    const { p, u } = P.depth.ready();
    gl.useProgram(p);
    gl.uniformMatrix4fv(u.uVP, false, LVP);
    gl.uniform1f(u.uT, time);
    windy(u);
    for (const q of place.parts) {
      if (q.cast === false) continue;
      put(q, u);
      if (q.hidden) continue;
      gl.bindVertexArray(q.vao);
      gl.drawElements(gl.TRIANGLES, q.count, gl.UNSIGNED_INT, 0);
    }
    gl.disable(gl.POLYGON_OFFSET_FILL);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  };
  const put = (q, u) => {
    mover.reset();
    if (q.move) q.move(time, mover);
    q.hidden = !mover.show;
    gl.uniformMatrix4fv(u.uM, false, mover.m);
    if (u.uTint) gl.uniform4f(u.uTint, ...mover.tint);
    gl.uniform1f(u.uStep, q.step ?? 0.22);
    gl.uniform1f(u.uGait, q.gait ?? 4);
    gl.uniform1f(u.uFlap, q.flap ?? 0.4);
  };

  const size = () => {
    const w = canvas.clientWidth || canvas.width;
    const h = canvas.clientHeight || canvas.height;
    const a = Math.round(w * ratio);
    const b = Math.round(h * ratio);
    if (canvas.width !== a || canvas.height !== b) {
      canvas.width = a;
      canvas.height = b;
    }
    W = canvas.width;
    Hh = canvas.height;
  };

  const draw = () => {
    if (!place || lost) return;
    size();
    for (const f of place.ticks) f(time, place);
    hour();
    shadows();
    const asp = W / Hh;
    const fov = ((place.fov ?? (asp < 0.8 ? 76 : asp < 1.3 ? 66 : 58)) * Math.PI) / 180;
    const dir = dirOf(yaw, clamp(pitch, -84, 84));
    const sway = calm ? 0 : 1;
    const eye = [place.eye[0] + Math.sin(time * 0.31) * 0.015 * sway, place.eye[1] + Math.sin(time * 0.47) * 0.012 * sway, place.eye[2] + Math.cos(time * 0.27) * 0.015 * sway];
    const view = mat4.look(eye, dir, [0, 1, 0]);
    const lens = mat4.persp(fov, asp, 0.06, 900);
    lens[8] = -shift[0];
    lens[9] = -shift[1];
    VP = mat4.mul(lens, view);
    axes = { right: [view[0], view[4], view[8]], up: [view[1], view[5], view[9]] };

    gl.viewport(0, 0, W, Hh);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, noiseTex);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, shTex);
    gl.disable(gl.BLEND);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.depthMask(true);
    gl.clear(gl.DEPTH_BUFFER_BIT | gl.COLOR_BUFFER_BIT);

    // solid things
    let { p, u } = P.mesh.ready();
    gl.useProgram(p);
    common(u);
    lit(u);
    shaded(u);
    windy(u);
    gl.uniformMatrix4fv(u.uVP, false, VP);
    gl.uniform1f(u.uGrain, env.grain);
    gl.uniform1f(u.uWet, env.wet);
    const faint = [];
    for (const q of place.parts) {
      put(q, u);
      if (q.hidden) continue;
      if (mover.tint[3] < 0.999) {
        faint.push(q);
        continue;
      }
      gl.bindVertexArray(q.vao);
      gl.drawElements(gl.TRIANGLES, q.count, gl.UNSIGNED_INT, 0);
    }

    // the sky, only where nothing stands before it
    ({ p, u } = P.sky.ready());
    gl.useProgram(p);
    common(u);
    gl.uniformMatrix4fv(u.uIVP, false, mat4.invert(VP));
    const e = env;
    gl.uniform1f(u.uDisc, e.disc);
    gl.uniform1f(u.uStars, e.stars);
    gl.uniform1f(u.uMilk, e.milk);
    gl.uniform1f(u.uCover, e.cover);
    gl.uniform1f(u.uSoft, e.soft);
    gl.uniform1f(u.uCScale, e.cScale);
    gl.uniform1f(u.uCSpeed, calm ? 0 : e.cSpeed);
    gl.uniform1f(u.uCLow, e.cLow);
    gl.uniform3fv(u.uCLit, e.cLit);
    gl.uniform3fv(u.uCShade, e.cShade);
    gl.uniform3fv(u.uMoon, dirOf(e.moonAz, e.moonEl));
    gl.uniform4f(u.uMoonP, e.moon, e.moonPhase, e.moonSplit, e.moonI);
    gl.uniform3fv(u.uMoonC, e.moonCol);
    gl.uniform3fv(u.uSunReal, e.real);
    gl.uniform1f(u.uEcl, e.ecl);
    const hd = dirOf(e.holeAz, e.holeEl);
    gl.uniform4f(u.uHole, hd[0], hd[1], hd[2], e.hole);
    gl.bindVertexArray(bare);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    if (place.waters.length) {
      ({ p, u } = P.water.ready());
      gl.useProgram(p);
      common(u);
      lit(u);
      shaded(u);
      gl.uniformMatrix4fv(u.uVP, false, VP);
      for (const q of place.waters) {
        mover.reset();
        if (q.move) q.move(time, mover);
        if (!mover.show) continue;
        gl.uniformMatrix4fv(u.uM, false, mover.m);
        gl.uniform4f(u.uTint, ...mover.tint);
        gl.uniform2fv(u.uFlow, q.flow);
        gl.uniform1f(u.uRip, q.rip);
        gl.uniform1f(u.uRipS, q.ripS);
        gl.uniform1f(u.uFoam, q.foam);
        gl.uniform1f(u.uClear, q.clear);
        gl.uniform1f(u.uWave, q.wave * env.wave);
        gl.uniform3fv(u.uBank, q.bankL ?? (q.bankL = LINEAR(q.bank)));
        gl.uniform1f(u.uBankA, q.bankA);
        gl.bindVertexArray(q.vao);
        gl.drawElements(gl.TRIANGLES, q.count, gl.UNSIGNED_INT, 0);
      }
    }
    if (faint.length) {
      ({ p, u } = P.mesh);
      gl.useProgram(p);
      for (const q of faint) {
        put(q, u);
        gl.bindVertexArray(q.vao);
        gl.drawElements(gl.TRIANGLES, q.count, gl.UNSIGNED_INT, 0);
      }
    }

    gl.depthMask(false);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    if (place.veils.length) {
      ({ p, u } = P.veil.ready());
      gl.useProgram(p);
      common(u);
      windy(u);
      gl.uniformMatrix4fv(u.uVP, false, VP);
      for (const q of place.veils) {
        mover.reset();
        if (q.move) q.move(time, mover);
        if (!mover.show) continue;
        gl.uniformMatrix4fv(u.uM, false, mover.m);
        const m = mover.tint;
        gl.uniform4f(u.uTint, q.tint[0] * m[0], q.tint[1] * m[1], q.tint[2] * m[2], q.alpha * m[3]);
        gl.bindVertexArray(q.vao);
        gl.drawElements(gl.TRIANGLES, q.count, gl.UNSIGNED_INT, 0);
      }
    }
    if (place.bits.length) {
      ({ p, u } = P.bits.ready());
      gl.useProgram(p);
      common(u);
      lit(u);
      gl.uniformMatrix4fv(u.uVP, false, VP);
      gl.uniform3fv(u.uRight, axes.right);
      gl.uniform3fv(u.uUp, axes.up);
      gl.bindVertexArray(bare);
      for (const q of place.bits) {
        const a = q.fade ? q.fade(time) : 1;
        if (a <= 0.003) continue;
        gl.uniform3fv(u.uBox, q.box);
        gl.uniform3fv(u.uPos, q.move ? q.move(time) : (q.pos ?? [0, -999, 0]));
        gl.uniform3fv(u.uVel, q.vel);
        gl.uniform1f(u.uSize, q.size);
        gl.uniform1f(u.uSpin, q.spin);
        gl.uniform1f(u.uLong, q.long);
        gl.uniform1i(u.uMode, q.mode);
        gl.uniform1f(u.uLife, q.life);
        gl.uniform1f(u.uSpread, q.spread);
        gl.uniform1f(u.uWob, q.wob);
        const c = q.colL ?? (q.colL = LINEAR(q.col).map((v) => v * q.bright));
        const c2 = q.col2L ?? (q.col2L = q.col2 ? LINEAR(q.col2).map((v) => v * q.bright) : c);
        gl.uniform4f(u.uColr, c[0], c[1], c[2], q.a * a);
        gl.uniform3fv(u.uCol2, c2);
        gl.uniform1i(u.uShape, q.shape);
        gl.uniform1f(u.uAdd, q.add ? 1 : 0);
        gl.uniform1f(u.uLit, q.lit);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, q.n);
      }
    }
    const G = place.glows.slice(0, 24);
    if (G.length) {
      ({ p, u } = P.glow.ready());
      gl.useProgram(p);
      const a = new Float32Array(96);
      const c = new Float32Array(96);
      G.forEach((g, i) => {
        const at = g.move ? g.move(time) : g.at;
        a.set([at[0], at[1], at[2], g.r], i * 4);
        c.set([...g.col.map((v) => v * g.i * (g.k ?? 1)), calm ? 0 : g.flick], i * 4);
      });
      gl.uniformMatrix4fv(u.uVP, false, VP);
      gl.uniform3fv(u.uRight, axes.right);
      gl.uniform3fv(u.uUp, axes.up);
      gl.uniform4fv(u.uG, a);
      gl.uniform4fv(u.uGC, c);
      gl.uniform1f(u.uT, time);
      gl.uniform1f(u.uExpo, env.expo);
      gl.bindVertexArray(bare);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, G.length);
    }
    gl.depthMask(true);
    gl.bindVertexArray(null);

    if (onMarks)
      onMarks(
        place.marks.map((m) => {
          const q = typeof m.at === 'function' ? m.at(time) : m.at;
          if (!q) return { on: false }; // not in this part of the scene
          const x = VP[0] * q[0] + VP[4] * q[1] + VP[8] * q[2] + VP[12];
          const y = VP[1] * q[0] + VP[5] * q[1] + VP[9] * q[2] + VP[13];
          const w = VP[3] * q[0] + VP[7] * q[1] + VP[11] * q[2] + VP[15];
          return { text: m.text, on: w > 0.1, x: (x / w) * 0.5 + 0.5, y: 0.5 - (y / w) * 0.5 };
        }),
      );
  };

  const frame = (now) => {
    raf = requestAnimationFrame(frame);
    // a device far too slow for moving pictures is given still ones, drawn again now and then and while it is turned,
    // with time between them for everything else on the page
    const moving = held || Math.abs(vy) + Math.abs(vp) > 1 || Math.abs(shiftTo[0] - shift[0]) + Math.abs(shiftTo[1] - shift[1]) > 0.004;
    if (resting && now - last < (moving ? cost * 2 : 500 + cost * 3)) return;
    const gap = (now - last) / 1000 || 0;
    const dt = Math.min(resting ? 0.5 : 0.1, gap);
    last = now;
    if (!calm) time += dt;
    const ease = calm ? 1 : 1 - Math.exp(-dt * 7);
    shift = [shift[0] + (shiftTo[0] - shift[0]) * ease, shift[1] + (shiftTo[1] - shift[1]) * ease];
    if (!held) {
      yaw += vy * dt;
      pitch = clamp(pitch + vp * dt, -80, 80);
      const k = Math.exp(-dt * 3.2);
      vy *= k;
      vp *= k;
      // until a finger takes over, a slow look from side to side: there is more around, and the hadith's own thing stays in view
      if (!touched && !calm) yaw = place.view.yaw + 7 * Math.sin((age += dt) * 0.42);
    }
    draw();
    // a phone that cannot keep up gets fewer pixels first, never fewer things
    if (dpr || resting) return;
    slow = gap > 0.034 ? slow + 1 : Math.max(0, slow - 0.5);
    if (slow > 24 && ratio > 1) {
      ratio = Math.max(1, ratio * 0.8);
      slow = 0;
    }
    heavy = gap > 0.22 ? heavy + 1 : 0;
    if (heavy > 3) {
      resting = true;
      cost = Math.min(900, gap * 1000);
      ratio = Math.min(ratio, 0.75);
    }
  };

  const drop = () => {
    owned.forEach((f) => f());
    owned = [];
  };
  const onLost = (e) => {
    e.preventDefault();
    lost = true;
  };
  canvas.addEventListener('webglcontextlost', onLost);

  return {
    /** Put a place on show. */
    open(next) {
      drop();
      place = next;
      place.cooked = cook(place.env);
      for (const q of [...place.parts, ...place.waters, ...place.veils]) {
        Object.assign(q, upload(q.data));
        q.data = null;
      }
      lastSun = '';
      time = place.from ?? 0;
      yaw = place.view.yaw;
      pitch = place.view.pitch;
      vy = vp = 0;
      touched = false;
      age = 0;
      hour();
    },
    draw(t = null, y = null, p = null) {
      if (t !== null) time = t;
      if (y !== null) yaw = y;
      if (p !== null) pitch = p;
      if (t !== null) lastSun = '';
      draw();
    },
    hold(on) {
      held = on;
      if (on) {
        touched = true;
        vy = vp = 0;
      }
    },
    /** Turn by this many screen pixels' worth of drag. */
    turn(dx, dy, dt = 0.016) {
      touched = true;
      const k = 78 / Math.max(320, canvas.clientHeight || 700);
      yaw -= dx * k;
      pitch = clamp(pitch + dy * k, -80, 80);
      vy = (-dx * k) / Math.max(dt, 0.008);
      vp = (dy * k) / Math.max(dt, 0.008);
      const m = 160;
      vy = clamp(vy, -m, m);
      vp = clamp(vp, -m, m);
    },
    nudge(dy, dp) {
      touched = true;
      vy += dy;
      vp += dp;
    },
    get yaw() {
      return yaw;
    },
    get pitch() {
      return pitch;
    },
    get triangles() {
      return place ? place.parts.reduce((n, q) => n + q.count / 3, 0) + place.waters.reduce((n, q) => n + q.count / 3, 0) : 0;
    },
    /** Move the middle of the view: x and y from -1 to 1, as parts of half the screen. `now` skips the glide. */
    centre(x, y, now = false) {
      shiftTo = [x, y];
      if (now) shift = shiftTo;
    },
    start() {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    },
    stop() {
      cancelAnimationFrame(raf);
      raf = 0;
    },
    close() {
      cancelAnimationFrame(raf);
      raf = 0;
      drop();
      canvas.removeEventListener('webglcontextlost', onLost);
      progs.forEach((o) => gl.deleteProgram(o.p));
      gl.deleteTexture(noiseTex);
      gl.deleteTexture(shTex);
      gl.deleteFramebuffer(shFb);
      // give the graphics memory back once the page is gone (a canvas still on the page may be opened again)
      setTimeout(() => !canvas.isConnected && gl.getExtension('WEBGL_lose_context')?.loseContext(), 0);
    },
  };
}
export { norm, TAU };
