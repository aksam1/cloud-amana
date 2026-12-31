// Pictures that belong to no scene: quiet land for the story of time, a strip for each stop of the two abodes and for
// each level of the pyramid. Land, water, stone and light only: no one is pictured, and nothing stands for God.
import { band, cloud, clouds, cmix, disc, flower, hill, LEAF, lg, motes, peak, rgba, ridgeY, rnd, rr, sky, stars, tiles, tree, V, vg } from '../kit.js';
import { arch, P, road } from '../things.js';
import { back, cracks, front } from '../lands.js';
import { falls } from '../worlds.js';
import { drop } from '../views.js';

// these are shown as low, wide strips: bring the middle of the land close, so nothing repeats across them
const near = (z, y, fn) => (c, u) => {
  c.translate(450, y);
  c.scale(z, z);
  c.translate(-450, -y);
  fn(c, u);
};

// ── quiet desert, at three hours ──
const sands = (hour, o = {}) => (c, { t }) => {
  const p = P[hour];
  back(c, t, p, { y: 860, kind: 'dune', peaks: 0.7, cl: 3, seed: 9, ...o });
  front(c, t, p, { y: 1010, kind: 'dune', seed: 5 });
};

// ── the gardens: green terraces, water and fruit trees, brighter toward the highest ──
const HOURS = ['heaven', 'dawn', 'green', 'eve', 'day', 'heaven', 'green'];
const TREES = ['round', 'cyp', 'wide', 'palm'];
const garden = (i) => (c, { t }) => {
  const p = P[HOURS[i]];
  const r = (n) => rnd(i * 37.1 + n);
  const flip = i % 2 ? 1 : -1;
  const X = (x) => 450 + (x - 450) * flip;
  const leafs = [LEAF.green, i % 3 === 1 ? LEAF.gold : LEAF.blossom, LEAF.far];
  sky(c, p.sky, V.top, 860);
  clouds(c, t, p.cloud, { n: 4, y0: 400, y1: 560, s: 0.7, seed: i * 3 + 3 });
  const land = (y, amp, seed, [a, b]) => { hill(c, { y, amp, seed, top: a, bot: b, rim: p.rim }); return (x) => ridgeY(x, y, amp, seed); };
  // trees set along a ridge, each place, kind and size drawn from the garden's own number
  const row = (g, n, s, k0, drop) => {
    for (let k = -2; k < n + 2; k++) {
      const q = k0 + k;
      const x = -120 + ((k + 0.2 + r(q) * 0.6) * 1140) / n;
      tree(c, TREES[Math.floor(r(q + 0.5) * 4)], x, g(x) + drop, s * (0.75 + r(q + 0.7) * 0.5), leafs[r(q + 0.9) > 0.45 ? 0 : r(q + 0.3) > 0.5 ? 1 : 2], t);
    }
  };
  const g0 = land(690, 40 + 20 * r(1), i + 1, p.far);
  row(g0, 9, 0.3, 10, 6);
  const f0 = X(250 + 120 * r(2)), f1 = X(560 + 90 * r(3));
  falls(c, f0, g0(f0) + 4, 24, 150, t, 0.9);
  const g1 = land(800, 34 + 16 * r(4), i * 1.7 + 6, p.mid);
  row(g1, 6, 0.52, 40, 8);
  falls(c, f1, g1(f1) + 6, 38 + 14 * r(5), 150, t, 0.95);
  land(920, 20, i + 11, p.near);
  road(c, f1, 945, 56, X(380 - 60 * r(6)), 1300, 360, ['#d6fff6', '#4fcfe0'], { bend: 70 * flip });
  for (let k = 0; k < 9; k++) { const q = (rnd(k) + t * 0.05) % 1; rr(c, f1 + (X(380) - f1) * q * 0.9 - 40 + rnd(k + 2) * 50, 955 + q * 200, 34 + 40 * q, 5, 3, `rgba(255,255,255,${0.6 * Math.sin(q * Math.PI)})`); }
  tree(c, ['wide', 'round', 'palm'][i % 3], X(90), 1010, 0.86, leafs[(i + 1) % 2], t);
  tree(c, ['round', 'wide', 'round'][i % 3], X(850), 1000, 0.8, leafs[i % 2], t);
  for (let k = 0; k < 26; k++) flower(c, X(600 + rnd(k * 3.7) * 420), 975 + rnd(k * 5.3 + i) * 70, 0.45 + rnd(k) * 0.35, ['#ffffff', '#ff9fc0', '#ffd257', '#d6b8ff'][k % 4], t, 1);
  for (let k = 0; k < 14; k++) flower(c, X(-60 + rnd(k * 2.7) * 260), 990 + rnd(k * 4.3 + i) * 60, 0.45 + rnd(k) * 0.35, ['#ffffff', '#ffb45a', '#ff9fc0'][k % 3], t, 1);
  motes(c, t, { n: 18, seed: i + 2, col: '#fffbe0', a: 0.7, y0: 480, y1: 1000 });
};

