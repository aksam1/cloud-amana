import { TOUR, inTour, open } from '../lib/tour.js';
import './tour.css';

/** At the end of a piece of the tour: where it stands in the four, the next one, and the way back to all four. */
export default function TourNext({ id }) {
  if (!inTour()) return null;
  const i = TOUR.findIndex((t) => t.id === id);
  if (i < 0) return null;
  const next = TOUR[i + 1];
  return (
    <nav className="tour-next" aria-label="What's new">
      <p className="tour-next-of">
        What&rsquo;s new, {i + 1} of {TOUR.length}
      </p>
      {next ? (
        <button type="button" className="btn-gold" onClick={() => open(next.href)}>
          Next: {next.title}
        </button>
      ) : (
        <p className="tour-next-done">That is all four.</p>
      )}
      <button type="button" className="tour-next-all" onClick={() => open('#/tour')}>
        All four
      </button>
    </nav>
  );
}
