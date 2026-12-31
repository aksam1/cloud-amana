/* eslint-disable */
// The painted pyramid, shared by the site's pyramid page (Pyramid.jsx) and the prototype under /preview/pyramid/.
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
<linearGradient id="py-g-islam" gradientUnits="userSpaceOnUse" x1="0" y1="238" x2="0" y2="336"><stop offset="0" stop-color="#f1d49b"/><stop offset=".35" stop-color="#d9a868"/><stop offset=".75" stop-color="#b47a44"/><stop offset="1" stop-color="#7f5129"/></linearGradient>
<linearGradient id="py-g-iman" gradientUnits="userSpaceOnUse" x1="0" y1="138" x2="0" y2="232"><stop offset="0" stop-color="#5b8bc9"/><stop offset=".3" stop-color="#335f9f"/><stop offset=".8" stop-color="#1d3d75"/><stop offset="1" stop-color="#142c58"/></linearGradient>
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
<linearGradient id="py-pillar-iman" x1="0" x2="1"><stop offset="0" stop-color="#9dbbe8"/><stop offset=".55" stop-color="#5b8bc9"/><stop offset="1" stop-color="#2e5594"/></linearGradient>
<linearGradient id="py-pillar-ihsan" x1="0" x2="1"><stop offset="0" stop-color="#fffef6"/><stop offset=".55" stop-color="#f6dfa4"/><stop offset="1" stop-color="#d9ae62"/></linearGradient>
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
    if (L[L.length - 1][1] > t + 0.01) {
      L.push([CX - half(t) + 0.6, t]);
      R.unshift([CX + half(t) - 0.6, t]);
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

  // one treatment for every level: the same carved pillars in low relief, in the level's own stone; light and shade only
  const pillars = (n, gap, top, bot, w, grad, shade) => {
    let out = '';
    for (let k = 0; k < n; k++) {
      const x = CX + (k - (n - 1) / 2) * gap, cw = w + w * 0.66, ch = Math.max(2.4, w * 0.38);
      out += `<rect x="${f(x - w / 2 + w * 0.18)}" y="${f(top + ch + 1)}" width="${f(w)}" height="${f(bot - top - 2 * ch - 1)}" fill="${shade}" opacity=".18"/>
        <rect x="${f(x - w / 2)}" y="${f(top + ch)}" width="${f(w)}" height="${f(bot - top - 2 * ch)}" fill="url(#${grad})"/>
        <rect x="${f(x - cw / 2)}" y="${f(top)}" width="${f(cw)}" height="${f(ch)}" fill="url(#${grad})"/><rect x="${f(x - cw / 2)}" y="${f(top + ch)}" width="${f(cw)}" height=".9" fill="${shade}" opacity=".25"/>
        <rect x="${f(x - cw / 2)}" y="${f(bot - ch)}" width="${f(cw)}" height="${f(ch)}" fill="url(#${grad})"/><rect x="${f(x - cw / 2)}" y="${f(bot - ch)}" width="${f(cw)}" height=".7" fill="#fff4d6" opacity=".5"/>
        <path d="M${f(x - w / 2 + 0.6)} ${f(top + ch + 1)} V${f(bot - ch - 1)}" stroke="#fff4d6" stroke-width=".8" opacity=".55"/>`;
    }
    return out;
  };
  const level = (id, t, b, tone, body) => {
    const s = build(id, t, b, 9, 22, tone);
    return `<clipPath id="py-c-${id}">${s.clip}</clipPath>
      ${s.rows}
      <g clip-path="url(#py-c-${id})">${s.joints}<rect x="0" y="${t}" width="400" height="${b - t}" fill="url(#py-sideS)" opacity=".85"/></g>
      ${s.lit}
      ${body}`;
  };

  // Islam: sandstone, five pillars, one for each pillar of Islam
  function islam() {
    return level('islam', 238, 336, { hi: 0.09, lo: 0.05, joint: '#8a5a2e', ledge: 0.5 },
      `${pillars(5, 62, 290, 333, 9, 'py-pillar', '#4a2c12')}
      ${panel(245, 132, 38, 'url(#py-panel-islam)', 0.6)}
      ${carve(262, 276, 'ISLAM', 'What you do', false, 19, 13.5)}`);
  }

  // Iman: blue stone, six pillars, one for each thing believed in
  function iman() {
    return level('iman', 138, 232, { hi: 0.09, lo: 0.05, joint: '#14295a', ledge: 0.5 },
      `${pillars(6, 33, 187, 229, 7, 'py-pillar-iman', '#0c1d44')}
      ${panel(146, 128, 34, 'url(#py-panel-iman)', 0.6)}
      ${carve(162, 175, 'IMAN', 'What you believe', true, 18, 13)}`);
  }

  // Ihsan: the smallest and brightest, light gold, one pillar: the hadith gives it as one thing
  function ihsan() {
    const cap = `<path d="M${CX} ${APEX} L${f(CX + half(52) - 0.6)} 52 H${f(CX - half(52) + 0.6)}Z" fill="#fffbe9" stroke="#e0b45e" stroke-width=".6"/>`;
    return `<path d="M${CX} ${APEX - 6} L${f(CX + half(132) + 14)} 136 H${f(CX - half(132) - 14)}Z" fill="#ffe3a0" opacity=".55" filter="url(#py-blur8)"/>
      ${level('ihsan', 52, 132, { hi: 0.09, lo: 0.05, joint: '#b7883c', ledge: 0.5 },
        `${cap}
        ${pillars(1, 0, 64, 94, 5.5, 'py-pillar-ihsan', '#8a6224')}
        ${panel(98, 72, 28, 'url(#py-panel-ihsan)', 0.6)}
        ${carve(110.5, 121.5, 'IHSAN', 'How you worship', false, 12.5, 11)}`)}`;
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
      ${tier('islam', islam(), poly(238, 336))}
      ${ledge(232, half(242) + 3)}
      ${tier('iman', iman(), poly(138, 232))}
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
    // each level's picture is a close look at its own wall: the same carved stone, the same slim pillars and the same calm light as the pyramid, in the level's colour
    const L = {
      islam: { n: 5, sky: ['#0e1a2e', '#2a2446', '#5a3c54'], glow: '#ffd79a', wall: ['#f1d49b', '#d9a868', '#a86f3c'], joint: '#7a4e26', pil: ['#f7e0b0', '#e2b67a', '#b98650'], shade: '#4a2c12', ledge: ['#fff0c8', '#b98a52'] },
      iman: { n: 6, sky: ['#0b1428', '#14244a', '#22386a'], glow: '#ffe3a8', wall: ['#4a78b8', '#2f5694', '#1a3466'], joint: '#14295a', pil: ['#9dbbe8', '#5b8bc9', '#2e5594'], shade: '#0c1d44', ledge: ['#f4dcaa', '#b98a52'] },
      ihsan: { n: 1, sky: ['#0e1a2e', '#3a3050', '#9a7a62'], glow: '#f3c97c', wall: ['#fff6dc', '#f6dfa4', '#dcb066'], joint: '#b7883c', pil: ['#fffef6', '#f6dfa4', '#d9ae62'], shade: '#8a6224', ledge: ['#fffbe9', '#d6ab5e'] },
    }[id];
    const top = 54, bot = 150, x0 = 30, x1 = 370;
    let stars = '';
    for (let k = 0; k < 22; k++) stars += `<circle cx="${f(rnd(k * 5 + 1) * 400)}" cy="${f(rnd(k * 9 + 2) * 40)}" r="${f(0.4 + rnd(k) * 0.7)}" fill="#fff8e0" opacity="${f(0.25 + rnd(k * 3) * 0.4)}"/>`;
    let courses = '';
    for (let y = top + 12, r = 0; y < bot; y += 12, r++) {
      courses += `<path d="M${x0} ${y} H${x1}" stroke="${L.joint}" stroke-width=".7" opacity=".3"/>`;
      for (let x = x0 + (r % 2 ? 18 : 36); x < x1; x += 36) courses += `<path d="M${x} ${y - 12} V${y}" stroke="${L.joint}" stroke-width=".6" opacity=".22"/>`;
    }
    let pil = '';
    const gap = L.n === 1 ? 0 : (x1 - x0 - 60) / (L.n - 1), w = L.n === 1 ? 14 : L.n === 6 ? 12 : 14;
    for (let k = 0; k < L.n; k++) {
      const x = L.n === 1 ? 200 : x0 + 30 + k * gap, cw = w * 1.6, ch = 5, pt = top + 16, pb = bot - 2;
      pil += `<rect x="${f(x - w / 2 + 3)}" y="${pt + ch}" width="${w}" height="${pb - pt - 2 * ch}" fill="${L.shade}" opacity=".2"/>
        <rect x="${f(x - w / 2)}" y="${pt + ch}" width="${w}" height="${pb - pt - 2 * ch}" fill="url(#s-pil)"/>
        <rect x="${f(x - cw / 2)}" y="${pt}" width="${f(cw)}" height="${ch}" fill="url(#s-pil)"/><rect x="${f(x - cw / 2)}" y="${pt + ch}" width="${f(cw)}" height="1" fill="${L.shade}" opacity=".25"/>
        <rect x="${f(x - cw / 2)}" y="${pb - ch}" width="${f(cw)}" height="${ch}" fill="url(#s-pil)"/>
        <path d="M${f(x - w / 2 + 1)} ${pt + ch + 1} V${pb - ch - 1}" stroke="#fff4d6" stroke-width="1" opacity=".55"/>`;
    }
    const g3 = (gid, c, v) => `<linearGradient id="${gid}" ${v ? 'x1="0" y1="0" x2="0" y2="1"' : 'x1="0" x2="1"'}><stop offset="0" stop-color="${c[0]}"/><stop offset=".55" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient>`;
    return svgS(`${g3('s-sky', L.sky, 1)}${g3('s-wall', L.wall, 1)}${g3('s-pil', L.pil, 0)}
      <linearGradient id="s-side" x1="0" x2="1"><stop offset="0" stop-color="#fff6dc" stop-opacity=".18"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#0a0602" stop-opacity=".4"/></linearGradient>`,
      `<rect width="${SW}" height="${SH}" fill="url(#s-sky)"/>${stars}
      <ellipse cx="200" cy="${top + 10}" rx="${id === 'ihsan' ? 200 : 170}" ry="${id === 'ihsan' ? 60 : 40}" fill="${L.glow}" opacity="${id === 'ihsan' ? 0.3 : 0.16}" filter="url(#s-blur)"/>
      <rect x="${x0}" y="${top}" width="${x1 - x0}" height="${bot - top}" fill="url(#s-wall)"/>${courses}
      <rect x="${x0}" y="${top}" width="${x1 - x0}" height="${bot - top}" fill="url(#s-side)"/>
      <rect x="${x0 - 6}" y="${top - 8}" width="${x1 - x0 + 12}" height="4" fill="${L.ledge[0]}"/><rect x="${x0 - 6}" y="${top - 4}" width="${x1 - x0 + 12}" height="4" fill="${L.ledge[1]}"/><rect x="${x0 - 6}" y="${top}" width="${x1 - x0 + 12}" height="2.5" fill="#000" opacity=".3"/>
      ${pil}
      <rect x="${x0 - 6}" y="${bot}" width="${x1 - x0 + 12}" height="4" fill="${L.ledge[0]}"/><rect x="${x0 - 6}" y="${bot + 4}" width="${x1 - x0 + 12}" height="4" fill="${L.ledge[1]}"/>
      ${dune(160, 6, id === 'islam' ? 9 : id === 'iman' ? 13 : 21, '#1a1626')}`);
  }

  // the end of the climb: the peak alone, in Ihsan's light-gold stone, with its one pillar
  function peak() {
    let c = '';
    for (let y = 40; y < 96; y += 11) { const hw = (y - 6) * 0.62; c += `<path d="M${f(60 - hw + 2)} ${y} H${f(60 + hw - 2)}" stroke="#b7883c" stroke-width=".6" opacity=".35"/>`; }
    return `<svg class="peak-art" viewBox="0 0 120 110" aria-hidden="true"><defs>
      <linearGradient id="pk-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf2"/><stop offset=".6" stop-color="#f6dfa4"/><stop offset="1" stop-color="#dcb066"/></linearGradient>
      <linearGradient id="pk-s" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#5a3a10" stop-opacity=".3"/></linearGradient>
      <linearGradient id="pk-p" x1="0" x2="1"><stop offset="0" stop-color="#fffef6"/><stop offset=".55" stop-color="#f6dfa4"/><stop offset="1" stop-color="#d9ae62"/></linearGradient>
      <filter id="pk-b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter></defs>
      <path d="M60 2 L112 100 H8Z" fill="#ffe3a0" opacity=".45" filter="url(#pk-b)"/>
      <path d="M60 6 L110 98 H10Z" fill="url(#pk-g)"/>${c}<path d="M60 6 L110 98 H10Z" fill="url(#pk-s)"/>
      <rect x="56" y="50" width="8" height="3" fill="url(#pk-p)"/><rect x="57" y="53" width="6" height="34" fill="url(#pk-p)"/><rect x="56" y="87" width="8" height="3" fill="url(#pk-p)"/>
      <path d="M57.6 54 V86" stroke="#fff" stroke-width=".8" opacity=".6"/>
      <rect x="4" y="98" width="112" height="3" fill="#fffbe9"/><rect x="4" y="101" width="112" height="3" fill="#d6ab5e"/>
    </svg>`;
  }

  return { diagram, strip, peak, url: (s) => `data:image/svg+xml;utf8,${encodeURIComponent(s)}` };
})();

export default PYART;