// ── between the two ──
const gulf = (c, t, y = 820) => {
  sky(c, ['#150a45', '#3a2184', '#7a3f9a', '#c9608a'], V.top, y);
  stars(c, t, { n: 90, seed: 12, a: 0.9, y1: 700 });
};
function bridge(c, { t }) {
  gulf(c, t);
  band(c, 790, V.bot + 20, vg(c, 790, 1250, ['#3a1550', '#7a1f4a', '#d8462f']));
  for (let i = 0; i < 26; i++) { const q = (rnd(i) + t * 0.07) % 1; disc(c, V.l + rnd(i + 0.4) * (V.r - V.l), 1200 - q * 330, 3 + 4 * rnd(i + 0.7), '#ffb36b', Math.sin(q * Math.PI) * 0.8); }
  tiles().forEach((o) => {
    [[60, 260, 330], [840, 260, 330]].forEach(([x, w, h], i) => peak(c, o + x, 1230, w * 1.7, h * 1.35, { lit: i ? '#5a3aa8' : '#6a45bc', dark: '#231060', foot: '#3a1f7c' }));
  });
  // one narrow way across, lit along its edge
  c.beginPath(); c.moveTo(V.l - 10, 850); c.quadraticCurveTo(450, 760, V.r + 10, 850); c.lineTo(V.r + 10, 866); c.quadraticCurveTo(450, 776, V.l - 10, 866); c.closePath(); c.fillStyle = '#ffd98a'; c.fill();
  c.beginPath(); c.moveTo(V.l - 10, 866); c.quadraticCurveTo(450, 776, V.r + 10, 866); c.lineTo(V.r + 10, 880); c.quadraticCurveTo(450, 792, V.l - 10, 880); c.closePath(); c.fillStyle = '#8a4a7c'; c.fill();
}
// the wall goes up past the picture's edge
const band2 = (c, x, w, f) => {
  c.fillStyle = f;
  c.fillRect(x, V.top - 20, w, 990 - V.top + 20);
};
function wallDoor(c, { t }) {
  gulf(c, t, 900);
  // one side green and bright, one side dark
  c.save(); c.beginPath(); c.rect(450, V.top - 20, V.r, V.bot); c.clip();
  sky(c, P.green.sky, V.top, 900); clouds(c, t, P.green.cloud, { n: 3, y0: 360, y1: 500, s: 0.7, seed: 4 });
  c.restore();
  hill(c, { y: 940, amp: 24, seed: 3, top: '#6a2a5c', bot: '#2a0f48', rim: '#ff8a5c' });
  c.save(); c.beginPath(); c.rect(450, V.top - 20, V.r, V.bot); c.clip();
  hill(c, { y: 940, amp: 24, seed: 3, top: P.green.near[0], bot: P.green.near[1], rim: P.green.rim });
  [[620, 0.7, 'round'], [760, 0.8, 'cyp'], [860, 0.75, 'round'], [980, 0.8, 'wide'], [1130, 0.75, 'cyp'], [1290, 0.8, 'round']].forEach(([x, s, k]) => tree(c, k, x, 958, s, LEAF.green, t));
  c.restore();
  band2(c, 330, 240, vg(c, 470, 990, ['#ffe3b0', '#e59a7c']));
  band2(c, 330, 60, '#b8627c');
  for (let r = -6; r < 6; r++) for (let i = 0; i < 4; i++) rr(c, 402 + i * 42 + (r % 2 ? 14 : 0), 520 + r * 74, 24, 7, 3, rgba('#b8627c', 0.35));
  arch(c, 486, 990, 104, 210, '#a35874'); arch(c, 486, 990, 82, 192, '#fff6cf');
  front(c, t, P.dusk, { y: 1080, seed: 8 });
}
function heights(c, { t }) {
  gulf(c, t, 900);
  c.fillStyle = lg(c, 420, 0, 900, 0, [rgba('#ffb58f', 0), rgba('#ffc98a', 0.9)]);
  c.fillRect(V.l - 10, V.top - 10, V.r - V.l + 20, 960 - V.top);
  hill(c, { y: 910, amp: 26, seed: 3, top: '#5a2a7c', bot: '#26104c', rim: '#c9608a' });
  // one long rise with a level top
  c.beginPath(); c.moveTo(120, 1000); c.lineTo(300, 610); c.quadraticCurveTo(316, 580, 350, 580); c.lineTo(610, 580); c.quadraticCurveTo(644, 580, 660, 612); c.lineTo(820, 1000); c.closePath(); c.fillStyle = lg(c, 300, 0, 700, 0, ['#8a55c0', '#ff9f8a']); c.fill();
  c.beginPath(); c.moveTo(120, 1000); c.lineTo(300, 610); c.quadraticCurveTo(316, 580, 350, 580); c.lineTo(430, 580); c.lineTo(390, 720); c.lineTo(440, 820); c.lineTo(380, 1000); c.closePath(); c.fillStyle = '#5a2f96'; c.fill();
  rr(c, 316, 572, 330, 14, 7, '#ffe0a8');
  for (let i = 0; i < 9; i++) flower(c, 352 + i * 30, 572, 0.5, ['#fff', '#ffd257'][i % 2], t, 1);
  front(c, t, P.dusk, { y: 1010, seed: 6 });
}

