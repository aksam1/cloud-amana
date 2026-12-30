// The two abodes as one descent. Text and verses come from data.js (built from Amanah's abodes.json, ayahs.json and
// hadith.json): nothing is typed here but the labels.
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const sources = (p) =>
  (p.verses || []).map((v) => `<blockquote>“${esc(v.en)}”<cite>Quran ${esc(v.ref)}, ${esc(v.surah)}</cite></blockquote>`).join('') +
  (p.hadith || []).map((h) => `<blockquote class="h">“${esc(h.en)}”<cite>${esc(h.n)}</cite></blockquote>`).join('');
const opener = (id, n) => (n ? `<button type="button" class="open" aria-expanded="false" aria-controls="s-${id}">Read the ${n === 1 ? 'source' : `${n} sources`}</button><div class="src" id="s-${id}">` : '<div class="src">');
const count = (...ps) => ps.reduce((n, p) => n + (p ? (p.verses || []).length + (p.hadith || []).length : 0), 0);

// a painted strip for each level: hills, a river and round trees in the gardens; a span of light between; dark rock
// and a glow below in the Fire. Shapes only, never a person, an angel or Allah.
const rnd = (n) => Math.abs(Math.sin(n * 91.7) * 43758.5) % 1;
function strip(kind, i) {
  const W = 400;
  const H = 170;
  if (kind === 'g') {
    const hill = (y, amp, seed, fill) => {
      let d = `M0 ${y}`;
      for (let x = 0; x <= W; x += 50) d += ` Q${x + 25} ${y - amp * rnd(seed + x)} ${x + 50} ${y}`;
      return `<path d="${d} V${H} H0Z" fill="${fill}"/>`;
    };
    let trees = '';
    for (let k = 0; k < 7; k++) {
      const x = 20 + rnd(i * 10 + k) * 360;
      const y = 112 + rnd(i * 7 + k) * 20;
      const r = 9 + rnd(i * 3 + k) * 9;
      trees += `<rect x="${x - 1.2}" y="${y}" width="2.4" height="${r}" fill="#2a3b22"/><circle cx="${x}" cy="${y}" r="${r}" fill="#5f8f4a"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${r * 0.5}" fill="#86b46a" opacity=".7"/>`;
    }
    const ry = 140 + (i % 3) * 6;
    return `<svg viewBox="0 0 ${W} ${H}" class="strip" aria-hidden="true"><defs><radialGradient id="gs${i}" cx="${30 + rnd(i) * 40}%" cy="10%" r="80%"><stop offset="0" stop-color="#fff8dc"/><stop offset=".35" stop-color="#d9e6b0"/><stop offset="1" stop-color="#6d8f62"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#gs${i})"/>${hill(96, 28, i, '#7fa86a')}${hill(118, 22, i + 5, '#5d8a4c')}${trees}<path d="M-10 ${ry} C 90 ${ry - 14} 180 ${ry + 12} 260 ${ry - 2} S 380 ${ry - 10} 410 ${ry}" stroke="#bfe6f0" stroke-width="7" fill="none" opacity=".85"/><path d="M-10 ${ry} C 90 ${ry - 14} 180 ${ry + 12} 260 ${ry - 2} S 380 ${ry - 10} 410 ${ry}" stroke="#ffffff" stroke-width="1.5" fill="none" opacity=".7"/></svg>`;
  }
  if (kind === 'b') {
    return `<svg viewBox="0 0 ${W} ${H}" class="strip" aria-hidden="true"><defs><linearGradient id="bs${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3d63"/><stop offset=".55" stop-color="#1a1a2e"/><stop offset="1" stop-color="#3a140c"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#bs${i})"/>${i === 0 ? `<ellipse cx="200" cy="170" rx="260" ry="40" fill="#ff7a3c" opacity=".35"/><path d="M0 90 Q200 70 400 90" stroke="#f0cd86" stroke-width="2" fill="none"/>` : i === 1 ? `<rect x="0" y="40" width="${W}" height="100" fill="#2a2840"/><rect x="180" y="66" width="40" height="74" rx="20" fill="#f6e9c0" opacity=".85"/><rect x="0" y="40" width="${W}" height="3" fill="#6a6690"/>` : `<path d="M0 150 L60 110 L120 130 L200 70 L280 128 L340 104 L400 140 V170 H0Z" fill="#2c2b45"/><circle cx="200" cy="40" r="28" fill="#fff6d8" opacity=".35"/>`}</svg>`;
  }
  let rock = `M0 ${70 + i * 4}`;
  for (let x = 0; x <= W; x += 40) rock += ` L${x + 20} ${48 + i * 4 + rnd(i * 13 + x) * 30} L${x + 40} ${70 + i * 4}`;
  return `<svg viewBox="0 0 ${W} ${H}" class="strip" aria-hidden="true"><defs><radialGradient id="fs${i}" cx="50%" cy="100%" r="80%"><stop offset="0" stop-color="#ffb070"/><stop offset=".25" stop-color="#d4502a"/><stop offset=".6" stop-color="#5a1a0e"/><stop offset="1" stop-color="#1a0806"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#fs${i})"/><path d="${rock} V0 H0Z" fill="#160807"/><path d="M0 ${H} Q100 ${130 - i * 3} 200 ${H} T400 ${H}" fill="#2a0c06" opacity=".7"/></svg>`;
}

