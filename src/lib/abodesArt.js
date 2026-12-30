/*
 * The painted strips of the two abodes' descent (Abodes.jsx): one picture for each level, built as an SVG string from
 * fixed shapes and a seed, never from anything of the reader's. Landscapes only: hills, trees, rivers and light in the
 * gardens; a gulf, a bridge, a wall with a lit door and a ridge between; rock, smoke and a low molten glow in the Fire.
 * Never a person, an angel, God, or a shaped flame.
 */

const W = 400;
const H = 170;
const rnd = (n) => Math.abs(Math.sin(n * 127.1 + 311.7) * 43758.5453) % 1;
const f1 = (n) => (Math.round(n * 10) / 10).toString();

// a soft ridge line across the picture: y at rest, its height and roughness, from a seed
function ridge(y, amp, seed, step = 25) {
  let d = `M0 ${f1(y)}`;
  for (let x = 0; x <= W; x += step) {
    const h = amp * (0.35 + rnd(seed + x * 0.37) * 0.65);
    d += ` Q${f1(x + step / 2)} ${f1(y - h)} ${f1(x + step)} ${f1(y - h * 0.3 * rnd(seed + x))}`;
  }
  return `${d} V${H} H0Z`;
}
// a jagged ridge for rock
function crags(y, amp, seed, step = 18) {
  let d = `M0 ${f1(y)}`;
  for (let x = 0; x <= W; x += step) d += ` L${f1(x + step * (0.3 + rnd(seed + x) * 0.4))} ${f1(y - amp * rnd(seed + x * 1.7))} L${f1(x + step)} ${f1(y - amp * 0.25 * rnd(seed * 3 + x))}`;
  return `${d} V${H} H0Z`;
}

// shared filters: grain over everything, mist, glow
const FILTERS = `
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .1 0"/></filter>
<filter id="mist" x="-10%" y="-100%" width="120%" height="300%"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="soft" x="-10%" y="-50%" width="120%" height="200%"><feGaussianBlur stdDeviation="1.6"/></filter>
<filter id="glow" x="-20%" y="-100%" width="140%" height="300%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<radialGradient id="vig" cx="50%" cy="45%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>`;
const FINISH = `<rect width="${W}" height="${H}" filter="url(#grain)"/><rect width="${W}" height="${H}" fill="url(#vig)"/>`;
const svg = (body) => `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg"><defs>${FILTERS}</defs>${body}${FINISH}</svg>`;

