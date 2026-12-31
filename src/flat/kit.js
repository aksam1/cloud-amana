// The drawing kit: flat shapes, layered depth, soft glow, eased motion, on one 2D canvas.
// Everything here is drawn from code and original to this site.
//
// Design space: 900 units wide on a phone held upright, y down. A scene keeps its subject between y 120 and y 1000
// and leaves the rest to the words. On wider screens more of the land shows at the sides (V.l … V.r), never less.
export const TAU = Math.PI * 2;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a, b, t) => a + (b - a) * t;
export const rnd = (s) => {
  const v = Math.sin(s * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};
export const E = {
  lin: (t) => t,
  io: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  soft: (t) => t * t * (3 - 2 * t),
  out: (t) => 1 - Math.pow(1 - t, 4),
  in: (t) => t * t * t,
  back: (t) => (t <= 0 ? 0 : Math.max(0, 1 + 2.25 * Math.pow(t - 1, 3) + 1.25 * Math.pow(t - 1, 2))),
};

// ── colour ──
const memo = new Map();
const hex = (h) => {
  let v = memo.get(h);
  if (!v) {
    const n = parseInt(h.slice(1), 16);
    memo.set(h, (v = [n >> 16, (n >> 8) & 255, n & 255]));
  }
  return v;
};
export const rgba = (h, a) => {
  const [r, g, b] = hex(h);
  return `rgba(${r},${g},${b},${a})`;
};
const mixed = new Map();
export const cmix = (a, b, t) => {
  t = Math.round(clamp(t) * 64) / 64;
  if (t === 0 || a === b) return a;
  if (t === 1) return b;
  const k = a + b + t;
  let v = mixed.get(k);
  if (!v) {
    const A = hex(a);
    const B = hex(b);
    v = `#${A.map((x, i) => Math.round(mix(x, B[i], t)).toString(16).padStart(2, '0')).join('')}`;
    if (mixed.size > 20000) mixed.clear();
    mixed.set(k, v);
  }
  return v;
};
export const dk = (h, t = 0.3) => cmix(h, '#1a0c48', t);
export const lt = (h, t = 0.3) => cmix(h, '#fff6e0', t);

// ── the visible slice, set by the stage ──
export const V = { l: 0, r: 900, top: 0, bot: 1600, scale: 1, make: null };
export function setView(pxW, pxH) {
  let s = pxW / 900;
  let H = pxH / s;
  if (H < 1270) {
    H = 1270;
    s = pxH / H;
  }
  const w = pxW / s;
  V.scale = s;
  V.l = 450 - w / 2;
  V.r = 450 + w / 2;
  V.top = H >= 1600 ? 800 - H / 2 : (60 * (1600 - H)) / 330;
  V.bot = V.top + H;
}

export const lg = (c, x0, y0, x1, y1, stops) => {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  stops.forEach((s, i) => (Array.isArray(s) ? g.addColorStop(s[0], s[1]) : g.addColorStop(stops.length > 1 ? i / (stops.length - 1) : 0, s)));
  return g;
};
export const vg = (c, y0, y1, stops) => lg(c, 0, y0, 0, y1, stops);
export const band = (c, y0, y1, fill) => {
  c.fillStyle = fill;
  c.fillRect(V.l - 20, y0, V.r - V.l + 40, y1 - y0);
};
export const sky = (c, stops, y0 = V.top, y1 = V.bot) => band(c, V.top - 10, V.bot + 10, vg(c, y0, y1, stops));

// ── pictures painted once, then only moved ──
const sprites = new Map();
export const clearSprites = () => sprites.clear();
export function sprite(key, w, h, paint, res = 1) {
  const k = `${key}|${res}`;
  let s = sprites.get(k);
  if (!s) {
    const q = V.scale * res;
    const cv = V.make(Math.max(1, Math.ceil(w * q)), Math.max(1, Math.ceil(h * q)));
    const x = cv.getContext('2d');
    x.scale(q, q);
    paint(x);
    if (sprites.size > 260) sprites.delete(sprites.keys().next().value);
    sprites.set(k, (s = { cv, w, h }));
  }
  return s;
}
export const put = (c, s, x, y, sc = 1, rot = 0, a = 1, ax = 0.5, ay = 0.5, sx = 1) => {
  if (a <= 0.004 || sc === 0) return;
  c.save();
  c.globalAlpha *= clamp(a);
  c.translate(x, y);
  if (rot) c.rotate(rot);
  c.scale(sc * sx, sc);
  c.drawImage(s.cv, -s.w * ax, -s.h * ay, s.w, s.h);
  c.restore();
};
/** Paints a group once into a box (x, y, w, h) and afterwards only copies it. */
export const once = (c, key, x, y, w, h, paint, a = 1) => {
  if (a <= 0.004) return;
  const s = sprite(key, w, h, (g) => {
    g.translate(-x, -y);
    paint(g);
  });
  c.save();
  c.globalAlpha *= clamp(a);
  c.drawImage(s.cv, x, y, w, h);
  c.restore();
};
export const group = (c, { x = 0, y = 0, s = 1, sx = 1, r = 0, a = 1, ox = 0, oy = 0 }, fn) => {
  if (a <= 0.004) return;
  c.save();
  c.globalAlpha *= clamp(a);
  c.translate(x + ox, y + oy);
  if (r) c.rotate(r);
  if (s !== 1 || sx !== 1) c.scale(s * sx, s);
  c.translate(-ox, -oy);
  fn(c);
  c.restore();
};

// ── light ──
export function glow(c, x, y, r, col, a = 1, sy = 1, op = 'screen') {
  if (a <= 0.004 || r <= 0) return;
  const s = sprite(`glow${col}`, 200, 200, (g) => {
    const q = g.createRadialGradient(100, 100, 0, 100, 100, 100);
    [[0, 1], [0.12, 0.82], [0.28, 0.5], [0.5, 0.2], [0.75, 0.05], [1, 0]].forEach(([p, v]) => q.addColorStop(p, rgba(col, v)));
    g.fillStyle = q;
    g.fillRect(0, 0, 200, 200);
  });
  c.save();
  c.globalCompositeOperation = op;
  c.globalAlpha *= clamp(a);
  c.drawImage(s.cv, x - r, y - r * sy, r * 2, r * 2 * sy);
  c.restore();
}
export const disc = (c, x, y, r, f, a = 1) => {
  if (r <= 0 || a <= 0) return;
  const was = c.globalAlpha;
  if (a < 1) c.globalAlpha = was * a;
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.fillStyle = f;
  c.fill();
  if (a < 1) c.globalAlpha = was;
};
export const oval = (c, x, y, rx, ry, f, rot = 0, a = 1) => {
  if (rx <= 0 || ry <= 0 || a <= 0) return;
  const was = c.globalAlpha;
  if (a < 1) c.globalAlpha = was * a;
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot, 0, TAU);
  c.fillStyle = f;
  c.fill();
  if (a < 1) c.globalAlpha = was;
};
export const ring = (c, x, y, r, w, f, a = 1, sy = 1) => {
  if (r <= 0 || a <= 0.004 || w <= 0) return;
  c.save();
  c.globalAlpha *= clamp(a);
  c.beginPath();
  c.ellipse(x, y, r, r * sy, 0, 0, TAU);
  c.lineWidth = w;
  c.strokeStyle = f;
  c.stroke();
  c.restore();
};
export const poly = (c, P, f) => {
  c.beginPath();
  P.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y));
  c.closePath();
  if (f) {
    c.fillStyle = f;
    c.fill();
  }
};
export const rr = (c, x, y, w, h, r, f) => {
  if (w <= 0 || h <= 0) return;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fillStyle = f;
  c.fill();
};
export const line = (c, P, w, f, a = 1, cap = 'round') => {
  if (a <= 0.004 || P.length < 2) return;
  c.save();
  c.globalAlpha *= clamp(a);
  c.lineCap = cap;
  c.lineJoin = 'round';
  c.lineWidth = w;
  c.strokeStyle = f;
  c.beginPath();
  P.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y));
  c.stroke();
  c.restore();
};
/** A smooth closed curve through points. */
export function blob(c, P) {
  const n = P.length;
  const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const s = m(P[n - 1], P[0]);
  c.moveTo(s[0], s[1]);
  for (let i = 0; i < n; i++) {
    const e = m(P[i], P[(i + 1) % n]);
    c.quadraticCurveTo(P[i][0], P[i][1], e[0], e[1]);
  }
}
export function sparkle(c, x, y, r, col, a = 1) {
  if (a <= 0.01 || r <= 0) return;
  c.save();
  c.globalAlpha *= clamp(a);
  c.translate(x, y);
  c.fillStyle = col;
  c.beginPath();
  for (let i = 0; i < 4; i++) {
    const t = (i * TAU) / 4;
    c[i ? 'lineTo' : 'moveTo'](Math.cos(t) * r, Math.sin(t) * r);
    c.quadraticCurveTo(0, 0, Math.cos(t + TAU / 4) * r, Math.sin(t + TAU / 4) * r);
  }
  c.fill();
  c.restore();
}
export function stars(c, t, { n = 90, seed = 1, y0 = V.top, y1 = 1100, a = 1, col = '#ffffff', big = 7, dy = 0 } = {}) {
  if (a <= 0.01) return;
  const h = y1 - y0;
  const w = V.r - V.l + 60;
  const m = Math.round((n * w) / 960);
  c.save();
  const base = c.globalAlpha;
  for (let i = 0; i < m; i++) {
    const s = seed * 1000 + i;
    const x = V.l - 30 + rnd(s) * w;
    const y = y0 + ((((rnd(s + 0.3) * h + dy) % h) + h) % h);
    const tw = 0.55 + 0.45 * Math.sin(t * (0.8 + rnd(s + 0.7) * 1.8) + i * 2.1);
    if (i < big) {
      glow(c, x, y, 30, col, 0.5 * a * tw);
      sparkle(c, x, y, 10 + 8 * rnd(s + 0.9), col, a * (0.5 + 0.5 * tw));
    } else {
      c.globalAlpha = base * a * tw * (0.35 + 0.65 * rnd(s + 0.5));
      disc(c, x, y, 1.3 + 2.4 * rnd(s + 0.2) ** 2, col);
      c.globalAlpha = base;
    }
  }
  c.restore();
}
export function motes(c, t, { n = 26, seed = 1, col = '#fff2c0', a = 1, y0 = 200, y1 = 1150, up = 22, r = 4, x0 = V.l, x1 = V.r } = {}) {
  if (a <= 0.01) return;
  const h = y1 - y0;
  c.save();
  const base = c.globalAlpha;
  for (let i = 0; i < n; i++) {
    const s = seed * 77 + i;
    const y = y1 - ((rnd(s) * h + t * up * (0.5 + rnd(s + 0.2))) % h);
    const x = x0 + rnd(s + 0.6) * (x1 - x0) + Math.sin(t * 0.7 + i) * 18;
    const k = Math.sin((Math.PI * (y1 - y)) / h);
    glow(c, x, y, r * 5, col, 0.55 * a * k);
    c.globalAlpha = base * clamp(a * k);
    disc(c, x, y, r * (0.35 + 0.5 * rnd(s + 0.8)), col);
    c.globalAlpha = base;
  }
  c.restore();
}

