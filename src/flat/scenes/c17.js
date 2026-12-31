// Chapter 17: Isa. The signs are told by what they leave behind.
import { band, clamp, cloud, clouds, cmix, disc, dune, E, EMBER, flame, glow, group, hill, LEAF, line, lmix, mix, motes, oval, peak, poly, rgba, ring, rnd, rr, sky, stars, tiles, tree, V, vg, wind } from '../kit.js';
import { arch, book, feather, house, jar, K, lamp, lantern, pmany, pmix, rock, shade, steps, town } from '../things.js';
import { back, bloom, curve, front } from '../lands.js';

// Clay on the potter's board; then feathers
function claybirds(c, { t, k }) {
  const shape = k(0, 1, 8, E.lin); const fly = k(1, 1, 5, E.io); const go = k(1, 3, 10, E.lin); const last = k(2, 0, 10, E.io); const p = pmix('sand', 'dawn', fly * 0.4 + last * 0.3);
  back(c, t, p, { seed: 177, y: 680, peaks: 0.8, sun: [220, 270, 56] }); town(c, { y: 790, style: 'town', seed: 37, s: 0.8, p }); band(c, 786, V.bot + 20, vg(c, 786, 1240, [p.near[0], p.near[1]]));
  rr(c, 210, 930, 480, 30, 8, '#e0a06a'); rr(c, 226, 958, 448, 18, 4, '#9a5a58'); for (const x of [250, 634]) rr(c, x, 970, 20, 90, 4, '#7a3b58');
  // wet clay, worked into small smooth forms
  oval(c, 300, 926, 60, 20, '#a8584a'); oval(c, 296, 914, 50, 26, '#d0805a');
  [390, 480, 570, 640].forEach((x, i) => { const e = E.back(clamp(shape * 5 - i * 1.1)); const gone = clamp(fly * 2.4 - i * 0.3); if (e <= 0) return; group(c, { x, y: 928, s: e, a: 1 - gone }, (g) => { oval(g, 0, -2, 34, 9, 'rgba(60,20,60,.3)'); g.beginPath(); g.moveTo(-32, -8); g.bezierCurveTo(-34, -50, 26, -58, 34, -14); g.bezierCurveTo(36, 0, -30, 6, -32, -8); g.fillStyle = vg(g, -52, 0, ['#e89a6a', '#a8504a']); g.fill(); for (let j = 0; j < 3; j++) line(g, [[-12 + j * 14, -32], [-4 + j * 14, -14]], 4, 'rgba(110,40,50,.5)'); }); if (gone > 0 && gone < 1) { ring(c, x, 900, 20 + gone * 120, 8 * (1 - gone), '#ffffff', 1 - gone); for (let j = 0; j < 8; j++) disc(c, x + Math.cos(j) * gone * 80, 900 + Math.sin(j) * gone * 80, 6 * (1 - gone), '#e89a6a'); } });
  if (fly > 0) { wind(c, t, { a: fly * (1 - last * 0.5), n: 10, y0: 300, y1: 880, v: 380 }); for (let i = 0; i < 34; i++) { const q = (go * 1.4 + t * 0.04 + rnd(i)) % 1; const x = 430 + Math.sin(i * 1.7 + q * 4) * (80 + q * 400); const y = 900 - q * 720; feather(c, x, y, 0.45 + 0.3 * rnd(i + 2), Math.sin(t + i) * 0.8, fly * Math.sin(q * Math.PI), [['#ffffff', '#c8d8ff'], ['#fff0d8', '#c98a6a'], ['#bfe8ff', '#4f8ad0']][i % 3]); } glow(c, 480, 840, 330, '#fff2c0', 0.5 * fly * (1 - last * 0.4)); }
}

