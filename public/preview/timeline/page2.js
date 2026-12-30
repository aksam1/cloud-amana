
if (!window.FRAMED) {
const SITE = 'https://amanah-stories.netlify.app/#/scene/';
const ERAS = {
  creation: { short: 'Creation', name: 'Creation', line: 'Before time, then the heavens and the earth', tone: '#2a3a6b', patina: '#4a63a8' },
  adam: { short: 'Adam', name: 'Adam and his children', line: 'The first people, and the first home', tone: '#34502c', patina: '#5f8c4f' },
  prophets: { short: 'Prophets', name: 'The prophets', line: 'Messengers to every people, one after another', tone: '#7a5622', patina: '#b0823e' },
  messenger: { short: 'Messenger ﷺ', name: 'The Final Messenger ﷺ', line: 'The last of the prophets', tone: '#1f4d42', patina: '#4e8c7e' },
  lastday: { short: 'Last Day', name: 'The Last Day', line: 'The signs, the Hour, and the gathering', tone: '#5e231c', patina: '#a8473a' },
};
const EVENTS = [
  ['earth','creation','The Heavens and the Earth','≈ 4.54 billion years ago','The heavens and the earth were one, then parted.','The earth is created, and the sky is raised above it.','heavens','heavens-l'],
  ['jinn','creation','The Jinn','Time unknown','The jinn are made from smokeless fire.','Among them is Iblis, counted in tradition among the most devout of them before his fall.','jinn',''],
  ['adam','adam','Adam and Hawwa','≈ 250,000 years ago (a guess)','The first humans, made to be stewards on earth.','The khalifah, the Garden, the whisper, repentance and the descent to earth.','khalifah',''],
  ['humanity','adam','Adam’s family on earth','After the descent','The first home, and the first wrong between brothers.','Habil and Qabil, the first murder, the crow, and guidance passed to Shith.','covenant',''],
  ['idris','prophets','Prophet Idris','Time unknown','A man of truth who wrote with the pen.','He calls his people with patience and is raised to a high place.','shith-guidance',''],
  ['nuh','prophets','Prophet Nuh','≈ 5,000 years ago','He calls his people for 950 years, then builds the ark.','Only a few believe. The ark is built on dry land, and the believers are carried through the flood.','nuh-call',''],
  ['hud','prophets','Prophet Hud','≈ 2000–3000 BCE','Sent to the proud people of ʿAd.','They built tall and thought themselves strong. A wind came for seven nights and eight days.','dunes',''],
  ['salih','prophets','Prophet Salih','After Hud','Sent to Thamud, who carved homes in the rock.','They were given the she-camel of God as a sign, and they harmed her.','hijr',''],
  ['ibrahim','prophets','Prophet Ibrahim','≈ 2000 BCE','He searches the sky and finds the One who made it.','The star, the moon and the sun all set. Ibrahim turns to their Maker, and later stands in the fire unharmed.','ur','search'],
  ['lut','prophets','Prophet Lut','≈ 1900–2000 BCE','Sent to the cities of the plain.','He warns his people, and is taken out with his family before the morning.','plain',''],
  ['ismail','prophets','Prophet Ismail','≈ 1800–2000 BCE','Ibrahim’s son, who helps raise the House.','A truthful messenger, remembered with his father at the Kaaba.','promise',''],
  ['ishaq','prophets','Prophet Ishaq','≈ 1800–2000 BCE','A son promised to Ibrahim and Sarah in their old age.','Father of Yaqub, and a prophet in his own right.','isaac',''],
  ['yaqub','prophets','Prophet Yaqub','≈ 1700–1900 BCE','Ishaq’s son, also known as Israel.','His sons become the twelve tribes.','household',''],
  ['yusuf','prophets','Prophet Yusuf','≈ 1600–1900 BCE','A dream of eleven stars, and a long road to Egypt.','Thrown in a well, sold, jailed, then raised. In the end he forgives his brothers.','stars','stars-l'],
  ['ayyub','prophets','Prophet Ayyub','≈ 1400–2000 BCE','He loses almost everything, and stays patient.','Years of illness and loss, then health and family restored.','blessed','restored'],
  ['shuayb','prophets','Prophet Shuʿayb','≈ 1400–1500 BCE','Sent to Madyan, who cheated on the scales.','He calls them to give full measure and fair weight.','madyan',''],
  ['musa','prophets','Prophet Musa','≈ 1350–1390 BCE','He stands before Pharaoh, and the sea parts.','Given the Torah, he leads the Children of Israel out of Egypt.','pharaoh','sea-l'],
  ['harun','prophets','Prophet Harun','≈ 1355–1395 BCE','Musa’s brother and helper.','He is left with the people while Musa goes up the mountain.','calf',''],
  ['dhulkifl','prophets','Prophet Dhul-Kifl','Time unknown','Named in the Quran among the patient.','Who he was is discussed among scholars.','kifl',''],
  ['dawud','prophets','Prophet Dawud','≈ 1000–1100 BCE','A king and prophet, given the Zabur.','The mountains and the birds praised God with him.','tabut',''],
  ['sulayman','prophets','Prophet Sulayman','≈ 931–970 BCE','Dawud’s son, known for his wisdom.','He understood the speech of birds and ants, and judged with care.','field',''],
  ['ilyas','prophets','Prophet Ilyas','≈ 900 BCE','He turns his people from the idol Baʿl.','A messenger to the Children of Israel.','baal',''],
  ['alyasa','prophets','Prophet Al-Yasaʿ','≈ 900 BCE','He carries on after Ilyas.','Counted in the Quran among the best.','yasa',''],
  ['yunus','prophets','Prophet Yunus','≈ 800 BCE','He leaves in anger, and calls out from the dark.','Swallowed by the whale, he repents, and is cast on the shore under a gourd plant.','leaving','gourd-l'],
  ['zakariya','prophets','Prophet Zakariya','≈ 70–80 BCE','An old man who prays for a son.','Guardian of Maryam, and father of Yahya.','vow',''],
  ['yahya','prophets','Prophet Yahya','≈ 5–4 BCE','Given wisdom while still a child.','A contemporary of Isa, gentle to his parents.','yahya',''],
  ['isa','prophets','Prophet Isa','≈ 4 BCE – 33 CE','Born to Maryam, and given the Injil.','He speaks from the cradle, and is raised up to God.','jibril',''],
  ['wisdom','prophets','Stories of wisdom','Times uncertain','The cave, Dhul-Qarnayn, Luqman and more.','The People of the Cave, the two gardens, the man who slept a hundred years, Luqman’s advice and the town by the sea.','cave',''],
  ['mawlid','messenger','The birth of the Prophet ﷺ','570 CE','The final messenger is born in Mecca.','His story in Amanah is still being written.','',''],
  ['revelation','messenger','The first revelation','610 CE','The first words of the Quran, in the Cave of Hira.','His story in Amanah is still being written.','',''],
  ['wafat','messenger','The passing of the Prophet ﷺ','632 CE','He passes away in Medina, and prophethood ends.','His story in Amanah is still being written.','',''],
  ['minor','lastday','The minor signs','Before the Hour','Small signs that come before the end.','Lamps going out, one by one.','lamps',''],
  ['major','lastday','The major signs','Near the Hour','The great signs, among them Isa’s return.','Light coming down at dawn.','dawn',''],
  ['judgment','lastday','The Day of Judgment','The Hour','Every soul is shown what it carried of the Trust.','The earth is levelled, and all are gathered.','earth',''],
];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// a painted placeholder in the era's colour: a soft light over two lines of hills
const paint = (tone, i) => {
  const x = 25 + ((i * 37) % 55);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90"><defs><radialGradient id="g" cx="${x}%" cy="36%" r="75%"><stop offset="0" stop-color="#fff3d0"/><stop offset=".1" stop-color="#f2d49a"/><stop offset=".35" stop-color="${tone}"/><stop offset="1" stop-color="#0b0a10"/></radialGradient></defs><rect width="160" height="90" fill="url(#g)"/><path d="M0 62 L22 50 L40 58 L62 44 L84 56 L104 46 L128 57 L160 48 V90 H0Z" fill="#0b0a10" opacity=".5"/><path d="M0 74 Q40 ${64 + (i % 4) * 2} 80 72 T160 70 V90 H0Z" fill="#0b0a10" opacity=".9"/></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
};
// the branch: a curve from the seal to the card, with a bud and two leaves
const BRANCH = '<svg class="branch" viewBox="0 0 40 46" preserveAspectRatio="none" aria-hidden="true"><path d="M1 23 C12 23 13 9 24 9 S36 23 40 23"/><path class="leaf" d="M16 15 q3 -9 10 -8 q-3 7 -10 8Z"/><path class="leaf" d="M12 27 q7 7 12 3 q-6 -6 -12 -3Z"/></svg>';
const CHOP = '<span class="chop" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 1 L14.6 7.7 L21.8 6.2 L17 12 L21.8 17.8 L14.6 16.3 L12 23 L9.4 16.3 L2.2 17.8 L7 12 L2.2 6.2 L9.4 7.7Z" fill="#f0cd86"/></svg></span>';

let html = '';
let last = '';
let side = 0;
EVENTS.forEach(([id, era, title, date, line, more, scene, pic], i) => {
  if (era !== last) {
    last = era;
    html += `<section class="age" id="age-${era}" data-era="${era}">${CHOP}<h2>${esc(ERAS[era].name)}</h2><p>${esc(ERAS[era].line)}</p></section>`;
  }
  const src = pic ? `img/${pic}.webp` : paint(ERAS[era].tone, i);
  html += `<article class="ev ${side++ % 2 ? 'l' : 'r'}" id="t-${id}" data-i="${i}">
    <div class="seal" aria-hidden="true"></div>
    <div class="carve" aria-hidden="true">${esc(date)}</div>
    <div class="card">${BRANCH}<div class="plate">
      <div class="frame"><img class="pic" src="${src}" alt="" loading="lazy" decoding="async"><span class="chip">${esc(date)}</span></div>
      <div class="body">
        <span class="when">${esc(date)}</span>
        <h3>${esc(title)}</h3>
        <p>${esc(line)}</p>
        <p class="more">${esc(more)}</p>
        <div class="row">
          <button type="button" aria-expanded="false">More</button>
          ${scene ? `<a href="${SITE}${scene}">Watch the story</a>` : ''}
        </div>
        ${pic ? '' : '<span class="tag">Picture to come</span>'}
      </div>
    </div></div>
  </article>`;
});
const list = document.getElementById('list');
list.innerHTML = html;
// the index on the first screen: each age, its colour and how many events it holds
document.getElementById('ages').innerHTML = Object.entries(ERAS).map(([k, e]) => {
  const n = EVENTS.filter((x) => x[1] === k).length;
  return `<li><a href="#age-${k}" aria-label="${esc(e.name)}, ${n} ${n === 1 ? 'event' : 'events'}"><i style="background:${e.patina}"></i>${esc(e.short)}<small>${n}</small></a></li>`;
}).join('');

list.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const card = b.closest('.card');
  const open = card.classList.toggle('open');
  b.setAttribute('aria-expanded', open);
  b.textContent = open ? 'Less' : 'More';
});