// ── clouds ──
export function cloudSprite(seed, top, bot, rim) {
  return sprite(`cl${seed}${top}${bot}${rim}`, 420, 200, (c) => {
    const n = 6;
    const P = [];
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1);
      const k = Math.sin(Math.PI * (0.12 + 0.76 * u));
      P.push([62 + u * 296, 150 - 34 * k - rnd(seed + i) * 14, 30 + 44 * k * (0.75 + 0.45 * rnd(seed * 3 + i))]);
    }
    const shape = (dx, dy, s = 1) => {
      c.beginPath();
      P.forEach(([x, y, r]) => {
        c.moveTo(x + dx + r * s, y + dy);
        c.arc(x + dx, y + dy, r * s, 0, TAU);
      });
    };
    c.save();
    c.beginPath();
    c.rect(0, 0, 420, 172);
    c.clip();
    shape(0, 0);
    c.fillStyle = rim;
    c.fill();
    c.globalCompositeOperation = 'source-atop';
    shape(3, 8, 0.985);
    c.fillStyle = lg(c, 0, 50, 0, 172, [top, bot]);
    c.fill();
    c.globalAlpha = 0.35;
    shape(16, 34, 0.86);
    c.fillStyle = bot;
    c.fill();
    c.globalAlpha = 1;
    c.fillRect(0, 163, 420, 10);
    c.restore();
  });
}
export const cloud = (c, x, y, s, top, bot, rim, seed = 1, a = 1, flip = 1) => put(c, cloudSprite(seed, top, bot, rim), x, y, s, 0, a, 0.5, 0.6, flip);
/** Clouds drifting across the sky: C = [top, foot, rim]. */
export const clouds = (c, t, C, { n = 4, y0 = 240, y1 = 480, s = 0.9, a = 1, seed = 1, v = 9 } = {}) => {
  if (a <= 0.01) return;
  const w = V.r - V.l + 460;
  const m = Math.max(n, Math.round((n * w) / 1360));
  for (let i = 0; i < m; i++) {
    const x = V.l - 230 + ((((i + 0.5 * rnd(seed + i)) * w) / m + t * v * (0.6 + 0.6 * rnd(seed + i + 0.4))) % w);
    cloud(c, x, mix(y0, y1, rnd(seed * 3 + i + 0.7)), s * (0.7 + 0.5 * rnd(seed + i + 0.2)), C[0], C[1], C[2], seed + i, a, i % 2 ? 1 : -1);
  }
};
/** A sea of clouds from y down. */
export const cloudSea = (c, t, y, C, rows = 3, a = 1) => {
  if (a <= 0.01) return;
  c.save();
  c.globalAlpha *= clamp(a);
  for (let row = 0; row < rows; row++) {
    const yy = y + row * 86;
    const sc = 0.95 + row * 0.24;
    const base = cmix(C[1], C[3] || dk(C[1], 0.25), rows > 1 ? row / (rows - 1) : 0);
    const n = Math.ceil((V.r - V.l + 420) / 262) + 1;
    for (let j = 0; j < n; j++) cloud(c, V.l - 200 + ((j * 262 + row * 97 + t * (7 + row * 5)) % (n * 262)), yy - 60, sc, C[0], base, C[2], 10 + (j % 5) + row * 3, 1, j % 2 ? 1 : -1);
    band(c, yy - 60 + 48 * sc, V.bot + 20, base);
  }
  c.restore();
};