// Colour coming back into a grey street
function healing(c, { t, k }) {
  const come = k(0, 0.4, 9, E.lin); const sight = k(1, 0.4, 8, E.io); const life = k(2, 0.4, 8, E.io); const last = k(3, 0, 10, E.io); const p = pmany([['ash', 0], ['eve', 0.45], ['green', 1]], sight * 0.55 + life * 0.45);
  back(c, t, p, { seed: 178, y: 660, peaks: 0.8, sun: [680, 290, 58] }); town(c, { y: 790, style: 'town', seed: 38, s: 0.9, p, lit: sight * 0.4 }); band(c, 786, V.bot + 20, vg(c, 786, 1240, [p.near[0], p.near[1]]));
  for (let j = 0; j < 8; j++) { const a = Math.PI * (0.06 + j * 0.126); steps(c, curve([[450 + Math.cos(a) * 640, 960 + Math.sin(a) * 260], [450 + Math.cos(a) * 330, 950 + Math.sin(a) * 120], [450 + Math.cos(a) * 130, 940 + Math.sin(a) * 40]]), come, { n: 11, s0: 1.2, s1: 0.7, col: cmix('#6a5a78', '#fff2d0', sight), a: 0.8 }); }
  // what they had leaned on, laid down
  group(c, { x: 230, y: 960, r: mix(0.12, 1.42, clamp(sight * 1.6)) }, (g) => { line(g, [[0, 0], [0, -190]], 11, '#a8653f'); line(g, [[-26, -190], [26, -190]], 13, '#7a3b58'); }); group(c, { x: 690, y: 960, r: mix(-0.1, -1.4, clamp(sight * 1.6 - 0.3)) }, (g) => { line(g, [[0, 0], [0, -200]], 10, '#e8e0f0'); }); const bl = clamp(sight * 2 - 0.6); group(c, { x: 330, y: 1020, a: bl }, (g) => { g.beginPath(); g.moveTo(-70, 0); g.bezierCurveTo(-30, -26, 20, 20, 70, -6); g.lineWidth = 17; g.lineCap = 'round'; g.strokeStyle = '#ffffff'; g.stroke(); });
  // a bare tree breaks into leaf
  const L = lmix(['#a89ab0', '#8a7a98', '#6a5a7a', '#5a3a58', null], LEAF.blossom, clamp(life * 1.6)); if (life < 0.35) tree(c, 'bare', 450, 950, 1.25, L, t, 1 - life * 2.8); tree(c, 'round', 450, 950, 1.3 * E.back(clamp(life * 1.7 - 0.2)), L, t, clamp(life * 3 - 0.4)); glow(c, 450, 800, 460, '#fff2c0', 0.3 * sight + 0.35 * life);
  bloom(c, t, () => 960, { n: 36, d: 120, k: life, s: 0.56 }); motes(c, t, { n: 28, a: Math.max(life, last), y0: 300, y1: 1000 });
}

// One lamp asks; the others are brought to it
function helpers(c, { t, k }) {
  const ask = k(0, 2, 7, E.io); const come = k(1, 0.4, 8, E.lin); const last = k(2, 0, 10, E.io); const p = pmix('night', 'dusk', come * 0.35 + last * 0.35);
  back(c, t, p, { seed: 179, y: 720, peaks: 0.8, moonAt: [220, 240, 44, 0.4] }); hill(c, { y: 800, amp: 26, seed: 6, top: p.mid[0], bot: p.mid[1], rim: p.rim }); for (const [x, s] of [[90, 0.7], [810, 0.8], [700, 0.5]]) tree(c, 'round', x, 830, s, LEAF.olive || p.leaf, t); front(c, t, p, { y: 880, amp: 12, seed: 4 });
  // lamps that turned away down the hill
  for (let i = 0; i < 6; i++) { const q = ask; const x = mix(300 + i * 60, i < 3 ? -160 - i * 40 : 1060 + i * 40, q); glow(c, x, 850 + (i % 2) * 16, 50 * (1 - q), '#ff8a5a', 0.6 * (1 - q)); }
  lamp(c, 430, 960, 1.35, t, 1); glow(c, 480, 890, 300 + 260 * come, '#ffdf9a', 0.55 + 0.25 * come); for (let i = 0; i < 3; i++) { const q = (t * 0.14 + i / 3) % 1; ring(c, 470, 900, 50 + q * 360, 6 * (1 - q) + 1, '#fff2c4', ask * (1 - come) * (1 - q) * 0.8); }
  for (let i = 0; i < 12; i++) { const a = Math.PI * (0.04 + (i / 11) * 0.92); const q = E.io(clamp(come * 13 - i)); if (q <= 0) continue; const X = 470 + Math.cos(a) * mix(760, 330, q); const Y = 950 + Math.sin(a) * mix(330, 120, q) - 20; lamp(c, X - 16, Y, 0.72, t + i, 1); glow(c, X + 8, Y - 30, 120, '#ffd07a', 0.65); } motes(c, t, { n: 26, a: last, y0: 380, y1: 980 });
}

