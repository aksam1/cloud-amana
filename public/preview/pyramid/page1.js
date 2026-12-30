
const SITE = 'https://amanah-stories.netlify.app/#/';
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const $ = (id) => document.getElementById(id);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ========== the pyramid: climbed from the base, in the order of the hadith of Jibril ========== */
const ORDER = ['islam', 'iman', 'ihsan'];
const PLAIN = { islam: 'What you do', iman: 'What you believe', ihsan: 'How you worship' };
const L = Object.fromEntries(PY.levels.map((l) => [l.id, l]));
// a stone pyramid seen a little from the right: a sunlit left face and a shaded right face, cut into three tiers
const APEX = [180, 34], BL = 22, BR = 338, RIDGE = 206, BASE = 300;
const at = (xb, y) => APEX[0] + ((xb - APEX[0]) * (y - APEX[1])) / (BASE - APEX[1]);
const BANDS = { ihsan: [34, 120], iman: [128, 210], islam: [218, 300] };
function tierSvg(id, on) {
  const [t, b] = BANDS[id];
  const lt = [at(BL, t), t], rt = [at(RIDGE, t), t], et = [at(BR, t), t];
  const lb = [at(BL, b), b], rb = [at(RIDGE, b), b], eb = [at(BR, b), b];
  const pts = (a) => a.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ');
  const lit = id === 'ihsan' ? pts([lt, rb, lb]) : pts([lt, rt, rb, lb]);
  const shade = id === 'ihsan' ? pts([lt, eb, rb]) : pts([rt, et, eb, rb]);
  // stone courses: faint lines across both faces
  let courses = '';
  for (let y = t + 9; y < b - 2; y += 9) courses += `<line x1="${at(BL, y).toFixed(1)}" y1="${y}" x2="${at(BR, y).toFixed(1)}" y2="${y}" stroke="rgba(40,26,10,.22)" stroke-width="1"/>`;
  const n = L[id].units.length;
  const my = b - 13;
  const x0 = at(BL, my) + 12, x1 = at(BR, my) - 12;
  const marks = Array.from({ length: n }, (_, i) => `<circle cx="${(x0 + ((x1 - x0) * (i + 0.5)) / n).toFixed(1)}" cy="${my}" r="3.2" fill="#3a2812" opacity=".55"/>`).join('');
  const ty = id === 'ihsan' ? 96 : t + (b - t) / 2 - 2;
  const tx = id === 'ihsan' ? 176 : (at(BL, ty) + at(RIDGE, ty)) / 2 + 6;
  return `<g class="tier ${on ? 'on' : ''}" data-id="${id}" role="button" tabindex="0" aria-label="${esc(L[id].title)}, ${esc(PLAIN[id])}: ${n} lessons">
    <clipPath id="clip-${id}"><polygon points="${lit}"/><polygon points="${shade}"/></clipPath>
    <polygon class="lit" points="${lit}" fill="url(#lit-${id})"/>
    <polygon class="shade" points="${shade}" fill="url(#shade-${id})"/>
    <g clip-path="url(#clip-${id})">${courses}</g>
    <polyline class="rim" points="${id === 'ihsan' ? pts([lb, lt, eb]) : pts([lb, lt, et, eb])}" fill="none" stroke="#fbe7b8" stroke-width="2"/>
    <text x="${tx.toFixed(1)}" y="${ty}" text-anchor="middle" font-family="Marcellus" font-size="${id === 'ihsan' ? 14 : 19}" letter-spacing="1.6" fill="#2a1d0e">${esc(L[id].title.toUpperCase())}</text>
    ${id === 'ihsan' ? '' : `<text x="${tx.toFixed(1)}" y="${ty + 17}" text-anchor="middle" font-family="Cormorant Garamond" font-style="italic" font-size="14.5" fill="#3a2812">${esc(PLAIN[id])}</text>`}
    ${marks}
  </g>`;
}
const GRAD = { islam: ['#d6aa66', '#b98a4a', '#7d5a30', '#5d4224'], iman: ['#e2b875', '#c39553', '#88633a', '#664a2a'], ihsan: ['#f2cf8e', '#d6a964', '#9a7344', '#76562f'] };
const defs = () => ORDER.map((id) => `<linearGradient id="lit-${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${GRAD[id][0]}"/><stop offset="1" stop-color="${GRAD[id][1]}"/></linearGradient><linearGradient id="shade-${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${GRAD[id][2]}"/><stop offset="1" stop-color="${GRAD[id][3]}"/></linearGradient>`).join('');
const mini = (k) => `<svg viewBox="0 0 30 24" aria-hidden="true">${ORDER.map((id, i) => {
  const ys = [[17, 23], [10, 16], [2, 9]][i];
  const w = (y) => 15 * (y / 23) + 0.5;
  const p = i === 2 ? `15,${ys[0]} ${15 + w(ys[1])},${ys[1]} ${15 - w(ys[1])},${ys[1]}` : `${15 - w(ys[0])},${ys[0]} ${15 + w(ys[0])},${ys[0]} ${15 + w(ys[1])},${ys[1]} ${15 - w(ys[1])},${ys[1]}`;
  return `<polygon points="${p}" fill="${i <= k ? '#f0cd86' : 'rgba(176,130,62,.35)'}"/>`;
}).join('')}</svg>`;