const evs = [...list.querySelectorAll('.ev')];
const tl = document.getElementById('tl');
const fill = document.getElementById('fill');
const pill = document.getElementById('pill');
const eraEl = document.getElementById('era');
const dateEl = document.getElementById('date');
const far = document.getElementById('far');
const near = document.getElementById('near');
let at = -1;

function show(i) {
  if (i === at) return;
  at = i;
  const [, era, , date] = EVENTS[i];
  document.documentElement.style.setProperty('--tone', ERAS[era].tone);
  eraEl.textContent = ERAS[era].name;
  dateEl.textContent = date;
  evs.forEach((c, k) => {
    c.classList.toggle('on', k === i);
    if (k <= i) c.classList.add('seen');
  });
}

// the event that crosses the middle of the screen is "now"
const watcher = new IntersectionObserver((entries) => {
  for (const en of entries) if (en.isIntersecting) show(+en.target.dataset.i);
}, { rootMargin: '-48% 0px -48% 0px' });
evs.forEach((c) => watcher.observe(c));

// the spine fills as you go, the hills drift a little, and the banner shows once the timeline begins
let ticking = false;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hills = ['h1', 'h2', 'h3'].map((id) => document.getElementById(id));
const pics = [...list.querySelectorAll('.pic')];
function onScroll() {
  ticking = false;
  const r = tl.getBoundingClientRect();
  const mid = innerHeight / 2;
  const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
  fill.style.height = `${p * 100}%`;
  pill.classList.toggle('on', r.top < mid && r.bottom > mid);
  if (!still) {
    hills.forEach((el, k) => (el.style.transform = `translateY(${(p * [14, 34, 60][k]).toFixed(1)}px)`));
    for (const img of pics) {
      const b = img.parentNode.getBoundingClientRect();
      if (b.bottom < 0 || b.top > innerHeight) continue;
      const t = (b.top + b.height / 2 - mid) / innerHeight; // -1..1 across the screen
      img.style.transform = `translateY(${(-8 - t * 8).toFixed(2)}%)`;
    }
  }
  const y = scrollY;
  far.style.transform = `translateX(${-(y * 0.03) % 200}px)`;
  near.style.transform = `translateX(${-(y * 0.06) % 300}px)`;
}
addEventListener('scroll', () => {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(onScroll);
  }
}, { passive: true });
// the spine's patina: each age's colour, from the band that opens it to the next
const spine = document.querySelector('.spine');
function patina() {
  const h = tl.offsetHeight;
  const ages = [...list.querySelectorAll('.age')];
  const stops = ages.map((a, k) => {
    const c = ERAS[a.dataset.era].patina;
    const from = (100 * (k ? a.offsetTop : 0)) / h;
    const to = k + 1 < ages.length ? (100 * ages[k + 1].offsetTop) / h : 100;
    return `${c} ${from.toFixed(2)}%, ${c} ${to.toFixed(2)}%`;
  });
  spine.style.setProperty('--seg', `linear-gradient(${stops.join(', ')})`);
}
new ResizeObserver(patina).observe(tl);
onScroll();
show(0);
}
