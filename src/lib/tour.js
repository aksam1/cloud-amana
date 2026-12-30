// The draft's tour of what is new (#/tour): four pieces in a set order, each with a way on to the next and back to
// all four. The pyramid's redesign and A mirror for your deeds are still standalone prototype pages under
// /preview/ (public/preview/tour.js gives them the same way on); the story of time and the two abodes are in the app.
// Remove with /preview/ before merging.
export const TOUR = [
  {
    id: 'timeline',
    title: 'The story of time',
    line: 'Every event from the first light to the Last Day, on one scroll.',
    href: '#/timeline',
  },
  {
    id: 'abodes',
    title: 'The two abodes',
    line: 'The Throne, the seven gardens and the seven levels of the Fire, then a descent through them.',
    href: '#/abodes',
  },
  {
    id: 'pyramid',
    title: 'The pyramid, redrawn',
    line: 'What Muslims believe and do, built level by level from the base.',
    href: '/preview/pyramid/',
  },
  {
    id: 'mirror',
    title: 'A mirror for your deeds',
    line: 'Thirty quick questions, each weighed by a verse or a saying. A score to reflect on.',
    href: '/preview/worth/',
  },
];

const KEY = 'amanah-tour';

/** The reader came by way of the tour this visit, so the pieces show the way on. */
export function inTour() {
  try {
    return sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

export function startTour() {
  try {
    sessionStorage.setItem(KEY, '1');
  } catch {
    /* private mode: the tour page still lists every piece */
  }
}

/** Open a piece: an in-app address goes through the router, a prototype page is a page of its own. */
export function open(href) {
  window.location.href = href;
}