// ── land ──
export const ridgeY = (x, y, amp, seed, f = 1) => y + amp * (Math.sin(x * 0.006 * f + seed) * 0.6 + Math.sin(x * 0.013 * f + seed * 2.3) * 0.3 + Math.sin(x * 0.027 * f + seed * 4.1) * 0.1);
export function hill(c, { y, amp = 40, seed = 1, f = 1, top, bot, rim, rimW = 5, h = 700, dx = 0 }) {
  const path = (o) => {
    c.beginPath();
    for (let x = V.l - 40; x <= V.r + 40; x += 20) c[x === V.l - 40 ? 'moveTo' : 'lineTo'](x, ridgeY(x + dx, y, amp, seed, f) + o);
  };
  path(0);
  c.lineTo(V.r + 60, V.bot + 60);
  c.lineTo(V.l - 60, V.bot + 60);
  c.closePath();
  c.fillStyle = vg(c, y - amp, y + h, [top, bot]);
  c.fill();
  if (rim) {
    path(rimW / 2);
    c.strokeStyle = rim;
    c.lineWidth = rimW;
    c.stroke();
  }
}
/** Sand dunes: long crests with a shaded lee side. */
export function dune(c, { y, amp = 60, seed = 1, lit, dark, rim, h = 420, dx = 0, step = 420 }) {
  const x0 = Math.floor((V.l + dx) / step) - 1;
  const x1 = Math.ceil((V.r + dx) / step) + 1;
  band(c, y + amp * 0.62, V.bot + 20, vg(c, y, y + h, [lit, dark]));
  for (let i = x0; i <= x1; i++) {
    const cx = i * step - dx + (rnd(seed + i) - 0.5) * step * 0.4;
    const H = amp * (0.7 + 0.6 * rnd(seed * 2 + i));
    const w = step * (0.72 + 0.25 * rnd(seed * 5 + i));
    c.beginPath();
    c.moveTo(cx - w, y + amp * 0.7);
    c.bezierCurveTo(cx - w * 0.5, y + amp * 0.6, cx - w * 0.2, y - H, cx, y - H);
    c.bezierCurveTo(cx + w * 0.16, y - H * 0.4, cx + w * 0.4, y + amp * 0.55, cx + w, y + amp * 0.7);
    c.closePath();
    c.fillStyle = vg(c, y - H, y + h, [lit, dark]);
    c.fill();
    c.beginPath();
    c.moveTo(cx, y - H);
    c.bezierCurveTo(cx + w * 0.16, y - H * 0.4, cx + w * 0.4, y + amp * 0.55, cx + w, y + amp * 0.7);
    c.bezierCurveTo(cx + w * 0.3, y + amp * 0.66, cx + w * 0.02, y + H * 0.35, cx - w * 0.06, y + amp * 0.7);
    c.bezierCurveTo(cx + w * 0.03, y + H * 0.1, cx + w * 0.02, y - H * 0.5, cx, y - H);
    c.fillStyle = rgba(dark, 0.55);
    c.fill();
    if (rim) {
      c.beginPath();
      c.moveTo(cx - w * 0.42, y - H * 0.02);
      c.bezierCurveTo(cx - w * 0.26, y - H * 0.7, cx - w * 0.12, y - H, cx, y - H);
      c.lineWidth = 4;
      c.strokeStyle = rim;
      c.stroke();
    }
  }
}
export function peak(c, x, y, w, h, { lit, dark, cap, capD, foot }) {
  if (h <= 1 || w <= 1) return;
  const s = sprite(`pk${lit}${dark}${cap}${foot}`, 400, 400, (g) => {
    const tip = [196, 18];
    g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(4, 398);
    g.quadraticCurveTo(110, 200, tip[0] - 12, tip[1] + 14);
    g.quadraticCurveTo(tip[0], tip[1] - 8, tip[0] + 14, tip[1] + 14);
    g.quadraticCurveTo(292, 190, 396, 398);
    g.closePath();
    g.fillStyle = lg(g, 0, 20, 0, 398, [lit, foot || lit]);
    g.fill();
    g.save();
    g.clip();
    poly(g, [[tip[0] + 2, 0], [178, 90], [214, 150], [188, 240], [236, 320], [214, 400], [400, 400], [400, 0]], lg(g, 0, 20, 0, 398, [dark, foot ? cmix(dark, foot, 0.55) : dark]));
    if (cap) {
      poly(g, [[90, 0], [90, 130], [136, 124], [158, 98], [176, 134], [198, 104], [198, 0]], cap);
      poly(g, [[194, 0], [180, 88], [200, 118], [222, 96], [244, 132], [300, 120], [300, 0]], capD || cap);
    }
    g.restore();
  });
  c.drawImage(s.cv, x - w / 2, y - h, w, h);
}
/** Flat-topped sandstone. */
export function mesa(c, x, y, w, h, { lit, dark, rim }) {
  if (h <= 1) return;
  const L = x - w / 2;
  c.beginPath();
  c.moveTo(L - w * 0.12, y);
  c.lineTo(L + w * 0.04, y - h * 0.5);
  c.lineTo(L + w * 0.06, y - h * 0.94);
  c.quadraticCurveTo(L + w * 0.07, y - h, L + w * 0.14, y - h);
  c.lineTo(L + w * 0.86, y - h);
  c.quadraticCurveTo(L + w * 0.93, y - h, L + w * 0.94, y - h * 0.94);
  c.lineTo(L + w * 0.97, y - h * 0.46);
  c.lineTo(L + w * 1.12, y);
  c.closePath();
  c.fillStyle = vg(c, y - h, y, [lit, cmix(lit, dark, 0.4)]);
  c.fill();
  c.save();
  c.clip();
  poly(c, [[L + w * 0.62, y - h], [L + w * 0.56, y - h * 0.6], [L + w * 0.66, y - h * 0.3], [L + w * 0.6, y], [L + w * 1.2, y], [L + w * 1.2, y - h]], rgba(dark, 0.85));
  for (let i = 1; i < 4; i++) {
    c.fillStyle = rgba(dark, 0.22);
    c.fillRect(L - w * 0.2, y - h * (0.22 * i + 0.06), w * 1.4, h * 0.035);
  }
  c.restore();
  if (rim) line(c, [[L + w * 0.12, y - h + 2], [L + w * 0.86, y - h + 2]], 5, rim);
}
/** Water from y down, with light drifting on it. W = [near shore, middle, deep]. */
export function water(c, t, y, C, { h = 300, wave = 0, a = 1, bot = V.bot + 20, lines = 18, v = 14, rim } = {}) {
  c.save();
  c.globalAlpha *= a;
  c.beginPath();
  c.moveTo(V.l - 30, bot);
  for (let x = V.l - 30; x <= V.r + 30; x += 15) c.lineTo(x, y + Math.sin(x * 0.02 + t * 1.6) * wave + Math.sin(x * 0.043 - t * 1.1) * wave * 0.4);
  c.lineTo(V.r + 30, bot);
  c.closePath();
  c.fillStyle = vg(c, y, y + h, C);
  c.fill();
  if (rim) {
    c.lineWidth = 5;
    c.strokeStyle = rim;
    c.stroke();
  }
  const w = V.r - V.l + 140;
  const n = Math.round((lines * w) / 1040);
  for (let i = 0; i < n; i++) {
    const row = i % 7;
    const yy = y + 16 + wave + row * (10 + row * 3.4);
    const x = V.l - 70 + ((i * 173 + t * (v + (i % 4) * 5)) % w);
    c.fillStyle = `rgba(255,255,255,${0.46 - row * 0.05})`;
    c.beginPath();
    c.roundRect(x, yy, 36 + 74 * rnd(i) * (0.6 + row * 0.14), 4 + row * 0.5, 3);
    c.fill();
  }
  c.restore();
}

