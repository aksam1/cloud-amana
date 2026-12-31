// Grounds and skies a scene can stand on: one call for the back of a picture, one for the front of it.
import { blob, TAU, V, E, clamp, mix, rnd, rgba, cmix, lg, vg, band, sky, stars, clouds, cloudSea, hill, dune, ridgeY, peak, mesa, water, disc, oval, poly, rr, line, glow, group, put, tree, flower, tiles, sprite, once, mirror } from './kit.js';
import { K, sunDisc, moon, P, pyramid, shade, town, arch } from './things.js';

/** Sky, light, far mountains and a middle ground. Returns the height of that ground at x. */
export function back(c, t, p, { seed = 1, sun = null, moonAt = null, peaks = 1, pk = 'peak', py = null, y = 880, kind = 'hill', amp = 34, cl = 3, cy = [230, 470], star = p.star, h = 420, dx = 0, mist = 0.5, st = {} } = {}) {
  sky(c, p.sky, V.top, y);
  if (star > 0.02) stars(c, t, { n: 90, seed: seed + 3, a: star, y1: y - 100, ...st });
  if (sun) sunDisc(c, sun[0], sun[1], sun[2] || 60, p.sun, sun[3] ?? 1);
  if (moonAt) moon(c, moonAt[0], moonAt[1], moonAt[2] || 54, moonAt[3] ?? 1, moonAt[4] ?? 1);
  if (cl) clouds(c, t, p.cloud, { n: cl, y0: cy[0], y1: cy[1], s: 0.8, seed: seed + 5, a: 0.92 });
  const base = py ?? y + 14;
  if (peaks > 0.01) {
    const n = 4;
    for (const o of tiles())
      for (let i = 0; i < n; i++) {
        const q = seed * 13 + i + (o ? o / 90 : 0);
        const x = o + (i + 0.5 + (rnd(q) - 0.5) * 0.5) * (900 / n);
        const H = (150 + 210 * rnd(q + 0.4)) * peaks;
        if (pk === 'mesa') mesa(c, x, base, 150 + 120 * rnd(q + 0.7), H * 0.9, { lit: p.peak[0], dark: p.peak[1], rim: p.rim });
        else peak(c, x, base, 260 + 170 * rnd(q + 0.7), H, K(p));
      }
  }
  if (mist) band(c, y - 110, y + 30, vg(c, y - 110, y + 30, [rgba(p.mist, 0), rgba(p.mist, mist)]));
  if (kind === 'hill') hill(c, { y, amp, seed, top: p.mid[0], bot: p.mid[1], rim: p.rim, h, dx });
  else if (kind === 'dune') dune(c, { y, amp: amp * 1.7, seed, lit: p.mid[0], dark: p.mid[1], rim: p.rim, h, dx });
  else if (kind === 'flat') {
    band(c, y, V.bot + 20, vg(c, y, y + h, p.mid));
    band(c, y, y + 5, p.rim);
  } else if (kind === 'sea') water(c, t, y, p.water, { h, wave: amp * 0.12, rim: p.rim });
  return kind === 'hill' ? (x) => ridgeY(x + dx, y, amp, seed) : () => y;
}
/** The ground nearest to us. */
export function front(c, t, p, { y = 1060, amp = 34, seed = 4, kind = 'hill', h = 420, dx = 0, rim = p.rim } = {}) {
  if (kind === 'dune') dune(c, { y, amp: amp * 1.7, seed, lit: p.near[0], dark: p.near[1], rim, h, dx, step: 560 });
  else if (kind === 'flat') {
    band(c, y, V.bot + 20, vg(c, y, y + h, p.near));
    band(c, y, y + 6, rim);
  } else hill(c, { y, amp, seed, top: p.near[0], bot: p.near[1], rim, h, dx });
  return kind === 'hill' ? (x) => ridgeY(x + dx, y, amp, seed) : () => y;
}
/** Trees set along a ground line. L: [kind, x, size, growth?]; repeated past the sides on wide screens. */
export const grove = (c, t, g, C, L, { drop = 10 } = {}) => tiles().forEach((o) => L.forEach(([k, x, s, a = 1]) => a > 0.01 && tree(c, k, o + x, g(o + x) + drop, s * a, C, t)));
/** Flowers and tufts scattered on a ground. */
export const bloom = (c, t, g, { n = 16, seed = 1, cols = ['#ffffff', '#ff9fc0', '#ffd257', '#d6b8ff'], x0 = V.l, x1 = V.r, d = 90, s = 0.55, k = 1 } = {}) => {
  const m = Math.round((n * (x1 - x0)) / 900);
  for (let i = 0; i < m; i++) {
    const x = x0 + rnd(seed * 50 + i) * (x1 - x0);
    const q = rnd(seed * 70 + i);
    flower(c, x, g(x) + 22 + q * d, s * (0.7 + q * 0.6), cols[i % cols.length], t, E.back(clamp(k * 1.6 - rnd(i) * 0.6)));
  }
};
/** A tuft of grass or reeds. */
export const tuft = (c, t, x, y, s, col, n = 5) => {
  for (let i = 0; i < n; i++) {
    const a = (i / (n - 1) - 0.5) * 1.1 + Math.sin(t * 1.3 + x + i) * 0.05;
    line(c, [[x + (i - n / 2) * 4 * s, y], [x + Math.sin(a) * 50 * s, y - Math.cos(a) * 60 * s * (0.7 + 0.4 * rnd(i + x))]], 6 * s, col);
  }
};
/** Reeds with heads, for a riverbank. */
export const reeds = (c, t, x, y, s, C = ['#6fd08a', '#1f7a74', '#c9794a'], n = 7, a = 1) => {
  if (a <= 0.01) return;
  for (let i = 0; i < n; i++) {
    const X = x + (i - n / 2) * 20 * s;
    const H = (150 + 90 * rnd(i + x)) * s * a;
    const b = Math.sin(t * 0.9 + i * 0.7 + x) * 12 * s;
    line(c, [[X, y], [X + b * 0.4, y - H * 0.5], [X + b, y - H]], 7 * s, i % 2 ? C[0] : C[1]);
    if (i % 2) rr(c, X + b - 8 * s, y - H - 30 * s, 16 * s, 46 * s, 8 * s, C[2]);
  }
};
/** Pebbles and small stones on a ground. */
export const pebbles = (c, g, { n = 14, seed = 2, col = ['#ffffff', '#5a2a60'], d = 110, a = 0.35 } = {}) => {
  const m = Math.round((n * (V.r - V.l)) / 900);
  for (let i = 0; i < m; i++) {
    const x = V.l + rnd(seed * 9 + i) * (V.r - V.l);
    const y = g(x) + 24 + rnd(seed * 5 + i) * d;
    const r = 6 + 12 * rnd(i + seed);
    oval(c, x, y, r * 1.3, r * 0.7, rgba(col[1], a));
    oval(c, x - 2, y - 3, r * 1.1, r * 0.5, rgba(col[0], a * 0.8));
  }
};
/** Cracks across dry ground. */
export const cracks = (c, x, y, w, k = 1, col = '#4a1a48', seed = 1, sy = 0.35) => {
  if (k <= 0.01) return;
  for (let i = 0; i < 7; i++) {
    const a0 = (i / 7) * TAU + rnd(seed + i);
    const Pt = [[x, y]];
    let a = a0;
    let px = x;
    let py = y;
    for (let j = 0; j < 5; j++) {
      a += (rnd(seed * 7 + i * 5 + j) - 0.5) * 1.1;
      px += Math.cos(a) * w * 0.2 * k;
      py += Math.sin(a) * w * 0.2 * k * sy;
      Pt.push([px, py]);
    }
    line(c, Pt, mix(9, 4, i / 7) * Math.min(1, w / 300), col, 0.85);
  }
};
/** The round of the world seen from above the clouds, its lights coming on. Returns its edge. */
export function globe(c, t, { y = 760, R = 1500, a = '#3f6fd0', b = '#141a5a', rim = '#8fd8ff', land = '#3fae98', lights = 0, seed = 1, n = 160, dark = 0, one = null, spread = 1 } = {}) {
  const cy = y + R;
  glow(c, 450, y + 60, 900, rim, 0.45, 0.4);
  c.save();
  c.beginPath();
  c.arc(450, cy, R, 0, TAU);
  c.fillStyle = vg(c, y, y + 620, [a, b]);
  c.fill();
  c.clip();
  for (let i = 0; i < 7; i++) {
    const x = V.l + ((i * 0.37 + 0.2 * rnd(seed + i)) % 1) * (V.r - V.l);
    const yy = y + 90 + ((i * 0.29 + 0.1) % 1) * 400;
    const w = 150 + 150 * rnd(seed + i + 0.8);
    const Q = Array.from({ length: 11 }, (_, j) => {
      const th = (j / 11) * TAU;
      const r = w * (0.6 + 0.65 * rnd(seed * 9 + i * 17 + j));
      return [x + Math.cos(th) * r, yy + Math.sin(th) * r * 0.34];
    });
    c.beginPath();
    blob(c, Q.map(([a0, b0]) => [a0 + 4, b0 + 12]));
    c.fillStyle = rgba(cmix(land, b, 0.6), 0.8);
    c.fill();
    c.beginPath();
    blob(c, Q);
    c.fillStyle = land;
    c.fill();
  }
  c.globalAlpha = 1;
  if (lights > 0) {
    const m = Math.round((n * (V.r - V.l)) / 900);
    for (let i = 0; i < m; i++) {
      const q = rnd(seed * 3 + i);
      const k = clamp(lights * 2.4 - q * 1.4) * (1 - dark * 0.75);
      if (k <= 0.01) continue;
      const x = V.l + rnd(seed * 7 + i) * (V.r - V.l);
      const d = rnd(seed * 11 + i) ** 1.4;
      const yy = cy - Math.sqrt(Math.max(0, R * R - (x - 450) ** 2)) + 26 + d * 420 * spread;
      const s = 0.5 + d;
      glow(c, x, yy, 34 * s * k, '#ffd873', 0.85 * k * (0.85 + 0.15 * Math.sin(t * 2 + i)));
      disc(c, x, yy, 4.2 * s * k, '#fff6d0');
    }
  }
  c.restore();
  c.lineWidth = 7;
  c.strokeStyle = rgba(rim, 0.9);
  c.beginPath();
  c.arc(450, cy, R - 3, -Math.PI * 0.95, -Math.PI * 0.05);
  c.stroke();
  return (x) => cy - Math.sqrt(Math.max(0, R * R - (x - 450) ** 2));
}
/** Birds of the sky are not drawn; the wind is. Long soft bands of light over a land. */
export const beams = (c, t, { x = 700, y = 60, n = 5, col = '#fff2c4', a = 0.25, len = 1300, spread = 0.9, turn = 2.2 } = {}) => {
  c.save();
  c.globalCompositeOperation = 'screen';
  for (let i = 0; i < n; i++) {
    const th = turn + (i / n - 0.5) * spread + Math.sin(t * 0.2 + i) * 0.03;
    const w = 0.05 + 0.03 * rnd(i);
    poly(c, [[x, y], [x + Math.cos(th - w) * len, y + Math.sin(th - w) * len], [x + Math.cos(th + w) * len, y + Math.sin(th + w) * len]], lg(c, x, y, x + Math.cos(th) * len, y + Math.sin(th) * len, [rgba(col, a), rgba(col, 0)]));
  }
  c.restore();
};
export { P };

