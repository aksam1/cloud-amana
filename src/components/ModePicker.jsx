import { MODES, setMode, useMode } from '../lib/words.js';

/**
 * The two ways in. `full` shows both choices as large cards (the first visit, or a lesson opened before
 * choosing); otherwise a single quiet switch shows the current view and flips to the other.
 */
export function ModePicker({ full = false, tone = 'night' }) {
  const { mode } = useMode();
  const ink = tone === 'parchment';
  if (full || !mode) {
    return (
      <div className="grid w-full max-w-[560px] gap-3 sm:grid-cols-2" role="group" aria-label="How would you like to explore the story?">
        {Object.entries(MODES).map(([id, m]) => (
          <button
            key={id}
            type="button"
            onClick={() => setMode(id)}
            aria-pressed={mode === id}
            data-tap="on"
            className={`rounded-3xl border-2 px-5 py-4 text-left transition-colors ${
              ink
                ? `border-parchment-2 hover:border-ember ${mode === id ? 'bg-parchment-2/70' : 'bg-white'}`
                : `bg-card-2 hover:border-gold ${mode === id ? 'border-gold' : 'border-transparent'}`
            }`}
          >
            <div className={`font-display text-[1.2rem] font-bold ${ink ? 'text-ink' : 'text-white'}`}>{m.pick}</div>
            <div className={`mt-1 font-body text-[0.98rem] leading-snug ${ink ? 'text-ink-soft' : 'text-ivory/85'}`}>{m.blurb}</div>
          </button>
        ))}
      </div>
    );
  }
  const other = mode === 'muslim' ? 'curious' : 'muslim';
  return (
    <button
      type="button"
      onClick={() => setMode(other)}
      className={`flex min-h-[44px] items-center gap-2 font-body text-[1rem] ${ink ? 'text-ink-soft hover:text-ink' : 'text-ivory/85 hover:text-ivory'}`}
      aria-label={`Viewing as: ${MODES[mode].short}. Switch to ${MODES[other].short}`}
    >
      {MODES[mode].short}
      <span className={`underline underline-offset-4 ${ink ? 'text-ink-soft/80 decoration-bronze/60 decoration-2' : 'text-gold-hi decoration-gold/70 decoration-2'}`}>Switch</span>
    </button>
  );
}