// A table laid
function table(c, { t, k }) {
  const ask = k(0, 2, 7, E.io); const down = k(1, 0.6, 6, E.io); const rest = k(1, 6, 4, E.io); const last = k(2, 0, 10, E.io); const p = pmix('dusk', 'dawn', down * 0.6 + last * 0.4);
  back(c, t, p, { seed: 180, y: 720, peaks: 0.9 }); front(c, t, p, { y: 850, amp: 14, seed: 4 }); for (const [x, s] of [[70, 0.8], [840, 0.86]]) tree(c, 'round', x, 880, s, p.leaf, t);
  for (let i = 0; i < 11; i++) { const a = Math.PI * (i / 10); lamp(c, 450 + Math.cos(a) * 390 - 14, 960 + Math.sin(a) * 100, 0.56, t + i, 1); } for (let i = 0; i < 20; i++) { const q = (t * 0.07 + rnd(i)) % 1; disc(c, 450 + (rnd(i + 1) - 0.5) * 700, 940 - q * 620, 5 * Math.sin(q * Math.PI), '#fff2c4', ask * (1 - down)); }
  if (down > 0) { const y = mix(60, 950, down) + 5 * Math.sin(t) * (1 - rest); const M = ['#fff6e4', '#ffd0a8', '#a8586a']; glow(c, 450, y - 60, 520, '#fff2c8', 0.5 * down); for (let i = 0; i < 9; i++) cloud(c, 450 + (i - 4) * 78, y + 46 + (i % 2) * 14, 0.72, '#ffffff', '#ffd0d8', '#ffffff', i, 1 - rest); if (rest > 0) for (const x of [250, 630]) rr(c, x, y + 10, 24, 90 * rest, 5, M[2]); rr(c, 190, y - 10, 520, 30, 12, M[1]); rr(c, 180, y - 22, 540, 24, 12, M[0]); for (let i = 0; i < 12; i++) poly(c, [[190 + i * 44, y + 2], [234 + i * 44, y + 2], [212 + i * 44, y + 36]], i % 2 ? '#ff9a8a' : '#ffffff');
    const D = (x, w, fn) => { oval(c, x, y - 26, w, 13, '#ffe8c0'); oval(c, x, y - 29, w * 0.86, 9, '#ffffff'); fn(x, y - 32); }; D(280, 62, (x, Y) => { for (const [a, b] of [[-22, 0], [20, 0], [0, -20]]) { oval(c, x + a, Y + b - 6, 30, 17, '#d8905a'); oval(c, x + a, Y + b - 11, 24, 10, '#ffc88a'); } }); D(450, 74, (x, Y) => { for (const [a, b, r, col] of [[-36, -10, 21, '#ff7a5a'], [0, -14, 24, '#ffc83a'], [36, -10, 21, '#8fd07a'], [-18, -40, 20, '#c2486a'], [18, -40, 20, '#ff8ab0']]) { disc(c, x + a, Y + b, r, col); disc(c, x + a - 6, Y + b - 8, 5, 'rgba(255,255,255,.7)'); } }); D(620, 60, (x, Y) => { for (let i = 0; i < 14; i++) disc(c, x - 32 + (i % 6) * 13, Y - 6 - Math.floor(i / 6) * 14, 10, i % 2 ? '#7a3fa0' : '#9a5ac0'); }); jar(c, 360, y - 24, 0.7, ['#8fe0e8', '#3f8ab8']); jar(c, 545, y - 24, 0.7, ['#8fe0e8', '#3f8ab8']); }
  motes(c, t, { n: 30, a: last, y0: 300, y1: 960 });
}

