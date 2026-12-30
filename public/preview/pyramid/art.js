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
<radialGradient id="py-halo" gradientUnits="userSpaceOnUse" cx="200" cy="96" r="150"><stop offset="0" stop-color="#f6cf7e" stop-opacity=".3"/><stop offset=".45" stop-color="#c98f3e" stop-opacity=".1"/><stop offset="1" stop-color="#e8b965" stop-opacity="0"/></radialGradient>
<linearGradient id="py-sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a4a3a"/><stop offset=".5" stop-color="#3c2a2e"/><stop offset="1" stop-color="#1b1420"/></linearGradient>
<radialGradient id="py-sandlight" gradientUnits="userSpaceOnUse" cx="200" cy="340" rx="220" r="220"><stop offset="0" stop-color="#f0c27a" stop-opacity=".5"/><stop offset=".5" stop-color="#c88a4a" stop-opacity=".14"/><stop offset="1" stop-color="#c88a4a" stop-opacity="0"/></radialGradient>
<radialGradient id="py-fadeG" gradientUnits="userSpaceOnUse" cx="200" cy="340" r="200"><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="py-fade" maskUnits="userSpaceOnUse" x="0" y="300" width="400" height="80"><rect x="0" y="300" width="400" height="80" fill="url(#py-fadeG)"/></mask><radialGradient id="py-shadow"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>`;

  // more paint: crisp gradients for the frames, recesses, lamps and the ledges between levels
  const DEFS2 = `
