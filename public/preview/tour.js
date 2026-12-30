// The draft's tour of what is new (#/tour in the app): on these prototype pages, a strip at the top with the way back
// and the place in the four, and a way on at the foot. Keep the order in step with src/lib/tour.js.
(() => {
  const TOUR = [
    ['timeline', 'The story of time', '/#/timeline'],
    ['abodes', 'The two abodes', '/#/abodes'],
    ['pyramid', 'The pyramid, redrawn', '/preview/pyramid/'],
    ['mirror', 'A mirror for your deeds', '/preview/worth/'],
  ];
  const id = document.currentScript.dataset.piece;
  const i = TOUR.findIndex((t) => t[0] === id);
  if (i < 0) return;
  const prev = TOUR[i - 1];
  const next = TOUR[i + 1];
  const css = document.createElement('style');
  css.textContent = `
.tour-strip{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 14px;background:#140f0b;border-bottom:1px solid rgba(176,130,62,.5);font:600 16px "Cormorant Garamond",Georgia,serif;color:#efe6d2;position:relative;z-index:30}
.tour-strip a{display:inline-flex;align-items:center;min-height:44px;color:#f0cd86;text-decoration:none}
.tour-strip span{font:400 14px Marcellus,Georgia,serif;letter-spacing:.04em;color:#b0823e;white-space:nowrap}
.tour-foot{max-width:30rem;width:calc(100% - 28px);box-sizing:border-box;margin:34px auto 40px;padding:18px 16px;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;border-radius:3px 18px 3px 18px;border:1px solid rgba(176,130,62,.55);background:linear-gradient(170deg,#2a2018,#140f0b);font:18px "Cormorant Garamond",Georgia,serif;color:#efe6d2;position:relative;z-index:5}
.tour-foot p{margin:0;font:400 15px Marcellus,Georgia,serif;letter-spacing:.04em;color:#b0823e}
.tour-foot .go{display:inline-flex;align-items:center;min-height:48px;padding:0 24px;border-radius:999px;background:linear-gradient(#f3d48b,#c8913e);color:#22170b;font-weight:700;text-decoration:none}
.tour-foot .all{min-height:44px;display:inline-flex;align-items:center;color:rgba(239,230,210,.75);text-underline-offset:4px}`;
  document.head.appendChild(css);
  const strip = document.createElement('nav');
  strip.className = 'tour-strip';
  strip.setAttribute('aria-label', "What's new");
  strip.innerHTML = `<a href="${prev ? prev[2] : '/#/tour'}">\u2190 ${prev ? prev[1] : "What's new"}</a><span>What\u2019s new, ${i + 1} of ${TOUR.length}</span><a href="/#/tour">All four</a>`;
  document.body.prepend(strip);
  // the last piece ends with its own result; its strip at the top already leads back to all four
  if (!next) return hideOldTab();
  const foot = document.createElement('nav');
  foot.className = 'tour-foot';
  foot.setAttribute('aria-label', "What's new, next");
  foot.innerHTML = `<p>What\u2019s new, ${i + 1} of ${TOUR.length}</p><a class="go" href="${next[2]}">Next: ${next[1]}</a><a class="all" href="/#/tour">All four</a>`;
  (document.querySelector('main') || document.querySelector('.wrap') || document.body).appendChild(foot);
  hideOldTab();
  // the old two abodes tab on the pyramid prototype: the new two abodes is in the app (piece 2)
  function hideOldTab() {
    const tab = document.getElementById('t-ab');
    if (tab) tab.closest('.tabs').style.display = 'none';
  }
})();
