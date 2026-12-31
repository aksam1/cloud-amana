// Ways of looking: from straight above, from below, through a doorway, cut open, on a small floating land, up close.
// Each scene picks its own, so no two pictures of the story stand on the same stage.
import { TAU, V, E, clamp, mix, rnd, rgba, cmix, dk, lt, lg, vg, band, disc, oval, ring, poly, rr, line, glow, blob, tiles } from './kit.js';
import { curve } from './lands.js';

/** The whole picture in one color, or in a slide of colors from top to bottom. */
export const fill = (c, col) => band(c, V.top - 20, V.bot + 20, Array.isArray(col) ? vg(c, V.top, V.bot, col) : col);
/** Draw inside a shape only: path(c) traces it. */
export function inside(c, path, fn) {
  c.save();
  c.beginPath();
  path(c);
  c.clip();
  fn();
  c.restore();
}
/** A wall with one opening: everything outside the traced shape is painted over; the edge throws a soft shadow inward. */
export function frame(c, path, col, { rim = null, w = 14, shade = 0.35 } = {}) {
  const out = () => {
    c.beginPath();
    c.rect(V.l - 40, V.top - 40, V.r - V.l + 80, V.bot - V.top + 80);
    path(c);
  };
  if (shade)
    for (const [d, a] of [[26, 0.35], [13, 0.5]]) {
      c.save();
      c.translate(0, d);
      out();
      c.fillStyle = rgba('#120636', shade * a);
      c.fill('evenodd');
      c.restore();
    }
  out();
  c.fillStyle = Array.isArray(col) ? vg(c, V.top, V.bot, col) : col;
  c.fill('evenodd');
  if (rim) {
    c.beginPath();
    path(c);
    c.lineWidth = w;
    c.strokeStyle = rim;
    c.lineJoin = 'round';
    c.stroke();
  }
}
/** Paths for openings. */
export const pArch = (x, y, w, h, pt = 0.62) => (c) => {
  const s = y - h + w * pt;
  c.moveTo(x - w / 2, y);
  c.lineTo(x - w / 2, s);
  c.bezierCurveTo(x - w / 2, s - w * 0.36, x - w * 0.16, y - h + w * 0.1, x, y - h);
  c.bezierCurveTo(x + w * 0.16, y - h + w * 0.1, x + w / 2, s - w * 0.36, x + w / 2, s);
  c.lineTo(x + w / 2, y);
  c.closePath();
};
export const pDome = (x, y, w, h) => (c) => {
  c.moveTo(x - w / 2, y);
  c.lineTo(x - w / 2, y - h + w / 2);
  c.arc(x, y - h + w / 2, w / 2, Math.PI, 0);
  c.lineTo(x + w / 2, y);
  c.closePath();
};
export const pDisc = (x, y, r) => (c) => {
  c.moveTo(x + r, y);
  c.arc(x, y, r, 0, TAU);
};
export const pRect = (x, y, w, h, r = 0) => (c) => (r ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h));
/** A rough round outline, the same every time for the same seed. */
export const pRough = (x, y, rx, ry, seed = 1, amp = 0.14, n = 14, rot = 0) => (c) => {
  const Q = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + rot;
    const q = 1 + (rnd(seed * 31 + i) - 0.5) * 2 * amp;
    Q.push([x + Math.cos(a) * rx * q, y + Math.sin(a) * ry * q]);
  }
  const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  c.moveTo(...m(Q[n - 1], Q[0]));
  for (let i = 0; i < n; i++) c.quadraticCurveTo(...Q[i], ...m(Q[i], Q[(i + 1) % n]));
  c.closePath();
};
export const shapeOf = (c, path, col) => {
  c.beginPath();
  path(c);
  c.fillStyle = col;
  c.fill();
};
/** Sheets of colored paper with a hole torn in each, one behind another: the last color is the deepest. */
export function paper(c, cols, { x = 450, y = 560, rx = 560, ry = 760, step = 0.8, seed = 1, amp = 0.12, n = 14, k = 1 } = {}) {
  fill(c, cols[cols.length - 1]);
  for (let i = cols.length - 2; i >= 0; i--) {
    const q = step ** i * mix(1.5, 1, k);
    frame(c, pRough(x, y, rx * q, ry * q, seed + i * 3, amp, n, i * 0.4), cols[i], { shade: 0.5 });
  }
}
/** The earth cut open. L: [y, color, wave, seed] from the top down; each reaches to the bottom. */
export function strata(c, L, t = 0) {
  for (const [y, col, amp = 14, seed = 1] of L) {
    c.beginPath();
    c.moveTo(V.l - 10, V.bot + 20);
    for (let x = V.l - 10; x <= V.r + 30; x += 30) c.lineTo(x, y + Math.sin(x / 90 + seed * 2.1) * amp + Math.sin(x / 41 + seed) * amp * 0.4);
    c.lineTo(V.r + 30, V.bot + 20);
    c.closePath();
    c.fillStyle = Array.isArray(col) ? vg(c, y - amp, V.bot, col) : col;
    c.fill();
  }
}
/** Stones, shells and roots scattered in a cut-open ground. */
export const specks = (c, y0, y1, cols, { n = 40, seed = 1, r = 14 } = {}) => {
  const m = Math.round((n * (V.r - V.l)) / 900);
  for (let i = 0; i < m; i++) oval(c, V.l + rnd(seed * 9 + i) * (V.r - V.l), mix(y0, y1, rnd(seed * 17 + i)), r * (0.4 + rnd(i + seed)), r * (0.3 + 0.6 * rnd(i * 3 + seed)), cols[i % cols.length], rnd(i) * 3);
};
/** Rays of flat color round a point. */
export function rays(c, x, y, n, cols, rot = 0, R = 2400) {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + rot;
    poly(c, [[x, y], [x + Math.cos(a) * R, y + Math.sin(a) * R], [x + Math.cos(a + TAU / n + 0.004) * R, y + Math.sin(a + TAU / n + 0.004) * R]], cols[i % cols.length]);
  }
}
/** Patterns that fill the picture (or the shape you are inside of). */
export const pattern = {
  dots: (c, col, s = 60, r = 6, y0 = V.top, y1 = V.bot) => {
    for (let j = 0, y = y0; y < y1; y += s * 0.87, j++) for (let x = V.l - ((j % 2) * s) / 2; x < V.r + s; x += s) disc(c, x, y, r, col);
  },
  // scales laid like roof tiles or waves on a chart
  scales: (c, cols, s = 90, y0 = V.top, y1 = V.bot, dx = 0) => {
    const n = Math.ceil((y1 - y0) / (s * 0.42)) + 2;
    for (let j = 0; j < n; j++) {
      const y = y0 + j * s * 0.42;
      for (let x = Math.floor(V.l / s) * s - s + ((j % 2) * s) / 2 + (dx % s); x < V.r + s; x += s) cols.forEach((col, i) => disc(c, x, y + s * 0.5, s * 0.5 * (1 - i / cols.length), col));
    }
  },
  bricks: (c, col, { w = 120, h = 54, y0 = V.top, y1 = V.bot, gap = 5, cols = null, seed = 1, r = 5 } = {}) => {
    for (let j = 0, y = y0; y < y1; y += h, j++)
      for (let x = Math.floor(V.l / w) * w - w + ((j % 2) * w) / 2, i = 0; x < V.r + w; x += w, i++) rr(c, x + gap / 2, y + gap / 2, w - gap, h - gap, r, cols ? cols[Math.floor(rnd(seed + j * 13 + Math.round(x)) * cols.length)] : col);
  },
  // eight-pointed stars and crosses
  zellige: (c, cols, s = 150, y0 = V.top, y1 = V.bot) => {
    for (let y = y0; y < y1 + s; y += s)
      for (let x = 450 - Math.ceil((450 - V.l) / s) * s; x < V.r + s; x += s) {
        c.save();
        c.translate(x, y);
        for (let q = 0; q < 2; q++) {
          c.rotate(Math.PI / 4);
          rr(c, -s * 0.35, -s * 0.35, s * 0.7, s * 0.7, 2, cols[0]);
        }
        c.rotate(Math.PI / 4);
        for (let q = 0; q < 2; q++) {
          c.rotate(Math.PI / 4);
          rr(c, -s * 0.2, -s * 0.2, s * 0.4, s * 0.4, 2, cols[1]);
        }
        disc(c, 0, 0, s * 0.11, cols[2] || cols[0]);
        c.restore();
        rr(c, x + s / 2 - s * 0.1, y + s / 2 - s * 0.1, s * 0.2, s * 0.2, 2, cols[2] || cols[1]);
      }
  },
  // long wavy bands
  waves: (c, cols, { h = 90, amp = 18, len = 150, y0 = V.top, y1 = V.bot, t = 0 } = {}) => {
    let i = 0;
    for (let y = y0; y < y1; y += h, i++) {
      c.beginPath();
      c.moveTo(V.l - 10, V.bot + 20);
      for (let x = V.l - 10; x <= V.r + 20; x += 18) c.lineTo(x, y + Math.sin((x / len) * 2 + i * 1.7 + t * (i % 2 ? 0.5 : -0.4)) * amp);
      c.lineTo(V.r + 20, V.bot + 20);
      c.closePath();
      c.fillStyle = cols[i % cols.length];
      c.fill();
    }
  },
  checks: (c, a, b, s = 90, y0 = V.top, y1 = V.bot) => {
    band(c, y0, y1, a);
    for (let j = 0, y = y0; y < y1; y += s, j++) for (let x = Math.floor(V.l / (2 * s)) * 2 * s + (j % 2) * s; x < V.r; x += 2 * s) c.fillStyle = b, c.fillRect(x, y, s, s);
  },
};
/** Height lines of a land seen from above: rough rings, one color inside another. */
export const contours = (c, x, y, rx, ry, cols, seed = 1, amp = 0.12) => cols.forEach((col, i) => shapeOf(c, pRough(x, y, rx * (1 - i / cols.length), ry * (1 - i / cols.length), seed + i * 0.13, amp, 16), col));