<linearGradient id="py-recess" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c160a"/><stop offset=".55" stop-color="#7a3d18"/><stop offset=".85" stop-color="#d98a3c"/><stop offset="1" stop-color="#ffd58a"/></linearGradient>
<linearGradient id="py-frame" x1="0" x2="1"><stop offset="0" stop-color="#fbe6b8"/><stop offset=".5" stop-color="#e2b67a"/><stop offset="1" stop-color="#9c6a38"/></linearGradient>
<linearGradient id="py-niche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#06112a"/><stop offset=".7" stop-color="#14295a"/><stop offset="1" stop-color="#3d4f7a"/></linearGradient>
<linearGradient id="py-gold" x1="0" x2="1"><stop offset="0" stop-color="#fff0c4"/><stop offset=".45" stop-color="#e8bd6c"/><stop offset="1" stop-color="#9a6a2a"/></linearGradient>
<radialGradient id="py-lampglow"><stop offset="0" stop-color="#ffe7a8" stop-opacity=".9"/><stop offset=".4" stop-color="#ffc760" stop-opacity=".35"/><stop offset="1" stop-color="#ffc760" stop-opacity="0"/></radialGradient>
<radialGradient id="py-bayglow"><stop offset="0" stop-color="#ffd890" stop-opacity=".55"/><stop offset="1" stop-color="#ffd890" stop-opacity="0"/></radialGradient>
<linearGradient id="py-ledge-top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3d4"/><stop offset="1" stop-color="#e9c48a"/></linearGradient>
<linearGradient id="py-ledge-face" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b98a52"/><stop offset="1" stop-color="#7c5530"/></linearGradient>
<linearGradient id="py-pillar" x1="0" x2="1"><stop offset="0" stop-color="#f7e0b0"/><stop offset=".55" stop-color="#e2b67a"/><stop offset="1" stop-color="#b98650"/></linearGradient>
<linearGradient id="py-panel-islam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6dcaa"/><stop offset="1" stop-color="#dcae6e"/></linearGradient>
<linearGradient id="py-panel-iman" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d5594"/><stop offset="1" stop-color="#1b3a70"/></linearGradient>
<linearGradient id="py-panel-ihsan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbea"/><stop offset="1" stop-color="#f6dfa4"/></linearGradient>
<linearGradient id="py-sideS" x1="0" x2="1"><stop offset="0" stop-color="#fff8e4" stop-opacity=".28"/><stop offset=".22" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#120802" stop-opacity=".55"/></linearGradient>`;

  // a level built of stone courses: each course a little narrower than the one under it, so the edge steps like
  // laid stone; blocks with offset joints, a lit top to each ledge and a shadow under it; no blur anywhere
  function build(id, t, b, ch, bw, tone, calm) {
    // the silhouette: a smooth slope with gently worn edges, a little chipped where each course meets the side
    const L = [], R = [];
    let k = 0;
    for (let y = b; y >= t - 0.01; y -= ch / 2, k++) {
      const yy = Math.max(t, y);
      const w = half(yy) - (k % 2 ? 0.3 + rnd(k * 7 + bw) * 0.5 : 0.7 + rnd(k * 11 + bw) * 1.1);
      L.push([CX - w, yy]);
      R.unshift([CX + w, yy]);
    }
    const pts = [...L, ...R].map(([x, y]) => `${f(x)},${f(y)}`).join(' ');
    let rows = `<polygon points="${pts}" fill="url(#py-g-${id})"/>`, joints = '', lit = '';
    let r = 0;
    for (let y = b; y > t + 0.5; y -= ch, r++) {
      const y0 = Math.max(t, y - ch);
      const hw = half(y);
      // blocks: a faint change of tone from one to the next, and faint joints between them
      const off = (r % 2) * bw * 0.5;
      for (let x = CX - hw - off; x < CX + hw; x += bw) {
        const x0 = Math.max(CX - hw, x), x1 = Math.min(CX + hw, x + bw);
        if (x1 - x0 < 2) continue;
        const v = rnd(r * 31 + Math.round(x));
        if (v > 0.55) joints += `<rect x="${f(x0)}" y="${f(y0)}" width="${f(x1 - x0)}" height="${f(y - y0)}" fill="${v > 0.8 ? '#fff6e0' : '#000'}" opacity="${f((v > 0.8 ? tone.hi : tone.lo) * 0.6)}"/>`;
        const quiet = calm && y0 >= calm[0] && y <= calm[1] && Math.abs(x - CX) < calm[2];
        if (x > CX - hw + 1 && !quiet) joints += `<path d="M${f(x)} ${f(y0 + 0.8)} V${f(y - 0.6)}" stroke="${tone.joint}" stroke-width=".7" opacity=".42"/>`;
      }
      joints += `<path d="M${f(CX - hw)} ${f(y0 + 0.5)} H${f(CX + hw)}" stroke="#fff4d6" stroke-width=".7" opacity="${f(tone.ledge * 0.5)}"/><path d="M${f(CX - hw)} ${f(y - 0.4)} H${f(CX + hw)}" stroke="${tone.joint}" stroke-width=".8" opacity=".4"/>`;
    }
    // light catching the left edge, shade along the right
    lit += `<polyline points="${L.map(([x, y]) => `${f(x + 0.6)},${f(y)}`).join(' ')}" fill="none" stroke="#fff4d6" stroke-width="1.2" opacity=".6"/>`;
    lit += `<polyline points="${R.map(([x, y]) => `${f(x - 0.6)},${f(y)}`).join(' ')}" fill="none" stroke="#120802" stroke-width="1.4" opacity=".4"/>`;
    return { rows, joints, lit, clip: `<polygon points="${pts}"/>` };
  }


  // a ledge where one level rests on the next: a top face catching the light, a front face, a shadow beneath
  const ledge = (y, hw) => `<rect x="${f(CX - hw)}" y="${y + 6}" width="${f(2 * hw)}" height="3" fill="#000" opacity=".32"/>
    <rect x="${f(CX - hw)}" y="${y}" width="${f(2 * hw)}" height="2.6" fill="url(#py-ledge-top)"/>
    <rect x="${f(CX - hw)}" y="${y + 2.6}" width="${f(2 * hw)}" height="3.6" fill="url(#py-ledge-face)"/>
    <rect x="${f(CX - hw)}" y="${y}" width="1.6" height="6.2" fill="#fff6dc" opacity=".7"/><rect x="${f(CX + hw - 1.6)}" y="${y}" width="1.6" height="6.2" fill="#2a160a" opacity=".6"/>`;

  // a smooth inscription panel set into the courses, so the lettering has a calm ground
  const panel = (y, w, h, face, edge) => `<rect x="${f(CX - w / 2)}" y="${f(y)}" width="${w}" height="${h}" rx="2" fill="${face}"/>
    <path d="M${f(CX - w / 2 + 1)} ${f(y + h - 1)} V${f(y + 1)} H${f(CX + w / 2 - 1)}" fill="none" stroke="#120802" stroke-width="1" opacity=".35"/>
    <path d="M${f(CX + w / 2 - 1)} ${f(y + 1.5)} V${f(y + h - 1)} H${f(CX - w / 2 + 1.5)}" fill="none" stroke="#fff6dc" stroke-width="1" opacity="${edge}"/>`;

  // lettering cut into the stone: a crisp line of light under dark letters, or of shade under light ones
  const carve = (yn, ys, name, sub, light, ns, ss) => {
    const nc = light ? '#fff6dc' : '#3a210b', sc = light ? '#dbe6f7' : '#553416';
    const under = light ? '#06102a' : '#fff3d2';
    const n = (y, fill, op) => `<text x="${CX}" y="${y}" text-anchor="middle" class="py-name" style="font-size:${ns}px"${op ? ` opacity="${op}"` : ''} fill="${fill}">${name}</text>`;
    const m = (y, fill, op) => `<text x="${CX}" y="${y}" text-anchor="middle" class="py-sub" style="font-size:${ss}px"${op ? ` opacity="${op}"` : ''} fill="${fill}">${sub}</text>`;
    return n(yn + 0.9, under, 0.55) + n(yn, nc) + m(ys + 0.7, under, 0.45) + m(ys, sc);
  };

  // Islam: sandstone, five arched bays with lit depths and carved frames
  function islam() {
    const [t, b] = [242, 336];
    const s = build('islam', t, b, 10.5, 24, { hi: 0.09, lo: 0.05, joint: '#8a5a2e', ledge: 0.5 });
    // five slim pillars carved in low relief, one for each pillar of Islam: the stone's own colour, light and shade only
    let bays = '';
    for (let k = 0; k < 5; k++) {
      const x = CX + (k - 2) * 62, top = 290, bot = b - 3, w = 9;
      bays += `<rect x="${f(x - w / 2 + 1.6)}" y="${top + 4}" width="${w}" height="${bot - top - 6}" fill="#4a2c12" opacity=".18"/>
        <rect x="${f(x - w / 2)}" y="${top + 3}" width="${w}" height="${bot - top - 6}" fill="url(#py-pillar)"/>
        <rect x="${f(x - w / 2 - 3)}" y="${top}" width="${w + 6}" height="3.4" fill="url(#py-pillar)"/><rect x="${f(x - w / 2 - 3)}" y="${top + 3.4}" width="${w + 6}" height=".9" fill="#4a2c12" opacity=".25"/>
        <rect x="${f(x - w / 2 - 3)}" y="${bot - 3.4}" width="${w + 6}" height="3.4" fill="url(#py-pillar)"/><rect x="${f(x - w / 2 - 3)}" y="${bot - 3.4}" width="${w + 6}" height=".7" fill="#fff4d6" opacity=".5"/>
        <path d="M${f(x - w / 2 + 0.6)} ${top + 4} V${bot - 4}" stroke="#fff4d6" stroke-width=".8" opacity=".55"/>`;
    }
    return `<clipPath id="py-c-islam">${s.clip}</clipPath>
      ${s.rows}
      <g clip-path="url(#py-c-islam)">${s.joints}<rect x="0" y="${t}" width="400" height="${b - t}" fill="url(#py-sideS)"/></g>
      ${s.lit}
      ${bays}
      ${panel(t + 3, 132, 38, 'url(#py-panel-islam)', 0.6)}
      ${carve(t + 20, t + 34, 'ISLAM', 'What you do', false, 19, 13.5)}`;
  }

  // Iman: lapis and gold, six lamps hung in gilded niches
  function iman() {
    const [t, b] = [142, 232];
    const s = build('iman', t, b, 9, 20, { hi: 0.07, lo: 0.1, joint: '#14295a', ledge: 0.3 });
    let lamps = '';
    for (let k = 0; k < 6; k++) {
      const x = CX + (k - 2.5) * 33, y0 = b - 4;
      lamps += `<path d="${arch(x, y0, 24, 33)}" fill="url(#py-gold)" opacity=".72"/>
        <path d="${arch(x, y0, 19, 29)}" fill="url(#py-niche)"/>
        <circle cx="${x}" cy="${f(y0 - 13)}" r="10" fill="url(#py-lampglow)" opacity=".8"/>
        <path d="M${x} ${f(y0 - 30)} V${f(y0 - 21)}" stroke="#e9c37c" stroke-width=".8"/>
        <path d="M${f(x - 3.4)} ${f(y0 - 18.5)} Q${f(x - 5)} ${f(y0 - 12)} ${f(x - 2)} ${f(y0 - 9)} H${f(x + 2)} Q${f(x + 5)} ${f(y0 - 12)} ${f(x + 3.4)} ${f(y0 - 18.5)}Z" fill="#ffe7a6" stroke="#b77d2c" stroke-width=".7"/>
        <path d="M${f(x - 2.4)} ${f(y0 - 21)} H${f(x + 2.4)} L${f(x + 3.4)} ${f(y0 - 18.5)} H${f(x - 3.4)}Z" fill="#c89545"/>
        <ellipse cx="${x}" cy="${f(y0 - 13)}" rx="1.6" ry="2.6" fill="#fffef4"/>
        <rect x="${f(x - 13)}" y="${f(y0)}" width="26" height="2.4" fill="#e9c37c"/>`;
    }
    // a gilded frieze along its brow, crisp diamonds on a gold band
    const fw = half(t + 6) + 1;
    let frieze = `<rect x="${f(CX - fw)}" y="${t}" width="${f(2 * fw)}" height="9" fill="url(#py-gold)"/><rect x="${f(CX - fw)}" y="${t + 9}" width="${f(2 * fw)}" height="1.2" fill="#3a2a10"/>`;
    for (let x = CX - fw + 7; x < CX + fw - 4; x += 9) frieze += `<path d="M${f(x)} ${t + 4.5} l3 -3 3 3 -3 3Z" fill="#7a4e1a" opacity=".75"/>`;
    return `<clipPath id="py-c-iman">${s.clip}</clipPath>
      ${s.rows}
      <g clip-path="url(#py-c-iman)"><rect x="0" y="${t}" width="400" height="${b - t}" fill="url(#py-pat-lapis)"/>${s.joints}<rect x="0" y="${t}" width="400" height="${b - t}" fill="url(#py-sideS)"/></g>
      ${s.lit}
      ${frieze}
      ${lamps}
      ${panel(t + 10.5, 128, 34, 'url(#py-panel-iman)', 0.35)}
      ${carve(t + 26, t + 39, 'IMAN', 'What you believe', true, 18, 13)}`;
  }

  // Ihsan: the smallest and brightest, gold lit from within; soft light around it, crisp stone and lattice
  function ihsan() {
    const t = 52, b = 132;
    const s = build('ihsan', t, b, 8, 16, { hi: 0.18, lo: 0.05, joint: '#b7883c', ledge: 0.8 }, [80, 132, 46]);
    let glints = '';
    for (let k = 0; k < 6; k++) {
      const x = CX + (k - 2.5) * 9, y = 89;
      glints += `<path d="M${x} ${y - 3.6} L${x + 0.9} ${y - 0.9} L${x + 3.6} ${y} L${x + 0.9} ${y + 0.9} L${x} ${y + 3.6} L${x - 0.9} ${y + 0.9} L${x - 3.6} ${y} L${x - 0.9} ${y - 0.9}Z" fill="#fffdf2" stroke="#c9963f" stroke-width=".4"/>`;
    }
    // the capstone: a small pointed stone at the very top
    const cap = `<path d="M${CX} ${APEX} L${f(CX + half(t) - 0.6)} ${t} H${f(CX - half(t) + 0.6)}Z" fill="#fffbe9" stroke="#e0b45e" stroke-width=".6"/>`;
    return `<path d="M${CX} ${APEX - 6} L${f(CX + half(b) + 14)} ${b + 4} H${f(CX - half(b) - 14)}Z" fill="#ffe3a0" opacity=".55" filter="url(#py-blur8)"/>
      <clipPath id="py-c-ihsan">${s.clip}</clipPath>
      ${s.rows}
      <g clip-path="url(#py-c-ihsan)"><rect x="120" y="${t}" width="160" height="${b - t}" fill="url(#py-pat-star)"/>${s.joints}<rect x="0" y="${t}" width="400" height="${b - t}" fill="url(#py-sideS)" opacity=".55"/></g>
      ${s.lit}
      ${cap}
      ${glints}
      ${panel(98, 72, 28, 'url(#py-panel-ihsan)', 0.8)}
      ${carve(110.5, 121.5, 'IHSAN', 'How you worship', false, 12.5, 11)}`;
  }

  // the ground: dunes under the night, lit by the stone, fading out at the sides
  const ground = () => {
    let d1 = 'M0 342', d2 = 'M0 356';
    for (let x = 0; x <= 400; x += 50) {
      d1 += ` Q${x + 25} ${f(334 + rnd(x) * 8)} ${x + 50} ${f(340 + rnd(x + 1) * 5)}`;
      d2 += ` Q${x + 25} ${f(350 + rnd(x + 7) * 8)} ${x + 50} ${f(355 + rnd(x + 9) * 5)}`;
    }
    return `<g mask="url(#py-fade)"><path d="${d1} V372 H0Z" fill="url(#py-sand)"/><path d="${d1} V372 H0Z" fill="url(#py-sandlight)"/>
      <path d="${d2} V372 H0Z" fill="#1a121d" opacity=".85"/></g>
      <ellipse cx="${CX + 16}" cy="337" rx="200" ry="7" fill="url(#py-shadow)"/>`;
  };


  // the night behind it: a starry sky, light spreading from the peak, and dunes going back into the dark, all faint
  // and fading out at every edge so it melts into the page; scenery only
  const BGDEFS = `
<radialGradient id="py-bgfade" gradientUnits="userSpaceOnUse" cx="200" cy="210" r="300"><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>
<linearGradient id="py-bgbottom" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000"/></linearGradient>
<mask id="py-bgmask" maskUnits="userSpaceOnUse" x="-200" y="-140" width="800" height="512"><rect x="-200" y="-140" width="800" height="512" fill="url(#py-bgfade)"/><rect x="-200" y="326" width="800" height="47" fill="url(#py-bgbottom)"/></mask>
<linearGradient id="py-bgsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1830" stop-opacity="0"/><stop offset=".55" stop-color="#1c2446"/><stop offset=".85" stop-color="#3a2f4e"/><stop offset="1" stop-color="#4a3648"/></linearGradient>
<linearGradient id="py-ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".13"/><stop offset=".8" stop-color="#ffe2a0" stop-opacity="0"/></linearGradient>
<linearGradient id="py-crest" x1="0" x2="1"><stop offset="0" stop-color="#f3c78a" stop-opacity="0"/><stop offset=".5" stop-color="#f3c78a" stop-opacity=".55"/><stop offset="1" stop-color="#f3c78a" stop-opacity="0"/></linearGradient>
<linearGradient id="py-band" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9fb4e6" stop-opacity="0"/><stop offset=".5" stop-color="#9fb4e6" stop-opacity=".12"/><stop offset="1" stop-color="#9fb4e6" stop-opacity="0"/></linearGradient>`;
  function backdrop() {
    let stars = '';
    for (let k = 0; k < 90; k++) {
      const x = -180 + rnd(k * 3.1) * 760, y = -120 + rnd(k * 7.3) * 380;
      const r = 0.35 + rnd(k * 1.7) ** 3 * 1.3;
      stars += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#fff8e6" opacity="${f(0.25 + rnd(k * 5.9) * 0.6)}"/>`;
      if (r > 1.2) stars += `<path d="M${f(x - 3)} ${f(y)} H${f(x + 3)} M${f(x)} ${f(y - 3)} V${f(y + 3)}" stroke="#fff8e6" stroke-width=".35" opacity=".5"/>`;
    }
    // soft beams of light opening down from the peak
    let rays = '';
    [-46, -27, -10, 10, 27, 46].forEach((a, i) => {
      const spread = 7 + (i % 2) * 5;
      const toX = (deg) => CX + Math.tan((deg * Math.PI) / 180) * 340;
      rays += `<polygon points="${CX},${APEX} ${f(toX(a - spread / 2))},380 ${f(toX(a + spread / 2))},380" fill="url(#py-ray)" opacity="${f(0.5 + (i % 3) * 0.2)}"/>`;
    });
    const ridge = (y, amp, seed, step) => {
      let d = `M-200 ${y}`;
      for (let x = -200; x <= 600; x += step) d += ` Q${f(x + step / 2)} ${f(y - amp * (0.45 + rnd(seed + x) * 0.55))} ${f(x + step)} ${f(y - amp * 0.18 * rnd(seed + x * 2))}`;
      return d;
    };
    const far = ridge(318, 26, 3, 90), mid = ridge(332, 20, 11, 70);
    return `<g mask="url(#py-bgmask)" pointer-events="none">
      <rect x="-200" y="-140" width="800" height="512" fill="url(#py-bgsky)"/>
      ${stars}
      <g filter="url(#py-blur3)">${rays}</g>
      <path d="${far} V372 H-200Z" fill="#2a2240"/><path d="${far}" fill="none" stroke="url(#py-crest)" stroke-width="1.2"/>
      <path d="${mid} V372 H-200Z" fill="#33263a"/><path d="${mid}" fill="none" stroke="url(#py-crest)" stroke-width="1"/>
    </g>`;
  }

  function diagram(labels) {
    const tier = (id, body, rim) => `<g class="tier" data-id="${id}" role="button" tabindex="0" aria-label="${labels[id]}">${body}
      <polygon class="rim" points="${rim}" fill="none" stroke="#fffbe9" stroke-width="2"/></g>`;
    return `<svg class="mono" viewBox="0 0 400 372" role="group" aria-label="The pyramid: tap a level to climb to it">
      <defs>${DEFS}${DEFS2}${BGDEFS}</defs>
      ${backdrop()}
      <ellipse cx="${CX}" cy="120" rx="190" ry="150" fill="url(#py-halo)"/>
      ${ground()}
      ${tier('islam', islam(), poly(242, 336))}
      ${ledge(232, half(242) + 3)}
      ${tier('iman', iman(), poly(142, 232))}
      ${ledge(132, half(142) + 3)}
      ${tier('ihsan', ihsan(), poly(APEX, 132))}
    </svg>`;
  }

  /* ---------- the painted strips over each level of the climb ---------- */
  const SW = 400, SH = 170;
  const FIN = `<rect width="${SW}" height="${SH}" fill="url(#s-grain)"/><rect width="${SW}" height="${SH}" fill="url(#s-vig)"/>`;
  const SDEFS = `<filter id="s-blur" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="6"/></filter><filter id="s-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="s-g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .05 0"/></filter><pattern id="s-grain" width="400" height="170" patternUnits="userSpaceOnUse"><rect width="400" height="170" filter="url(#s-g)"/></pattern><radialGradient id="s-vig" cx="50%" cy="45%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>`;
  const svgS = (defs, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SW} ${SH}"><defs>${SDEFS}${defs}</defs>${body}${FIN}</svg>`;
  const dune = (y, amp, seed, fill) => {
    let d = `M0 ${y}`;
    for (let x = 0; x <= SW; x += 40) d += ` Q${x + 20} ${f(y - amp * (0.4 + rnd(seed + x) * 0.6))} ${x + 40} ${f(y - amp * 0.2 * rnd(seed + x * 2))}`;
    return `<path d="${d} V${SH} H0Z" fill="${fill}"/>`;
  };
  function strip(id) {
    if (id === 'islam') {
      // a sandstone arcade of five lit arches at dusk, like the pyramid's base, with the desert in front
      let bays = '', stars = '', courses = '';
      for (let k = 0; k < 18; k++) stars += `<circle cx="${f(rnd(k * 5) * 400)}" cy="${f(rnd(k * 9) * 34)}" r="${f(0.4 + rnd(k) * 0.7)}" fill="#fff8e0" opacity="${f(0.3 + rnd(k * 3) * 0.4)}"/>`;
      for (let y = 66; y < 146; y += 10) courses += `<path d="M40 ${y} H360" stroke="#7a4e26" stroke-width=".7" opacity=".3"/>`;
      for (let k = 0; k < 5; k++) {
        const x = 80 + k * 60;
        bays += `<rect x="${x - 7 + 2}" y="72" width="14" height="70" fill="#4a2c12" opacity=".18"/><rect x="${x - 7}" y="70" width="14" height="70" fill="url(#s-frame)"/>
          <rect x="${x - 11}" y="66" width="22" height="5" fill="url(#s-frame)"/><rect x="${x - 11}" y="140" width="22" height="5" fill="url(#s-frame)"/>
          <path d="M${x - 6} 71 V139" stroke="#fff4d6" stroke-width="1" opacity=".55"/>`;
      }
      return svgS(`<linearGradient id="s-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2348"/><stop offset=".45" stop-color="#5a3c5a"/><stop offset=".85" stop-color="#c47a52"/><stop offset="1" stop-color="#f0b06a"/></linearGradient>
        <linearGradient id="s-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1d49b"/><stop offset=".5" stop-color="#d9a868"/><stop offset="1" stop-color="#a86f3c"/></linearGradient>
        <linearGradient id="s-side" x1="0" x2="1"><stop offset="0" stop-color="#fff6dc" stop-opacity=".2"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#120802" stop-opacity=".45"/></linearGradient>
        <linearGradient id="s-frame" x1="0" x2="1"><stop offset="0" stop-color="#fbe6b8"/><stop offset=".5" stop-color="#e2b67a"/><stop offset="1" stop-color="#9c6a38"/></linearGradient>
        <linearGradient id="s-recess" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c160a"/><stop offset=".55" stop-color="#7a3d18"/><stop offset=".85" stop-color="#d98a3c"/><stop offset="1" stop-color="#ffd58a"/></linearGradient>`,
        `<rect width="${SW}" height="${SH}" fill="url(#s-sky)"/>${stars}
        <ellipse cx="200" cy="150" rx="210" ry="40" fill="#ffd79a" opacity=".35" filter="url(#s-blur)"/>
        <rect x="40" y="58" width="320" height="92" fill="url(#s-wall)"/>${courses}
        <rect x="34" y="50" width="332" height="5" fill="#fff0c8"/><rect x="34" y="55" width="332" height="5" fill="#b98a52"/><rect x="34" y="60" width="332" height="2" fill="#000" opacity=".3"/>
        <rect x="40" y="58" width="320" height="92" fill="url(#s-side)"/>
        ${bays}
        ${dune(156, 9, 9, '#5e3828')}${dune(166, 6, 17, '#2e1a1c')}`);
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
