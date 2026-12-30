
// On a computer, show the page inside a phone, so the phone layout (the one that matters) is what you see.
// "Show full width" leaves the phone for this visit.
window.FRAMED = (() => {
  let full = false;
  try { full = sessionStorage.getItem('amanah-full') === '1'; } catch {}
  return location.hash !== '#inphone' && !full && false;
})();
if (window.FRAMED) {
  document.documentElement.classList.add('framed');
  addEventListener('DOMContentLoaded', () => {
    document.body.innerHTML = `<div class="phone-stage"><button type="button" class="phone-full" id="full">Show full width</button><div class="phone"><iframe src="index.html#inphone" title="The page as it looks on a phone"></iframe></div><p class="phone-note">Shown at phone size, 390 by 844.</p></div>`;
    document.getElementById('full').addEventListener('click', () => {
      try { sessionStorage.setItem('amanah-full', '1'); } catch {}
      location.reload();
    });
  });
}
