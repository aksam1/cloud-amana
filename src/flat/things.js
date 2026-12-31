// Things the scenes are built from: homes, walls, tents, boats, lamps, books. (x, y) is a thing's foot, in the middle.
// No people, prophets, angels or animals are ever drawn: a story is told by its places, its things and its light.
import { TAU, V, E, clamp, mix, rnd, rgba, cmix, dk, lt, lg, vg, band, disc, oval, ring, poly, rr, line, glow, sparkle, group, once, peak, tree, LEAF, lmix, flame, FIRE } from './kit.js';

// ── palettes of an hour: a scene names one, or slides between two ──
export const P = {
  dawn: { sky: ['#3b3aa6', '#9a5cc8', '#ff9a8f', '#ffdca0'], sun: '#fff0b8', peak: ['#d8569a', '#5a2a86', '#a03f90', '#fff3e4', '#d9c3f0'], far: ['#b06ac0', '#7a4aa8'], mid: ['#8f5ab0', '#4f3590'], near: ['#5a4496', '#2a2264'], rim: '#ffd0a8', cloud: ['#ffe9dc', '#ff9fae', '#fff8ee', '#d873a8'], water: ['#ffc9b0', '#9a78d6', '#3b3a96'], star: 0.55, leaf: ['#a8b8e0', '#6f78c0', '#403f8c', '#3a2560', null], mist: '#ffd9b8' },
  day: { sky: ['#2b9be0', '#74d0ee', '#cdf3e8', '#fff2cc'], sun: '#fff6c8', peak: ['#ffa58a', '#a8508f', '#f5b48f', '#fff8ec', '#dcc8f2'], far: ['#8fdcb0', '#57b89c'], mid: ['#74d08a', '#2f9a80'], near: ['#5cc47a', '#12635f'], rim: '#eaffb4', cloud: ['#ffffff', '#c9ecf6', '#ffffff', '#8fd0e6'], water: ['#dcfff4', '#5fd6de', '#2a8fc4'], star: 0, leaf: LEAF.green, mist: '#ffffff' },
  sand: { sky: ['#3aa0d8', '#8fd6e0', '#ffe9b0', '#ffd08a'], sun: '#fff6cc', peak: ['#ffb070', '#c05a6a', '#ffc98a', null, null], far: ['#ffd08a', '#f0a068'], mid: ['#ffbe74', '#e08058'], near: ['#f5a45c', '#a04a5a'], rim: '#fff0c0', cloud: ['#ffffff', '#ffe2c0', '#ffffff', '#f5c49a'], water: ['#e8fff0', '#5fd0d0', '#2a86b8'], star: 0, leaf: LEAF.olive, mist: '#fff0cc' },
  gold: { sky: ['#6a3fb0', '#f0708a', '#ffb060', '#ffe6a0'], sun: '#fff4c0', peak: ['#ff8f6a', '#8f2f7a', '#ffb87a', '#fff0d8', '#e8b8d8'], far: ['#f59a78', '#c8587f'], mid: ['#e07a70', '#8f3a7c'], near: ['#b0507a', '#4a1d5e'], rim: '#ffe6a8', cloud: ['#fff0d0', '#ff9f8a', '#fff8e4', '#e0607f'], water: ['#ffe0a8', '#f08a80', '#8a3f8f'], star: 0.1, leaf: ['#ffd98a', '#d98a5a', '#8f3f68', '#4f2454', null], mist: '#ffe2a8' },
  dusk: { sky: ['#1e1460', '#5a2a92', '#c9538f', '#ff9a72'], sun: '#ffdca0', peak: ['#c23c7a', '#5a1a66', '#e8607a', null, null], far: ['#9a3f8a', '#642a7c'], mid: ['#74307f', '#3d1a62'], near: ['#4f2270', '#200e44'], rim: '#ff9f86', cloud: ['#ffc4b8', '#c2589a', '#ffe0d4', '#7a3490'], water: ['#ffa890', '#8f4a9f', '#33206e'], star: 0.6, leaf: ['#8a6ac0', '#5a4298', '#33246a', '#2a1648', null], mist: '#ff9f90' },
  night: { sky: ['#0b0736', '#1c1460', '#33308f', '#5a5ab8'], sun: '#dfe6ff', peak: ['#4a4fb0', '#23226e', '#3a3f9c', '#c9d4ff', '#8f98dc'], far: ['#3a3f98', '#272a74'], mid: ['#2c3184', '#1a1a58'], near: ['#20246c', '#0e0d3a'], rim: '#8fa0f0', cloud: ['#8f9aea', '#4448a4', '#c4ccff', '#262a74'], water: ['#7f98ec', '#34449f', '#151a58'], star: 1, leaf: LEAF.night, mist: '#7f8fe8' },
  storm: { sky: ['#131238', '#2a2a5e', '#4a4a80', '#6f6a98'], sun: '#c0c8e8', peak: ['#5f5a90', '#2c2858', '#4a467c', null, null], far: ['#4f4c84', '#36336a'], mid: ['#403d74', '#24214e'], near: ['#302d60', '#141232'], rim: '#8f8cc0', cloud: ['#7f7cb0', '#3f3c72', '#a8a6d0', '#24224e'], water: ['#7f8cc0', '#3a4684', '#161a48'], star: 0, leaf: ['#5f7a94', '#3f5578', '#262f56', '#1c173a', null], mist: '#8f90c0' },
  ash: { sky: ['#3a3648', '#6f6878', '#a89c9c', '#d8c8b8'], sun: '#fff0dc', peak: ['#a89498', '#5f5268', '#b8a49c', null, null], far: ['#a8989c', '#7f7080'], mid: ['#8a7c86', '#5a4e66'], near: ['#6a5e70', '#322a44'], rim: '#e8d8c8', cloud: ['#e0d6d0', '#9a8e98', '#f4ece4', '#685e70'], water: ['#d0d4d8', '#7f8a9c', '#3a4058'], star: 0, leaf: LEAF.dry, mist: '#e8dccc' },
  ember: { sky: ['#1a0838', '#5a1058', '#c2284f', '#ff7a42'], sun: '#ffd98a', peak: ['#d8366a', '#6d1758', '#ff7a4d', null, null], far: ['#a51f56', '#6a1455'], mid: ['#7a1a58', '#3d0c46'], near: ['#4f1048', '#1c0630'], rim: '#ff9a5c', cloud: ['#ff9a7a', '#a82a5c', '#ffc8a0', '#5a1450'], water: ['#ff9a6a', '#a82a5c', '#3d0c46'], star: 0.4, leaf: ['#b8486a', '#7a2458', '#451040', '#260a30', null], mist: '#ff8a5a' },
  heaven: { sky: ['#4a34b8', '#a06ae0', '#ffb0b8', '#ffeac0'], sun: '#fff6d8', peak: ['#d8a0e8', '#8a5ac8', '#f0b8e0', '#ffffff', '#e8d8ff'], far: ['#c89af0', '#9a6ad8'], mid: ['#e0a0dc', '#a864c4'], near: ['#c878c0', '#6a3a9c'], rim: '#fff0d8', cloud: ['#fff6ea', '#ffc2c0', '#ffffff', '#e08fc0'], water: ['#fff0dc', '#d8a8f0', '#7a5ad0'], star: 0.5, leaf: LEAF.blossom, mist: '#fff0d8' },
  deep: { sky: ['#0a3a6a', '#0c2a5a', '#0a1a48', '#060c30'], sun: '#a8f0ff', peak: ['#1a5a80', '#0c2a5a', '#14406a', null, null], far: ['#145078', '#0c3462'], mid: ['#0f3c68', '#0a2450'], near: ['#0c2a56', '#060f34'], rim: '#4fc0d8', cloud: ['#2a80a8', '#0f4470', '#5fd0e8', '#0a2a54'], water: ['#3a9ac0', '#14507f', '#08204c'], star: 0, leaf: ['#2fa89c', '#157080', '#0a3e62', '#0a2448', null], mist: '#4fb8d8' },
  green: { sky: ['#36b0d0', '#9ae6d4', '#f0fbd0', '#fff0b8'], sun: '#fffad0', peak: ['#9adfb0', '#3f9a90', '#7fd0a0', '#ffffff', '#cdeee6'], far: ['#a8ecae', '#6acb9c'], mid: ['#7fdc86', '#3aa87c'], near: ['#5cca76', '#156a5c'], rim: '#f4ffc0', cloud: ['#ffffff', '#d4f6ea', '#ffffff', '#9adcd0'], water: ['#e6fff2', '#62dcd8', '#2a94c0'], star: 0, leaf: LEAF.green, mist: '#ffffff' },
};
P.eve = { sky: ['#4a7ad0', '#b89ae0', '#ffc0a8', '#ffe8b0'], sun: '#fff4c4', peak: ['#ffa08c', '#94508f', '#f0a898', '#fff4e6', '#dcc4ee'], far: ['#c8d898', '#7ab090'], mid: ['#a8cc7a', '#4f9a80'], near: ['#8abf70', '#2a5a62'], rim: '#fff2b0', cloud: ['#fff6ea', '#ffc4b4', '#ffffff', '#e8a0b4'], water: ['#ffeccc', '#8ac8d8', '#3a7ab8'], star: 0.05, leaf: ['#e0ec8a', '#86bf6a', '#3f8a6c', '#6f3a5a', null], mist: '#ffe8c4' };
// some hours are only pretty by way of another: broad day reaches night through a sunset, never through grey
const VIA = { 'green|gold': 'eve', 'day|gold': 'eve', 'green|dusk': 'gold', 'day|dusk': 'gold', 'sand|dusk': 'gold', 'green|night': 'dusk', 'day|night': 'dusk', 'sand|night': 'dusk', 'gold|night': 'dusk', 'dawn|green': 'eve', 'dawn|day': 'eve' };
const pm = new Map();
/** The hour between two hours: pmix('night', 'dawn', 0.4). */
export function pmix(a, b, t) {
  t = Math.round(clamp(t) * 48) / 48;
  if (t === 0) return P[a];
  if (t === 1) return P[b];
  const v0 = VIA[`${a}|${b}`] || VIA[`${b}|${a}`];
  if (v0) return t < 0.5 ? pmix(a, v0, t * 2) : pmix(v0, b, t * 2 - 1);
  const k = a + b + t;
  let v = pm.get(k);
  if (!v) {
    const A = P[a];
    const B = P[b];
    v = {};
    for (const q of Object.keys(A)) v[q] = Array.isArray(A[q]) ? A[q].map((x, i) => (x && B[q][i] ? cmix(x, B[q][i], t) : (t > 0.5 ? B[q][i] : x) || null)) : typeof A[q] === 'number' ? mix(A[q], B[q], t) : cmix(A[q], B[q], t);
    pm.set(k, v);
  }
  return v;
}
/** An hour run through several: pmany([['night', 0], ['dawn', 0.4], ['day', 1]], t). */
export function pmany(L, t) {
  for (let i = 1; i < L.length; i++) if (t <= L[i][1]) return pmix(L[i - 1][0], L[i][0], (t - L[i - 1][1]) / (L[i][1] - L[i - 1][1]));
  return P[L[L.length - 1][0]];
}
export const K = (p) => ({ lit: p.peak[0], dark: p.peak[1], foot: p.peak[2], cap: p.peak[3], capD: p.peak[4] });