/** A land seen from high above: sea, coasts, a river, small mountains. o: { sea, land, edge, shapes, river, hills }. */
export function chart(c, t, { sea = ['#2a94c8', '#174f9a'], land = ['#b8e88a', '#5cbf7f'], edge = '#fff2c4', shapes = [[[-200, 260], [180, 200], [430, 320], [760, 210], [1100, 330], [1120, 700], [900, 860], [760, 1010], [420, 960], [180, 1080], [-200, 960]]], river = null, hills = [], dunes = 0, seed = 1, trees = 0, shade = '#1a4a7a' } = {}) {
  sky(c, sea, V.top, V.bot);
  for (let i = 0; i < 40; i++) {
    const x = V.l + rnd(seed + i) * (V.r - V.l);
    const y = V.top + rnd(seed + i + 0.5) * (V.bot - V.top);
    rr(c, x + Math.sin(t * 0.5 + i) * 8, y, 30 + 40 * rnd(i), 4, 2, 'rgba(255,255,255,.22)');
  }
  mirror(c, () => shapes.forEach((S, si) => {
    for (const [w, col, dy] of [[46, 'rgba(255,255,255,.14)', 0], [18, shade, 16], [10, edge, 0]]) {
      c.beginPath();
      blob(c, S.map(([x, y]) => [x, y + dy]));
      c.lineWidth = w;
      c.lineJoin = 'round';
      c.strokeStyle = col;
      c.stroke();
    }
    c.beginPath();
    blob(c, S);
    c.fillStyle = vg(c, 200, 1100, land);
    c.fill();
    c.save();
    c.clip();
    for (let i = 0; i < 9; i++) oval(c, rnd(seed * 7 + i + si) * 900, 240 + rnd(seed * 3 + i) * 800, 90 + 80 * rnd(i), 40 + 30 * rnd(i + 2), rgba(i % 2 ? '#ffffff' : land[1], 0.16), rnd(i));
    if (dunes) for (let i = 0; i < 26; i++) {
      const x = rnd(seed * 5 + i) * 900;
      const y = 260 + rnd(seed * 2 + i) * 760;
      c.beginPath();
      c.moveTo(x - 46, y + 6);
      c.quadraticCurveTo(x - 6, y - 26, x + 46, y + 6);
      c.lineWidth = 5;
      c.lineCap = 'round';
      c.strokeStyle = rgba('#fff6d8', 0.55);
      c.stroke();
    }
    c.restore();
  }));
  if (river) for (const [w, col] of [[river.w || 34, edge], [(river.w || 34) - 10, '#3fa8d8']]) {
    c.beginPath();
    river.p.forEach(([x, y], i, L) => {
      if (!i) c.moveTo(x, y);
      else { const q = L[i - 1]; c.quadraticCurveTo(q[0], q[1], (q[0] + x) / 2, (q[1] + y) / 2); }
    });
    c.lineTo(...river.p[river.p.length - 1]);
    c.lineWidth = w;
    c.lineCap = 'round';
    c.strokeStyle = col;
    c.stroke();
  }
  hills.forEach(([x, y, s, k = 1]) => k > 0 && peak(c, x, y, 130 * s, 110 * s * k, { lit: '#ffb48a', dark: '#a8508f', cap: '#fff6e8', capD: '#e0c8ee' }));
  for (let i = 0; i < trees; i++) {
    const x = 60 + rnd(seed * 8 + i) * 780;
    const y = 300 + rnd(seed * 6 + i) * 640;
    tree(c, ['round', 'cyp', 'wide'][i % 3], x, y, 0.16, ['#8fe07a', '#3fae78', '#1d7a70', '#6a3a5a', null], t);
  }
}
/** A dotted way across a map, shown up to k. */
export const trail = (c, Pt, k = 1, { col = '#ffffff', w = 9, gap = 26, a = 1, end = null, t = 0 } = {}) => {
  if (k <= 0.005) return;
  const L = [0];
  for (let i = 1; i < Pt.length; i++) L.push(L[i - 1] + Math.hypot(Pt[i][0] - Pt[i - 1][0], Pt[i][1] - Pt[i - 1][1]));
  const total = L[L.length - 1];
  const at = (d) => {
    let i = 1;
    while (i < L.length - 1 && L[i] < d) i++;
    const f = clamp((d - L[i - 1]) / (L[i] - L[i - 1] || 1));
    return [mix(Pt[i - 1][0], Pt[i][0], f), mix(Pt[i - 1][1], Pt[i][1], f)];
  };
  for (let d = 0; d < total * k; d += gap) {
    const [x, y] = at(d);
    disc(c, x + 2, y + 4, w * 0.62, rgba('#2a1050', 0.35 * a));
    disc(c, x, y, w * 0.6, rgba(col, a));
  }
  if (end) {
    const [x, y] = at(total * k);
    glow(c, x, y, 70, end, 0.8 * a);
    disc(c, x, y, w * 1.4, '#ffffff');
    disc(c, x, y, w, end);
  }
};
/** A straight road of the same: smooth points along a curve through Pt. */
export const curve = (Pt, n = 12) => {
  const out = [];
  for (let i = 0; i < Pt.length - 1; i++) {
    const p0 = Pt[Math.max(0, i - 1)];
    const p1 = Pt[i];
    const p2 = Pt[i + 1];
    const p3 = Pt[Math.min(Pt.length - 1, i + 2)];
    for (let j = 0; j < n; j++) {
      const s = j / n;
      out.push([0, 1].map((a) => 0.5 * (2 * p1[a] + (p2[a] - p0[a]) * s + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * s * s + (3 * p1[a] - p0[a] - 3 * p2[a] + p3[a]) * s * s * s)));
    }
  }
  out.push(Pt[Pt.length - 1]);
  return out;
};
/** A cloth awning over a market stall. */
export const stall = (c, x, y, s = 1, col = ['#ff7a6b', '#fff0d8'], t = 0) => {
  line(c, [[x - 70 * s, y], [x - 70 * s, y - 120 * s]], 8 * s, '#8a4a5e');
  line(c, [[x + 70 * s, y], [x + 70 * s, y - 120 * s]], 8 * s, '#8a4a5e');
  rr(c, x - 78 * s, y - 50 * s, 156 * s, 50 * s, 4, vg(c, y - 50 * s, y, ['#d98a5a', '#8a3f58']));
  for (let i = 0; i < 6; i++) disc(c, x + (-56 + i * 22) * s, y - 56 * s, 10 * s, ['#ffb03a', '#e8506a', '#7ac86a'][(i + Math.round(x)) % 3 < 0 ? 0 : (i + Math.abs(Math.round(x))) % 3]);
  for (let i = 0; i < 6; i++) {
    const x0 = x + (-90 + i * 30) * s;
    c.beginPath();
    c.moveTo(x + (-70 + i * 23.3) * s, y - 172 * s);
    c.lineTo(x + (-70 + (i + 1) * 23.3) * s, y - 172 * s);
    c.lineTo(x0 + 30 * s, y - 118 * s);
    c.quadraticCurveTo(x0 + 15 * s, y - (98 + 3 * Math.sin(t * 1.5 + i)) * s, x0, y - 118 * s);
    c.closePath();
    c.fillStyle = col[i % 2];
    c.fill();
  }
};
/** The valley of the Nile: desert edge, far tombs, a town, the river and its palms. */
export const nile = (c, t, p, { sun = [680, 300, 58], y = 760, lit = 0, seed = 1, tombs = 1, style = 'city', s = 0.62, near = 1, moonAt = null } = {}) => {
  sky(c, p.sky, V.top, y);
  if (p.star > 0.02) stars(c, t, { a: p.star, y1: y - 140 });
  if (sun) sunDisc(c, sun[0], sun[1], sun[2], p.sun, sun[3] ?? 1);
  if (moonAt) moon(c, moonAt[0], moonAt[1], moonAt[2] || 48, moonAt[3] ?? 0.7, moonAt[4] ?? 1);
  clouds(c, t, p.cloud, { n: 2, y0: 170, y1: 300, s: 0.7 });
  dune(c, { y: y - 30, amp: 26, seed: seed + 2, lit: p.far[0], dark: p.far[1], rim: p.rim, step: 520 });
  const M = shade('sand', p, 0.5);
  if (tombs) tiles(1300).forEach((o) => { pyramid(c, o + 200, y - 14, 250, 190, M); pyramid(c, o + 380, y - 12, 170, 124, M); });
  town(c, { x0: 470, y: y + 4, style, seed, s, p, lit });
  if (V.l < -10) town(c, { x1: 0, y: y + 4, style, seed: seed + 5, s, p, lit });
  band(c, y, V.bot + 20, vg(c, y, y + 60, [p.mid[0], p.mid[1]]));
  tiles().forEach((o) => [[40, 0.5], [130, 0.42], [560, 0.44], [760, 0.52], [850, 0.44]].forEach(([x, q]) => tree(c, 'palm', o + x, y + 26, q, p.leaf, t)));
  water(c, t, y + 40, p.water, { wave: 3, h: 300, lines: 20, rim: p.rim });
  if (near) {
    hill(c, { y: y + 250, amp: 12, seed: seed + 4, top: p.near[0], bot: p.near[1], rim: p.rim });
    reeds(c, t, 60, y + 270, 0.8);
    reeds(c, t, 850, y + 276, 0.86);
  }
};

