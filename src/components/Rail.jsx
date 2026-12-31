import { stepName, stepsAround } from '../lib/journey.js';
import { useStore } from '../lib/store.js';
import { Icon } from './Ornaments.jsx';

/**
 * The journey around the reader as one line of light: the step just done, the one they are at (lit), and the next.
 * It only shows the order. The button beside it does the step, and the Journey page (#/story) holds every one.
 */
export default function Rail({ className = '' }) {
  const state = useStore();
  const steps = stepsAround(state);
  if (!steps.length) return null;
  return (
    <ol aria-label="Your journey, around here" className={`grid grid-cols-3 ${className}`}>
      {steps.map(({ step, is }, i) => (
        <li key={step.id} aria-current={is === 'now' ? 'step' : undefined} className="relative pr-3 pt-[23px] font-body text-[0.98rem] leading-[1.15]">
          {/* the line runs on from this step to the next, and fades after the last: there is more */}
          <span
            aria-hidden="true"
            className={`absolute left-[15px] right-0 top-[6px] h-1 rounded-full ${is === 'done' ? 'bg-gold' : i === steps.length - 1 ? 'bg-line' : 'bg-line'}`}
          />
          <span
            aria-hidden="true"
            className={`absolute left-0 top-0 grid h-4 w-4 place-items-center rounded-full border-2 ${
              is === 'done'
                ? 'border-gold-hi bg-gold text-ink'
                : is === 'now'
                  ? 'border-gold-hi bg-gold-hi shadow-[0_0_0_5px_rgba(255,197,61,0.3)]'
                  : 'border-line bg-card'
            }`}
          >
            {is === 'done' && <Icon name="check" className="h-2.5 w-2.5" />}
          </span>
          <span className={`block text-balance ${is === 'now' ? 'font-bold text-gold-hi' : 'text-ivory/85'}`}>
            {stepName(step)}
            {is === 'done' && <span className="sr-only"> (done)</span>}
          </span>
        </li>
      ))}
    </ol>
  );
}