// ── stone and clay ──
export const MAT = {
  mud: { a: '#f0a874', b: '#b0587a', r: '#ffe0b0', d: '#5a2456', w: '#ffd873' },
  sand: { a: '#ffd598', b: '#d08a78', r: '#fff2cc', d: '#7a3a5e', w: '#ffe08a' },
  lime: { a: '#ffeecf', b: '#d9a9b0', r: '#ffffff', d: '#7a4a78', w: '#ffd873' },
  red: { a: '#f5805e', b: '#9a3568', r: '#ffc49a', d: '#4a1748', w: '#ffd06a' },
  white: { a: '#ffffff', b: '#c4b8ea', r: '#ffffff', d: '#5a4aa0', w: '#ffe08a' },
  grey: { a: '#c4b8c8', b: '#7a6c90', r: '#ece4ec', d: '#3a2e54', w: '#ffd873' },
  dark: { a: '#6a5aa0', b: '#352a68', r: '#a898e0', d: '#17103c', w: '#ffd06a' },
  gold: { a: '#ffe08a', b: '#d98a3a', r: '#fff8d0', d: '#8a3f3a', w: '#fff6d0' },
  wood: { a: '#d98a5a', b: '#8a3f58', r: '#ffd0a0', d: '#4a1f40', w: '#ffd873' },
  blue: { a: '#4f8ae8', b: '#2a3f9c', r: '#b8dcff', d: '#141c5a', w: '#ffd873' },
  reed: { a: '#e8c07a', b: '#a8685a', r: '#fff0c0', d: '#5a2f4a', w: '#ffd873' },
};
const mm = new Map();
/** A material at an hour: shade('mud', P.night) leans every colour toward the night. */
export function shade(m, p, amount = 0.45) {
  const M = typeof m === 'string' ? MAT[m] : m;
  if (!p || amount === 0) return M;
  const k = `${typeof m === 'string' ? m : JSON.stringify(m)}${p.near[0]}${p.sky[3]}${amount}`;
  let v = mm.get(k);
  if (!v) {
    const bright = p === P.day || p === P.sand || p === P.green || p === P.eve;
    const q = bright ? 0 : amount;
    v = { a: cmix(M.a, p.far[0], q), b: cmix(M.b, p.near[0], q), r: cmix(M.r, p.rim, q), d: cmix(M.d, p.near[1], q * 0.7), w: M.w };
    if (mm.size > 600) mm.clear();
    mm.set(k, v);
  }
  return v;
}