function pyramid() {
  const branch = '<svg class="branch" viewBox="0 0 26 46" aria-hidden="true"><path d="M2 23 C 10 23, 14 10, 26 10"/></svg>';
  const levels = ORDER.map((id, k) => {
    const l = L[id];
    return `<div class="level" id="lv-${id}" data-k="${k}">
      <div class="chop" aria-hidden="true">${k + 1}</div>
      <div class="step">Level ${k + 1} of 3 · ${l.units.length} lessons</div>
      <h2>${esc(l.title)}</h2>
      <p class="plain">${esc(PLAIN[id])}</p>
      <div class="plate jibril"><div class="in">
        ${k === 0 ? `<p class="ctx">${esc(PY.context.replace(/ Asked about excellence \(ihsan\), he said:/, ' Each level is one of his answers.'))}</p>` : ''}
        <blockquote>“${esc(l.hadith)}”</blockquote><span class="cite">The Prophet ﷺ, answering Jibril. Sahih Muslim 8</span>
      </div></div>
    </div>
    ${l.units.map((u, i) => `<div class="ev"><span class="seal" aria-hidden="true"></span><div class="card">${branch}
      <a class="plate lesson" href="${SITE}unit/${u.id}"><div class="in"><span class="num">${esc(l.title)} · lesson ${i + 1} of ${l.units.length}</span>
        <h3>${esc(u.title)}<small>${esc(u.en)}</small></h3><p>${esc(u.brief)}</p><span class="go">Open the lesson</span></div></a>
    </div></div>`).join('')}`;
  }).join('');
  $('v-py').innerHTML = `
    <header class="hero">
      <p class="kicker">Islam, Iman and Ihsan</p>
      <h1>The Pyramid</h1>
      <p class="sub">The three levels of the religion, in the words of the Prophet ﷺ. Start at the base and climb.</p>
      <svg class="mono" viewBox="0 0 360 318" role="group" aria-label="The pyramid: tap a level to climb to it">
        <defs>${defs()}<radialGradient id="sunG"><stop offset="0" stop-color="#f6dca2" stop-opacity=".55"/><stop offset="1" stop-color="#f6dca2" stop-opacity="0"/></radialGradient><radialGradient id="shadowG"><stop offset="0" stop-color="#000" stop-opacity=".6"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
        <circle class="sun" cx="180" cy="40" r="78" fill="url(#sunG)"/>
        <ellipse cx="196" cy="303" rx="190" ry="12" fill="url(#shadowG)"/>
        ${ORDER.map((id) => tierSvg(id, false)).join('')}
      </svg>
      <p class="hint">Tap a level to climb to it</p>
      <a class="climb" href="#lv-islam">Begin at the base<span></span></a>
    </header>
    <div class="now" id="now"><div><span id="now-mini">${mini(0)}</span><b id="now-name">Islam</b><i id="now-plain">What you do</i></div></div>
    <div class="climbing" id="climbing"><div class="spine"><div class="fill" id="fill"></div></div>${levels}</div>
    <section class="peak"><h2>At the peak</h2><p>Ihsan is not a grade to reach. It is to worship Allah as though you see Him, and to know that He sees you.</p><p class="fine">A tool for learning and self-reflection. Only Allah knows the state of anyone's heart.</p></section>`;
  $('v-py').querySelectorAll('.tier').forEach((g) => {
    const go = () => $(`lv-${g.dataset.id}`).scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
    g.addEventListener('click', go);
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });
  const seen = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('seen')), { rootMargin: '0px 0px -18% 0px' });
  $('v-py').querySelectorAll('.ev').forEach((e) => seen.observe(e));
  const where = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    const k = +e.target.dataset.k, id = ORDER[k];
    $('now-mini').innerHTML = mini(k);
    $('now-name').textContent = L[id].title;
    $('now-plain').textContent = PLAIN[id];
    $('v-py').querySelectorAll('.tier').forEach((t) => t.classList.toggle('on', t.dataset.id === id));
  }), { rootMargin: '-30% 0px -60% 0px' });
  $('v-py').querySelectorAll('.level').forEach((e) => where.observe(e));
}

