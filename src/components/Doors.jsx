import { go } from '../lib/router.js';
import { DoorMark } from './Ornaments.jsx';

// The ways from the quiz into the rest of the site, in a few words each (Explore, #/explore, says more about them).
const DOORS = {
  stories: { title: 'The stories', line: 'From the first light to the Last Day', icon: 'play', to: '/stories' },
  timeline: { title: 'The story of time', line: 'Every age on one scroll', icon: 'list', to: '/timeline' },
  calendar: { title: 'The Islamic calendar', line: 'Today’s date, and the days to fast and pray', icon: 'moon', to: '/calendar', wide: true },
  pyramid: { title: 'The pyramid', line: 'The three levels of faith', icon: 'pyramid', to: '/pyramid' },
  abodes: { title: 'The two abodes', line: 'As the Quran describes them', icon: 'diamond', to: '/abodes' },
  explore: { title: 'More ways in', line: 'The map, the paths and the guide', icon: 'map', to: '/explore' },
  progress: { title: 'Your progress', line: 'Your score is kept there', icon: 'bars', to: '/pyramid/progress' },
};

/** A few doors side by side, on the home page under its first screen and under a score. */
export default function Doors({ ids, className = '' }) {
  return (
    <ul className={`grid grid-cols-2 gap-2.5 ${className}`}>
      {ids.map((id) => {
        const d = DOORS[id];
        return (
          <li key={id} className={d.wide ? 'col-span-2' : ''}>
            <a
              href={`#${d.to}`}
              onClick={(e) => {
                e.preventDefault();
                go(d.to);
              }}
              className={`flex h-full gap-2 rounded-xl border border-gold/35 bg-black/30 p-3.5 transition-colors hover:border-gold-hi ${d.wide ? 'items-center gap-3.5' : 'flex-col items-start'}`}
            >
              <DoorMark icon={d.icon} />
              <span>
                <span className="block font-body text-[1.15rem] font-semibold leading-tight text-gold-hi">{d.title}</span>
                <span className="mt-1 block font-body text-[1rem] leading-snug text-ivory/75">{d.line}</span>
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