/** One building. roof: flat, step, cren (battlements), dome, gable, pylon, reed. `lit` 0–1 lights its windows. */
export function house(c, x, y, w, h, M = MAT.mud, { roof = 'flat', door = 1, win = 2, lit = 0, seed = 1, side = 0.26 } = {}) {
  const L = x - w / 2;
  const T = y - h;
  const slope = roof === 'pylon' ? w * 0.09 : 0;
  if (roof === 'reed') {
    c.beginPath();
    c.moveTo(L, y);
    c.bezierCurveTo(L, y - h * 0.8, L + w * 0.24, T, x, T);
    c.bezierCurveTo(x + w * 0.26, T, L + w, y - h * 0.8, L + w, y);
    c.closePath();
    c.fillStyle = vg(c, T, y, [M.r, M.a, M.b]);
    c.fill();
    c.save();
    c.clip();
    for (let i = 1; i < 5; i++) line(c, [[L, T + (h * i) / 5], [L + w, T + (h * i) / 5 + 3]], 3, rgba(M.b, 0.5));
    poly(c, [[x + w * 0.16, T], [L + w, T], [L + w, y], [x + w * 0.24, y]], rgba(M.b, 0.45));
    c.restore();
  } else {
    if (roof === 'dome') {
      c.beginPath();
      c.arc(x, T + 2, w * 0.36, Math.PI, 0);
      c.fillStyle = lg(c, x - w * 0.36, 0, x + w * 0.36, 0, [M.r, M.a, M.b]);
      c.fill();
    }
    if (roof === 'gable') poly(c, [[L - w * 0.07, T + 2], [x, T - h * 0.3], [L + w * 1.07, T + 2]], lg(c, L, 0, L + w, 0, [M.a, M.b]));
    c.beginPath();
    c.moveTo(L, y);
    c.lineTo(L + slope, T);
    c.lineTo(L + w - slope, T);
    c.lineTo(L + w, y);
    c.closePath();
    c.fillStyle = vg(c, T, y, [M.a, cmix(M.a, M.b, 0.35)]);
    c.fill();
    poly(c, [[L + w * (1 - side) - slope * 0.3, T], [L + w - slope, T], [L + w, y], [L + w * (1 - side), y]], rgba(M.b, 0.85));
    if (roof === 'cren') {
      const n = Math.max(3, Math.round(w / 26));
      for (let i = 0; i < n; i++) rr(c, L + ((i + 0.14) * w) / n, T - h * 0.09 - 3, (w / n) * 0.62, h * 0.1 + 5, 2, i / n > 1 - side ? M.b : M.a);
    } else if (roof === 'flat' || roof === 'dome') rr(c, L - w * 0.03, T - 5, w * 1.06, Math.min(12, h * 0.09) + 4, 3, M.r);
    else if (roof === 'step') {
      rr(c, L + w * 0.12, T - h * 0.2, w * 0.56, h * 0.22, 2, M.a);
      rr(c, L + w * 0.5, T - h * 0.2, w * 0.18, h * 0.22, 0, rgba(M.b, 0.8));
      rr(c, L - w * 0.03, T - 4, w * 1.06, 10, 3, M.r);
    } else if (roof === 'pylon') rr(c, L + slope - w * 0.05, T - h * 0.06, w * 1.1 - slope * 2, h * 0.08, 3, M.r);
  }
  if (door) {
    const dw = Math.min(w * 0.26, h * 0.34);
    const dh = Math.min(h * 0.56, dw * 1.9);
    const dx = roof === 'reed' ? x - dw / 2 : L + w * 0.2;
    c.beginPath();
    c.moveTo(dx, y);
    c.lineTo(dx, y - dh + dw / 2);
    c.arc(dx + dw / 2, y - dh + dw / 2, dw / 2, Math.PI, 0);
    c.lineTo(dx + dw, y);
    c.closePath();
    c.fillStyle = lit > 0 ? cmix(M.d, M.w, lit * 0.8) : M.d;
    c.fill();
  }
  for (let i = 0; i < win; i++) {
    const q = Math.max(4, Math.min(w * 0.1, h * 0.12));
    const wx = L + w * (win === 1 ? 0.58 : 0.5 + (i % 2) * 0.17);
    const wy = T + h * (0.22 + 0.24 * Math.floor(i / 2)) + (i % 2) * 2;
    const on = lit * (rnd(seed * 9 + i) > 0.15 ? 1 : 0.2);
    rr(c, wx, wy, q, q * 1.5, [q / 2, q / 2, 1, 1], cmix(M.d, M.w, on));
  }
}
/** A row of buildings from x0 to x1 standing on y. style sets the shapes of its age. */
const STYLE = {
  hut: { m: 'reed', roofs: ['reed'], w: [70, 110], h: [56, 84], win: 0 },
  village: { m: 'mud', roofs: ['flat', 'flat', 'dome'], w: [80, 130], h: [60, 100], win: 1 },
  town: { m: 'mud', roofs: ['flat', 'cren', 'step'], w: [76, 140], h: [90, 190], win: 3 },
  city: { m: 'sand', roofs: ['pylon', 'flat', 'pylon'], w: [90, 170], h: [110, 230], win: 3 },
  assyrian: { m: 'mud', roofs: ['cren', 'cren', 'step'], w: [90, 160], h: [120, 240], win: 3 },
  stone: { m: 'lime', roofs: ['flat', 'step', 'dome'], w: [80, 140], h: [90, 170], win: 3 },
  desert: { m: 'sand', roofs: ['flat', 'flat', 'dome'], w: [80, 130], h: [54, 96], win: 1 },
  rock: { m: 'red', roofs: ['flat', 'step'], w: [90, 140], h: [90, 170], win: 2 },
};
export function town(c, { x0 = V.l, x1 = V.r, y, style = 'town', seed = 1, lit = 0, s = 1, p = null, m = null, a = 1, amt = 0.45, key = '' }) {
  const S = STYLE[style];
  const M = shade(m || S.m, p, amt);
  const H = S.h[1] * s * 1.35;
  const draw = (g, on) => {
    let x = x0;
    let i = 0;
    while (x < x1) {
      const q = seed * 37 + i;
      const w = mix(S.w[0], S.w[1], rnd(q)) * s;
      const h = mix(S.h[0], S.h[1], rnd(q + 0.3)) * s;
      house(g, x + w / 2, y + 2, w, h, i % 3 === 1 ? { ...M, a: cmix(M.a, M.b, 0.18) } : M, { roof: S.roofs[Math.floor(rnd(q + 0.6) * S.roofs.length)], door: rnd(q + 0.8) > 0.35 ? 1 : 0, win: S.win, lit: on, seed: q });
      x += w * (0.9 + 0.16 * rnd(q + 0.45));
      i++;
    }
  };
  const k = `town${style}${x0}|${x1}|${y}|${seed}|${s}|${M.a}${M.b}${key}`;
  once(c, k, x0 - 20, y - H, x1 - x0 + 200, H + 6, (g) => draw(g, 0), a);
  if (lit > 0) once(c, `${k}lit`, x0 - 20, y - H, x1 - x0 + 200, H + 6, (g) => draw(g, 1), a * lit);
}
/** A long wall with battlements, towers and a gate at gx (gate 0 none, open 0–1). */
export function wall(c, { x0 = V.l - 20, x1 = V.r + 20, y, h, M = MAT.mud, gx = null, gw = 120, towers = 0, open = 0, light = 0, cren = 1 }) {
  c.fillStyle = vg(c, y - h, y, [M.a, cmix(M.a, M.b, 0.5)]);
  c.fillRect(x0, y - h, x1 - x0, h);
  if (cren) for (let x = Math.ceil(x0 / 34) * 34; x < x1 - 12; x += 34) rr(c, x, y - h - 15, 21, 18, 2, M.a);
  c.fillStyle = rgba(M.b, 0.22);
  for (let r = 0; r * 26 < h - 14; r++) for (let x = Math.ceil((x0 - (r % 2) * 30) / 78) * 78 + (r % 2) * 30; x < x1 - 40; x += 78) c.fillRect(x, y - h + 18 + r * 26, 34, 4);
  c.fillStyle = M.r;
  c.fillRect(x0, y - h, x1 - x0, 5);
  for (let i = 0; i < towers; i++) house(c, x0 + ((i + 0.5) * (x1 - x0)) / towers, y, h * 0.62, h * 1.4, M, { roof: 'cren', door: 0, win: 1, seed: i });
  if (gx !== null) {
    house(c, gx - gw * 0.86, y, gw * 0.62, h * 1.36, M, { roof: 'cren', door: 0, win: 1 });
    house(c, gx + gw * 0.86, y, gw * 0.62, h * 1.36, M, { roof: 'cren', door: 0, win: 1 });
    arch(c, gx, y, gw, h * 0.92, light > 0 ? cmix(M.d, '#ffe6a0', light) : M.d);
    if (open < 1) for (const d of [-1, 1]) {
      const w = (gw / 2) * (1 - open * 0.8);
      c.save();
      c.beginPath();
      archPath(c, gx, y, gw, h * 0.92);
      c.clip();
      rr(c, d < 0 ? gx - gw / 2 : gx + gw / 2 - w, y - h, w - 1, h, 0, lg(c, gx - gw / 2, 0, gx + gw / 2, 0, [MAT.wood.a, MAT.wood.b]));
      for (let i = 0; i < 4; i++) disc(c, d < 0 ? gx - gw / 2 + w * 0.76 : gx + gw / 2 - w * 0.76, y - h * (0.16 + i * 0.18), 4, '#ffd98a');
      c.restore();
    }
  }
}
export function archPath(c, x, y, w, h, point = 0.16) {
  const r = w / 2;
  c.moveTo(x - r, y);
  c.lineTo(x - r, y - h + r);
  c.bezierCurveTo(x - r, y - h + r * 0.4, x - r * 0.5, y - h + r * 0.1, x, y - h - r * point);
  c.bezierCurveTo(x + r * 0.5, y - h + r * 0.1, x + r, y - h + r * 0.4, x + r, y - h + r);
  c.lineTo(x + r, y);
  c.closePath();
}
export const arch = (c, x, y, w, h, f) => {
  c.beginPath();
  archPath(c, x, y, w, h);
  c.fillStyle = f;
  c.fill();
};
/** A column with base and capital. cap: plain, lotus, scroll. top 0–1 is how much of it stands. */
export function column(c, x, y, w, h, M = MAT.sand, { cap = 'plain', top = 1, broken = 0 } = {}) {
  const H = h * top;
  if (H < 4) return;
  rr(c, x - w * 0.78, y - w * 0.36, w * 1.56, w * 0.38, 3, lg(c, x - w, 0, x + w, 0, [M.r, M.b]));
  c.beginPath();
  c.moveTo(x - w / 2, y - w * 0.34);
  c.lineTo(x - w * 0.42, y - H);
  if (broken) {
    c.lineTo(x - w * 0.12, y - H - w * 0.3);
    c.lineTo(x + w * 0.1, y - H + w * 0.16);
    c.lineTo(x + w * 0.42, y - H - w * 0.12);
  } else c.lineTo(x + w * 0.42, y - H);
  c.lineTo(x + w / 2, y - w * 0.34);
  c.closePath();
  c.fillStyle = lg(c, x - w / 2, 0, x + w / 2, 0, [[0, M.a], [0.3, M.r], [0.55, M.a], [1, M.b]]);
  c.fill();
  c.fillStyle = rgba(M.b, 0.28);
  for (const q of [-0.22, 0.02, 0.24]) c.fillRect(x + w * q, y - H + 6, w * 0.06, Math.max(0, H - w * 0.4));
  if (broken || top < 1) return;
  if (cap === 'lotus') {
    c.beginPath();
    c.moveTo(x - w * 0.42, y - h + w * 0.1);
    c.quadraticCurveTo(x - w * 0.5, y - h - w * 0.4, x - w * 0.95, y - h - w * 0.66);
    c.lineTo(x + w * 0.95, y - h - w * 0.66);
    c.quadraticCurveTo(x + w * 0.5, y - h - w * 0.4, x + w * 0.42, y - h + w * 0.1);
    c.closePath();
    c.fillStyle = lg(c, x - w, 0, x + w, 0, [M.r, M.a, M.b]);
    c.fill();
    rr(c, x - w * 0.9, y - h - w * 0.84, w * 1.8, w * 0.24, 3, M.a);
  } else {
    rr(c, x - w * 0.66, y - h - w * 0.12, w * 1.32, w * 0.26, 4, lg(c, x - w, 0, x + w, 0, [M.r, M.b]));
    rr(c, x - w * 0.82, y - h - w * 0.36, w * 1.64, w * 0.28, 3, lg(c, x - w, 0, x + w, 0, [M.r, M.a, M.b]));
    if (cap === 'scroll') for (const d of [-1, 1]) {
      disc(c, x + d * w * 0.72, y - h - w * 0.02, w * 0.22, M.r);
      disc(c, x + d * w * 0.72, y - h - w * 0.02, w * 0.11, M.b);
    }
  }
}
export const colonnade = (c, xs, y, w, h, M, o = {}) => {
  xs.forEach((x) => column(c, x, y, w, h, M, o));
  if (o.beam) {
    rr(c, xs[0] - w * 1.1, y - h - w * (o.cap === 'lotus' ? 1.3 : 0.8), xs[xs.length - 1] - xs[0] + w * 2.2, w * 0.5, 3, vg(c, y - h - w, y - h, [M.r, M.a]));
    rr(c, xs[0] - w * 1.1, y - h - w * (o.cap === 'lotus' ? 0.9 : 0.42), xs[xs.length - 1] - xs[0] + w * 2.2, w * 0.1, 0, M.b);
  }
};
/** A stepped temple tower. */
export function ziggurat(c, x, y, w, h, M = MAT.mud, { n = 4, fire = 0, t = 0 } = {}) {
  for (let i = 0; i < n; i++) {
    const W = w * (1 - i * (0.72 / n));
    const H = h / n;
    const Y = y - i * H;
    poly(c, [[x - W / 2, Y], [x - W * 0.47, Y - H], [x + W * 0.47, Y - H], [x + W / 2, Y]], vg(c, Y - H, Y, [M.a, cmix(M.a, M.b, 0.4)]));
    poly(c, [[x + W * 0.24, Y], [x + W * 0.23, Y - H], [x + W * 0.47, Y - H], [x + W / 2, Y]], rgba(M.b, 0.7));
    rr(c, x - W * 0.48, Y - H - 3, W * 0.96, 8, 2, M.r);
    for (let j = 0; j < 7 - i; j++) rr(c, x - W * 0.42 + j * W * 0.1, Y - H * 0.74, W * 0.03, H * 0.56, 0, rgba(M.b, 0.35));
  }
  poly(c, [[x - w * 0.09, y], [x - w * 0.045, y - h], [x + w * 0.045, y - h], [x + w * 0.09, y]], vg(c, y - h, y, [M.r, M.a]));
  for (let i = 1; i < 16; i++) line(c, [[x - w * mix(0.09, 0.045, i / 16), y - (h * i) / 16], [x + w * mix(0.09, 0.045, i / 16), y - (h * i) / 16]], 2.5, rgba(M.b, 0.5));
  house(c, x, y - h, w * 0.2, h * 0.24, M, { roof: 'cren', win: 0, lit: fire });
  if (fire) flame(c, x, y - h * 1.26, h * 0.16 * fire, t, FIRE.slice(0, 3), { halo: '#ff8a3a' });
}
/** The great tombs of Egypt. */
export const pyramid = (c, x, y, w, h, M = MAT.sand) => {
  poly(c, [[x - w / 2, y], [x - w * 0.02, y - h], [x + w * 0.16, y]], lg(c, x - w / 2, 0, x + w * 0.16, 0, [M.a, M.r]));
  poly(c, [[x - w * 0.02, y - h], [x + w / 2, y], [x + w * 0.16, y]], vg(c, y - h, y, [M.b, cmix(M.b, M.a, 0.35)]));
  for (let i = 1; i < 7; i++) line(c, [[x - w * 0.02 - ((w * 0.48) * i) / 7, y - h + (h * i) / 7], [x - w * 0.02 + (w * 0.18 * i) / 7, y - h + (h * i) / 7]], 2, rgba(M.b, 0.3));
};
/** An idol: a plain standing stone, never a figure. */
export function idol(c, x, y, w, h, M = MAT.grey, { broken = 0, seed = 1, gild = 0 } = {}) {
  const draw = (g) => {
    g.beginPath();
    g.moveTo(-w * 0.5, 0);
    g.lineTo(-w * 0.4, -h * 0.84);
    g.quadraticCurveTo(-w * 0.36, -h, 0, -h);
    g.quadraticCurveTo(w * 0.36, -h, w * 0.4, -h * 0.84);
    g.lineTo(w * 0.5, 0);
    g.closePath();
    g.fillStyle = lg(g, -w / 2, 0, w / 2, 0, [M.r, M.a, M.b]);
    g.fill();
    rr(g, -w * 0.42, -h * 0.74, w * 0.84, h * 0.045, 2, gild ? '#ffd76a' : rgba(M.b, 0.6));
    rr(g, -w * 0.44, -h * 0.24, w * 0.88, h * 0.045, 2, gild ? '#ffd76a' : rgba(M.b, 0.6));
  };
  if (broken <= 0) {
    rr(c, x - w * 0.72, y - h * 0.06, w * 1.44, h * 0.08, 3, M.b);
    group(c, { x, y: y - h * 0.05 }, draw);
    return;
  }
  rr(c, x - w * 0.72, y - h * 0.06, w * 1.44, h * 0.08, 3, M.b);
  const cut = [-h, -h * 0.68, -h * 0.4, 0];
  for (let i = 0; i < 3; i++) {
    const d = i === 2 ? 0 : broken;
    const side = rnd(seed + i) > 0.5 ? 1 : -1;
    group(c, { x: x + side * d * w * (0.7 + 0.5 * i), y: y - h * 0.05 + d * (i === 0 ? h * 0.66 : h * 0.34) * E.in(clamp(d)), r: side * d * (1.1 - i * 0.4) }, (g) => {
      g.beginPath();
      g.moveTo(-w, cut[i + 1] + 8);
      g.lineTo(-w * 0.2, cut[i + 1] - 10);
      g.lineTo(w * 0.15, cut[i + 1] + 8);
      g.lineTo(w, cut[i + 1] - 6);
      g.lineTo(w, cut[i] - 6);
      g.lineTo(w * 0.15, cut[i] + 8);
      g.lineTo(-w * 0.2, cut[i] - 10);
      g.lineTo(-w, cut[i] + 8);
      g.clip();
      draw(g);
    });
  }
}
/** The House in Makkah. built 0–1 raises its courses; robe 0–1 lays the black cloth. */
export function kaaba(c, x, y, s = 1, { built = 1, robe = 0, M = MAT.grey } = {}) {
  const w = 230 * s;
  const h = 250 * s;
  const H = h * built;
  const n = 9;
  rr(c, x - w * 0.62, y - 8 * s, w * 1.3, 14 * s, 4, M.b);
  for (let i = 0; i < n * built; i++) {
    const yy = y - 6 * s - ((i + 1) * h) / n;
    const part = clamp(n * built - i);
    for (let j = 0; j < 5; j++) {
      const bw = w / 5;
      const o = i % 2 ? bw * 0.5 : 0;
      const xx = x - w / 2 + j * bw + o;
      const ww = Math.min(bw, x + w / 2 - xx);
      if (j / 5 > part) continue;
      if (j === 0 && o) rr(c, x - w / 2 + 1, yy, o - 2, h / n - 2, 3, cmix(M.a, M.b, 0.12));
      rr(c, xx + 1, yy, ww - 2, h / n - 2, 3, cmix(M.a, M.b, 0.3 * rnd(i * 7 + j)));
    }
  }
  poly(c, [[x + w / 2, y - 6 * s], [x + w * 0.66, y - 26 * s], [x + w * 0.66, y - H - 16 * s], [x + w / 2, y - H - 6 * s]], M.b);
  if (built >= 0.99) poly(c, [[x - w / 2, y - h - 6 * s], [x - w * 0.34, y - h - 22 * s], [x + w * 0.66, y - h - 22 * s], [x + w / 2, y - h - 6 * s]], M.r);
  if (built > 0.4 && robe < 1) rr(c, x - w * 0.12, y - h * 0.62 * Math.min(1, built * 1.3), w * 0.26, h * 0.42 * Math.min(1, built), [4, 4, 0, 0], M.d);
  if (robe > 0) {
    const R = (h + 2) * robe;
    c.fillStyle = vg(c, y - h, y, ['#2a2350', '#17123a']);
    c.fillRect(x - w / 2 - 2, y - h - 6 * s, w + 3, R);
    poly(c, [[x + w / 2, y - h - 6 * s], [x + w * 0.66 + 2, y - h - 20 * s], [x + w * 0.66 + 2, y - h - 20 * s + R], [x + w / 2, y - h - 6 * s + R]], '#100c2c');
    if (robe > 0.36) {
      c.fillStyle = '#ffd36b';
      c.fillRect(x - w / 2 - 2, y - h * 0.74, w + 3, 20 * s);
      poly(c, [[x + w / 2, y - h * 0.74], [x + w * 0.66 + 2, y - h * 0.74 - 14 * s], [x + w * 0.66 + 2, y - h * 0.74 + 6 * s], [x + w / 2, y - h * 0.74 + 20 * s]], '#d9973a');
      for (let i = 0; i < 9; i++) disc(c, x - w / 2 + 14 * s + (i * (w - 28 * s)) / 8, y - h * 0.74 + 10 * s, 4 * s, '#8a4a2a');
    }
    if (robe > 0.7) rr(c, x - w * 0.12, y - h * 0.56, w * 0.26, h * 0.42, 3, '#ffcf62');
  }
}