// ── the Fire: rock, ash and molten light, darker toward the lowest; never a shaped flame ──
const fire = (i) => (c, { t }) => {
  const d = i / 6;
  const m = (a, b) => cmix(a, b, d);
  sky(c, [m('#2a0a3c', '#12041f'), m('#6a1248', '#3a0828'), m('#c23a34', '#7a1a2a')], V.top, 900);
  for (let k = 0; k < 3; k++) cloud(c, ((k * 470 + i * 210 + t * 7) % 1400) - 220, 480 + (k % 2) * 80, 0.9, m('#5a1f52', '#2e0c2c'), m('#2c0b34', '#14041c'), m('#8a2f58', '#4a1434'), 40 + k + i, 0.95);
  tiles().forEach((o) => [[80, 300, 280], [330, 260, 210], [610, 330, 320], [850, 280, 240]].forEach(([x, w, h], k) => peak(c, o + x + (rnd(i * 5 + k) - 0.5) * 130, 900, w * (0.8 + rnd(i * 3 + k) * 0.5), h * (0.6 + rnd(i * 7 + k) * 0.9), { lit: m('#8a2440', '#4c1230'), dark: m('#3a0d3a', '#1c0620'), foot: m('#d8432f', '#8f2030') })));
  // the molten level
  band(c, 890, V.bot + 20, vg(c, 890, 1150, [m('#ffb347', '#ff7a30'), m('#f0502c', '#b8282c'), m('#7a1438', '#3a0a28')]));
  for (let k = 0; k < 16; k++) { const q = (rnd(k + i) + t * 0.02) % 1; rr(c, V.l + q * (V.r - V.l) - 60, 905 + rnd(k + 0.3) * 90, 60 + 80 * rnd(k + 0.6), 7, 4, m('#ffd98a', '#ff9a50')); }
  hill(c, { y: 1010, amp: 40, seed: i + 5, f: 1.7, top: m('#4a1038', '#260820'), bot: '#12031a', rim: m('#ff8a4a', '#d8462f') });
  tiles().forEach((o) => { for (let k = 0; k < 4; k++) cracks(c, o + 110 + k * 230, 1060 + (k % 2) * 40, 120, 1, m('#ff9a4a', '#ff6a30'), i * 5 + k); });
  for (let k = 0; k < 34; k++) { const q = (rnd(k + i * 3) + t * (0.05 + 0.05 * rnd(k))) % 1; disc(c, V.l + rnd(k + 0.4) * (V.r - V.l) + 14 * Math.sin(t + k), 1000 - q * 620, 3 + 4 * rnd(k + 0.7), k % 3 ? '#ff9a50' : '#ffe0a0', Math.sin(q * Math.PI)); }
};