// ── growing things ──
export const LEAF = {
  green: ['#c4f58a', '#4fc07a', '#1d8074', '#7a3b5e', null],
  far: ['#8fe6a0', '#35a583', '#176a76', '#6b2f63', null],
  gold: ['#ffe9a0', '#ffb36b', '#d9667a', '#7a3b5e', null],
  blossom: ['#ffd1e0', '#ff8fb0', '#c74f8f', '#7a3b5e', null],
  night: ['#4f7fc0', '#2d5596', '#1c2f6e', '#241a52', null],
  olive: ['#d2e29a', '#8fae6a', '#4d7a62', '#6b4a5e', '#4a3a6a'],
  dry: ['#e8c48a', '#b98a62', '#7d5566', '#5a3550', null],
};
export const lmix = (a, b, t) => a.map((x, i) => (x && b[i] ? cmix(x, b[i], t) : t > 0.5 ? b[i] : x));
export function treeSprite(kind, C) {
  return sprite(
    `tr${kind}${C.join('')}`,
    240,
    340,
    (c) => {
      const [lit, mid, dark, trunk, fruit] = C;
      c.fillStyle = trunk;
      c.beginPath();
      if (kind === 'cyp') {
        c.rect(112, 280, 16, 58);
        c.fill();
        c.beginPath();
        c.moveTo(120, 8);
        c.bezierCurveTo(176, 110, 178, 300, 120, 304);
        c.bezierCurveTo(62, 300, 64, 110, 120, 8);
        c.fillStyle = lg(c, 0, 0, 0, 300, [lit, mid]);
        c.fill();
        c.save();
        c.clip();
        c.beginPath();
        c.moveTo(124, 0);
        c.bezierCurveTo(112, 120, 146, 220, 122, 320);
        c.lineTo(220, 320);
        c.lineTo(220, 0);
        c.fillStyle = dark;
        c.fill();
        c.restore();
        return;
      }
      if (kind === 'palm') {
        c.moveTo(108, 338);
        c.quadraticCurveTo(112, 210, 128, 118);
        c.lineTo(140, 118);
        c.quadraticCurveTo(130, 220, 134, 338);
        c.fill();
        for (let i = 0; i < 9; i++) {
          const a = -Math.PI * (0.02 + 0.12 * i);
          const L = 96 + 12 * rnd(i);
          c.save();
          c.translate(134, 116);
          c.rotate(a);
          c.beginPath();
          c.moveTo(0, 0);
          c.quadraticCurveTo(L * 0.5, -30, L, 22 * (Math.cos(a) > 0 ? 1 : -1));
          c.quadraticCurveTo(L * 0.45, 6, 0, 0);
          c.fillStyle = [lit, mid, dark][i % 3];
          c.fill();
          c.restore();
        }
        if (fruit) for (let i = 0; i < 7; i++) disc(c, 120 + (i % 4) * 9, 126 + Math.floor(i / 4) * 10, 6, fruit);
        return;
      }
      if (kind === 'bare') {
        c.lineCap = 'round';
        c.strokeStyle = trunk;
        const br = (x, y, a, l, w) => {
          if (w < 2) return;
          const X = x + Math.cos(a) * l;
          const Y = y + Math.sin(a) * l;
          c.lineWidth = w;
          c.beginPath();
          c.moveTo(x, y);
          c.quadraticCurveTo(x + Math.cos(a + 0.2) * l * 0.5, y + Math.sin(a + 0.2) * l * 0.5, X, Y);
          c.stroke();
          br(X, Y, a - 0.5, l * 0.72, w * 0.62);
          br(X, Y, a + 0.42, l * 0.66, w * 0.58);
        };
        br(120, 336, -Math.PI / 2, 110, 22);
        return;
      }
      if (kind === 'bush') {
        const P = [[70, 292, 42], [120, 270, 56], [172, 292, 44]];
        P.forEach(([x, y, r]) => disc(c, x, y, r, dark));
        P.forEach(([x, y, r]) => disc(c, x - 6, y - 8, r * 0.88, mid));
        P.forEach(([x, y, r]) => disc(c, x - r * 0.3, y - r * 0.4, r * 0.42, lit));
        if (fruit) for (let i = 0; i < 9; i++) disc(c, 50 + rnd(i) * 140, 246 + rnd(i + 4) * 60, 7, fruit);
        return;
      }
      c.moveTo(108, 338);
      c.quadraticCurveTo(114, 250, 104, 190);
      c.lineTo(136, 190);
      c.quadraticCurveTo(126, 250, 134, 338);
      c.fill();
      const P = kind === 'wide' ? [[120, 92, 62], [62, 128, 50], [178, 126, 50], [92, 158, 44], [150, 160, 44]] : [[120, 78, 58], [76, 122, 50], [164, 122, 50], [120, 156, 58]];
      const sh = (dx, dy, k) => {
        c.beginPath();
        P.forEach(([x, y, r]) => {
          c.moveTo(x + dx + r * k, y + dy);
          c.arc(x + dx, y + dy, r * k, 0, TAU);
        });
      };
      sh(0, 0, 1);
      c.fillStyle = dark;
      c.fill();
      c.save();
      c.globalCompositeOperation = 'source-atop';
      sh(-9, -11, 0.93);
      c.fillStyle = lg(c, 0, 20, 0, 220, [mid, cmix(mid, dark, 0.5)]);
      c.fill();
      P.forEach(([x, y, r]) => disc(c, x - r * 0.26, y - r * 0.3, r * 0.52, rgba(lit, 0.85)));
      c.restore();
      if (fruit)
        for (let i = 0; i < 11; i++) {
          const p = P[i % P.length];
          const a = rnd(i) * TAU;
          const q = p[2] * 0.62 * rnd(i + 9);
          const fx = p[0] + Math.cos(a) * q;
          const fy = p[1] + Math.sin(a) * q;
          disc(c, fx + 1.5, fy + 2.5, 8, dark);
          disc(c, fx, fy, 7.5, fruit);
          disc(c, fx - 2.4, fy - 2.6, 2.4, '#ffffff');
        }
    },
    1.3,
  );
}
/** kind: round, wide, cyp, palm, bush, bare. (x, y) is its foot; s 1 is 340 units tall. */
export const tree = (c, kind, x, y, s, C = LEAF.green, t = 0, a = 1) => put(c, treeSprite(kind, C), x, y, s, Math.sin(t * 0.9 + x * 0.02) * 0.018, a, 0.5, 0.99);
export const flower = (c, x, y, s, col, t = 0, g = 1) => {
  if (g <= 0.01) return;
  put(
    c,
    sprite(`fl${col}`, 60, 60, (q) => {
      q.translate(30, 30);
      for (let i = 0; i < 5; i++) {
        q.save();
        q.rotate((i * TAU) / 5);
        oval(q, 0, -14, 9, 13, col);
        q.restore();
      }
      disc(q, 0, 0, 7, '#ffd257');
    }),
    x, y, s * g, Math.sin(t + x) * 0.12,
  );
};
export const leaf = (c, x, y, s, col, rot = 0, a = 1) =>
  put(
    c,
    sprite(`lf${col}`, 60, 60, (q) => {
      q.translate(30, 30);
      q.beginPath();
      q.moveTo(0, 26);
      q.bezierCurveTo(-24, 8, -18, -16, 0, -27);
      q.bezierCurveTo(18, -16, 24, 8, 0, 26);
      q.fillStyle = col;
      q.fill();
      q.beginPath();
      q.moveTo(0, 26);
      q.bezierCurveTo(24, 8, 18, -16, 0, -27);
      q.fillStyle = 'rgba(20,10,70,.28)';
      q.fill();
    }),
    x, y, s, rot, a,
  );

