import { useEffect, useRef } from 'react';
import { go } from '../lib/router.js';
import { GROUPS, HUNDRED, placeAt } from '../lib/hundred.js';
import { picture } from '../lib/hundredPictures.js';
import { Icon } from './Ornaments.jsx';
import { Shell } from './Pyramid.jsx';
import './hundred.css';

const LAST = 'amanah:hadith'; // the last place opened in this visit, so the list comes back to it

const recall = () => {
  try {
    return sessionStorage.getItem(LAST);
  } catch {
    return null;
  }
};

/**
 * #/hadith: a hundred sahih hadith, in ten groups of ten. Each group is one row that slides sideways, so the whole
 * hundred is a short page on a phone. A picture opens its place (HadithPlace.jsx).
 */
export default function Hundred() {
  const last = useRef(recall()).current;
  const on = placeAt(last) > 0 ? last : null;
  const spot = useRef(null);
  useEffect(() => {
    if (on) spot.current?.scrollIntoView({ block: 'center', inline: 'center' });
  }, [on]);
  return (
    <Shell here="explore" back="/explore" title="Explore" stars wide>
      <h1 className="mt-2 font-display text-[1.8rem] font-semibold leading-tight text-gold-hi">A hundred hadith</h1>
      <p className="mt-2 max-w-[34rem] font-body text-[1.15rem] leading-snug text-ivory/85">Each one is sahih, and each opens a place you can look around in.</p>
      <button type="button" className="btn-gold mt-4 self-start" onClick={() => go(`/hadith/${on || HUNDRED[0].id}`)}>
        <Icon name="around" className="h-5 w-5" />
        {on ? 'Carry on' : 'Step into the first'}
      </button>
      {GROUPS.map((g) => (
        <section key={g.id} className="mt-7" aria-labelledby={`g-${g.id}`}>
          <h2 id={`g-${g.id}`} className="font-body text-[1.3rem] font-semibold leading-tight text-gold-hi">
            {g.title}
          </h2>
          <ul className="place-row thin-scroll">
            {g.hadith.map((h) => (
              <li key={h.id} ref={h.id === on ? spot : null}>
                <a
                  href={`#/hadith/${h.id}`}
                  className="place-tile"
                  onClick={(e) => {
                    e.preventDefault();
                    go(`/hadith/${h.id}`);
                  }}
                >
                  <img src={picture(h)} alt="" width="480" height="600" loading="lazy" decoding="async" />
                  <span>{h.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="mt-8 max-w-[34rem] font-body text-[1.02rem] leading-snug text-ivory/65">
        All from Sahih al-Bukhari and Sahih Muslim, in plain English. The places are drawn from imagination, to help you picture the words. No person, prophet or angel is shown.
      </p>
    </Shell>
  );
}