// each stop on the way down, with the sky's colours there
const STOPS = [];
const G = AB.paradise;
const F = AB.fire;
document.getElementById('order').textContent = AB.orderNote;

let html = '';
const t = AB.throne;
html += `<section class="throne" id="throne" data-stop="0"><div class="glow"></div><p>${esc(t.line)}</p><p class="note">${esc(t.note)} (Quran ${esc(t.noteRef)})</p>${opener('throne', count(t.p))}${sources(t.p)}</div></section>`;
STOPS.push({ kind: 'g', label: 'Above the gardens', top: '#5b6a45', bottom: '#2f4a33' });

html += `<section class="band" data-stop="${STOPS.length}"><h2>The gardens</h2><p>Seven names the Quran gives Paradise, from the highest down.</p></section>`;
STOPS.push({ kind: 'g', label: 'The gardens', top: '#3c5a3a', bottom: '#24402c' });
G.forEach((g, i) => {
  const k = i / (G.length - 1);
  const mix = (a, b) => `color-mix(in oklab, ${a} ${Math.round((1 - k) * 100)}%, ${b})`;
  STOPS.push({ kind: 'g', label: `${g.name}, garden ${i + 1} of ${G.length}`, top: mix('#4a6b3c', '#26404a'), bottom: mix('#2b4a30', '#1b2b3a') });
  html += `<section class="lv" data-stop="${STOPS.length - 1}" style="--accent:#bfe3a8">
    ${strip('g', i)}<div class="n">Garden ${i + 1} of ${G.length}</div>
    <h3>${esc(g.name)}</h3>
    <p class="en">${esc(g.en)}</p>
    <dl><div><dt>Who it is for</dt><dd>${esc(g.leads.line)}</dd></div><div><dt>What the Quran says of it</dt><dd>${esc(g.says.line)}</dd></div></dl>
    ${opener(g.id, count(g.leads, g.says))}${sources(g.leads)}${sources(g.says)}</div>
  </section>`;
});

html += `<section class="band" data-stop="${STOPS.length}"><h2>Between them</h2><p>What the Quran places between the Garden and the Fire.</p></section>`;
STOPS.push({ kind: 'b', label: 'Between them', top: '#24263f', bottom: '#1a1a2c' });
AB.between.forEach((b) => {
  STOPS.push({ kind: 'b', label: b.name, top: '#22233a', bottom: '#191726' });
  html += `<section class="lv" data-stop="${STOPS.length - 1}" style="--accent:#d9c7ff">
    ${strip('b', AB.between.indexOf(b))}<h3>${esc(b.name)}</h3>
    <dl><div><dd>${esc(b.p.line)}</dd></div></dl>
    ${opener(b.id, count(b.p))}${sources(b.p)}</div>
  </section>`;
});

html += `<section class="band" data-stop="${STOPS.length}"><h2>The Fire</h2><p>Seven names the Quran gives it, down to the lowest depth.</p></section>`;
STOPS.push({ kind: 'f', label: 'The Fire', top: '#2a1616', bottom: '#1e0f0d' });
F.forEach((f, i) => {
  const k = i / (F.length - 1);
  const mix = (a, b) => `color-mix(in oklab, ${a} ${Math.round((1 - k) * 100)}%, ${b})`;
  STOPS.push({ kind: 'f', label: `${f.name}, level ${i + 1} of ${F.length}`, top: mix('#2c1512', '#160707'), bottom: mix('#3a1a10', '#2a0a05') });
  html += `<section class="lv" data-stop="${STOPS.length - 1}" style="--accent:#ff9f73">
    ${strip('f', i)}<div class="n">Level ${i + 1} of ${F.length}</div>
    <h3>${esc(f.name)}</h3>
    <p class="en">${esc(f.en)}</p>
    <dl><div><dt>What leads to it</dt><dd>${esc(f.leads.line)}</dd></div><div><dt>What the Quran says of it</dt><dd>${esc(f.says.line)}</dd></div>${f.wayBack ? `<div><dt>The way back</dt><dd>${esc(f.wayBack.line)}</dd></div>` : ''}</dl>
    ${opener(f.id, count(f.leads, f.says, f.wayBack))}${sources(f.leads)}${sources(f.says)}${f.wayBack ? sources(f.wayBack) : ''}</div>
  </section>`;
});