/** The staff on the ground: only the winding track it leaves. */
export const snakeTrack = (c, Pt, k, { w = 20, col = '#5a2a50', a = 0.7 } = {}) => { const L = curve(Pt, 16); const n = Math.floor(L.length * k); c.save(); c.globalAlpha *= a; for (let i = 1; i < n; i++) { const f = Math.sin(i * 0.55) * w; const g = Math.sin((i - 1) * 0.55) * w; line(c, [[L[i - 1][0], L[i - 1][1] + g], [L[i][0], L[i][1] + f]], w * 0.62, col); } for (let i = 1; i < n; i++) { const f = Math.sin(i * 0.55) * w; const g = Math.sin((i - 1) * 0.55) * w; line(c, [[L[i - 1][0], L[i - 1][1] + g - 4], [L[i][0], L[i][1] + f - 4]], w * 0.2, '#ffffff', 0.35); } c.restore(); return L[Math.max(0, n - 1)]; };
/** Pharaoh's house: two sloping towers and a gate. */
export const palace = (c, t, p, x, y, s, { lit = 0 } = {}) => {
  const M = shade('sand', p, 0.45);
  group(c, { x, y, s }, (g) => {
    for (const d of [-1, 1]) { poly(g, [[d * 60, 0], [d * 76, -420], [d * 270, -420], [d * 300, 0]], vg(g, -420, 0, [M.a, cmix(M.a, M.b, 0.5)])); rr(g, d < 0 ? -280 : 66, -440, 214, 26, 4, M.r); if (d > 0) poly(g, [[200, 0], [206, -420], [270, -420], [300, 0]], rgba(M.b, 0.6)); for (let i = 0; i < 3; i++) rr(g, d * 168 - 60, -360 + i * 100, 120, 12, 3, rgba(['#2f9fb0', '#c2386a', '#2f9fb0'][i], 0.8)); line(g, [[d * 110, -420], [d * 110, -560]], 7, '#8a4058'); poly(g, [[d * 110 + 3, -556], [d * 110 + 70, -540 + 8 * Math.sin(t * 3)], [d * 110 + 3, -510]], '#e8506a'); }
    rr(g, -62, -300, 124, 300, 0, M.b); rr(g, -76, -316, 152, 24, 4, M.r); arch(g, 0, 0, 84, 210, cmix(M.d, '#ffd98a', lit));
  });
};