function garden(i) {
  const sx = Math.round(25 + rnd(i) * 50); // where the light stands in the sky
  // trees on the middle hills: round crowns and cypresses, each with a lit side
  let trees = '';
  for (let k = 0; k < 11; k++) {
    const x = 8 + rnd(i * 10 + k) * 384;
    const y = 104 + rnd(i * 7 + k) * 16;
    const s = 0.7 + rnd(i * 3 + k) * 0.7;
    if (rnd(i * 5 + k) > 0.6) {
      trees += `<ellipse cx="${f1(x)}" cy="${f1(y - 12 * s)}" rx="${f1(3.4 * s)}" ry="${f1(13 * s)}" fill="#2f4a2a"/><ellipse cx="${f1(x - 1.2 * s)}" cy="${f1(y - 14 * s)}" rx="${f1(1.5 * s)}" ry="${f1(8 * s)}" fill="#8fb870" opacity=".55"/>`;
    } else {
      trees += `<rect x="${f1(x - 1)}" y="${f1(y - 4 * s)}" width="2" height="${f1(9 * s)}" fill="#3a2e1c"/><circle cx="${f1(x)}" cy="${f1(y - 8 * s)}" r="${f1(8 * s)}" fill="#3f6334"/><circle cx="${f1(x - 2.4 * s)}" cy="${f1(y - 10.5 * s)}" r="${f1(4.6 * s)}" fill="#86b06a" opacity=".7"/>`;
    }
  }
  // flowers in the near meadow
  let flowers = '';
  for (let k = 0; k < 26; k++) {
    const x = rnd(i * 41 + k) * 400;
    const y = 150 + rnd(i * 43 + k) * 18;
    flowers += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(0.9 + rnd(k + i) * 1.1)}" fill="${['#fff4d6', '#f7d6e0', '#ffe39a'][k % 3]}" opacity=".85"/>`;
  }
  // the river: a ribbon winding from the distance, narrow far off and wide near, with a line of reflected light
  const rx = 140 + rnd(i * 9) * 120;
  const P = [
    [rx, 100],
    [rx - 70, 120],
    [rx + 80, 140],
    [rx - 20, 172],
  ];
  const at = (t) => {
    const u = 1 - t;
    const k = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
    return [0, 1].map((d) => k.reduce((sum, c, n) => sum + c * P[n][d], 0));
  };
  const left = [];
  const right = [];
  for (let n = 0; n <= 16; n++) {
    const t = n / 16;
    const [x, y] = at(t);
    const half = 1.5 + t * t * 34;
    left.push(`${f1(x - half)} ${f1(y)}`);
    right.unshift(`${f1(x + half)} ${f1(y)}`);
  }
  const river = `M${left.join(' L')} L${right.join(' L')} Z`;
  const shine = Array.from({ length: 17 }, (_, n) => at(n / 16)).map(([x, y], n) => `${n ? 'L' : 'M'}${f1(x + (n / 16) * 8)} ${f1(y)}`).join(' ');
  return svg(`
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd9e6"/><stop offset=".35" stop-color="#f2e2b0"/><stop offset=".7" stop-color="#f6d99a"/><stop offset="1" stop-color="#b9cf8a"/></linearGradient>
<radialGradient id="sun" cx="${sx}%" cy="8%" r="70%"><stop offset="0" stop-color="#fffdf2"/><stop offset=".3" stop-color="#fff3cf" stop-opacity=".8"/><stop offset="1" stop-color="#fff3cf" stop-opacity="0"/></radialGradient>
<linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9fbff"/><stop offset="1" stop-color="#8cc7d8"/></linearGradient>
<linearGradient id="shaft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe9" stop-opacity=".8"/><stop offset="1" stop-color="#fffbe9" stop-opacity="0"/></linearGradient>
<linearGradient id="haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4d0" stop-opacity="0"/><stop offset=".5" stop-color="#fff4d0" stop-opacity=".35"/><stop offset="1" stop-color="#fff4d0" stop-opacity="0"/></linearGradient>
<filter id="clouds" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".008 .035" numOctaves="4" seed="${11 + i}"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .98  0 0 0 0 .92  0 0 0 1.5 -.62"/></filter></defs>
<rect width="${W}" height="${H}" fill="url(#sky)"/><rect width="${W}" height="${H}" fill="url(#sun)"/>
<rect width="${W}" height="80" filter="url(#clouds)" opacity=".9"/>
<ellipse cx="${sx * 4}" cy="18" rx="150" ry="40" fill="#fffdf2" opacity=".55" filter="url(#mist)"/>
<path d="${ridge(78, 26, i + 1, 40)}" fill="#c3d6a0" opacity=".8" filter="url(#soft)"/>
<path d="${ridge(90, 22, i + 7, 32)}" fill="#a2c07c" opacity=".9" filter="url(#soft)"/>
<rect y="70" width="${W}" height="50" fill="url(#haze)"/>
<ellipse cx="200" cy="92" rx="260" ry="10" fill="#fffbe9" opacity=".55" filter="url(#mist)"/>
<path d="${ridge(108, 20, i + 13, 28)}" fill="#6f9a52"/>
${trees}
<path d="${ridge(132, 12, i + 21, 36)}" fill="#5a8642"/>
<rect y="120" width="${W}" height="30" fill="url(#haze)" opacity=".6"/>
<path d="${river}" fill="url(#water)" opacity=".95"/>
<path d="${shine}" stroke="#fff" stroke-width="1.3" fill="none" opacity=".75" filter="url(#soft)"/>
<path d="${ridge(156, 8, i + 29, 30)}" fill="#355f2b"/>
${flowers}
<polygon points="${sx * 4 - 30},0 ${sx * 4 + 10},0 ${sx * 4 + 120},170 ${sx * 4 + 40},170" fill="url(#shaft)" opacity=".55" filter="url(#soft)"/>
<polygon points="${sx * 4 + 40},0 ${sx * 4 + 62},0 ${sx * 4 + 190},170 ${sx * 4 + 150},170" fill="url(#shaft)" opacity=".4" filter="url(#soft)"/>
<ellipse cx="200" cy="140" rx="240" ry="7" fill="#fffbe9" opacity=".28" filter="url(#mist)"/>`);
}

