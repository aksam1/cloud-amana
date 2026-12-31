// The land under the map of time (CampaignMap.jsx): one tall stack of flat hills, from the night of the Creation down to
// the Last Day. Each age has colours of its own, and small things stand along its hills: stars and worlds, trees, palms
// and houses, rock. Everything is seeded, so the land is the same on every visit. Never a figure, never one great light.
const rng = (seed) => {
  let s = seed;
  return () => {
    s = (s * 16807 + 11) % 2147483647;
    return s / 2147483647;
  };
};
const mixHex = (a, b, t) => {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [A, B] = [p(a), p(b)];
  return `#${A.map((x, i) => Math.round(x + (B[i] - x) * t).toString(16).padStart(2, '0')).join('')}`;
};
const along = (stops, t) => {
  const n = stops.length - 1;
  const i = Math.min(n - 1, Math.floor(t * n));
  return mixHex(stops[i], stops[i + 1], t * n - i);
};

// the colours of each age, top to bottom, and how high its hills stand
const LOOK = {
  creation: { sky: ['#1a0f58', '#3b22a0'], hills: ['#3f27a8', '#5a35c4'], step: 170, amp: 34, things: ['star'] },
  adam: { sky: ['#5a35c4', '#2fa59a'], hills: ['#2f9e94', '#3fbf7f'], step: 105, amp: 26, things: ['round', 'cypress', 'round', 'pink'] },
  prophets: { sky: ['#3fbf7f', '#ffb45a'], hills: ['#8fcf6a', '#ffc85f', '#ff9f5a', '#f2736a', '#b04f9a', '#5f49b8', '#3f8fc4', '#3fbf9a', '#ffcf6a', '#ff9a62', '#d9577f'], step: 178, amp: 40, things: ['palm', 'house', 'peak', 'cypress', 'tower', 'tent', 'round', 'house'] },
  messenger: { sky: ['#d9577f', '#178fa0'], hills: ['#1fa3a8', '#1b7f98'], step: 158, amp: 30, things: ['palm', 'peak', 'palm'] },
  lastday: { sky: ['#1b7f98', '#4a1a6a'], hills: ['#6a2478', '#8f2660', '#4a1450', '#260a40'], step: 140, amp: 46, things: ['rock'] },
};

/** Hills and the things on them for a world (src/lib/mapWorld.js): `{ skies, layers, stars }`. */
export function buildLand(world) {
  const { W } = world;
  const layers = [];
  world.regions.forEach((g, gi) => {
    const L = LOOK[g.id] || LOOK.prophets;
    const r = rng(101 + gi * 37);
    const from = gi === 0 ? g.y0 + 330 : g.y0;
    const n = Math.max(2, Math.round((g.y1 - from) / L.step));
    for (let k = 0; k < n; k++) {
      const y = from + (k * (g.y1 - from)) / n;
      const [a, b, c] = [r() * 6.3, r() * 6.3, 0.8 + r() * 0.7];
      const edge = (x) => y + L.amp * (Math.sin((x / 270) * c + a) * 0.65 + Math.sin((x / 118) * c + b) * 0.25);
      let d = `M-10 ${edge(-10).toFixed(1)}`;
      for (let x = 40; x <= W + 60; x += 50) d += ` L${x} ${edge(x).toFixed(1)}`;
      const fill = along(L.hills, n > 1 ? k / (n - 1) : 0);
      const things = [];
      if (L.things[0] !== 'star') {
        // the middle of the land is kept for the path and its names; most things stand at the sides
        for (const [x0, x1, m] of [[20, 330, 3], [1370, 1680, 3], [360, 1340, 1]])
          for (let i = 0; i < m; i++) {
            const x = x0 + ((i + 0.15 + r() * 0.7) * (x1 - x0)) / m;
            things.push({ kind: L.things[Math.floor(r() * L.things.length)], x, y: edge(x) + 5, s: (0.8 + r() * 0.6) * (m === 1 ? 0.75 : 1) });
          }
        things.sort((p, q) => p.y - q.y);
      }
      layers.push({ id: `${g.id}-${k}`, y, age: g.id, d: `${d} V${(y + (g.y1 - from) / n + 120).toFixed(0)} H-10Z`, rim: d, fill, foot: mixHex(fill, '#1a0c48', 0.32), light: mixHex(fill, '#fff6e0', 0.45), things });
    }
  });
  const r = rng(9);
  const stars = Array.from({ length: 120 }, () => ({ x: r() * W, y: r() * 660, s: 2 + r() * 5, c: ['#fff9ee', '#ffd968', '#b9a2ff'][Math.floor(r() * 3)] }));
  return { layers, stars };
}