// ── seen from straight above ──
export const above = {
  tree: (c, x, y, r, [a, b, d], t = 0) => {
    oval(c, x + r * 0.35, y + r * 0.4, r * 1.02, r * 0.98, 'rgba(18,8,60,.25)');
    disc(c, x, y, r, a);
    for (let i = 0; i < 7; i++) disc(c, x + Math.cos(i * 0.9 + x) * r * 0.62, y + Math.sin(i * 0.9 + x) * r * 0.62, r * 0.4, i % 2 ? b : a);
    disc(c, x - r * 0.16, y - r * 0.18, r * 0.46, b);
    disc(c, x - r * 0.24, y - r * 0.28, r * 0.2, d);
  },
  palm: (c, x, y, r, [a, b], t = 0) => {
    for (const [o, col] of [[r * 0.3, 'rgba(18,8,60,.22)'], [0, null]])
      for (let i = 0; i < 9; i++) {
        const q = (i / 9) * TAU + Math.sin(t * 0.7 + x + i) * 0.04;
        leafShape(c, x + o, y + o, r, r * 0.24, q, col || (i % 2 ? a : b));
      }
    disc(c, x, y, r * 0.14, '#ffce70');
  },
  house: (c, x, y, w, h, rot, [top, side, inner], dome = 0) => {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    rr(c, -w / 2 + w * 0.16, -h / 2 + w * 0.2, w, h, 6, 'rgba(18,8,60,.28)');
    rr(c, -w / 2, -h / 2, w, h, 6, side);
    rr(c, -w / 2 + 6, -h / 2 + 6, w - 12, h - 12, 4, top);
    if (inner) rr(c, -w * 0.18, -h * 0.05, w * 0.36, h * 0.36, 3, inner);
    if (dome) {
      disc(c, 0, 0, Math.min(w, h) * 0.32, side);
      disc(c, -3, -4, Math.min(w, h) * 0.26, lt(top, 0.25));
      disc(c, -7, -8, Math.min(w, h) * 0.08, '#ffffff');
    }
    c.restore();
  },
  tent: (c, x, y, r, [a, b], rot = 0) => {
    oval(c, x + r * 0.3, y + r * 0.36, r, r, 'rgba(18,8,60,.28)');
    for (let i = 0; i < 10; i++) poly(c, [[x, y], [x + Math.cos(rot + (i / 10) * TAU) * r, y + Math.sin(rot + (i / 10) * TAU) * r], [x + Math.cos(rot + ((i + 1) / 10) * TAU) * r, y + Math.sin(rot + ((i + 1) / 10) * TAU) * r]], i % 2 ? a : b);
    disc(c, x, y, r * 0.12, '#fff2cc');
  },
  boat: (c, x, y, len, w, rot, [rim, deck, plank]) => {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    const P = (l, u) => {
      c.beginPath();
      c.moveTo(0, -l);
      c.bezierCurveTo(u * 1.05, -l * 0.5, u * 1.05, l * 0.5, 0, l);
      c.bezierCurveTo(-u * 1.05, l * 0.5, -u * 1.05, -l * 0.5, 0, -l);
      c.closePath();
    };
    P(len / 2, w / 2);
    c.fillStyle = rim;
    c.fill();
    P(len / 2 - 14, w / 2 - 12);
    c.fillStyle = deck;
    c.fill();
    c.save();
    c.clip();
    for (let y1 = -len / 2; y1 < len / 2; y1 += 26) line(c, [[-w, y1], [w, y1]], 3, plank);
    c.restore();
    c.restore();
  },
  road: (c, Pts, w, col, edge = null) => {
    const Q = curve(Pts, 14);
    if (edge) line(c, Q, w + 14, edge);
    line(c, Q, w, col);
  },
};
/** One leaf, from its stem outward. */
export function leafShape(c, x, y, len, w, a, col, vein = null) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.beginPath();
  c.moveTo(0, 0);
  c.bezierCurveTo(len * 0.25, -w, len * 0.7, -w * 0.9, len, 0);
  c.bezierCurveTo(len * 0.7, w * 0.9, len * 0.25, w, 0, 0);
  c.fillStyle = col;
  c.fill();
  if (vein) {
    c.beginPath();
    c.moveTo(0, 0);
    c.bezierCurveTo(len * 0.25, w, len * 0.7, w * 0.9, len, 0);
    c.lineTo(0, 0);
    c.fillStyle = rgba(vein, 0.35);
    c.fill();
    line(c, [[0, 0], [len * 0.94, 0]], Math.max(2, w * 0.07), vein);
    for (let i = 1; i < 6; i++) for (const s of [-1, 1]) line(c, [[(len * i) / 7, 0], [(len * (i + 0.9)) / 7, s * w * 0.55 * Math.sin((i / 6.4) * Math.PI)]], Math.max(1.5, w * 0.04), rgba(vein, 0.7));
  }
  c.restore();
}