function fire(i) {
  const deep = i / 6;
  let embers = '';
  for (let k = 0; k < 30; k++) {
    const x = rnd(i * 61 + k) * 400;
    const y = 20 + rnd(i * 67 + k) * 140;
    embers += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(0.6 + rnd(k * 3 + i) * 1.4)}" fill="${k % 4 ? '#ffb070' : '#ffe0a8'}" opacity="${f1(0.4 + rnd(k + 2 * i) * 0.5)}"/>`;
  }
  // fissures of light in the near rock
  let cracks = '';
  for (let k = 0; k < 4; k++) {
    let x = k % 2 ? 372 - rnd(i * 17 + k) * 30 : 14 + rnd(i * 17 + k) * 30;
    let y = 100 + rnd(i * 19 + k) * 20;
    let d = `M${f1(x)} ${f1(y)}`;
    for (let j = 0; j < 5; j++) {
      x += (rnd(i * 23 + k * 7 + j) - 0.5) * 12;
      y += 3 + rnd(k + j + i) * 5;
      d += ` L${f1(x)} ${f1(y)}`;
    }
    cracks += `<path d="${d}" stroke="#ffb46a" stroke-width="1.4" fill="none" filter="url(#glow)" opacity=".9"/>`;
  }
  return svg(`
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#160807"/><stop offset=".55" stop-color="${deep > 0.5 ? '#4a1208' : '#3a1008'}"/><stop offset="1" stop-color="#7a240e"/></linearGradient>
<radialGradient id="melt" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffe2a8"/><stop offset=".25" stop-color="#ff9a48"/><stop offset=".6" stop-color="#d4481e" stop-opacity=".8"/><stop offset="1" stop-color="#7a1e0c" stop-opacity="0"/></radialGradient>
<filter id="smoke" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012 .03" numOctaves="4" seed="${7 + i}"/><feColorMatrix values="0 0 0 0 .1  0 0 0 0 .04  0 0 0 0 .03  0 0 0 1.3 -.5"/></filter></defs>
<rect width="${W}" height="${H}" fill="url(#sky)"/>
<rect width="${W}" height="120" filter="url(#smoke)" opacity=".85"/>
<path d="${crags(92 + i * 2, 34, i + 3, 26)}" fill="#240d08" opacity=".9"/>
<ellipse cx="200" cy="${f1(128 + i)}" rx="${f1(210 - i * 8)}" ry="${f1(34 + i * 3)}" fill="url(#melt)" opacity=".9"/>
<path d="${crags(116 + i * 2, 18, i + 9, 20)}" fill="#1a0806" opacity=".75"/>
<ellipse cx="200" cy="${f1(150 + i)}" rx="${f1(150 - i * 6)}" ry="14" fill="#ffc27a" opacity=".55" filter="url(#mist)"/>
<path d="M0 72 L28 84 L52 110 L70 140 L96 170 L0 170 Z" fill="#0c0403"/>
<path d="M400 80 L368 92 L344 118 L322 146 L300 170 L400 170 Z" fill="#0c0403"/>
<path d="M0 72 L28 84 L52 110 L70 140 L96 170" stroke="#ff8a45" stroke-opacity=".45" stroke-width="1.2" fill="none" filter="url(#glow)"/>
<path d="M400 80 L368 92 L344 118 L322 146 L300 170" stroke="#ff8a45" stroke-opacity=".45" stroke-width="1.2" fill="none" filter="url(#glow)"/>
${cracks}
${embers}`);
}