// the seven gates (15:44): seven dark openings in one wall of rock, all the same height
function gates(c, { t }) {
  sky(c, ['#2a0a3c', '#6a1248', '#b83038'], V.top, 900);
  const w = 118;
  band(c, 640, V.bot + 20, '#4a1038'); band(c, 640, 664, '#ff8a4a');
  for (let i = -5; i <= 5; i++) { const x = 450 + i * w; if (Math.abs(i) <= 3) { arch(c, x, 960, 88, 210, '#ffb347'); arch(c, x, 960, 70, 196, '#1a0620'); arch(c, x, 960, 44, 120 + 8 * Math.sin(t + i), '#7a1a3a'); } else cracks(c, x, 860, 120, 1, '#ff9a4a', i + 9); }
  band(c, 960, V.bot + 20, '#260820'); band(c, 960, 974, '#d8462f');
}
// the lowest depths (4:145): rock closing in, layer under layer, down to the dark
function depths(c, { t }) {
  band(c, V.top - 20, V.bot + 20, '#5a1444');
  ['#4a1038', '#3a0c30', '#2a0828', '#1a051e', '#0c0212'].forEach((col, i) => { const y = 470 + i * 96; const r = 560 - i * 104; c.beginPath(); c.moveTo(450 - r, V.top - 20); c.lineTo(450 - r + 20, y); c.lineTo(450 - r * 0.5, y + 70); c.lineTo(450 + r * 0.45, y + 60); c.lineTo(450 + r - 20, y - 10); c.lineTo(450 + r, V.top - 20); c.closePath(); c.fillStyle = col; c.fill(); });
  for (let k = 0; k < 26; k++) { const q = (rnd(k) + t * 0.05) % 1; disc(c, 450 + (rnd(k + 0.4) - 0.5) * 800, 1000 - q * 620, 3 + 4 * rnd(k + 0.7), '#ff9a50', Math.sin(q * Math.PI) * 0.8); }
}

// ── the pyramid's levels: the same pillars on each, as many as the level has parts ──
const PILLAR = { islam: ['#ff8a5c', '#ffd2a8', '#c9446a', 5], iman: ['#3f7bff', '#bfe0ff', '#2a3fb0', 6], ihsan: ['#ffc53d', '#fff0b8', '#e08a2a', 1] };
const pillars = (id) => (c, { t }) => {
  const [a, b, d, n] = PILLAR[id];
  sky(c, [cmix(a, '#1b0f5e', 0.72), cmix(a, '#5a2aa0', 0.45), cmix(a, '#fff0d8', 0.2)], V.top, 960);
  stars(c, t, { n: 70, seed: n, a: 0.8, y1: 640 });
  clouds(c, t, [cmix(b, '#fff', 0.4), cmix(a, '#fff', 0.35), '#ffffff', cmix(a, d, 0.5)], { n: 3, y0: 420, y1: 560, s: 0.8, seed: n + 2, a: 0.9 });
  hill(c, { y: 900, amp: 30, seed: n, top: cmix(a, d, 0.5), bot: d, rim: b });
  const gap = Math.min(150, 760 / n);
  const w = n * gap + 60;
  rr(c, 450 - w / 2, 480, w, 46, 12, b); rr(c, 450 - w / 2, 510, w, 16, 8, cmix(b, d, 0.4));
  for (let k = 0; k < n; k++) {
    const x = 450 + (k - (n - 1) / 2) * gap;
    rr(c, x - 44, 526, 88, 26, 8, cmix(b, a, 0.4));
    rr(c, x - 32, 550, 64, 380, 8, b); rr(c, x + 6, 550, 26, 380, 8, cmix(b, d, 0.35)); rr(c, x - 22, 562, 8, 356, 4, '#ffffff');
    rr(c, x - 44, 926, 88, 28, 8, cmix(b, a, 0.4));
  }
  rr(c, 450 - w / 2 - 20, 950, w + 40, 40, 12, b); rr(c, 450 - w / 2 - 50, 986, w + 100, 44, 12, cmix(b, a, 0.5));
  hill(c, { y: 1050, amp: 22, seed: n + 4, top: d, bot: '#1b0f5e', rim: a });
};

const many = (name, n, f) => Object.fromEntries(Array.from({ length: n }, (_, i) => [`${name}-${i}`, f(i)]));
export default {
  'sands-day': sands('sand', { sun: [640, 420, 62] }),
  'sands-dawn': sands('dawn', { seed: 14 }),
  'sands-dusk': sands('gold', { sun: [300, 480, 60], seed: 21 }),
  ...many('garden', 7, (i) => near(1.9, 850, garden(i))),
  'between-0': near(1.5, 850, bridge),
  'between-1': near(1.5, 860, wallDoor),
  'between-2': near(1.7, 800, heights),
  ...many('fire', 7, (i) => near(1.8, 860, fire(i))),
  'fire-7': near(1.15, 850, gates),
  'fire-8': near(1.3, 760, depths),
  'level-islam': near(1.7, 760, pillars('islam')),
  'level-iman': near(1.7, 760, pillars('iman')),
  'level-ihsan': near(1.7, 760, pillars('ihsan')),
};