// ── fire: nested tongues, no smoke ──
export const FIRE = [['#ff5a3c', '#e0265a'], ['#ff8a3a', '#ff5a3c'], ['#ffc14d', '#ff9438'], ['#fff1b8', '#ffd66b']];
export const EMBER = [['#ff4f4a', '#8f1440'], ['#a3163f', '#4d0c33'], ['#d92c42', '#8a153c'], ['#ff7a45', '#d9303f']];
export const COOL = [['#9fd8ff', '#5a8af0'], ['#c4ecff', '#86b8ff'], ['#eafaff', '#b8e4ff'], ['#ffffff', '#e4f8ff']];
export function flame(c, x, y, h, t, cols = FIRE, { a = 1, seed = 0, lean = 0, halo = null, w = 0.42 } = {}) {
  if (a <= 0.01 || h <= 1) return;
  if (halo) glow(c, x, y - h * 0.42, h * 1.15, halo, 0.55 * a);
  c.save();
  c.globalAlpha *= clamp(a);
  c.translate(x, y);
  for (const [sd, hh, off] of [[-1, 0.62, 0.3], [1, 0.72, 0.27], [-1, 0.4, 0.42], [1, 0.44, 0.4]]) {
    const H = h * hh * (1 + 0.08 * Math.sin(t * 3.6 + sd + seed + off * 9));
    const bx = sd * h * w * off;
    const tx = bx + sd * h * w * (0.3 + 0.12 * Math.sin(t * 2.7 + seed * 3 + sd + off * 5)) + lean * H;
    c.beginPath();
    c.moveTo(bx - h * w * 0.4, -h * 0.05);
    c.bezierCurveTo(bx - h * w * 0.36, -H * 0.5, tx - h * w * 0.08, -H * 0.6, tx, -H);
    c.bezierCurveTo(tx + h * w * 0.06, -H * 0.62, bx + h * w * 0.4, -H * 0.46, bx + h * w * 0.26, -h * 0.05);
    c.closePath();
    c.fillStyle = vg(c, -H, 0, cols[0]);
    c.fill();
  }
  cols.forEach((col, i) => {
    const s = 1 - i * (0.78 / cols.length);
    const H = h * s;
    const B = h * w * s;
    const k = t * 3.2 + seed * 7 + i * 0.9;
    const sw = (Math.sin(k) * 0.07 + Math.sin(k * 1.73) * 0.04 + lean) * H;
    const bl = Math.sin(k * 1.3) * 0.05 * H;
    const br = Math.cos(k * 1.17) * 0.05 * H;
    c.beginPath();
    c.moveTo(0, 0);
    c.bezierCurveTo(-B * 0.75, 0, -B * 1.02, -H * 0.22 + bl, -B * 0.72, -H * 0.42 + bl);
    c.bezierCurveTo(-B * 0.52, -H * 0.56, -B * 0.34 + sw * 0.3, -H * 0.66, sw, -H);
    c.bezierCurveTo(B * 0.12 + sw * 0.8, -H * 0.74, B * 0.62 + sw * 0.3, -H * 0.62, B * 0.76, -H * 0.4 + br);
    c.bezierCurveTo(B * 1.04, -H * 0.2 + br, B * 0.72, 0, 0, 0);
    c.closePath();
    c.fillStyle = vg(c, -H, 0, col);
    c.fill();
  });
  c.restore();
}