function between(i) {
  if (i === 0) {
    // the bridge: a fine arc over a gulf, the gulf lit faintly from below
    return svg(`
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c2f55"/><stop offset=".55" stop-color="#14132a"/><stop offset="1" stop-color="#3c1409"/></linearGradient>
<radialGradient id="deep" cx="50%" cy="100%" r="60%"><stop offset="0" stop-color="#ff7a3c" stop-opacity=".6"/><stop offset="1" stop-color="#ff7a3c" stop-opacity="0"/></radialGradient></defs>
<rect width="${W}" height="${H}" fill="url(#sky)"/>${stars(5)}
<rect width="${W}" height="${H}" fill="url(#deep)"/>
<path d="M0 78 L0 170 L70 170 L58 110 L40 86 Z" fill="#0e0d1a"/><path d="M400 78 L400 170 L330 170 L342 110 L360 86 Z" fill="#0e0d1a"/>
<path d="M30 82 Q200 50 370 82" stroke="#fff2c8" stroke-width="3" fill="none" opacity=".35" filter="url(#mist)"/>
<path d="M30 82 Q200 50 370 82" stroke="#fff6dc" stroke-width="1.2" fill="none" filter="url(#glow)"/>`);
  }
  if (i === 1) {
    // the wall with a door: mercy within, the gold light of its open door; the outer side in shadow
    return svg(`
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a4a"/><stop offset="1" stop-color="#151424"/></linearGradient>
<radialGradient id="door" cx="50%" cy="60%" r="50%"><stop offset="0" stop-color="#fff3cf"/><stop offset=".4" stop-color="#f0cd86" stop-opacity=".6"/><stop offset="1" stop-color="#f0cd86" stop-opacity="0"/></radialGradient>
<linearGradient id="stone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4670"/><stop offset="1" stop-color="#24223a"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#sky)"/>${stars(9)}
<rect x="0" y="44" width="${W}" height="106" fill="url(#stone)"/>
${Array.from({ length: 9 }, (_, k) => `<path d="M0 ${44 + k * 12} H400" stroke="#1a1830" stroke-opacity=".6"/>`).join('')}
${Array.from({ length: 40 }, (_, k) => `<path d="M${(k * 23 + (Math.floor(k / 10) % 2) * 11) % 400} ${44 + (k % 9) * 12} v12" stroke="#1a1830" stroke-opacity=".5"/>`).join('')}
<rect x="0" y="40" width="${W}" height="6" fill="#6a6690"/>
<ellipse cx="200" cy="104" rx="120" ry="70" fill="url(#door)"/>
<path d="M176 150 V98 a24 26 0 0 1 48 0 V150 Z" fill="#fff6dc"/>
<path d="M176 150 V98 a24 26 0 0 1 48 0 V150" stroke="#c9a05a" stroke-width="2" fill="none"/>
<rect x="0" y="150" width="${W}" height="20" fill="#100f1c"/>
<path d="M150 170 L176 150 H224 L250 170 Z" fill="#f0cd86" opacity=".35"/>`);
  }
  // the heights: a ridge between the two, the Garden's light on one side and dusk on the other
  return svg(`
<defs><linearGradient id="sky" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9dca8"/><stop offset=".5" stop-color="#4a4a72"/><stop offset="1" stop-color="#2a1420"/></linearGradient>
<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#sky)"/><rect width="${W}" height="${H}" fill="url(#fade)"/>${stars(13, 200)}
<path d="${ridge(120, 30, 41, 40)}" fill="#3a3a5c" opacity=".7"/>
<path d="M0 170 L0 138 L90 128 L150 88 L200 74 L250 88 L310 126 L400 136 L400 170 Z" fill="#22223a"/>
<path d="M150 88 L200 74 L250 88" stroke="#fff3cf" stroke-opacity=".45" stroke-width="1.5" fill="none" filter="url(#glow)"/>
<ellipse cx="60" cy="40" rx="120" ry="50" fill="#fff6dc" opacity=".45" filter="url(#mist)"/>`);
}

function stars(seed, from = 0) {
  let s = '';
  for (let k = 0; k < 26; k++) {
    const x = from + rnd(seed * 31 + k) * (400 - from);
    const y = rnd(seed * 37 + k) * 60;
    s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(0.5 + rnd(k + seed) * 0.9)}" fill="#f4ecff" opacity="${f1(0.35 + rnd(k * 2 + seed) * 0.5)}"/>`;
  }
  return s;
}

/** The strip for one level, as an SVG string: kind 'g' (a garden), 'b' (between) or 'f' (the Fire), and its index. */
export function stripSvg(kind, i) {
  if (kind === 'g') return garden(i);
  if (kind === 'b') return between(i);
  return fire(i);
}