/** A house front cut into the rock. k 0–1 is how far it has been carved; lit 0–1 its lamp. */
export function facade(c, x, y, w, h, M = MAT.red, { k = 1, lit = 0, steps: st = 1 } = {}) {
  if (k <= 0.01) return;
  const q = (a, b) => clamp((k - a) / (b - a));
  const H = h * q(0, 0.5);
  rr(c, x - w / 2, y - h, w, H, 3, vg(c, y - h, y, [cmix(M.a, M.r, 0.45), M.a]));
  rr(c, x - w / 2, y - h, w * 0.07, H, 0, rgba(M.d, 0.5));
  rr(c, x - w / 2, y - h, w, Math.min(H, h * 0.03), 0, rgba(M.d, 0.55));
  if (st && q(0.4, 0.7) > 0) for (const d of [-1, 1]) for (let i = 0; i < 4; i++) { const a = q(0.4 + i * 0.05, 0.6 + i * 0.05); rr(c, d < 0 ? x - w * 0.42 : x + w * (0.42 - 0.085 * (4 - i)), y - h * (0.94 - i * 0.05), w * 0.085 * (4 - i) * a, h * 0.05, 0, rgba(M.b, 0.75)); }
  const e = q(0.5, 0.8);
  if (e > 0) {
    rr(c, x - w * 0.46 * e, y - h * 0.7, w * 0.92 * e, h * 0.045, 2, M.r);
    rr(c, x - w * 0.46 * e, y - h * 0.655, w * 0.92 * e, h * 0.03, 0, rgba(M.d, 0.45));
    for (const d of [-0.36, 0.36]) rr(c, x + w * (d - 0.05), y - h * 0.63, w * 0.1, h * 0.63 * e, 2, lg(c, x + w * (d - 0.05), 0, x + w * (d + 0.05), 0, [M.r, M.b]));
  }
  const d = q(0.7, 1);
  if (d > 0) {
    poly(c, [[x - w * 0.2, y - h * 0.44], [x, y - h * 0.57 * (0.8 + 0.2 * d)], [x + w * 0.2, y - h * 0.44]], M.r);
    if (lit) glow(c, x, y - h * 0.2, w * 0.7, '#ffc56b', 0.7 * lit);
    rr(c, x - w * 0.15, y - h * 0.42, w * 0.3, h * 0.42 * d, 0, cmix('#2c0f3a', '#ffd98a', lit * 0.9));
    rr(c, x - w * 0.15, y - h * 0.42, w * 0.05, h * 0.42 * d, 0, rgba('#1a0828', 0.55 * (1 - lit * 0.5)));
  }
}
/** A cliff that fills one side or the whole width, with ledges. */
export function cliff(c, x0, x1, top, y, M, seed = 1) {
  c.beginPath();
  c.moveTo(x0, y);
  c.lineTo(x0, top + 30 * rnd(seed));
  const n = Math.max(2, Math.round((x1 - x0) / 110));
  for (let i = 0; i <= n; i++) {
    const x = mix(x0, x1, i / n);
    const h = top + 70 * rnd(seed + i * 1.7);
    c.lineTo(x - 14, h);
    c.quadraticCurveTo(x, h - 10, x + 20, h + 4);
  }
  c.lineTo(x1, y);
  c.closePath();
  c.fillStyle = vg(c, top, y, [M.r, M.a, M.b]);
  c.fill();
  c.save();
  c.clip();
  // beds of rock, and a few deep cracks
  for (let i = 1; i < 8; i++) {
    const yy = mix(top + 40, y, i / 8) + 16 * rnd(seed + i);
    const Pt = [];
    for (let j = 0; j <= 6; j++) Pt.push([mix(x0 - 10, x1 + 10, j / 6), yy + 16 * (rnd(seed * 5 + i * 7 + j) - 0.5)]);
    line(c, Pt, 5 + 16 * rnd(seed + i * 3), rgba(i % 2 ? M.d : M.r, 0.16));
  }
  const m = Math.max(1, Math.round((x1 - x0) / 170));
  for (let i = 0; i < m; i++) {
    const x = mix(x0, x1, (i + 0.35 + 0.4 * rnd(seed + i * 2.3)) / m);
    const h = 0.35 + 0.6 * rnd(seed + i);
    poly(c, [[x, top - 60], [x + 14, mix(top, y, h * 0.45)], [x - 8, mix(top, y, h)], [x + 30, mix(top, y, h * 0.7)], [x + 26, mix(top, y, h * 0.3)], [x + 46, top - 60]], rgba(M.d, 0.26));
  }
  c.restore();
}
/** A fallen, hollow palm trunk lying on the ground. */
export function log(c, x, y, L, r, rot = 0, C = ['#d9985f', '#7a3f58'], a = 1) {
  group(c, { x, y, r: rot, a }, (g) => {
    rr(g, -L / 2, -r, L, r * 2, r * 0.6, lg(g, 0, -r, 0, r, C));
    for (let i = 0; i < L / 26; i++) line(g, [[-L / 2 + 16 + i * 26, -r + 3], [-L / 2 + 8 + i * 26, 0], [-L / 2 + 16 + i * 26, r - 3]], 4, rgba('#4a1f40', 0.4));
    oval(g, -L / 2 + 2, 0, r * 0.5, r, '#ffd6a0');
    oval(g, -L / 2 + 2, 0, r * 0.34, r * 0.74, '#2a0f38');
  });
}
/** A standing signal tower. */
export const tower = (c, x, y, w, h, M, k = 1) => {
  if (k <= 0) return;
  const H = h * k;
  poly(c, [[x - w / 2, y], [x - w * 0.34, y - H], [x + w * 0.34, y - H], [x + w / 2, y]], lg(c, x - w / 2, 0, x + w / 2, 0, [M.r, M.a, M.b]));
  for (let i = 1; i < 4; i++) rr(c, x - w * (0.5 - i * 0.04), y - (H * i) / 4, w * (1 - i * 0.08), 7, 2, rgba(M.d, 0.3));
  rr(c, x - w * 0.44, y - H - 10, w * 0.88, 14, 3, M.r);
  for (let i = 0; i < 4; i++) rr(c, x - w * 0.4 + i * w * 0.22, y - H - 26, w * 0.13, 18, 2, M.a);
};
/** A spear with its cloth, seen over a crest. */
export const banner = (c, x, y, h, col, t = 0) => {
  line(c, [[x, y], [x, y - h]], 5, '#5a2a50');
  poly(c, [[x - 7, y - h], [x, y - h - 26], [x + 7, y - h]], '#ffe6c0');
  if (col) {
    c.beginPath();
    c.moveTo(x + 2, y - h + 8);
    c.quadraticCurveTo(x + 26, y - h + 4 + 8 * Math.sin(t * 4 + x), x + 50, y - h + 16 + 6 * Math.sin(t * 4 + x + 1));
    c.lineTo(x + 2, y - h + 44);
    c.fillStyle = col;
    c.fill();
  }
};
// ── shelter and travel ──
export function tent(c, x, y, s = 1, { col = ['#7a4a8c', '#4a2a68', '#c98ab0'], lit = 0 } = {}) {
  const w = 220 * s;
  const h = 130 * s;
  if (lit) glow(c, x, y - h * 0.3, w * 0.9, '#ffc56b', 0.5 * lit, 0.7);
  c.beginPath();
  c.moveTo(x - w * 0.62, y);
  c.quadraticCurveTo(x - w * 0.36, y - h * 0.5, x - w * 0.2, y - h * 0.94);
  c.quadraticCurveTo(x, y - h * 0.8, x + w * 0.2, y - h);
  c.quadraticCurveTo(x + w * 0.36, y - h * 0.5, x + w * 0.62, y);
  c.closePath();
  c.fillStyle = vg(c, y - h, y, [col[0], col[1]]);
  c.fill();
  c.save();
  c.clip();
  for (let i = -3; i < 5; i++) poly(c, [[x + i * w * 0.2, y], [x + i * w * 0.1 - 6, y - h], [x + i * w * 0.1 + 6, y - h], [x + i * w * 0.2 + w * 0.07, y]], rgba(col[2], 0.35));
  c.restore();
  poly(c, [[x - w * 0.13, y], [x, y - h * 0.62], [x + w * 0.13, y]], cmix('#2a1244', '#ffcf73', lit));
  poly(c, [[x - w * 0.13, y], [x, y - h * 0.62], [x - w * 0.04, y]], rgba(col[1], 0.8));
  line(c, [[x - w * 0.62, y], [x - w * 0.8, y + 6 * s]], 3 * s, col[2], 0.7);
  line(c, [[x + w * 0.62, y], [x + w * 0.8, y + 6 * s]], 3 * s, col[2], 0.7);
}
export function well(c, x, y, s = 1, M = MAT.grey, { frame = 1, bucket = 0.4, glowing = 0 } = {}) {
  const w = 150 * s;
  if (frame) {
    line(c, [[x - w * 0.46, y - 40 * s], [x - w * 0.38, y - 190 * s]], 12 * s, MAT.wood.a);
    line(c, [[x + w * 0.46, y - 40 * s], [x + w * 0.38, y - 190 * s]], 12 * s, MAT.wood.b);
    line(c, [[x - w * 0.52, y - 186 * s], [x + w * 0.52, y - 186 * s]], 12 * s, MAT.wood.a);
    line(c, [[x, y - 184 * s], [x, y - mix(140, 40, bucket) * s]], 4 * s, '#e8c890');
    poly(c, [[x - 17 * s, y - mix(140, 40, bucket) * s], [x + 17 * s, y - mix(140, 40, bucket) * s], [x + 12 * s, y - mix(112, 12, bucket) * s], [x - 12 * s, y - mix(112, 12, bucket) * s]], MAT.wood.b);
  }
  oval(c, x, y - 58 * s, w * 0.5, 20 * s, M.b);
  oval(c, x, y - 56 * s, w * 0.4, 14 * s, glowing ? cmix('#1c1048', '#7fe8f0', glowing) : '#1c1048');
  c.beginPath();
  c.moveTo(x - w * 0.5, y - 58 * s);
  c.lineTo(x - w * 0.53, y - 6 * s);
  c.quadraticCurveTo(x, y + 26 * s, x + w * 0.53, y - 6 * s);
  c.lineTo(x + w * 0.5, y - 58 * s);
  c.quadraticCurveTo(x, y - 24 * s, x - w * 0.5, y - 58 * s);
  c.fillStyle = lg(c, x - w / 2, 0, x + w / 2, 0, [M.r, M.a, M.b]);
  c.fill();
  for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) rr(c, x - w * 0.46 + i * w * 0.16 + (r % 2) * 10 * s, y - (34 - r * 20) * s + Math.sin(((i + 0.5) / 6) * Math.PI) * 12 * s, w * 0.12, 13 * s, 4 * s, rgba(M.b, 0.3));
}
export function jar(c, x, y, s = 1, col = ['#f09a6a', '#a8486a']) {
  c.beginPath();
  c.moveTo(x - 12 * s, y - 78 * s);
  c.lineTo(x + 12 * s, y - 78 * s);
  c.quadraticCurveTo(x + 8 * s, y - 64 * s, x + 14 * s, y - 60 * s);
  c.bezierCurveTo(x + 42 * s, y - 48 * s, x + 32 * s, y - 14 * s, x + 14 * s, y);
  c.lineTo(x - 14 * s, y);
  c.bezierCurveTo(x - 32 * s, y - 14 * s, x - 42 * s, y - 48 * s, x - 14 * s, y - 60 * s);
  c.quadraticCurveTo(x - 8 * s, y - 64 * s, x - 12 * s, y - 78 * s);
  c.fillStyle = lg(c, x - 34 * s, 0, x + 34 * s, 0, [lt(col[0], 0.35), col[0], col[1]]);
  c.fill();
  rr(c, x - 16 * s, y - 82 * s, 32 * s, 8 * s, 3 * s, lt(col[0], 0.3));
  rr(c, x - 31 * s, y - 40 * s, 62 * s, 6 * s, 2, rgba(col[1], 0.6));
}
export function basket(c, x, y, s = 1, { lid = 0, col = ['#e8b26a', '#9a5a5a'] } = {}) {
  c.beginPath();
  c.moveTo(x - 90 * s, y - 56 * s);
  c.quadraticCurveTo(x - 76 * s, y, x - 40 * s, y);
  c.lineTo(x + 40 * s, y);
  c.quadraticCurveTo(x + 76 * s, y, x + 90 * s, y - 56 * s);
  c.closePath();
  c.fillStyle = lg(c, x - 90 * s, 0, x + 90 * s, 0, [lt(col[0], 0.3), col[0], col[1]]);
  c.fill();
  c.save();
  c.clip();
  for (let r = 0; r < 5; r++) for (let i = -5; i < 6; i++) rr(c, x + i * 20 * s + (r % 2) * 10 * s, y - 50 * s + r * 11 * s, 13 * s, 5 * s, 2 * s, rgba(col[1], 0.5));
  c.restore();
  rr(c, x - 96 * s, y - 64 * s, 192 * s, 14 * s, 7 * s, lt(col[0], 0.2));
  if (lid) {
    c.beginPath();
    c.moveTo(x - 92 * s, y - 62 * s);
    c.quadraticCurveTo(x, y - 142 * s, x + 92 * s, y - 62 * s);
    c.fillStyle = lg(c, x - 90 * s, 0, x + 90 * s, 0, [lt(col[0], 0.25), col[1]]);
    c.fill();
  }
}
/** A wooden boat. sail 0–1; hole 0–1 is the damaged plank. */
export function boat(c, x, y, s = 1, { sail = 1, hole = 0, t = 0, M = MAT.wood, cloth = ['#fff4dc', '#e8a8a0'], bob = 5 } = {}) {
  group(c, { x, y: y + Math.sin(t * 1.3) * bob, r: Math.sin(t * 1.1) * 0.02 * (bob / 5) }, (g) => {
    if (sail) {
      line(g, [[0, -40 * s], [0, -300 * s]], 10 * s, M.b);
      g.beginPath();
      g.moveTo(8 * s, -296 * s);
      g.quadraticCurveTo((150 + 16 * Math.sin(t)) * s * sail, -190 * s, 130 * s * sail + 8 * s, -84 * s);
      g.lineTo(8 * s, -84 * s);
      g.closePath();
      g.fillStyle = lg(g, 0, 0, 140 * s, 0, [cloth[0], cloth[1]]);
      g.fill();
      g.beginPath();
      g.moveTo(-8 * s, -270 * s);
      g.quadraticCurveTo(-90 * s * sail, -170 * s, -100 * s * sail, -90 * s);
      g.lineTo(-8 * s, -90 * s);
      g.closePath();
      g.fillStyle = cloth[1];
      g.fill();
    }
    g.beginPath();
    g.moveTo(-190 * s, -62 * s);
    g.quadraticCurveTo(-150 * s, 8 * s, -70 * s, 12 * s);
    g.lineTo(90 * s, 12 * s);
    g.quadraticCurveTo(170 * s, 6 * s, 210 * s, -78 * s);
    g.quadraticCurveTo(120 * s, -38 * s, 0, -38 * s);
    g.quadraticCurveTo(-110 * s, -38 * s, -190 * s, -62 * s);
    g.fillStyle = vg(g, -70 * s, 12 * s, [M.a, M.b]);
    g.fill();
    g.save();
    g.clip();
    for (let i = 0; i < 3; i++) line(g, [[-200 * s, (-40 + i * 17) * s], [220 * s, (-40 + i * 17) * s]], 3 * s, rgba(M.d, 0.4));
    if (hole) poly(g, [[60 * s, -26 * s], [84 * s, -34 * s], [104 * s, -22 * s], [96 * s, 0], [70 * s, 2 * s]], '#1a0c40');
    g.restore();
    line(g, [[-190 * s, -62 * s], [-110 * s, -40 * s], [0, -36 * s], [120 * s, -42 * s], [210 * s, -78 * s]], 8 * s, M.r);
  });
}
/** The great ship. built 0–1 lays its ribs, planks and house. */
export function ark(c, x, y, s = 1, { built = 1, t = 0, bob = 0, lit = 0, ramp = 0, M = MAT.wood } = {}) {
  const k = (a, b) => clamp((built - a) / (b - a));
  group(c, { x, y: y + Math.sin(t * 0.9) * bob, r: Math.sin(t * 0.7) * bob * 0.003 }, (g) => {
    const hull = () => {
      g.beginPath();
      g.moveTo(-380 * s, -196 * s);
      g.quadraticCurveTo(-330 * s, 0, -210 * s, 6 * s);
      g.lineTo(220 * s, 6 * s);
      g.quadraticCurveTo(350 * s, 0, 400 * s, -214 * s);
      g.quadraticCurveTo(200 * s, -150 * s, 0, -150 * s);
      g.quadraticCurveTo(-220 * s, -150 * s, -380 * s, -196 * s);
      g.closePath();
    };
    // ribs first
    if (built < 0.75) {
      g.save();
      line(g, [[-230 * s, 4 * s], [230 * s, 4 * s]], 16 * s, M.b);
      for (let i = 0; i < 11; i++) {
        const q = k(i * 0.02, 0.14 + i * 0.02);
        const X = mix(-300, 310, i / 10) * s;
        if (q > 0) {
          g.beginPath();
          g.moveTo(X * 0.7, 0);
          g.quadraticCurveTo(X * 0.98, -60 * s * q, X * 1.02, -164 * s * q);
          g.lineWidth = 11 * s;
          g.lineCap = 'round';
          g.strokeStyle = i % 2 ? M.a : M.b;
          g.stroke();
        }
      }
      g.restore();
    }
    const pl = k(0.24, 0.7);
    if (pl > 0) {
      g.save();
      hull();
      g.clip();
      g.fillStyle = vg(g, -210 * s, 6 * s, [M.a, M.b]);
      g.fillRect(-400 * s, 6 * s - 222 * s * pl, 820 * s, 230 * s);
      for (let r = 0; r < 9; r++) {
        const yy = (6 - r * 24) * s;
        if (r / 9 < pl) {
          line(g, [[-400 * s, yy], [420 * s, yy]], 3 * s, rgba(M.d, 0.42));
          for (let j = 0; j < 9; j++) disc(g, (-340 + j * 88 + (r % 2) * 40) * s, yy - 11 * s, 2.6 * s, rgba(M.d, 0.5));
        }
      }
      g.restore();
    }
    if (pl >= 1) line(g, [[-380 * s, -196 * s], [-220 * s, -160 * s], [0, -150 * s], [200 * s, -158 * s], [400 * s, -214 * s]], 13 * s, M.r);
    const hs = k(0.7, 0.96);
    if (hs > 0) {
      const H = 104 * s * hs;
      rr(g, -200 * s, -152 * s - H, 400 * s, H + 2, 4, vg(g, -260 * s, -150 * s, [lt(M.a, 0.25), M.a]));
      rr(g, 90 * s, -152 * s - H, 110 * s, H + 2, 0, rgba(M.b, 0.6));
      if (hs > 0.9) {
        poly(g, [[-226 * s, -254 * s], [-170 * s, -306 * s], [170 * s, -306 * s], [226 * s, -254 * s]], lg(g, -200 * s, 0, 200 * s, 0, ['#b0587a', '#6a2a60']));
        for (let i = 0; i < 5; i++) {
          if (lit) glow(g, (-150 + i * 72) * s, -206 * s, 60 * s, '#ffc56b', 0.6 * lit);
          rr(g, (-164 + i * 72) * s, -226 * s, 30 * s, 40 * s, [15 * s, 15 * s, 2, 2], cmix(M.d, '#ffdf8a', lit));
        }
      }
    }
    if (built >= 0.99) rr(g, 60 * s, -112 * s, 68 * s, 90 * s, [8, 8, 0, 0], cmix(M.d, '#ffcf73', lit * 0.7));
  });
  if (ramp) poly(c, [[x + 60 * s, y - 24 * s], [x + 128 * s, y - 24 * s], [x + mix(128, 300, ramp) * s, y + 74 * s * ramp], [x + mix(60, 180, ramp) * s, y + 80 * s * ramp]], lg(c, x, 0, x + 300 * s, 0, [M.r, M.b]));
}