// A road that runs on toward morning
function ahmad(c, { t, k }) {
  const confirm = k(0, 0.6, 9, E.io); const good = k(1, 0.6, 9, E.io); const last = k(2, 0, 10, E.io); const p = pmix('dusk', 'dawn', good * 0.7 + last * 0.3);
  sky(c, p.sky, V.top, 760); stars(c, t, { a: 1 - good * 0.5, y1: 560 }); band(c, 420, 700, vg(c, 420, 700, [rgba('#ffe6a0', 0), rgba('#ffe6a0', 0.7 * good)])); clouds(c, t, p.cloud, { n: 4, y0: 190, y1: 360, s: 0.8 }); tiles().forEach((o) => [[90, 300, 170], [330, 280, 130], [600, 280, 140], [840, 320, 190]].forEach(([x, w, h]) => peak(c, o + x, 700, w, h, K(p))));
  dune(c, { y: 700, amp: 12, seed: 3, lit: p.far[0], dark: p.far[1], rim: p.rim }); dune(c, { y: 790, amp: 18, seed: 7, lit: p.mid[0], dark: p.mid[1], rim: p.rim }); dune(c, { y: 900, amp: 16, seed: 10, lit: p.near[0], dark: p.near[1], rim: p.rim, step: 620 });
  const R = curve([[330, 1900], [360, 1240], [450, 1060], [330, 930], [560, 840], [430, 770], [500, 715], [470, 690]], 12); for (let i = 1; i < R.length; i++) line(c, [R[i - 1], R[i]], mix(170, 6, Math.sqrt(i / R.length)), cmix(p.near[0], '#fff0d0', 0.45)); for (let i = 0; i < 9; i++) { const z = Math.floor(mix(26, R.length - 2, i / 8)); const [x, y] = R[z]; const s = mix(1.05, 0.2, i / 8); const q = clamp((i < 2 ? confirm * 2 - i : good * 8 - i)); line(c, [[x + 96 * s, y + 8], [x + 96 * s, y - 150 * s]], 10 * s, '#5a2a50'); if (q > 0) { lantern(c, x + 96 * s, y - 120 * s, 1.1 * s * E.back(q), t + i, 1, 0); glow(c, x + 96 * s, y - 100 * s, 150 * s, '#ffd98a', 0.7 * q); } }
  rock(c, 170, 1010, 230, 100, shade('lime', p, 0.35), 5); book(c, 170, 940, 1.1, { open: confirm, glowing: 0.3 }); glow(c, 170, 920, 260, '#fff2c0', 0.4 * confirm);
  motes(c, t, { n: 24, a: good, y0: 420, y1: 960 });
}

// Plans in the dark; an empty room, an open sky
function ascension(c, { t, k }) {
  const plot = k(0, 0.6, 8, E.io) * (1 - k(1, 1, 5, E.io)); const up = k(1, 2, 9, E.io); const last = k(2, 0, 10, E.io); const p = pmix('night', 'dawn', up * 0.5 + last * 0.4);
  sky(c, p.sky, V.top, 900); stars(c, t, { n: 190, a: 1 - last * 0.4, y1: 760, big: 12 }); for (let r = 0; r < 4; r++) for (let i = 0; i < 7; i++) { const d = (i - 3) / 3 || 0.15; cloud(c, 450 + d * 330 + Math.sign(d) * up * (90 + r * 60), 230 + r * 95 + 6 * Math.sin(t * 0.5 + i), 0.8, p.cloud[0], p.cloud[1], p.cloud[2], i + r * 7, 0.95); }
  hill(c, { y: 730, amp: 20, seed: 4, top: p.far[0], bot: p.far[1], rim: p.rim }); town(c, { y: 850, style: 'town', seed: 39, s: 0.9, p, lit: 0.35 }); band(c, 846, V.bot + 20, vg(c, 846, 1240, [p.near[0], p.near[1]]));
  // torches close round one house from every street
  house(c, 450, 960, 260, 190, shade('lime', p, 0.4), { roof: 'flat', win: 0, door: 0 }); arch(c, 450, 961, 76, 116, cmix('#ffdf96', '#fff6e0', up)); glow(c, 450, 900, 230, '#ffe6b0', 0.6);
  for (let i = 0; i < 12; i++) { const a = Math.PI * (i / 11); const R = mix(720, 270, plot); const x = 450 + Math.cos(a) * R; const y = 960 + Math.sin(a) * R * 0.3; if (plot > 0.02) { line(c, [[x, y], [x, y - 80]], 8, '#4a1f48', Math.min(1, plot * 2)); flame(c, x, y - 74, 60 * Math.min(1, plot * 2), t, EMBER, { seed: i, halo: '#ff4a4a' }); } }
  // small lights go up from the roof, past the clouds, and out of sight
  for (let i = 0; i < 46; i++) { const q = (t * 0.1 + rnd(i)) % 1; const w = 90 * (1 - q * 0.5); disc(c, 450 + (rnd(i + 2) - 0.5) * w * 2 + Math.sin(t + i) * 8, 800 - q * 900, 6 * Math.sin(q * Math.PI) * (0.5 + rnd(i + 5)), i % 3 ? '#fff6d8' : '#ffffff', up * (1 - last * 0.6)); }
}

export default { claybirds, healing, helpers, table, ahmad, ascension };
