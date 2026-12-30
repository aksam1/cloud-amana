// The two abodes as one descent. Text and verses come from data.js (built from Amanah's abodes.json, ayahs.json and
// hadith.json): nothing is typed here but the labels.
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const sources = (p) =>
  (p.verses || []).map((v) => `<blockquote>“${esc(v.en)}”<cite>Quran ${esc(v.ref)}, ${esc(v.surah)}</cite></blockquote>`).join('') +
  (p.hadith || []).map((h) => `<blockquote class="h">“${esc(h.en)}”<cite>${esc(h.n)}</cite></blockquote>`).join('');
const opener = (id, n) => (n ? `<button type="button" class="open" aria-expanded="false" aria-controls="s-${id}">Read the ${n === 1 ? 'source' : `${n} sources`}</button><div class="src" id="s-${id}">` : '<div class="src">');
const count = (...ps) => ps.reduce((n, p) => n + (p ? (p.verses || []).length + (p.hadith || []).length : 0), 0);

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
    <div class="n">Garden ${i + 1} of ${G.length}</div>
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
    <h3>${esc(b.name)}</h3>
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
    <div class="n">Level ${i + 1} of ${F.length}</div>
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