/* ========== the two abodes: one diagram, from the Throne to the lowest depth ========== */
function abodes() {
  const W = 360, CX = 180, H = 34, G = 4;
  const P = AB.paradise, F = AB.fire;
  // Paradise: terraces that widen as they come down from the Throne; the Fire: levels that narrow as they go down
  const pTop = 104, wP = (i) => 126 + i * 32, fTop = pTop + 7 * (H + G) + 112, wF = (i) => 330 - i * 32;
  let delay = 0.15;
  const band = (side, l, i, y, wTop, wBot) => {
    const d = (delay += 0.07).toFixed(2);
    const pts = `${CX - wTop / 2},${y} ${CX + wTop / 2},${y} ${CX + wBot / 2},${y + H} ${CX - wBot / 2},${y + H}`;
    const fill = side === 'paradise' ? `url(#pg${i})` : `url(#fg${i})`;
    const nameFill = side === 'paradise' ? '#2b1d0b' : '#f3cbbf';
    const enFill = side === 'paradise' ? 'rgba(43,29,11,.72)' : 'rgba(243,203,191,.7)';
    const narrow = Math.min(wTop, wBot) < 170;
    return `<g class="lv" style="animation-delay:${d}s" data-side="${side}" data-i="${i}" role="button" tabindex="0" aria-label="${esc(l.name)}, ${esc(l.en)}">
      <polygon class="face" points="${pts}" fill="${fill}" stroke="${side === 'paradise' ? 'rgba(255,240,200,.55)' : 'rgba(231,160,143,.35)'}" stroke-width=".8"/>
      <text x="${CX}" y="${y + (narrow ? 22 : 16)}" text-anchor="middle" font-family="Marcellus" font-size="13" letter-spacing="1.1" fill="${nameFill}">${esc(l.name.toUpperCase())}</text>
      ${narrow ? '' : `<text x="${CX}" y="${y + 29}" text-anchor="middle" font-family="Cormorant Garamond" font-style="italic" font-size="12.5" fill="${enFill}">${esc(l.en)}</text>`}
    </g>`;
  };
  const pBands = P.map((l, i) => band('paradise', l, i, pTop + i * (H + G), wP(i), wP(i) + 26)).join('');
  const fBands = F.map((l, i) => band('fire', l, i, fTop + i * (H + G), wF(i), wF(i) - 26)).join('');
  const pBot = pTop + 7 * (H + G) - G, mid = pBot + 56;
  const grad = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const mix = (a, b, t) => a.map((v, k) => Math.round(v + (b[k] - v) * t));
  const rgb = (c) => `rgb(${c.join(',')})`;
  const pg = P.map((_, i) => grad(`pg${i}`, rgb(mix([252, 232, 182], [205, 160, 92], i / 6)), rgb(mix([240, 210, 150], [170, 128, 70], i / 6)))).join('');
  const fg = F.map((_, i) => grad(`fg${i}`, rgb(mix([120, 44, 34], [44, 16, 14], i / 6)), rgb(mix([88, 30, 24], [24, 9, 8], i / 6)))).join('');
  const fBot = fTop + 7 * (H + G) - G;
  const total = fBot + 40;
  $('v-ab').innerHTML = `<div class="abodes">
    <h1>The two abodes</h1>
    <p class="sub">Paradise and the Fire as the Quran describes them, and what leads to each.</p>
    <p class="mercyline">“His mercy encompasses all things.”<span class="cite">Quran ${esc(AB.opening.ref)}, ${esc(AB.opening.surah)}</span></p>
    <svg class="diagram" viewBox="0 0 ${W} ${total}" role="group" aria-label="Diagram of the two abodes: the Throne above, seven gardens of Paradise, what lies between, and seven levels of the Fire">
      <defs>${pg}${fg}
        <radialGradient id="glow" cx="50%" cy="0%" r="80%"><stop offset="0" stop-color="#f6dca2" stop-opacity=".35"/><stop offset="1" stop-color="#f6dca2" stop-opacity="0"/></radialGradient>
        <radialGradient id="heat" cx="50%" cy="100%" r="80%"><stop offset="0" stop-color="#a8473a" stop-opacity=".3"/><stop offset="1" stop-color="#a8473a" stop-opacity="0"/></radialGradient>
      </defs>
      <rect x="0" y="0" width="${W}" height="${pBot + 20}" fill="url(#glow)"/>
      <rect x="0" y="${fTop - 30}" width="${W}" height="${fBot - fTop + 70}" fill="url(#heat)"/>
      <g class="lv" style="animation-delay:.05s" data-side="throne" data-i="0" role="button" tabindex="0" aria-label="${esc(AB.throne.label)}">
        <path class="face" d="M${CX - 104} 84 Q${CX} 8 ${CX + 104} 84 Z" fill="rgba(246,220,162,.16)" stroke="rgba(246,220,162,.7)" stroke-width="1.2"/>
        <text x="${CX}" y="62" text-anchor="middle" font-family="Marcellus" font-size="13" letter-spacing="1.2" fill="#fbe7b8">THE THRONE</text>
        <text x="${CX}" y="77" text-anchor="middle" font-family="Cormorant Garamond" font-style="italic" font-size="12.5" fill="rgba(251,231,184,.75)">which Allah created</text>
      </g>
      <text x="8" y="${pTop - 6}" font-family="Marcellus" font-size="12" letter-spacing="1.4" fill="#f0cd86">PARADISE</text>
      <text x="8" y="${pTop + 8}" font-family="Cormorant Garamond" font-style="italic" font-size="12" fill="rgba(239,230,210,.55)">seven gardens</text>
      ${pBands}
      <g class="lv" style="animation-delay:.75s" data-side="between" data-i="1" role="button" tabindex="0" aria-label="The wall with a door">
        <rect class="face" x="${CX - 172}" y="${mid - 22}" width="344" height="12" rx="2" fill="#3a3346" stroke="rgba(239,230,210,.35)" stroke-width=".8"/>
        <rect x="${CX - 9}" y="${mid - 22}" width="18" height="12" fill="#f0cd86" opacity=".75"/>
      </g>
      <g class="lv" style="animation-delay:.8s" data-side="between" data-i="2" role="button" tabindex="0" aria-label="The heights">
        <path class="face" d="M${CX - 172} ${mid - 22} l14 -16 l14 16 Z M${CX + 144} ${mid - 22} l14 -16 l14 16 Z" fill="#4a4258" stroke="rgba(239,230,210,.35)" stroke-width=".8"/>
        <text x="${CX - 150}" y="${mid - 42}" text-anchor="middle" font-family="Cormorant Garamond" font-style="italic" font-size="12" fill="rgba(239,230,210,.7)">the heights</text>
      </g>
      <text x="${CX}" y="${mid - 28}" text-anchor="middle" font-family="Cormorant Garamond" font-style="italic" font-size="12" fill="rgba(239,230,210,.7)">a wall with a door</text>
      <g class="lv" style="animation-delay:.85s" data-side="between" data-i="0" role="button" tabindex="0" aria-label="The bridge">
        <rect x="${CX - 168}" y="${mid}" width="336" height="${fTop - mid}" fill="transparent"/>
        <path class="bridge face" d="M${CX - 168} ${fTop - 6} Q${CX} ${mid - 2} ${CX + 168} ${fTop - 6}" fill="none" stroke="#efe6d2" stroke-width="2.2" stroke-linecap="round"/>
        <text x="${CX}" y="${mid + 46}" text-anchor="middle" font-family="Cormorant Garamond" font-style="italic" font-size="12.5" fill="rgba(239,230,210,.8)">the bridge, laid over the Fire</text>
      </g>
      <text x="8" y="${fTop + 5 * (H + G) + 12}" font-family="Marcellus" font-size="12" letter-spacing="1.4" fill="#e7a08f">THE FIRE</text>
      <text x="8" y="${fTop + 5 * (H + G) + 26}" font-family="Cormorant Garamond" font-style="italic" font-size="12" fill="rgba(239,230,210,.55)">seven levels</text>
      ${fBands}
      <text x="${CX}" y="${fBot + 22}" text-anchor="middle" font-family="Cormorant Garamond" font-style="italic" font-size="12.5" fill="rgba(239,230,210,.5)">the lowest depth</text>
    </svg>
    <div class="legend"><span>Tap any part to read its verses</span></div>
    <div class="note"><h3>Mercy</h3><p>${esc(AB.mercy.line)}</p>${AB.mercy.hadith.map((h) => `<blockquote>“${esc(h.en)}”<span class="cite">${esc(h.n)}</span></blockquote>`).join('')}</div>
    <div class="note"><h3>The way back is open</h3><p>${esc(AB.wayBack.line)}</p>${AB.wayBack.verses.map((v) => `<blockquote>“${esc(v.en)}”<span class="cite">Quran ${esc(v.ref)}, ${esc(v.surah)}</span></blockquote>`).join('')}</div>
    <div class="small"><p>${esc(AB.orderNote)}</p><p>${esc(AB.throne.note)} (Quran ${esc(AB.throne.noteRef)})</p><p>${esc(AB.closing)}</p></div>
  </div>`;
  $('v-ab').querySelectorAll('.lv').forEach((g) => {
    const open = () => sheet(g.dataset.side, +g.dataset.i);
    g.addEventListener('click', open);
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
}

/* the sheet: one stop at a time, with a way up and down the diagram */
const STOPS = [['throne', 0], ...AB.paradise.map((_, i) => ['paradise', i]), ...AB.between.map((_, i) => ['between', i]), ...AB.fire.map((_, i) => ['fire', i])];
const verseHtml = (v) => `<blockquote class="verse">“${esc(v.en)}”<span class="cite">Quran ${esc(v.ref)}, ${esc(v.surah)}</span></blockquote>`;
const hadithHtml = (h) => `<blockquote class="verse">“${esc(h.en)}”<span class="cite">${esc(h.n)}</span></blockquote>`;
const block = (title, p) => (p ? `<div class="blk"><h3>${title}</h3><p>${esc(p.line)}</p>${p.verses.map(verseHtml).join('')}${p.hadith.map(hadithHtml).join('')}</div>` : '');
let last = null;
function sheet(side, i) {
  const sh = $('sheet');
  let html = '';
  if (side === 'throne') {
    const t = AB.throne;
    html = `<div class="where">Above Paradise</div><h2 id="sh-title">The Throne</h2>${block('What the sources say', t.p ? { ...t.p, line: t.line } : null)}<div class="blk"><p>${esc(t.note)} (Quran ${esc(t.noteRef)})</p></div>`;
  } else if (side === 'between') {
    const b = AB.between[i];
    html = `<div class="where">Between the two</div><h2 id="sh-title">${esc(b.name)}</h2>${block('What the sources say', b.p)}`;
  } else {
    const l = AB[side][i];
    const isFire = side === 'fire';
    const wb = l.wayBack || AB.wayBack;
    html = `<div class="where">${isFire ? 'The Fire' : 'Paradise'}, level ${i + 1} of 7, ${isFire ? 'from the top' : 'from the highest'}</div><h2 id="sh-title">${esc(l.name)}</h2><p class="en">${esc(l.en)}</p>
      ${block('What leads there', l.leads)}${block('What the Quran says of it', l.says)}
      ${isFire ? `<div class="way blk"><h3>The way back</h3><p>${esc(wb.line)}</p>${wb.verses.map(verseHtml).join('')}</div>` : ''}`;
  }
  const k = STOPS.findIndex(([s, j]) => s === side && j === i);
  sh.className = `sheet ${side === 'fire' ? 'fire' : ''}`;
  sh.hidden = false;
  sh.innerHTML = `<div class="grab" aria-hidden="true"></div><button class="x" type="button" id="sh-x" aria-label="Close">×</button>${html}
    <div class="nav"><button type="button" id="sh-up" ${k === 0 ? 'disabled' : ''}>Up</button><button type="button" id="sh-down" ${k === STOPS.length - 1 ? 'disabled' : ''}>Down</button></div>`;
  sh.scrollTop = 0;
  requestAnimationFrame(() => { sh.classList.add('on'); $('scrim').classList.add('on'); });
  if (!last) last = document.activeElement;
  $('sh-x').focus();
  $('sh-x').addEventListener('click', closeSheet);
  $('sh-up').addEventListener('click', () => sheet(...STOPS[k - 1]));
  $('sh-down').addEventListener('click', () => sheet(...STOPS[k + 1]));
}
function closeSheet() {
  $('sheet').classList.remove('on');
  $('scrim').classList.remove('on');
  setTimeout(() => ($('sheet').hidden = true), 450);
  if (last) last.focus();
  last = null;
}
$('scrim').addEventListener('click', closeSheet);
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('sheet').hidden) closeSheet(); });

