
if (!window.FRAMED) {
// Published figures on Muslims, shown beside the questions they speak to. Only questions with a reliable survey have one.
const STATS = {
  prayer: [{ v: 63, text: 'of Muslims say they pray all five daily prayers', note: 'Median across 39 countries. Pew Research Center, The World’s Muslims, 2012.' },
           { v: 42, text: 'of Muslims in the United States say they pray all five', note: 'Pew Research Center, survey of U.S. Muslims, 2017.' }],
  giving: [{ v: 77, text: 'of Muslims say they give zakat', note: 'Median across 39 countries. Pew Research Center, 2013.' }],
  quran: [{ v: 52, text: 'read or listen to the Quran every day in Jordan, the highest of the countries reported; 15% in Bangladesh', note: 'Pew Research Center, The World’s Muslims, 2012.' }],
};
// When an answer leaves room to grow, the story that teaches it, on Amanah (the pyramid's lessons).
const STORY = {
  sincerity: ['ikhlas', 'The two offerings', 'Two brothers bring an offering. Only one is accepted, and the reason is the heart.'],
  humility: ['humility', 'Iblis refuses to bow', 'The first refusal came from pride.'],
  gratitude: ['shukr', 'Sulayman and the ant', 'A king hears an ant, and stops to give thanks.'],
  patience: ['sabr', 'Ayyub’s patience', 'He lost almost everything, and held on.'],
  trust: ['tawakkul', 'Musa at the sea', 'The sea in front, the army behind, and his trust in God.'],
  prayer: ['salah', 'Musa in the valley of Tuwa', 'The call to prayer, at the burning bush.'],
  giving: ['zakat', 'The owners of the garden', 'They planned to keep the harvest from the poor.'],
};
const DEFAULT_STORY = ['character', 'Yusuf forgives his brothers', 'After everything they did, he chose to forgive.'];
const SITE = 'https://amanah-stories.netlify.app/#/unit/';

const { sections: SECTIONS, verdicts: V, factors: F } = DATA;
// the first questions are about character, worded for anyone; the faith ones speak of Allah
let faithNow = false;
const say = (t) => (faithNow ? t.replace(/\bGod\b/g, 'Allah') : t);
// the points are a scale for reflection, not a count of what Allah writes: they follow the wording of each source
const WEIGHT = {
  dearest: '+100 on this scale, because the source names it among the deeds dearest to God.',
  loves: '+100 on this scale, because the source says God loves it.',
  pleases: '+60 on this scale, because the source praises it.',
  part: '+30 on this scale: part of the way there.',
  none: '0 on this scale: nothing added or taken away.',
  dislikes: '−60 on this scale, because the source says God does not like it.',
  forbids: '−60 on this scale, because the source forbids it.',
  hates: '−100 on this scale, because the source names it among the most hated.',
};
const pts = (f, i) => V[f.opts[i].v].points;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const fmt = (n) => n.toLocaleString('en-US');
const signed = (n) => (n > 0 ? `+${fmt(n)}` : n < 0 ? `−${fmt(-n)}` : '0');
const $ = (id) => document.getElementById(id);

let mode = 'muslim';
let at = 0;
let answers = {};
let shown = 0;

const total = () => F.reduce((n, f) => n + (answers[f.id] == null ? 0 : pts(f, answers[f.id])), 0);
const sectionOf = (f) => SECTIONS.find((s) => s.id === f.s);
const verdictSay = (f, i) => say(f.opts[i].say || V[f.opts[i].v].say);
const ask = (f) => say(f.ask);
const optText = (f, i) => say(f.opts[i].t);

function count(to) {
  const from = shown;
  shown = to;
  const el = $('num');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return (el.firstChild.nodeValue = fmt(to));
  const t0 = performance.now();
  const step = (t) => {
    const k = Math.min(1, (t - t0) / 700);
    el.firstChild.nodeValue = fmt(Math.round(from + (to - from) * (1 - (1 - k) ** 3)));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function ticks() {
  $('ticks').innerHTML = F.map((f, i) => `<i class="${i === at ? 'now' : answers[f.id] != null ? 'done' : ''}"></i>`).join('');
}

function record() {
  const rows = [];
  let lastLine = 'Nothing counted yet';
  for (const f of F) {
    if (answers[f.id] == null) continue;
    const p = pts(f, answers[f.id]);
    rows.push(`<div class="line"><span>${esc(f.label)}</span><em class="${p > 0 ? 'plus' : p < 0 ? 'minus' : 'zero'}">${signed(p)}</em></div>`);
  }
  const f = F[at];
  if (f && answers[f.id] != null) lastLine = `${signed(pts(f, answers[f.id]))} ${f.label}`;
  $('lines').innerHTML = rows.join('');
  $('last').textContent = lastLine;
}

function question() {
  const f = F[at];
  const s = sectionOf(f);
  faithNow = s.faith;
  $('of').textContent = `${at + 1} of ${F.length}`;
  ticks();
  const a = answers[f.id];
  $('stage').innerHTML = `<div class="q">
    <h2>${esc(ask(f))}</h2>
    <div class="opts" role="group" aria-label="${esc(ask(f))}">
      ${f.opts.map((o, i) => `<button class="opt ${a === i ? 'picked' : a != null ? 'dim' : ''}" type="button" data-i="${i}" aria-pressed="${a === i}">${esc(optText(f, i))}</button>`).join('')}
    </div>
    <div id="why"></div>
    <div class="nav">
      <button class="ghost" type="button" id="back">${at ? 'Back' : 'Start over'}</button>
      <button class="${a == null ? 'ghost' : 'btn'}" type="button" id="next">${a == null ? 'Skip' : 'Next'}</button>
    </div>
  </div>`;
  if (a != null) why(f, a, false);
  $('stage').querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => choose(f, +b.dataset.i)));
  $('back').addEventListener('click', () => (at ? go(at - 1) : begin()));
  $('next').addEventListener('click', () => go(at + 1));
}

function why(f, i, fresh) {
  const p = pts(f, i);
  const stats = (STATS[f.id] || []).map((x) => `<div class="stat"><b>${x.v}%</b> <span>${esc(x.text)}</span><div class="bar"><i data-w="${x.v}"></i></div><small>${esc(x.note)}</small></div>`).join('');
  const verse = f.src.find((x) => x.en);
  $('why').innerHTML = `<div class="why">
    <div class="verdict ${p > 0 ? 'plus' : p < 0 ? 'minus' : 'zero'}">${signed(p)}, ${esc(verdictSay(f, i))}</div>
    <p>${esc(say(f.why))}</p>
    ${verse ? `<blockquote class="ayah">“${esc(verse.en)}”<cite>${esc(verse.n)}</cite></blockquote>` : ''}
    <p class="src">${esc(f.src.map((x) => x.n).join(' · '))}</p>
    <p class="weigh">${esc(say(WEIGHT[f.opts[i].v]))}</p>
    ${f.fact ? `<div class="fact"><b>Did you know?</b> ${esc(f.fact.t)} <cite>${esc(f.fact.n)}</cite></div>` : ''}
    ${stats}
  </div>`;
  requestAnimationFrame(() => $('why').querySelectorAll('.bar i').forEach((b) => (b.style.width = `${b.dataset.w}%`)));
  if (fresh) {
    const pop = $('pop');
    pop.textContent = signed(p);
    pop.className = `pop ${p > 0 ? 'plus' : p < 0 ? 'minus' : 'zero'}`;
    void pop.offsetWidth;
    pop.classList.add('go');
  }
}

function choose(f, i) {
  answers[f.id] = answers[f.id] === i ? null : i;
  save();
  count(total());
  question();
  if (answers[f.id] != null) {
    why(f, i, true);
    $('why').scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  record();
}

function go(i) {
  if (i >= F.length) return result();
  at = Math.max(0, i);
  question();
  record();
  scrollTo({ top: 0 });
}

function result() {
  const t = total();
  const done = F.filter((f) => answers[f.id] != null);
  const n = (vs) => done.filter((f) => vs.includes(f.opts[answers[f.id]].v)).length;
  // the story: the first answer that leaves room to grow, in the order of the questions
  const low = done.find((f) => pts(f, answers[f.id]) <= 30);
  const st = (low && STORY[low.id]) || DEFAULT_STORY;
  const love = mode === 'muslim' ? 'Allah' : 'God';
  $('v-quiz').hidden = true;
  $('record').hidden = true;
  const r = $('v-result');
  r.hidden = false;
  r.innerHTML = `<div class="res">
    <p class="of">${done.length < F.length ? `So far: ${done.length} of ${F.length} answered` : 'Every question counted'}</p>
    <div class="num">${fmt(t)}</div>
    <p class="of">your reflection score, from your own answers</p>
    <span class="stamp">Not for sale</span>
    <div class="tally">
      <div><b class="plus">${n(['dearest', 'loves'])}</b><span>Deeds the sources say ${love} loves</span></div>
      <div><b class="plus">${n(['pleases'])}</b><span>Deeds the sources praise</span></div>
      <div><b class="minus">${n(['dislikes', 'forbids'])}</b><span>Deeds the sources warn against</span></div>
      <div><b class="minus">${n(['hates'])}</b><span>Deeds the sources call most hated</span></div>
    </div>
    <p class="of">These points are a mirror to reflect with, not a count of your deeds or your rank with ${love}. Only He knows what any deed is worth, and He multiplies for whom He wills. (Quran 2:261, 53:32)</p>
    <div class="story"><span class="part">A story for you</span><h2>${esc(st[1])}</h2><p style="margin:0;color:var(--soft)">${esc(say(st[2]))}</p><a href="${SITE}${st[0]}">Open its lesson on Amanah</a></div>
    <div class="nav" style="justify-content:center;flex-wrap:wrap">
      ${done.length < F.length ? '<button class="btn" type="button" id="rest">Answer the rest</button>' : ''}
      <button class="ghost" type="button" id="again">Start over</button>
    </div>
    <p class="note">A prototype. Survey figures are from Pew Research Center; questions without a reliable survey show none.</p>
  </div>`;
  const rest = $('rest');
  if (rest) rest.addEventListener('click', () => {
    at = Math.max(0, F.findIndex((f) => answers[f.id] == null));
    show('quiz');
  });
  $('again').addEventListener('click', begin);
  scrollTo({ top: 0 });
  save();
}

function show(v) {
  $('v-start').hidden = v !== 'start';
  $('v-quiz').hidden = v !== 'quiz';
  $('v-result').hidden = v !== 'result';
  $('record').hidden = v !== 'quiz';
  if (v === 'quiz') {
    shown = total();
    $('num').firstChild.nodeValue = fmt(shown);
    question();
    record();
    scrollTo({ top: 0 });
  }
}

function begin() {
  answers = {};
  at = 0;
  save();
  show('start');
}

// one question set for everyone (the owner's choice, 30 Dec 2026)
$('go').addEventListener('click', () => {
  mode = 'muslim';
  at = 0;
  show('quiz');
});
$('rechead').addEventListener('click', () => {
  const open = $('record').classList.toggle('open');
  $('rechead').setAttribute('aria-expanded', open);
  $('tog').textContent = open ? 'Hide' : 'The record';
});

// a new version of this page keeps a reader's place and answers
function save() {
  window.claude?.hot?.snapshot?.(() => ({ mode, at, answers }));
}
function start(d) {
  if (d && d.answers) {
    mode = 'muslim';
    at = d.at || 0;
    answers = d.answers;
    if (Object.keys(answers).length) return show('quiz');
  }
  show('start');
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
