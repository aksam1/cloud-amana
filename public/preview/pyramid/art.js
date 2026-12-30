/*
 * The pyramid, painted in the manner of the two abodes' diagram: three tiers of stone and light, smaller and brighter
 * toward the top. Islam, what you do: warm sandstone with five arched bays, one for each pillar named in the hadith.
 * Iman, what you believe: lapis and gold with six lamps in their niches, one for each thing believed in. Ihsan, how
 * you worship: the smallest and brightest, gold lit from within with an eight-pointed lattice and six glints, one for
 * each lesson. The colours are an artist's choice; no source names them. Never a figure, and nothing stands for God.
 */
const PYART = (() => {
  const f = (n) => (Math.round(n * 10) / 10).toString();
  const rnd = (n) => Math.abs(Math.sin(n * 127.1 + 311.7) * 43758.5453) % 1;
  const CX = 200, APEX = 40, K = 0.642;
  const half = (y) => (y - APEX) * K;
  const T = { ihsan: [APEX, 132], iman: [140, 232], islam: [240, 336] };
  const poly = (t, b) => (t === APEX ? `${CX},${t} ${f(CX + half(b))},${b} ${f(CX - half(b))},${b}` : `${f(CX - half(t))},${t} ${f(CX + half(t))},${t} ${f(CX + half(b))},${b} ${f(CX - half(b))},${b}`);
  const arch = (x, y0, w, h) => `M${f(x - w / 2)} ${f(y0)} V${f(y0 - h + w / 2)} Q${f(x - w / 2)} ${f(y0 - h + 2)} ${f(x)} ${f(y0 - h - w * 0.18)} Q${f(x + w / 2)} ${f(y0 - h + 2)} ${f(x + w / 2)} ${f(y0 - h + w / 2)} V${f(y0)}Z`;

  const DEFS = `
<filter id="py-blur8" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="8"/></filter>
<filter id="py-blur3" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3"/></filter>
<filter id="py-blur1" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1"/></filter>
<filter id="py-glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="py-stone" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9 .35" numOctaves="3" seed="7"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .12  0 0 0 0 .05  0 0 0 .34 -.06"/></filter>
<filter id="py-grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="11"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .95  0 0 0 0 .8  0 0 0 .16 0"/></filter>
<pattern id="py-pat-stone" width="200" height="120" patternUnits="userSpaceOnUse"><rect width="200" height="120" filter="url(#py-stone)"/></pattern>
<pattern id="py-pat-grain" width="160" height="160" patternUnits="userSpaceOnUse"><rect width="160" height="160" filter="url(#py-grain)"/></pattern>
<pattern id="py-pat-star" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M8 1.5 9.7 6.3 14.5 8 9.7 9.7 8 14.5 6.3 9.7 1.5 8 6.3 6.3Z" fill="none" stroke="#b3802f" stroke-width=".7" opacity=".55"/><path d="M8 3.6 11.1 4.9 12.4 8 11.1 11.1 8 12.4 4.9 11.1 3.6 8 4.9 4.9Z" fill="none" stroke="#fff6d8" stroke-width=".5" opacity=".6"/></pattern>
<pattern id="py-pat-lapis" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M11 3 13 9 19 11 13 13 11 19 9 13 3 11 9 9Z" fill="#e8c27a" opacity=".13"/><circle cx="0" cy="0" r=".9" fill="#f4dba0" opacity=".35"/><circle cx="22" cy="22" r=".9" fill="#f4dba0" opacity=".35"/></pattern>
<linearGradient id="py-g-islam" gradientUnits="userSpaceOnUse" x1="0" y1="240" x2="0" y2="336"><stop offset="0" stop-color="#f1d49b"/><stop offset=".35" stop-color="#d9a868"/><stop offset=".75" stop-color="#b47a44"/><stop offset="1" stop-color="#7f5129"/></linearGradient>
<linearGradient id="py-g-iman" gradientUnits="userSpaceOnUse" x1="0" y1="140" x2="0" y2="232"><stop offset="0" stop-color="#5b8bc9"/><stop offset=".3" stop-color="#335f9f"/><stop offset=".8" stop-color="#1d3d75"/><stop offset="1" stop-color="#142c58"/></linearGradient>
<radialGradient id="py-g-ihsan" gradientUnits="userSpaceOnUse" cx="200" cy="62" r="96"><stop offset="0" stop-color="#fffdf2"/><stop offset=".35" stop-color="#fff0c2"/><stop offset=".7" stop-color="#f3cf83"/><stop offset="1" stop-color="#d49c48"/></radialGradient>
<linearGradient id="py-side" x1="0" x2="1"><stop offset="0" stop-color="#fff6dc" stop-opacity=".22"/><stop offset=".28" stop-color="#fff" stop-opacity="0"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1a0e04" stop-opacity=".5"/></linearGradient>
<linearGradient id="py-seam" x1="0" x2="1"><stop offset="0" stop-color="#ffe7a6" stop-opacity="0"/><stop offset=".5" stop-color="#fff6d8"/><stop offset="1" stop-color="#ffe7a6" stop-opacity="0"/></linearGradient>
<radialGradient id="py-bay"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".95"/><stop offset=".45" stop-color="#b0632a" stop-opacity=".9"/><stop offset="1" stop-color="#3a1d0b"/></radialGradient>
<radialGradient id="py-lamp"><stop offset="0" stop-color="#fffbe6"/><stop offset=".35" stop-color="#ffd981"/><stop offset=".75" stop-color="#c07d2e" stop-opacity=".7"/><stop offset="1" stop-color="#0f2246" stop-opacity="0"/></radialGradient>
<radialGradient id="py-halo" gradientUnits="userSpaceOnUse" cx="200" cy="96" r="150"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".42"/><stop offset=".45" stop-color="#d9a24e" stop-opacity=".12"/><stop offset="1" stop-color="#e8b965" stop-opacity="0"/></radialGradient>
<linearGradient id="py-sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a4a3a"/><stop offset=".5" stop-color="#3c2a2e"/><stop offset="1" stop-color="#1b1420"/></linearGradient>
<radialGradient id="py-sandlight" gradientUnits="userSpaceOnUse" cx="200" cy="340" rx="220" r="220"><stop offset="0" stop-color="#f0c27a" stop-opacity=".5"/><stop offset=".5" stop-color="#c88a4a" stop-opacity=".14"/><stop offset="1" stop-color="#c88a4a" stop-opacity="0"/></radialGradient>
<radialGradient id="py-fadeG" gradientUnits="userSpaceOnUse" cx="200" cy="340" r="200"><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="py-fade" maskUnits="userSpaceOnUse" x="0" y="300" width="400" height="80"><rect x="0" y="300" width="400" height="80" fill="url(#py-fadeG)"/></mask><radialGradient id="py-shadow"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>`;

  // Islam: sandstone, five arched bays
  function islam() {
    const [t, b] = T.islam;
    const p = poly(t, b);
    let bays = '';
    for (let k = 0; k < 5; k++) {
      const x = CX + (k - 2) * 62;
      const y0 = b - 5;
      bays += `<path d="${arch(x, y0, 30, 48)}" fill="#3a1f0e" opacity=".55" transform="translate(1.6 1.2)"/>
        <path d="${arch(x, y0, 30, 48)}" fill="url(#py-bay)"/>
        <path d="${arch(x, y0, 30, 48)}" fill="none" stroke="#fff0c8" stroke-width="1.1" opacity=".55"/>
        <ellipse cx="${x}" cy="${y0 - 6}" rx="9" ry="5" fill="#ffe2a0" opacity=".45" filter="url(#py-blur3)"/>`;
    }
    // courses of stone, soft and uneven, not ruled lines
    let courses = '';
    for (let y = t + 12; y < b - 2; y += 12) {
      const w = half(y);
      courses += `<path d="M${f(CX - w)} ${y} Q${f(CX - w / 3)} ${f(y + 1.2 * rnd(y))} ${CX} ${f(y + 0.6)} T${f(CX + w)} ${y}" stroke="#5a3616" stroke-width=".9" fill="none" opacity="${f(0.18 + rnd(y * 3) * 0.12)}"/>`;
    }
    return `<clipPath id="py-c-islam"><polygon points="${p}"/></clipPath>
      <polygon points="${p}" fill="url(#py-g-islam)"/>
      <g clip-path="url(#py-c-islam)">
        <rect x="0" y="${t}" width="400" height="${b - t}" fill="url(#py-pat-stone)"/>
        ${courses}
        <ellipse cx="${CX - 40}" cy="${t + 6}" rx="150" ry="22" fill="#fff1cc" opacity=".35" filter="url(#py-blur8)"/>
        ${bays}
        <polygon points="${p}" fill="url(#py-side)"/>
        <rect x="0" y="${t}" width="400" height="${b - t}" fill="url(#py-pat-grain)"/>
      </g>
      <polyline points="${f(CX - half(b))},${b} ${f(CX - half(t))},${t} ${f(CX + half(t))},${t}" fill="none" stroke="#fff1cc" stroke-width="1.3" opacity=".6"/>
      <text x="${CX}" y="${t + 21}" text-anchor="middle" class="py-name py-dark">ISLAM</text>
      <text x="${CX}" y="${t + 36}" text-anchor="middle" class="py-sub py-dark-sub">What you do</text>`;
  }

  // Iman: lapis and gold, six lamps in their niches
  function iman() {
    const [t, b] = T.iman;
    const p = poly(t, b);
    let lamps = '';
    for (let k = 0; k < 6; k++) {
      const x = CX + (k - 2.5) * 33;
      const y0 = b - 6;
      lamps += `<path d="${arch(x, y0, 20, 31)}" fill="#0b1a38"/>
        <path d="${arch(x, y0, 20, 31)}" fill="none" stroke="#e9c37c" stroke-width="1.2" opacity=".85"/>
        <circle cx="${x}" cy="${y0 - 14}" r="12" fill="url(#py-lamp)" filter="url(#py-blur3)"/>
        <path d="M${x - 3.2} ${y0 - 17} Q${x} ${y0 - 23} ${x + 3.2} ${y0 - 17} L${x + 2} ${y0 - 11} H${x - 2}Z" fill="#fff4cf" filter="url(#py-glow)"/>
        <line x1="${x}" y1="${y0 - 29}" x2="${x}" y2="${y0 - 21}" stroke="#e9c37c" stroke-width=".7" opacity=".8"/>`;
    }
    // a gilded frieze along its brow
    const w = half(t + 5);
    let frieze = '';
    for (let x = CX - w + 6; x < CX + w - 4; x += 9) frieze += `<path d="M${f(x)} ${t + 5} l3 -2.6 3 2.6 -3 2.6Z" fill="#fbe4a6" opacity=".85"/>`;
    return `<clipPath id="py-c-iman"><polygon points="${p}"/></clipPath>
      <polygon points="${p}" fill="url(#py-g-iman)"/>
      <g clip-path="url(#py-c-iman)">
        <rect x="0" y="${t}" width="400" height="${b - t}" fill="url(#py-pat-lapis)"/>
        <rect x="0" y="${t}" width="400" height="10" fill="#c89545"/>
        <rect x="0" y="${t}" width="400" height="10" fill="url(#py-pat-grain)"/>
        ${frieze}
        <rect x="0" y="${t + 10}" width="400" height="1.4" fill="#fff1cc" opacity=".6"/>
        <ellipse cx="${CX - 30}" cy="${t + 22}" rx="90" ry="16" fill="#cfe0ff" opacity=".22" filter="url(#py-blur8)"/>
        <ellipse cx="${CX}" cy="${b - 18}" rx="${f(half(b) * 0.9)}" ry="16" fill="#ffcf7a" opacity=".2" filter="url(#py-blur8)"/>
        ${lamps}
        <polygon points="${p}" fill="url(#py-side)"/>
        <rect x="0" y="${t}" width="400" height="${b - t}" fill="url(#py-pat-grain)"/>
      </g>
      <polyline points="${f(CX - half(b))},${b} ${f(CX - half(t))},${t} ${f(CX + half(t))},${t}" fill="none" stroke="#fff1cc" stroke-width="1.2" opacity=".55"/>
      <text x="${CX}" y="${t + 31}" text-anchor="middle" class="py-name py-light">IMAN</text>
      <text x="${CX}" y="${t + 45}" text-anchor="middle" class="py-sub py-light-sub">What you believe</text>`;
  }

  // Ihsan: the smallest and brightest, gold lit from within
  function ihsan() {
    const [t, b] = T.ihsan;
    const p = poly(t, b);
    let glints = '';
    for (let k = 0; k < 6; k++) {
      const x = CX + (k - 2.5) * 15;
      const y = b - 6;
      glints += `<path d="M${x} ${y - 4} L${x + 1} ${y - 1} L${x + 4} ${y} L${x + 1} ${y + 1} L${x} ${y + 4} L${x - 1} ${y + 1} L${x - 4} ${y} L${x - 1} ${y - 1}Z" fill="#fffdf0" filter="url(#py-glow)"/>`;
    }
    return `<clipPath id="py-c-ihsan"><polygon points="${p}"/></clipPath>
      <polygon points="${p}" fill="#ffe7a8" filter="url(#py-blur8)" opacity=".9"/>
      <polygon points="${p}" fill="url(#py-g-ihsan)"/>
      <g clip-path="url(#py-c-ihsan)">
        <rect x="120" y="${t}" width="160" height="${b - t}" fill="url(#py-pat-star)"/>
        <ellipse cx="${CX}" cy="${t + 34}" rx="26" ry="30" fill="#fffef6" opacity=".75" filter="url(#py-blur8)"/>
        <polygon points="${p}" fill="url(#py-side)" opacity=".6"/>
        ${glints}
      </g>
      <polygon points="${p}" fill="none" stroke="#fffbe9" stroke-width="1.4" opacity=".8" filter="url(#py-glow)"/>
      <text x="${CX}" y="${t + 66}" text-anchor="middle" class="py-name py-name-sm py-dark">IHSAN</text>
      <text x="${CX}" y="${t + 79}" text-anchor="middle" class="py-sub py-sub-sm py-dark-sub">How you worship</text>`;
  }

  // the seams between tiers: light rising from within
  const seam = (y) => {
    const w = half(y) + 6;
    return `<rect x="${f(CX - w)}" y="${y - 3}" width="${f(2 * w)}" height="6" fill="url(#py-seam)" opacity=".9" filter="url(#py-blur3)"/><rect x="${f(CX - w + 10)}" y="${y - 0.6}" width="${f(2 * w - 20)}" height="1.2" fill="url(#py-seam)"/>`;
  };

  // the ground: dunes under the night, lit by the stone
  const ground = () => {
    let d1 = 'M0 342', d2 = 'M0 356';
    for (let x = 0; x <= 400; x += 50) {
      d1 += ` Q${x + 25} ${f(334 + rnd(x) * 8)} ${x + 50} ${f(340 + rnd(x + 1) * 5)}`;
      d2 += ` Q${x + 25} ${f(350 + rnd(x + 7) * 8)} ${x + 50} ${f(355 + rnd(x + 9) * 5)}`;
    }
    return `<g mask="url(#py-fade)"><path d="${d1} V372 H0Z" fill="url(#py-sand)"/><path d="${d1} V372 H0Z" fill="url(#py-sandlight)"/>
      <ellipse cx="${CX + 14}" cy="338" rx="210" ry="11" fill="url(#py-shadow)"/>
      <path d="${d2} V372 H0Z" fill="#1a121d" opacity=".85"/>
      <rect x="0" y="330" width="400" height="16" fill="#c89a6a" opacity=".12" filter="url(#py-blur8)"/></g>`;
  };

  function diagram(labels) {
    const tier = (id, body) => `<g class="tier" data-id="${id}" role="button" tabindex="0" aria-label="${labels[id]}">${body}
      <polygon class="rim" points="${poly(...T[id])}" fill="none" stroke="#fffbe9" stroke-width="2.2"/></g>`;
    return `<svg class="mono" viewBox="0 0 400 372" role="group" aria-label="The pyramid: tap a level to climb to it">
      <defs>${DEFS}</defs>
      <ellipse cx="${CX}" cy="120" rx="190" ry="150" fill="url(#py-halo)"/>
      ${ground()}
      ${seam(136)}${seam(236)}
      ${tier('islam', islam())}
      ${tier('iman', iman())}
      ${tier('ihsan', ihsan())}
    </svg>`;
  }

  /* ---------- the painted strips over each level of the climb ---------- */
  const SW = 400, SH = 170;
  const FIN = `<rect width="${SW}" height="${SH}" fill="url(#s-grain)"/><rect width="${SW}" height="${SH}" fill="url(#s-vig)"/>`;
  const SDEFS = `<filter id="s-blur" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="6"/></filter><filter id="s-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="s-g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .12 0"/></filter><pattern id="s-grain" width="400" height="170" patternUnits="userSpaceOnUse"><rect width="400" height="170" filter="url(#s-g)"/></pattern><radialGradient id="s-vig" cx="50%" cy="45%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>`;
  const svgS = (defs, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SW} ${SH}"><defs>${SDEFS}${defs}</defs>${body}${FIN}</svg>`;
  const dune = (y, amp, seed, fill) => {
    let d = `M0 ${y}`;
    for (let x = 0; x <= SW; x += 40) d += ` Q${x + 20} ${f(y - amp * (0.4 + rnd(seed + x) * 0.6))} ${x + 40} ${f(y - amp * 0.2 * rnd(seed + x * 2))}`;
    return `<path d="${d} V${SH} H0Z" fill="${fill}"/>`;
  };
  function strip(id) {
    if (id === 'islam') {
      let cols = '';
      for (let k = 0; k < 5; k++) {
        const x = 108 + k * 46;
        cols += `<rect x="${x - 9}" y="58" width="18" height="70" fill="#7a4a26"/><rect x="${x - 9}" y="58" width="6" height="70" fill="#f3cf8c" opacity=".55"/><rect x="${x - 12}" y="52" width="24" height="7" fill="#a56a36"/><rect x="${x - 12}" y="126" width="24" height="5" fill="#5a3418"/>`;
      }
      return svgS(`<linearGradient id="s-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2d55"/><stop offset=".45" stop-color="#b8664a"/><stop offset=".8" stop-color="#f2b56c"/><stop offset="1" stop-color="#ffd99a"/></linearGradient>`,
        `<rect width="${SW}" height="${SH}" fill="url(#s-sky)"/>
        <ellipse cx="200" cy="120" rx="170" ry="40" fill="#ffe2a8" opacity=".55" filter="url(#s-blur)"/>
        ${dune(118, 14, 3, '#9a5a3a')}
        <path d="M86 52 H314 V44 Q200 30 86 44Z" fill="#8c5530"/><path d="M86 52 H314" stroke="#f6d49a" stroke-width="2" opacity=".6"/>
        ${cols}
        ${dune(138, 12, 9, '#6e3f2a')}${dune(156, 10, 17, '#3d2220')}
        <rect width="${SW}" height="${SH}" fill="#ffcf8a" opacity=".06"/>`);
    }
    if (id === 'iman') {
      let stars = '';
      for (let k = 0; k < 40; k++) stars += `<circle cx="${f(rnd(k * 3) * 400)}" cy="${f(rnd(k * 7) * 70)}" r="${f(0.4 + rnd(k) * 0.9)}" fill="#fff8e0" opacity="${f(0.4 + rnd(k * 5) * 0.5)}"/>`;
      let lamps = '';
      for (let k = 0; k < 6; k++) {
        const x = 70 + k * 52;
        lamps += `<path d="M${x - 18} 150 V98 Q${x - 18} 76 ${x} 70 Q${x + 18} 76 ${x + 18} 98 V150Z" fill="#0c1b3a" stroke="#d9ad62" stroke-width="1.4"/>
          <line x1="${x}" y1="72" x2="${x}" y2="96" stroke="#d9ad62" stroke-width=".8"/>
          <circle cx="${x}" cy="106" r="16" fill="#ffd27a" opacity=".55" filter="url(#s-blur)"/>
          <path d="M${x - 6} 102 Q${x} 92 ${x + 6} 102 L${x + 4} 114 H${x - 4}Z" fill="#fff1c4" filter="url(#s-glow)"/>`;
      }
      return svgS(`<linearGradient id="s-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1834"/><stop offset=".7" stop-color="#1c3a72"/><stop offset="1" stop-color="#2d5594"/></linearGradient>`,
        `<rect width="${SW}" height="${SH}" fill="url(#s-sky)"/>${stars}
        <path d="M318 26 a14 14 0 1 0 10 24 a11 11 0 1 1 -10 -24Z" fill="#fbe7b0" opacity=".9" filter="url(#s-glow)"/>
        <rect x="0" y="62" width="400" height="8" fill="#c89545" opacity=".85"/>
        ${lamps}
        <rect x="0" y="150" width="400" height="20" fill="#0a1530"/><rect x="0" y="150" width="400" height="1.5" fill="#e9c37c" opacity=".6"/>
        <ellipse cx="200" cy="152" rx="200" ry="10" fill="#ffd27a" opacity=".2" filter="url(#s-blur)"/>`);
    }
    // ihsan: an arch of light opening onto brightness, mist below; the light is the morning's, nothing stands in it
    return svgS(`<linearGradient id="s-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9b86a"/><stop offset=".5" stop-color="#fbe2a8"/><stop offset="1" stop-color="#fff6dc"/></linearGradient><radialGradient id="s-in" cx="50%" cy="60%" r="60%"><stop offset="0" stop-color="#fffef6"/><stop offset=".6" stop-color="#fff0c4"/><stop offset="1" stop-color="#f4cf86"/></radialGradient><pattern id="s-star" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M9 2 11 7 16 9 11 11 9 16 7 11 2 9 7 7Z" fill="none" stroke="#a87228" stroke-width=".8" opacity=".5"/></pattern>`,
      `<rect width="${SW}" height="${SH}" fill="url(#s-sky)"/>
      <rect width="${SW}" height="${SH}" fill="url(#s-star)" opacity=".7"/>
      <path d="M0 0 H400 V170 H0Z M150 170 V86 Q150 40 200 26 Q250 40 250 86 V170Z" fill="#b27a34" fill-rule="evenodd" opacity=".55"/>
      <path d="M150 170 V86 Q150 40 200 26 Q250 40 250 86 V170Z" fill="url(#s-in)"/>
      <path d="M150 170 V86 Q150 40 200 26 Q250 40 250 86 V170" fill="none" stroke="#fffbe9" stroke-width="3" filter="url(#s-glow)"/>
      <path d="M138 170 V84 Q138 32 200 16 Q262 32 262 84 V170" fill="none" stroke="#fff3cf" stroke-width="1.5" opacity=".6"/>
      <ellipse cx="200" cy="120" rx="80" ry="60" fill="#ffffff" opacity=".55" filter="url(#s-blur)"/>
      <path d="M0 150 Q100 138 200 146 T400 142 V170 H0Z" fill="#fff6dc" opacity=".8" filter="url(#s-blur)"/>`);
  }

  return { diagram, strip, url: (s) => `data:image/svg+xml;utf8,${encodeURIComponent(s)}` };
})();