// ── a small land seen from a corner, floating in plain color ──
/** Projector: P(x, y, z) in steps of `s`, x to the right-down, y to the left-down, z up. */
export const iso = (ox, oy, s) => (x, y, z = 0) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
export const isoFace = (c, P, Q, col) => poly(c, Q.map((q) => P(...q)), col);
/** A box: colors for its top, its left side and its right side. */
export function isoBox(c, P, x, y, z, w, d, h, [top, left, right]) {
  poly(c, [P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)], left);
  poly(c, [P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)], right);
  poly(c, [P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], top);
}
/** The land itself: a slab with a broken underside. */
export function isoLand(c, P, n, cols, { m = n, th = 0.5, seed = 1, root = 1 } = {}) {
  const [top, left, right, dark] = cols;
  if (root) {
    const L = [P(0, m, -th)];
    const N = 7;
    for (let i = 1; i < N; i++) {
      const q = i / N;
      const e = q < 0.5 ? P(mix(0, n, q * 2), m, -th) : P(n, mix(m, 0, q * 2 - 1), -th);
      L.push([e[0], e[1] + (0.7 + 1.6 * Math.sin(q * Math.PI) * (0.6 + 0.6 * rnd(seed + i))) * (P(0, 0, 0)[1] - P(0, 0, 1)[1]) * root]);
    }
    L.push(P(n, 0, -th));
    poly(c, [...L, P(n, m, -th)], dark);
    poly(c, [...L.slice(0, 5), P(n, m, -th)], rgba('#ffffff', 0.07));
  }
  isoBox(c, P, 0, 0, -th, n, m, th, [top, left, right]);
}
/** A little house in the same view. roof: flat, dome, tent. */
export function isoHouse(c, P, x, y, w, d, h, cols, { roof = 'flat', door = 1, win = 1, z = 0, lit = '#ffd873' } = {}) {
  isoBox(c, P, x, y, z, w, d, h, cols);
  const L = (u, v0, v1, wd) => [P(x + u, y + d, z + v0), P(x + u + wd, y + d, z + v0), P(x + u + wd, y + d, z + v1), P(x + u, y + d, z + v1)];
  const R = (u, v0, v1, wd) => [P(x + w, y + u, z + v0), P(x + w, y + u + wd, z + v0), P(x + w, y + u + wd, z + v1), P(x + w, y + u, z + v1)];
  if (door) poly(c, L(w * 0.36, 0, h * 0.55, w * 0.28), dk(cols[2], 0.45));
  if (win) {
    poly(c, R(d * 0.2, h * 0.45, h * 0.72, d * 0.2), lit);
    poly(c, R(d * 0.6, h * 0.45, h * 0.72, d * 0.2), lit);
  }
  const [a, b] = P(x + w / 2, y + d / 2, z + h);
  const u = (P(1, 0, 0)[0] - P(0, 0, 0)[0]) / 0.866;
  if (roof === 'dome') {
    const r = Math.min(w, d) * 0.42 * u;
    c.beginPath();
    c.arc(a, b, r, Math.PI, 0);
    c.ellipse(a, b, r, r * 0.5, 0, 0, Math.PI);
    c.fillStyle = lg(c, a - r, 0, a + r, 0, [lt(cols[0], 0.3), cols[1]]);
    c.fill();
    disc(c, a, b - r, r * 0.08, '#fff2cc');
  } else if (roof === 'tent') {
    const T = [a, b - 0.8 * h * u];
    poly(c, [P(x, y + d, z + h), P(x + w, y + d, z + h), T], cols[1]);
    poly(c, [P(x + w, y, z + h), P(x + w, y + d, z + h), T], cols[2]);
  } else if (roof === 'flat') isoBoxRim(c, P, x, y, z + h, w, d, cols);
}
const isoBoxRim = (c, P, x, y, z, w, d, cols) => {
  const g = Math.min(w, d) * 0.12;
  poly(c, [P(x + g, y + g, z), P(x + w - g, y + g, z), P(x + w - g, y + d - g, z), P(x + g, y + d - g, z)], cmix(cols[0], cols[2], 0.35));
};
/** A tree in the same view: round, cone, palm. */
export function isoTree(c, P, x, y, s, [a, b, d], kind = 'round', t = 0) {
  const u = ((P(1, 0, 0)[0] - P(0, 0, 0)[0]) / 0.866) * s;
  const [X, Y] = P(x, y, 0);
  oval(c, X + u * 0.12, Y, u * 0.34, u * 0.17, 'rgba(18,8,60,.25)');
  if (kind === 'cone') {
    for (let i = 0; i < 3; i++) {
      const y0 = Y - u * (0.15 + i * 0.3);
      const w = u * (0.36 - i * 0.09);
      poly(c, [[X - w, y0], [X, y0 - u * 0.55], [X, y0 + w * 0.35]], a);
      poly(c, [[X + w, y0], [X, y0 - u * 0.55], [X, y0 + w * 0.35]], b);
    }
    return;
  }
  line(c, [[X, Y], [X, Y - u * 0.6]], u * 0.09, d);
  if (kind === 'palm') {
    for (let i = 0; i < 7; i++) leafShape(c, X, Y - u * 0.85, u * 0.5, u * 0.1, Math.PI + (i / 6) * Math.PI + Math.sin(t + i) * 0.03 + (i < 3 ? -0.25 : i > 3 ? 0.25 : 0), i % 2 ? a : b);
    line(c, [[X, Y - u * 0.5], [X, Y - u * 0.88]], u * 0.07, d);
    return;
  }
  disc(c, X, Y - u * 0.75, u * 0.36, b);
  disc(c, X - u * 0.06, Y - u * 0.8, u * 0.28, a);
  disc(c, X - u * 0.12, Y - u * 0.9, u * 0.1, lt(a, 0.35));
}