const w = AB.wayBack;
const m = AB.mercy;
STOPS.push({ kind: 'g', label: 'The way back', top: '#1d2a3a', bottom: '#3a3420' });
html += `<section class="end" data-stop="${STOPS.length - 1}">
  <h2>${esc(w.line)}</h2>
  <p>${esc(m.line)}</p>
  ${opener('end', count(w, m))}${sources(w)}${sources(m)}</div>
  <p class="closing">${esc(AB.closing)}</p>
</section>`;
document.getElementById('list').innerHTML = html;

// "Read the sources" opens and folds a level's verses
document.getElementById('list').addEventListener('click', (e) => {
  const b = e.target.closest('button.open');
  if (!b) return;
  const box = document.getElementById(b.getAttribute('aria-controls'));
  const on = box.classList.toggle('on');
  b.setAttribute('aria-expanded', on);
  b.textContent = on ? 'Fold the sources' : b.dataset.label || b.textContent;
  if (!b.dataset.label) b.dataset.label = b.textContent;
});
document.querySelectorAll('button.open').forEach((b) => (b.dataset.label = b.textContent));

// the gauge: one mark per level, gardens, between and Fire, with a gap between the groups
const gauge = document.getElementById('gauge');
let prev = '';
gauge.innerHTML = STOPS.map((s) => {
  const gap = prev && prev !== s.kind ? '<i class="gap"></i>' : '';
  prev = s.kind;
  return `${gap}<i class="${s.kind}"></i>`;
}).join('');
const marks = [...gauge.querySelectorAll(`i:not(.gap)`)];
const where = document.getElementById('where');
const whereText = document.getElementById('whereText');
const root = document.documentElement.style;
let at = -1;
function show(i) {
  if (i === at) return;
  at = i;
  const s = STOPS[i];
  root.setProperty('--top', s.top);
  root.setProperty('--bottom', s.bottom);
  marks.forEach((el, k) => el.classList.toggle('on', k === i));
  whereText.innerHTML = `<b>${esc(s.label)}</b>`;
  motes.kind = s.kind;
}
const blocks = [...document.querySelectorAll('[data-stop]')];
const io = new IntersectionObserver((entries) => {
  for (const en of entries) {
    if (en.isIntersecting) {
      en.target.classList.add('in');
      show(+en.target.dataset.stop);
    }
  }
}, { rootMargin: '-45% 0px -45% 0px' });
blocks.forEach((b) => io.observe(b));
// a block fades in as it comes up from below, even before it reaches the middle
const rise = new IntersectionObserver((entries) => entries.forEach((en) => en.isIntersecting && en.target.classList.add('in')), { rootMargin: '0px 0px -15% 0px' });
blocks.forEach((b) => rise.observe(b));
addEventListener('scroll', () => {
  const past = scrollY > innerHeight * 0.6;
  gauge.classList.toggle('on', past);
  where.classList.toggle('on', past);
}, { passive: true });

// motes: soft light drifting down through the gardens, embers rising through the Fire, a few stars between
const canvas = document.getElementById('motes');
const ctx = canvas.getContext('2d');
const motes = { kind: 'g', list: [] };
function size() {
  const d = Math.min(2, devicePixelRatio || 1);
  canvas.width = innerWidth * d;
  canvas.height = innerHeight * d;
  ctx.setTransform(d, 0, 0, d, 0, 0);
}
size();
addEventListener('resize', size);
for (let i = 0; i < 46; i++) motes.list.push({ x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 1.8, s: 0.2 + Math.random() * 0.6, p: Math.random() * 6.28 });
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
function frame(tm) {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  const k = motes.kind;
  for (const m of motes.list) {
    const dir = k === 'f' ? -1 : k === 'g' ? 0.5 : 0.05;
    m.y += (dir * m.s) / 900;
    if (m.y < -0.02) m.y = 1.02;
    if (m.y > 1.02) m.y = -0.02;
    const sway = Math.sin(tm / 1800 + m.p) * 0.01;
    const a = k === 'b' ? 0.35 + 0.3 * Math.sin(tm / 900 + m.p) : 0.5;
    ctx.fillStyle = k === 'f' ? `rgba(255,${120 + Math.round(m.r * 30)},70,${a})` : k === 'g' ? `rgba(255,246,210,${a * 0.8})` : `rgba(220,210,255,${a})`;
    ctx.beginPath();
    ctx.arc((m.x + sway) * innerWidth, m.y * innerHeight, m.r, 0, 6.28);
    ctx.fill();
  }
  if (!still) requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
show(0);