// ── small things, seen close ──
export function staff(c, x, y, L, rot = 0, { a = 1, glowing = 0 } = {}) {
  group(c, { x, y, r: rot, a }, (g) => {
    if (glowing) glow(g, 0, -L / 2, L * 0.7, '#ffe6a0', glowing);
    g.beginPath();
    g.moveTo(-6, 0);
    g.quadraticCurveTo(-10, -L * 0.5, -7, -L * 0.92);
    g.quadraticCurveTo(-4, -L * 1.04, 12, -L);
    g.quadraticCurveTo(20, -L * 0.93, 8, -L * 0.9);
    g.quadraticCurveTo(4, -L * 0.5, 7, 0);
    g.closePath();
    g.fillStyle = lg(g, -10, 0, 12, 0, ['#ffd09a', '#c9764f', '#7a3354']);
    g.fill();
    for (const q of [0.24, 0.5, 0.72]) oval(g, -1, -L * q, 4, 7, 'rgba(90,30,60,.5)');
  });
}
export function lamp(c, x, y, s = 1, t = 0, lit = 1, col = ['#f0a05a', '#a0486a']) {
  if (lit) glow(c, x + 46 * s, y - 62 * s, 190 * s, '#ffc56b', 0.75 * lit * (0.93 + 0.07 * Math.sin(t * 7)));
  c.beginPath();
  c.moveTo(x - 58 * s, y - 34 * s);
  c.quadraticCurveTo(x - 54 * s, y, x - 14 * s, y);
  c.quadraticCurveTo(x + 24 * s, y, x + 56 * s, y - 40 * s);
  c.quadraticCurveTo(x + 40 * s, y - 40 * s, x + 26 * s, y - 34 * s);
  c.quadraticCurveTo(x - 10 * s, y - 52 * s, x - 58 * s, y - 34 * s);
  c.fillStyle = vg(c, y - 50 * s, y, [lt(col[0], 0.35), col[0], col[1]]);
  c.fill();
  ring(c, x - 64 * s, y - 24 * s, 13 * s, 6 * s, col[1]);
  oval(c, x - 14 * s, y - 38 * s, 18 * s, 5 * s, col[1]);
  if (lit) flame(c, x + 48 * s, y - 38 * s, 52 * s * lit, t, FIRE.slice(1), { w: 0.4 });
}
/** A hanging lantern. */
export function lantern(c, x, y, s = 1, t = 0, lit = 1, chain = 100) {
  line(c, [[x, y - chain - 62 * s], [x, y - 60 * s]], 3, '#ffd98a', 0.8);
  if (lit) glow(c, x, y - 28 * s, 150 * s, '#ffcf73', 0.7 * lit * (0.92 + 0.08 * Math.sin(t * 5 + x)));
  poly(c, [[x - 10 * s, y - 60 * s], [x + 10 * s, y - 60 * s], [x + 24 * s, y - 46 * s], [x - 24 * s, y - 46 * s]], '#d9973a');
  poly(c, [[x - 22 * s, y - 46 * s], [x + 22 * s, y - 46 * s], [x + 16 * s, y - 8 * s], [x - 16 * s, y - 8 * s]], cmix('#4a2a68', '#fff0b0', lit));
  for (const q of [-0.5, 0, 0.5]) line(c, [[x + q * 34 * s, y - 46 * s], [x + q * 24 * s, y - 8 * s]], 3 * s, '#c07a34');
  rr(c, x - 18 * s, y - 9 * s, 36 * s, 8 * s, 3, '#d9973a');
}
export function brazier(c, x, y, s = 1, t = 0, lit = 1, cols = FIRE) {
  if (lit) flame(c, x, y - 82 * s, 120 * s * lit, t, cols, { halo: '#ff9a4d', seed: x });
  c.beginPath();
  c.moveTo(x - 48 * s, y - 92 * s);
  c.quadraticCurveTo(x, y - 40 * s, x + 48 * s, y - 92 * s);
  c.closePath();
  c.fillStyle = lg(c, x - 48 * s, 0, x + 48 * s, 0, ['#d9907a', '#6a2a5a']);
  c.fill();
  line(c, [[x - 8 * s, y - 62 * s], [x - 26 * s, y]], 7 * s, '#7a3560');
  line(c, [[x + 8 * s, y - 62 * s], [x + 26 * s, y]], 7 * s, '#4a1c48');
}
/** An altar of rough stones. */
export function altar(c, x, y, s = 1, M = MAT.grey) {
  const R = [[-74, 0, 52, 34], [-18, 0, 58, 38], [44, 0, 50, 34], [-52, -34, 54, 30], [8, -36, 56, 32], [-28, -66, 60, 26], [34, -64, 40, 24]];
  R.forEach(([dx, dy, w, h], i) => {
    rr(c, x + (dx - w / 2 + 8) * s, y + (dy - h) * s, w * s, h * s, 10 * s, lg(c, x + (dx - w / 2) * s, 0, x + (dx + w / 2) * s, 0, [cmix(M.r, M.a, 0.5), M.a, M.b]));
    rr(c, x + (dx - w / 2 + 14) * s, y + (dy - h + 4) * s, w * 0.6 * s, 5 * s, 3 * s, rgba(M.r, 0.7));
    if (i > 4) return;
  });
}
export function mound(c, x, y, w, h, C = ['#c98a6a', '#6a3560'], rim = '#ffd0a8') {
  c.beginPath();
  c.moveTo(x - w / 2, y);
  c.bezierCurveTo(x - w * 0.34, y - h * 0.9, x - w * 0.14, y - h, x, y - h);
  c.bezierCurveTo(x + w * 0.16, y - h, x + w * 0.34, y - h * 0.8, x + w / 2, y);
  c.closePath();
  c.fillStyle = vg(c, y - h, y, C);
  c.fill();
  c.lineWidth = 4;
  c.strokeStyle = rim;
  c.beginPath();
  c.moveTo(x - w * 0.4, y - h * 0.5);
  c.bezierCurveTo(x - w * 0.24, y - h * 0.94, x - w * 0.1, y - h + 2, x, y - h + 2);
  c.stroke();
}
export function rock(c, x, y, w, h, M = MAT.grey, seed = 1) {
  const n = 7;
  const Pt = [[x - w / 2, y]];
  for (let i = 0; i < n; i++) {
    const a = Math.PI * (1 - (i + 0.5) / n);
    Pt.push([x + Math.cos(a) * w * (0.42 + 0.12 * rnd(seed + i)), y - Math.sin(a) * h * (0.8 + 0.3 * rnd(seed * 3 + i))]);
  }
  Pt.push([x + w / 2, y]);
  poly(c, Pt, lg(c, x - w / 2, y - h, x + w / 2, y, [M.r, M.a, M.b]));
  poly(c, [Pt[4], Pt[5], Pt[6], Pt[7], Pt[8], [x + w * 0.1, y]], rgba(M.b, 0.6));
}
export function scroll(c, x, y, w, h, open = 1, { ink = 1, col = '#8a4a6a', a = 1 } = {}) {
  if (a <= 0) return;
  const W = Math.max(20, w * open);
  group(c, { a }, (g) => {
    rr(g, x - W / 2, y - h / 2, W, h, 4, vg(g, y - h / 2, y + h / 2, ['#fff8e2', '#ffe2b0']));
    if (ink) for (let i = 0; i < 6; i++) {
      const L = (W - 60) * (0.6 + 0.4 * rnd(i + 3)) * clamp(ink * 7 - i);
      if (L > 0) rr(g, x + W / 2 - 34 - L, y - h * 0.34 + i * h * 0.13, L, 6, 3, rgba(col, 0.6));
    }
    for (const d of [-1, 1]) {
      rr(g, x + (d * W) / 2 - 14, y - h / 2 - 12, 28, h + 24, 12, lg(g, x + (d * W) / 2 - 14, 0, x + (d * W) / 2 + 14, 0, ['#ffe9c0', '#e8b47a', '#b06a5a']));
      rr(g, x + (d * W) / 2 - 7, y - h / 2 - 26, 14, 16, 4, '#8a3f58');
      rr(g, x + (d * W) / 2 - 7, y + h / 2 + 10, 14, 16, 4, '#8a3f58');
    }
  });
}
export function book(c, x, y, s = 1, { open = 1, glowing = 0 } = {}) {
  if (glowing) glow(c, x, y - 40 * s, 240 * s, '#ffe6a0', glowing);
  if (!open) {
    rr(c, x - 70 * s, y - 96 * s, 140 * s, 96 * s, 8 * s, lg(c, x - 70 * s, 0, x + 70 * s, 0, ['#4fae9a', '#1d5f78']));
    rr(c, x - 58 * s, y - 84 * s, 116 * s, 72 * s, 5 * s, rgba('#ffd98a', 0.25));
    sparkle(c, x, y - 48 * s, 26 * s, '#ffe6a0');
    return;
  }
  for (const d of [-1, 1]) {
    c.beginPath();
    c.moveTo(x, y - 60 * s);
    c.quadraticCurveTo(x + d * 60 * s, y - 92 * s, x + d * 130 * s, y - 66 * s);
    c.lineTo(x + d * 130 * s, y + 10 * s);
    c.quadraticCurveTo(x + d * 60 * s, y - 14 * s, x, y + 20 * s);
    c.closePath();
    c.fillStyle = lg(c, x, 0, x + d * 130 * s, 0, d < 0 ? ['#ffe6c0', '#fff8e6'] : ['#f5d0a8', '#ffecc8']);
    c.fill();
    for (let i = 0; i < 4; i++) line(c, [[x + d * 20 * s, y + (-44 + i * 15) * s], [x + d * 108 * s, y + (-62 + i * 15) * s]], 4 * s, '#a8607a', 0.45);
  }
  line(c, [[x - 134 * s, y + 14 * s], [x - 60 * s, y - 8 * s], [x, y + 26 * s], [x + 60 * s, y - 8 * s], [x + 134 * s, y + 14 * s]], 9 * s, '#2a7a86');
}
/** Two stone tablets. */
export function tablets(c, x, y, s = 1, { M = MAT.lime, ink = 1, glowing = 0, broken = 0 } = {}) {
  if (glowing) glow(c, x, y - 110 * s, 300 * s, '#ffe6a0', glowing);
  for (const d of [-1, 1])
    group(c, { x: x + d * 62 * s, y: y + broken * 10, r: d * (0.05 + broken * 0.35) }, (g) => {
      g.beginPath();
      g.moveTo(-54 * s, 0);
      g.lineTo(-54 * s, -150 * s);
      g.quadraticCurveTo(-54 * s, -206 * s, 0, -206 * s);
      g.quadraticCurveTo(54 * s, -206 * s, 54 * s, -150 * s);
      g.lineTo(54 * s, 0);
      g.closePath();
      g.fillStyle = lg(g, -54 * s, 0, 54 * s, 0, [M.r, M.a, M.b]);
      g.fill();
      for (let i = 0; i < 7; i++) {
        const q = clamp(ink * 9 - i - (d > 0 ? 1 : 0));
        if (q > 0) rr(g, (34 - 68 * q * (0.7 + 0.3 * rnd(i + d))) * s, (-160 + i * 21) * s, 68 * q * (0.7 + 0.3 * rnd(i + d)) * s, 6 * s, 3, rgba(M.d, 0.6));
      }
    });
}
export function cup(c, x, y, s = 1, col = ['#ffe38f', '#d08a3a']) {
  c.beginPath();
  c.moveTo(x - 46 * s, y - 118 * s);
  c.quadraticCurveTo(x - 42 * s, y - 48 * s, x - 8 * s, y - 42 * s);
  c.lineTo(x - 8 * s, y - 16 * s);
  c.lineTo(x - 32 * s, y);
  c.lineTo(x + 32 * s, y);
  c.lineTo(x + 8 * s, y - 16 * s);
  c.lineTo(x + 8 * s, y - 42 * s);
  c.quadraticCurveTo(x + 42 * s, y - 48 * s, x + 46 * s, y - 118 * s);
  c.closePath();
  c.fillStyle = lg(c, x - 46 * s, 0, x + 46 * s, 0, [lt(col[0], 0.4), col[0], col[1]]);
  c.fill();
  oval(c, x, y - 118 * s, 46 * s, 11 * s, col[1]);
  for (let i = -1; i < 2; i++) disc(c, x + i * 22 * s, y - 84 * s, 7 * s, ['#e8506a', '#4fc0e0', '#5fd08a'][i + 1]);
}
export function shirt(c, x, y, s = 1, { torn = 0, stain = 0, col = ['#ffffff', '#c9d4f4'], sway = 0, r = 0 } = {}) {
  group(c, { x, y, r }, (g) => {
    g.beginPath();
    g.moveTo(-34 * s, -150 * s);
    g.quadraticCurveTo(0, -128 * s, 34 * s, -150 * s);
    g.lineTo(66 * s, -140 * s);
    g.lineTo(134 * s, -78 * s);
    g.lineTo(104 * s, -44 * s);
    g.lineTo(66 * s, -78 * s);
    g.quadraticCurveTo((72 + sway) * s, 0, (82 + sway * 2) * s, 70 * s);
    g.quadraticCurveTo(sway * s, 88 * s, (-82 + sway * 2) * s, 70 * s);
    g.quadraticCurveTo((-72 + sway) * s, 0, -66 * s, -78 * s);
    g.lineTo(-104 * s, -44 * s);
    g.lineTo(-134 * s, -78 * s);
    g.lineTo(-66 * s, -140 * s);
    g.closePath();
    g.fillStyle = lg(g, -90 * s, 0, 110 * s, 0, [col[0], col[1]]);
    g.fill();
    g.save();
    g.clip();
    for (const q of [-30, 6, 40]) line(g, [[q * s, -60 * s], [(q + 6 + sway) * s, 76 * s]], 5 * s, rgba('#7f8fd0', 0.3));
    if (stain) for (let i = 0; i < 5; i++) disc(g, (-30 + 22 * i) * s, (-20 + 26 * rnd(i)) * s, (10 + 12 * rnd(i + 3)) * s, rgba('#c0304a', 0.75 * stain));
    g.restore();
    if (torn) poly(g, [[8 * s, -138 * s], [20 * s, -90 * s], [8 * s, -50 * s], [22 * s, -4 * s], [10 * s, 20 * s], [2 * s, -4 * s], [-8 * s, -46 * s], [4 * s, -92 * s]], '#3a1f62');
  });
}
export function sack(c, x, y, s = 1, { open = 0, grain = 0 } = {}) {
  c.beginPath();
  c.moveTo(x - 26 * s, y - 96 * s);
  c.quadraticCurveTo(x - 18 * s, y - 84 * s, x - 34 * s, y - 72 * s);
  c.bezierCurveTo(x - 66 * s, y - 40 * s, x - 56 * s, y, x - 34 * s, y);
  c.lineTo(x + 34 * s, y);
  c.bezierCurveTo(x + 56 * s, y, x + 66 * s, y - 40 * s, x + 34 * s, y - 72 * s);
  c.quadraticCurveTo(x + 18 * s, y - 84 * s, x + 26 * s, y - 96 * s);
  c.closePath();
  c.fillStyle = lg(c, x - 60 * s, 0, x + 60 * s, 0, ['#ffe0ae', '#d99a70', '#8f4a62']);
  c.fill();
  if (open) oval(c, x, y - 96 * s, 28 * s, 9 * s, grain ? '#ffd257' : '#5a2a4a');
  else rr(c, x - 26 * s, y - 84 * s, 52 * s, 8 * s, 3, '#8a3f58');
  if (grain) for (let i = 0; i < 9; i++) disc(c, x + (rnd(i) - 0.5) * 46 * s, y - (98 + 9 * rnd(i + 2)) * s, 5 * s, i % 2 ? '#ffe08a' : '#f0b03a');
}
/** One stalk of wheat. */
export function wheat(c, x, y, h, t = 0, { dry = 0, a = 1 } = {}) {
  const sw = Math.sin(t * 1.4 + x * 0.05) * h * 0.05;
  const st = cmix('#6fc06a', '#c99a5a', dry);
  c.save();
  c.globalAlpha *= a;
  c.beginPath();
  c.moveTo(x, y);
  c.quadraticCurveTo(x, y - h * 0.5, x + sw, y - h * 0.72);
  c.lineWidth = h * 0.028;
  c.strokeStyle = st;
  c.lineCap = 'round';
  c.stroke();
  for (let i = 0; i < 5; i++)
    for (const d of [-1, 1]) {
      const yy = y - h * (0.66 + i * 0.066);
      oval(c, x + sw * (1 + i * 0.1) + d * h * 0.034, yy, h * 0.026, h * 0.052, d < 0 ? cmix('#c8ea7a', '#f0c070', dry) : cmix('#8fd06a', '#c08a50', dry), d * 0.5);
    }
  oval(c, x + sw * 1.5, y - h, h * 0.024, h * 0.05, cmix('#d8f08a', '#ffd890', dry));
  c.restore();
}
/** A field of wheat standing on y. */
export const field = (c, t, y, { x0 = V.l, x1 = V.r, n = 60, h = 110, dry = 0, a = 1, rows = 3, grow = 1 } = {}) => {
  if (grow <= 0.02) return;
  const m = Math.round((n * (x1 - x0)) / 900);
  for (let r = 0; r < rows; r++) for (let i = 0; i < m / rows; i++) wheat(c, x0 + ((i + 0.5 * rnd(r * 90 + i)) * (x1 - x0) * rows) / m + r * 9, y + r * h * 0.22 + 6 * rnd(i), h * (0.85 + 0.3 * rnd(r * 50 + i)) * grow * (1 + r * 0.12), t, { dry, a });
};
export function coins(c, x, y, s = 1, n = 6, k = 1) {
  for (let i = 0; i < n * k; i++) {
    const X = x + (rnd(i) - 0.5) * 120 * s;
    const Y = y - rnd(i + 5) * 22 * s;
    oval(c, X, Y + 4 * s, 20 * s, 9 * s, '#a8623a');
    oval(c, X, Y, 20 * s, 9 * s, '#ffdc7a');
    oval(c, X, Y, 12 * s, 5 * s, '#f0b84a');
  }
}
/** A merchant's balance. tilt −1…1. */
export function balance(c, x, y, s = 1, tilt = 0, { col = ['#ffe08a', '#b8743a'], left = null, right = null } = {}) {
  rr(c, x - 60 * s, y - 14 * s, 120 * s, 16 * s, 6 * s, lg(c, x - 60 * s, 0, x + 60 * s, 0, col));
  line(c, [[x, y - 10 * s], [x, y - 330 * s]], 14 * s, col[0]);
  line(c, [[x + 4 * s, y - 10 * s], [x + 4 * s, y - 330 * s]], 5 * s, col[1]);
  disc(c, x, y - 336 * s, 16 * s, col[0]);
  const a = tilt * 0.24;
  for (const d of [-1, 1]) {
    const X = x + d * Math.cos(a) * 190 * s;
    const Y = y - 318 * s + d * Math.sin(a) * 190 * s;
    line(c, [[x, y - 318 * s], [X, Y]], 11 * s, d < 0 ? col[0] : col[1]);
    line(c, [[X, Y], [X - 56 * s, Y + 130 * s]], 3 * s, col[0]);
    line(c, [[X, Y], [X + 56 * s, Y + 130 * s]], 3 * s, col[0]);
    (d < 0 ? left : right)?.(X, Y + 134 * s);
    c.beginPath();
    c.moveTo(X - 72 * s, Y + 130 * s);
    c.quadraticCurveTo(X, Y + 186 * s, X + 72 * s, Y + 130 * s);
    c.closePath();
    c.fillStyle = lg(c, X - 70 * s, 0, X + 70 * s, 0, [lt(col[0], 0.3), col[0], col[1]]);
    c.fill();
  }
}
/** Steps in the sand: a line of footprints along a path of points, shown up to k (0–1). */
export function steps(c, Pt, k = 1, { n = 16, s0 = 1, s1 = 0.4, col = '#5a2a50', a = 0.5 } = {}) {
  const seg = Pt.length - 1;
  for (let i = 0; i < n * k; i++) {
    const u = (i / n) * seg;
    const j = Math.min(seg - 1, Math.floor(u));
    const f = u - j;
    const x = mix(Pt[j][0], Pt[j + 1][0], f);
    const y = mix(Pt[j][1], Pt[j + 1][1], f);
    const dx = Pt[j + 1][0] - Pt[j][0];
    const dy = Pt[j + 1][1] - Pt[j][1];
    const L = Math.hypot(dx, dy) || 1;
    const s = mix(s0, s1, i / n);
    const d = i % 2 ? 1 : -1;
    oval(c, x - (dy / L) * d * 14 * s, y + (dx / L) * d * 8 * s, 6.5 * s, 13 * s, rgba(col, a), Math.atan2(dy, dx) + Math.PI / 2);
  }
}
/** A road running from the foot of the picture to a point far off. */
export function road(c, x0, y0, w0, x1, y1, w1, C, { bend = 0, a = 1 } = {}) {
  c.save();
  c.globalAlpha *= a;
  c.beginPath();
  const n = 24;
  const at = (i) => {
    const q = i / n;
    return [mix(x0, x1, q) + Math.sin(q * Math.PI * 1.6) * bend * (1 - q), mix(y0, y1, q), mix(w0, w1, E.out(q) * 0.6 + q * 0.4)];
  };
  for (let i = 0; i <= n; i++) {
    const [x, y, w] = at(i);
    c[i ? 'lineTo' : 'moveTo'](x - w / 2, y);
  }
  for (let i = n; i >= 0; i--) {
    const [x, y, w] = at(i);
    c.lineTo(x + w / 2, y);
  }
  c.closePath();
  c.fillStyle = vg(c, y1, y0, C);
  c.fill();
  c.restore();
}
/** The mouth of a cave: a dark arch cut in a cliff that fills the picture. */
export function caveWall(c, x, y, w, h, M, { inside = '#120a38', lit = 0 } = {}) {
  c.save();
  c.beginPath();
  c.rect(V.l - 30, V.top - 20, V.r - V.l + 60, V.bot - V.top + 40);
  c.moveTo(x - w / 2, y);
  c.bezierCurveTo(x - w * 0.56, y - h * 0.6, x - w * 0.34, y - h * 0.96, x - w * 0.04, y - h);
  c.bezierCurveTo(x + w * 0.3, y - h * 1.02, x + w * 0.58, y - h * 0.62, x + w / 2, y);
  c.closePath();
  c.fillStyle = lg(c, V.l, V.top, V.r, V.bot, [M.a, M.b, M.d]);
  c.fill('evenodd');
  c.restore();
  c.beginPath();
  c.moveTo(x - w / 2, y);
  c.bezierCurveTo(x - w * 0.56, y - h * 0.6, x - w * 0.34, y - h * 0.96, x - w * 0.04, y - h);
  c.bezierCurveTo(x + w * 0.3, y - h * 1.02, x + w * 0.58, y - h * 0.62, x + w / 2, y);
  c.lineWidth = 12;
  c.strokeStyle = rgba(M.r, 0.7);
  c.stroke();
}
/** A room: back wall, floor, light from a window. Returns nothing; draw furniture after it. */
export function room(c, t, { M = MAT.mud, floor = ['#a8587a', '#3a1a50'], y = 930, win = null, frieze = null, dark = 0, beams = 0 } = {}) {
  band(c, V.top - 20, y + 4, vg(c, V.top, y, [cmix(M.b, '#1a0c40', 0.35 + dark * 0.4), cmix(M.a, '#1a0c40', dark * 0.75)]));
  c.fillStyle = rgba(M.b, 0.13);
  for (let r = 0; r < 14; r++) for (let x = Math.floor(V.l / 150) * 150 + (r % 2) * 75; x < V.r; x += 150) c.fillRect(x, V.top + 60 + r * 74, 80, 5);
  if (frieze) {
    band(c, y - 190, y - 160, frieze[0]);
    for (let x = Math.floor(V.l / 60) * 60; x < V.r; x += 60) poly(c, [[x, y - 175], [x + 15, y - 187], [x + 30, y - 175], [x + 15, y - 163]], frieze[1]);
  }
  if (beams) for (let x = Math.floor(V.l / 180) * 180; x < V.r; x += 180) rr(c, x, V.top - 10, 60, 120, 0, vg(c, V.top, V.top + 110, [MAT.wood.b, MAT.wood.d]));
  if (win) {
    const [x, wy, w, h, light] = win;
    if (light) glow(c, x, wy - h / 2, w * 2, light, 0.6 * (1 - dark * 0.5));
    c.beginPath();
    archPath(c, x, wy, w + 26, h + 18);
    c.fillStyle = M.r;
    c.fill();
    win[5]?.(c);
    if (!win[5]) arch(c, x, wy, w, h, light);
    rr(c, x - w / 2 - 26, wy - 2, w + 52, 14, 4, M.r);
  }
  band(c, y, V.bot + 20, vg(c, y, y + 420, floor));
  band(c, y, y + 7, rgba(M.r, 0.7));
  c.fillStyle = 'rgba(20,8,50,.14)';
  for (let i = -8; i < 9; i++) poly(c, [[450 + i * 120, y + 6], [450 + i * 120 + 8, y + 6], [450 + i * 420 + 26, V.bot], [450 + i * 420, V.bot]], 'rgba(20,8,50,.14)');
}
/** Light falling through a window onto the floor. */
export const shaft = (c, x0, y0, w0, x1, y1, w1, col = '#ffe9b0', a = 0.4) => {
  if (a <= 0.004) return;
  c.save();
  c.globalAlpha *= a;
  c.globalCompositeOperation = 'screen';
  poly(c, [[x0 - w0 / 2, y0], [x0 + w0 / 2, y0], [x1 + w1 / 2, y1], [x1 - w1 / 2, y1]], lg(c, x0, y0, x1, y1, [rgba(col, 0.9), rgba(col, 0.1)]));
  c.restore();
};
export const sunDisc = (c, x, y, r, col = '#fff6c8', a = 1) => {
  glow(c, x, y, r * 6, col, 0.8 * a);
  c.save();
  c.globalAlpha *= clamp(a);
  disc(c, x, y, r * 1.36, rgba(col, 0.35));
  disc(c, x, y, r, col);
  c.restore();
};
/** The moon; `full` 0–1 from new to full. */
export const moon = (c, x, y, r, full = 1, a = 1, col = '#fff4d4') => {
  if (a <= 0) return;
  glow(c, x, y, r * 4.4, col, 0.55 * a * (0.3 + 0.7 * full));
  c.save();
  c.globalAlpha *= clamp(a);
  c.beginPath();
  if (full >= 1) c.arc(x, y, r, 0, TAU);
  else {
    // the lit side, and the curve that closes it
    c.arc(x, y, r, -Math.PI / 2, Math.PI / 2);
    c.ellipse(x, y, Math.max(0.01, r * Math.abs(full * 2 - 1)), r, 0, Math.PI / 2, -Math.PI / 2, full < 0.5);
  }
  c.closePath();
  c.fillStyle = col;
  c.fill();
  c.clip();
  disc(c, x - r * 0.3, y - r * 0.2, r * 0.2, 'rgba(200,170,190,.35)');
  disc(c, x + r * 0.44, y + r * 0.3, r * 0.26, 'rgba(200,170,190,.3)');
  c.restore();
};
export { LEAF, lmix, tree, dk, lt, TAU };