// ── weather ──
export function rain(c, t, { a = 1, n = 90, slant = 0.18, col = '#cfe4ff', y0 = V.top, y1 = 1150, v = 1400, len = 46, seed = 3 } = {}) {
  if (a <= 0.01) return;
  c.save();
  c.strokeStyle = col;
  c.lineCap = 'round';
  const h = y1 - y0 + 100;
  const w = V.r - V.l + 260;
  const m = Math.round((n * w) / 1160);
  const base = c.globalAlpha;
  for (let i = 0; i < m; i++) {
    const s = seed * 50 + i;
    const y = y0 - 60 + ((rnd(s) * h + t * v * (0.7 + 0.5 * rnd(s + 0.3))) % h);
    const x = V.l - 60 + ((rnd(s + 0.6) * w - (y - y0) * slant + w * 4) % w);
    c.globalAlpha = base * a * (0.25 + 0.5 * rnd(s + 0.9));
    c.lineWidth = 2 + 2 * rnd(s + 0.1);
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x - len * slant, y + len);
    c.stroke();
  }
  c.restore();
}
/** Wind as long curved streaks. */
export function wind(c, t, { a = 1, n = 16, col = '#ffffff', y0 = 200, y1 = 1000, v = 520, w = 5, seed = 5, bend = 30 } = {}) {
  if (a <= 0.01) return;
  const W = V.r - V.l + 700;
  for (let i = 0; i < n; i++) {
    const s = seed * 31 + i;
    const x = V.l - 400 + ((rnd(s) * W + t * v * (0.6 + 0.7 * rnd(s + 0.2))) % W);
    const y = mix(y0, y1, rnd(s + 0.5));
    const L = 160 + 260 * rnd(s + 0.7);
    c.save();
    c.globalAlpha *= clamp(a * (0.25 + 0.4 * rnd(s + 0.4)));
    c.lineCap = 'round';
    c.lineWidth = w * (0.5 + 0.8 * rnd(s + 0.9));
    c.strokeStyle = col;
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + L * 0.5, y - bend * Math.sin(t + i), x + L, y + bend * 0.3 * Math.sin(t * 1.3 + i));
    c.stroke();
    c.restore();
  }
}
export function dust(c, t, { a = 1, n = 40, col = '#ffdca0', y0 = 500, y1 = 1050, v = 200, seed = 7, r = 5 } = {}) {
  if (a <= 0.01) return;
  const W = V.r - V.l + 100;
  c.save();
  const base = c.globalAlpha;
  for (let i = 0; i < n; i++) {
    const s = seed * 41 + i;
    const x = V.l - 50 + ((rnd(s) * W + t * v * (0.5 + rnd(s + 0.2))) % W);
    const y = mix(y0, y1, rnd(s + 0.5)) + Math.sin(t * 1.4 + i) * 14;
    c.globalAlpha = base * clamp(a * (0.25 + 0.6 * rnd(s + 0.7)));
    disc(c, x, y, r * (0.4 + rnd(s + 0.9)), col);
  }
  c.restore();
}
/** Lightning from (x, y0) to y1; `f` 0–1 is how bright the strike is now. */
export function bolt(c, x, y0, y1, f, seed = 1, w = 9) {
  if (f <= 0.02) return;
  const P = [[x, y0]];
  const n = 9;
  for (let i = 1; i <= n; i++) P.push([x + (rnd(seed + i) - 0.5) * 120 * Math.sin((Math.PI * i) / n + 0.2), mix(y0, y1, i / n)]);
  P.forEach(([a, b]) => glow(c, a, b, 120, '#bcd8ff', 0.4 * f));
  line(c, P, w, '#ffffff', f);
  line(c, [P[4], [P[4][0] + 70, P[4][1] + 80], [P[4][0] + 60, P[4][1] + 150]], w * 0.5, '#e0ecff', f * 0.8);
}
/** A strike every `every` seconds: brightness 0–1. */
export const strike = (t, every = 3.1, off = 0) => {
  const p = (t + off) % every;
  return p < 0.08 ? p / 0.08 : p < 0.5 ? (0.5 - p) / 0.42 * (0.6 + 0.4 * Math.sin(p * 60)) : 0;
};