// ── a small round world ──
/** Stand something upright on the rim of a round world: a is the clock angle from the top. */
export function onRim(c, x, y, r, a, fn) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.translate(0, -r);
  fn();
  c.restore();
}

// ── one straight look into the distance ──
/** Lens: L(x, y, z) for things z steps away, all drawing toward (vx, vy). */
export const lens = (vx, vy, d = 1) => (x, y, z) => {
  const p = 1 / (1 + z / d);
  return [vx + (x - vx) * p, vy + (y - vy) * p, p];
};
/** A long hall: four sides in bands running away from us. sides: [ceiling, left, right, floor], each a pair of colors. */
export function hall(c, vx, vy, [x0, y0, x1, y1], n, sides, { d = 1, step = 0.6, end = '#fff2cc', far = 0 } = {}) {
  const L = lens(vx, vy, d);
  const R = (z) => [L(x0, y0, z), L(x1, y0, z), L(x1, y1, z), L(x0, y1, z)];
  for (let i = n - 1; i >= -2; i--) {
    const a = R(Math.max(-0.7, i * step));
    const b = R(Math.max(-0.7, (i + 1) * step));
    const f = clamp((i / n) * far);
    const col = (s) => cmix(sides[s][((i % 2) + 2) % 2], end, f);
    poly(c, [a[0], a[1], b[1], b[0]], col(0));
    poly(c, [a[0], a[3], b[3], b[0]], col(1));
    poly(c, [a[1], a[2], b[2], b[1]], col(2));
    poly(c, [a[3], a[2], b[2], b[3]], col(3));
  }
  const e = R(n * step);
  poly(c, e, end);
  return { L, e };
}
/** Something tall seen from its foot: it narrows toward the point we look up at. a: its direction, r0 near, r1 far. */
export function upTo(c, vx, vy, a, r0, r1, w0, w1, cols, { bands = 0, bandCol = '#fff', side = 0.4 } = {}) {
  const u = [Math.cos(a), Math.sin(a)];
  const n = [-u[1], u[0]];
  const pt = (r, w) => [vx + u[0] * r + n[0] * w, vy + u[1] * r + n[1] * w];
  poly(c, [pt(r0, -w0), pt(r0, w0), pt(r1, w1), pt(r1, -w1)], cols[0]);
  poly(c, [pt(r0, w0 * (1 - 2 * side)), pt(r0, w0), pt(r1, w1), pt(r1, w1 * (1 - 2 * side))], cols[1]);
  for (let i = 0; i < bands; i++) {
    const q = (i + 0.5) / bands;
    const r = r1 + (r0 - r1) * q ** 2.2;
    const w = mix(w1, w0, (r - r1) / (r0 - r1));
    line(c, [pt(r, -w), pt(r, w)], 3 + 9 * q, bandCol);
  }
}
/** Several pictures in one, with plain gaps between. L: [corners, painter]. */
export function panels(c, L, gap = '#1a1048', w = 16) {
  for (const [Q, fn] of L) {
    c.save();
    c.beginPath();
    Q.forEach((q, i) => c[i ? 'lineTo' : 'moveTo'](q[0], q[1]));
    c.closePath();
    c.clip();
    fn();
    c.restore();
  }
  for (const [Q] of L) line(c, [...Q, Q[0]], w, gap);
}
/** Arms of color turning into a point. */
export function swirl(c, x, y, R, arms, cols, turn = 1.4, rot = 0) {
  const n = 26;
  for (let i = 0; i < arms; i++) {
    const a0 = (i / arms) * TAU + rot;
    const a1 = a0 + TAU / arms + 0.02;
    c.beginPath();
    for (let j = 0; j <= n; j++) {
      const q = j / n;
      const r = R * q ** 1.3;
      const a = a0 + (1 - q) * turn * TAU * 0.5;
      c[j ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r);
    }
    for (let j = n; j >= 0; j--) {
      const q = j / n;
      const r = R * q ** 1.3;
      const a = a1 + (1 - q) * turn * TAU * 0.5;
      c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    }
    c.closePath();
    c.fillStyle = cols[i % cols.length];
    c.fill();
  }
}
/** A band that follows a path and narrows from w0 to w1. */
export function ribbon(c, Pts, w0, w1, col, k = 1) {
  const Q = curve(Pts, 14);
  const m = Math.max(2, Math.round((Q.length - 1) * k));
  const A = [];
  const B = [];
  for (let i = 0; i <= m && i < Q.length; i++) {
    const p = Q[Math.max(0, i - 1)];
    const q = Q[Math.min(Q.length - 1, i + 1)];
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
    const w = mix(w0, w1, i / (Q.length - 1)) / 2;
    A.push([Q[i][0] - ((q[1] - p[1]) / L) * w, Q[i][1] + ((q[0] - p[0]) / L) * w]);
    B.unshift([Q[i][0] + ((q[1] - p[1]) / L) * w, Q[i][1] - ((q[0] - p[0]) / L) * w]);
  }
  poly(c, [...A, ...B], col);
  return Q[Math.min(m, Q.length - 1)];
}
/** Sand running through a glass: k is how much has fallen. */
export function hourglass(c, x, y, s, k, { sand = '#ffc45c', glass = 'rgba(255,255,255,.28)', wood = ['#d98a5a', '#8a3f58'], t = 0 } = {}) {
  const w = 130 * s;
  const h = 210 * s;
  const G = (cc) => {
    cc.moveTo(x - w, y - h);
    cc.lineTo(x + w, y - h);
    cc.bezierCurveTo(x + w, y - h * 0.4, x + 12 * s, y - h * 0.24, x + 9 * s, y);
    cc.bezierCurveTo(x + 12 * s, y + h * 0.24, x + w, y + h * 0.4, x + w, y + h);
    cc.lineTo(x - w, y + h);
    cc.bezierCurveTo(x - w, y + h * 0.4, x - 12 * s, y + h * 0.24, x - 9 * s, y);
    cc.bezierCurveTo(x - 12 * s, y - h * 0.24, x - w, y - h * 0.4, x - w, y - h);
  };
  shapeOf(c, G, glass);
  inside(c, G, () => {
    const top = y - h * mix(0.82, 0.08, k);
    if (k < 0.99) rr(c, x - w, top, w * 2, y - top, 0, sand);
    if (k < 0.99) rr(c, x - w, top, w * 2, 8 * s, 0, cmix(sand, '#ffffff', 0.4));
    const H = h * mix(0.04, 0.72, k);
    poly(c, [[x - w * 1.3, y + h], [x, y + h - H * 1.25], [x + w * 1.3, y + h]], sand);
    if (k > 0.01 && k < 0.99) line(c, [[x, y], [x, y + h]], 6 * s, sand);
  });
  for (const q of [-1, 1]) {
    rr(c, x - w * 1.2, y + q * h - 16 * s, w * 2.4, 32 * s, 12 * s, lg(c, x - w, 0, x + w, 0, wood));
    line(c, [[x + q * w * 1.08, y - h], [x + q * w * 1.08, y + h]], 14 * s, q < 0 ? wood[0] : wood[1]);
  }
}
/** Clouds with flat bellies and round ends, stacked bars of color. */
export const bars = (c, x, y, s, col, a = 1) => {
  c.save();
  c.globalAlpha *= a;
  for (const [dx, dy, w] of [[-60, 0, 260], [20, -34, 200], [-10, 34, 190]]) rr(c, x + (dx - w / 2) * s, y + dy * s, w * s, 34 * s, 17 * s, col);
  c.restore();
};
/** Mountains in other shapes: round loaves, needles, steps, striped slopes. */
export function mount(c, x, y, w, h, kind, [a, b, d]) {
  const trace = (cc) => {
    if (kind === 'loaf') {
      cc.moveTo(x - w / 2, y);
      cc.bezierCurveTo(x - w * 0.46, y - h * 1.1, x - w * 0.1, y - h, x, y - h);
      cc.bezierCurveTo(x + w * 0.2, y - h, x + w * 0.46, y - h * 0.9, x + w / 2, y);
    } else if (kind === 'needle') {
      cc.moveTo(x - w / 2, y);
      cc.bezierCurveTo(x - w * 0.16, y - h * 0.2, x - w * 0.08, y - h * 0.7, x, y - h);
      cc.bezierCurveTo(x + w * 0.05, y - h * 0.6, x + w * 0.2, y - h * 0.2, x + w / 2, y);
    } else {
      cc.moveTo(x - w / 2, y);
      cc.lineTo(x - w * 0.06, y - h);
      cc.lineTo(x + w * 0.05, y - h * 0.97);
      cc.lineTo(x + w / 2, y);
    }
    cc.closePath();
  };
  inside(c, trace, () => {
    c.fillStyle = a;
    c.fillRect(x - w, y - h, w * 2, h);
    if (kind === 'steps' || kind === 'stripes') {
      const n = 7;
      for (let i = 0; i < n; i++) {
        c.fillStyle = i % 2 ? a : d;
        const y0 = y - h + (h * i) / n;
        poly(c, [[x - w, y0 + 14], [x, y0 - 10], [x + w, y0 + 20], [x + w, y0 + h / n + 20], [x, y0 + h / n - 10], [x - w, y0 + h / n + 14]], i % 2 ? a : d);
      }
      poly(c, [[x, y - h], [x + w, y - h], [x + w, y], [x + w * 0.08, y], [x + w * 0.02, y - h * 0.5]], rgba(b, 0.55));
    } else {
      c.beginPath();
      c.moveTo(x, y - h);
      c.bezierCurveTo(x - w * 0.02, y - h * 0.7, x + w * 0.1, y - h * 0.4, x + w * 0.02, y);
      c.lineTo(x + w, y);
      c.lineTo(x + w, y - h);
      c.closePath();
      c.fillStyle = b;
      c.fill();
      if (kind === 'loaf') for (let i = 0; i < 4; i++) line(c, [[x - w * (0.3 - i * 0.06), y - h * (0.3 + i * 0.14)], [x - w * (0.12 - i * 0.04), y - h * (0.32 + i * 0.14)]], 8, d);
    }
  });
}
/** Rings spreading on water or through air. */
export const ripples = (c, x, y, t, col, { n = 4, r = 300, sq = 0.4, w = 5, sp = 0.16, a = 0.8 } = {}) => {
  for (let i = 0; i < n; i++) {
    const q = (t * sp + i / n) % 1;
    c.save();
    c.translate(x, y);
    c.scale(1, sq);
    ring(c, 0, 0, Math.max(1, r * q), w, rgba(col, a * (1 - q)));
    c.restore();
  }
};
/** A drop, falling or hanging. */
export const drop = (c, x, y, r, col, shine = '#ffffff') => {
  c.beginPath();
  c.moveTo(x, y - r * 1.9);
  c.bezierCurveTo(x + r * 0.5, y - r, x + r, y - r * 0.5, x + r, y);
  c.arc(x, y, r, 0, Math.PI);
  c.bezierCurveTo(x - r, y - r * 0.5, x - r * 0.5, y - r, x, y - r * 1.9);
  c.fillStyle = col;
  c.fill();
  if (shine) oval(c, x - r * 0.36, y + r * 0.05, r * 0.14, r * 0.34, shine, 0.3);
};
/** Dry ground in plates, with cracks between. cb(x, y, i) draws on each plate. */
export function cracked(c, s, cols, { gap = 9, seed = 1, y0 = V.top - 40, y1 = V.bot + 60, cb = null } = {}) {
  const p = (i, j) => [i * s + (j % 2 ? s * 0.5 : 0) + (rnd(i * 5.1 + j * 17 + seed) - 0.5) * s * 0.55, y0 + j * s * 0.86 + (rnd(i * 9.3 + j * 7 + seed) - 0.5) * s * 0.5];
  for (let j = 0; y0 + j * s * 0.86 < y1; j++)
    for (let i = Math.floor(V.l / s) - 1; i * s < V.r + s; i++) {
      const o = j % 2;
      const A = p(i, j);
      const B = p(i + 1, j);
      const T = [[A, B, p(i + o, j + 1)], [B, p(i + 1 + o, j + 1), p(i + o, j + 1)]];
      T.forEach((Q, q) => {
        const mx = (Q[0][0] + Q[1][0] + Q[2][0]) / 3;
        const my = (Q[0][1] + Q[1][1] + Q[2][1]) / 3;
        const I = Q.map(([x, y]) => { const L = Math.hypot(x - mx, y - my); const f = Math.max(0, 1 - gap * 1.6 / L); return [mx + (x - mx) * f, my + (y - my) * f]; });
        c.lineJoin = 'round';
        const col = cols[Math.floor(rnd(i * 3 + j * 11 + q * 5 + seed) * cols.length)];
        poly(c, I, col);
        c.lineWidth = gap * 0.8;
        c.strokeStyle = col;
        c.beginPath();
        I.forEach(([x, y], n) => c[n ? 'lineTo' : 'moveTo'](x, y));
        c.closePath();
        c.stroke();
        if (cb) cb(mx, my, i * 7 + j * 3 + q);
      });
    }
}