/** A small closed wooden chest. */
export function chest(c, x, y, s = 1, { lid = 1, col = ['#c98a5a', '#7a3f58', '#ffd76a'], legs = 0 } = {}) {
  group(c, { x, y, s }, (g) => {
    if (legs) for (const d of [-1, 1]) rr(g, d * 52 - 7, -10, 14, 22, 3, col[1]);
    if (lid < 1) rr(g, -66, -92, 132, 40, [20, 20, 2, 2], dk(col[1], 0.3));
    rr(g, -70, -62, 140, 62, [4, 4, 10, 10], vg(g, -62, 0, [col[0], col[1]]));
    for (const d of [-46, 46]) rr(g, d - 6, -62, 12, 62, 0, col[2]);
    group(g, { x: -70, y: -60, r: -1.1 * (1 - lid) }, (h) => { rr(h, 0, -40, 140, 40, [30, 30, 2, 2], vg(h, -40, 0, [lt(col[0], 0.25), col[0]])); for (const d of [24, 116]) rr(h, d - 6, -40, 12, 40, 0, col[2]); });
    if (lid >= 1) rr(g, -9, -70, 18, 24, 4, col[2]);
  });
}
/** One feather. */
export const feather = (c, x, y, s = 1, rot = 0, a = 1, col = ['#fff0d8', '#c98a6a']) => { if (a <= 0.01) return; group(c, { x, y, s, r: rot, a }, (g) => { g.beginPath(); g.moveTo(0, 46); g.bezierCurveTo(-26, 14, -20, -34, 4, -50); g.bezierCurveTo(24, -28, 24, 12, 0, 46); g.fillStyle = vg(g, -50, 46, col); g.fill(); line(g, [[0, 62], [1, -40]], 3, 'rgba(90,40,70,.6)'); for (let i = 0; i < 3; i++) line(g, [[1, -14 + i * 16], [15, -26 + i * 16]], 2.4, 'rgba(90,40,70,.35)'); }); };