// ── wide screens ──
/** Offsets that repeat a row of things past the sides on a wide screen: just [0] on a phone. */
export const tiles = (step = 900) => {
  const L = [0];
  for (let o = -step; o > V.l - step; o -= step) L.push(o);
  for (let o = step; o < V.r; o += step) L.push(o);
  return L;
};
/** Paints the middle, and on a wide screen its mirror image on each side, so a land runs on without a seam. */
export function mirror(c, fn) {
  if (V.l < -4) {
    for (const [ax, x0] of [[0, -900], [900, 900]]) {
      c.save();
      c.beginPath();
      c.rect(x0 - 2, V.top - 20, 904, V.bot - V.top + 40); // a hair under the middle, so no seam shows
      c.clip();
      c.translate(ax * 2, 0);
      c.scale(-1, 1);
      fn(true);
      c.restore();
    }
    c.save();
    c.beginPath();
    c.rect(0, V.top - 20, 900, V.bot - V.top + 40);
    c.clip();
    fn(false);
    c.restore();
  } else fn(false);
}

/** Draw it, and again as in a mirror down the middle of the picture. */
export const both = (c, fn) => {
  fn(1);
  c.save();
  c.translate(900, 0);
  c.scale(-1, 1);
  fn(-1);
  c.restore();
};