/* the climb's spine fills, the dunes drift, and the little pyramid shows once you start climbing */
let ticking = false;
const dunes = ['d1', 'd2', 'd3'].map($);
function onScroll() {
  ticking = false;
  const c = $('climbing');
  if (!c || $('v-py').hidden) return;
  const r = c.getBoundingClientRect(), mid = innerHeight / 2;
  const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
  $('fill').style.height = `${p * 100}%`;
  $('now').classList.toggle('on', r.top < mid && r.bottom > mid);
  if (!still) dunes.forEach((d, k) => (d.style.transform = `translateY(${(p * [16, 36, 64][k]).toFixed(1)}px)`));
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

function show(which) {
  $('t-py').setAttribute('aria-selected', which === 'py');
  $('t-ab').setAttribute('aria-selected', which === 'ab');
  $('v-py').hidden = which !== 'py';
  $('v-ab').hidden = which !== 'ab';
  document.body.classList.toggle('ab', which === 'ab');
  history.replaceState(null, '', which === 'ab' ? '#abodes' : '#');
  scrollTo({ top: 0 });
  onScroll();
}
$('t-py').addEventListener('click', () => show('py'));
$('t-ab').addEventListener('click', () => show('ab'));
pyramid();
abodes();
show(location.hash === '#abodes' ? 'ab' : 'py');
