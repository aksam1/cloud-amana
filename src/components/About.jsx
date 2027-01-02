import { go } from '../lib/router.js';
import { inMode, useMode } from '../lib/words.js';
import { DISCLAIMER } from '../lib/pyramid.js';
import { CONTACT, MAKER, WEB_SITE, share, shareMessage } from '../lib/site.js';
import { IS_WEB } from '../lib/pwa.js';
import { USAGE_ON } from '../lib/usage.js';
import { useState } from 'react';
import { Shell } from './Pyramid.jsx';

// One line per subject; its detail opens when the reader asks for it.
const More = ({ title, children }) => (
  <details className="group border-b border-gold/15">
    <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-3 font-body text-[1.2rem] font-semibold text-gold-hi [&::-webkit-details-marker]:hidden">
      {title}
      <span aria-hidden="true" className="font-body text-[1.4rem] font-normal text-gold-hi/70 transition-transform group-open:rotate-45">
        +
      </span>
    </summary>
    <div className="pb-4">{children}</div>
  </details>
);
const P = ({ children }) => <p className="mt-2 font-body text-[1.08rem] leading-snug text-ivory/85">{children}</p>;

/**
 * What this site is, where its words come from, what is still unchecked, and what it stores: the page a
 * careful visitor looks for before trusting anything else here. Also the "no such page" screen (`missing`).
 */
export default function About({ missing = false }) {
  const { mode } = useMode();
  const say = (t) => inMode(t, mode);
  const [note, setNote] = useState('');

  if (missing) {
    return (
      <Shell here="about">
        <div className="my-auto py-10 text-center">
          <h1 className="font-display text-[1.7rem] font-semibold text-gold-hi">That page does not exist</h1>
          <p className="mx-auto mt-3 max-w-[36ch] font-body text-[1.12rem] leading-snug text-ivory/80">The address may be mistyped, or the page may have moved. Your progress is safe.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <button type="button" className="btn-gold" onClick={() => go('/')} autoFocus>
              Go to the start
            </button>
            <button type="button" className="hud-btn" onClick={() => go('/stories')}>
              Watch the stories
            </button>
            <button type="button" className="hud-btn" onClick={() => go('/guide')}>
              How Amanah works
            </button>
          </div>
        </div>
      </Shell>
    );
  }

  return (
    <Shell here="about" back="/">
      <h1 className="font-display text-[1.9rem] font-semibold leading-tight text-gold-hi">About Amanah</h1>
      <P>{say('The stories of the prophets as Islam teaches them, each with one lesson. Free and private. No account needed, no adverts.')}</P>
      <p className="mt-4 font-body text-[1rem] italic text-ivory/55">
        Tap a line to read more. New here?{' '}
        <a href="#/guide" onClick={(e) => { e.preventDefault(); go('/guide'); }} className="not-italic text-gold-hi underline decoration-gold/50 underline-offset-4">
          How Amanah works
        </a>{' '}
        shows what is where.
      </p>

      <More title="Where the words come from">
        <ul className="mt-2 list-disc space-y-2 pl-5 font-body text-[1.08rem] leading-snug text-ivory/85">
          <li>
            The Quran is shown in Arabic and in English. The Arabic is the Uthmani text of the{' '}
            <a href="https://tanzil.net" target="_blank" rel="noopener noreferrer" className="text-gold-hi underline decoration-gold/50 underline-offset-4">
              Tanzil Project
            </a>
            . The English is the Sahih International translation.
          </li>
          <li>Verses are placed from a checked file by their reference, word for word. They are never typed in by hand, and where only part of a verse is shown, an ellipsis (…) marks what was left out.</li>
          <li>Only sayings of the Prophet ﷺ graded sahih (authentic) are used: from the collections of al-Bukhari and Muslim, with one from Abu Dawud.</li>
          <li>Each saying was compared with an English translation of its collection: the reference points to the right hadith, and the wording keeps its meaning. The wording here is a plain retelling, not a published translation. No qualified scholar has reviewed them.</li>
          <li>The hundred hadith with a place to look around in come from al-Bukhari and Muslim only, chosen and worded the same way. The places are drawn from imagination, and no person, prophet or angel is in them.</li>
          <li>Scenes marked “Quran + sahih hadith” draw on both. Each scene lists its sources, and says which details of the picture are imagined.</li>
        </ul>
      </More>

      <More title="What you will never see here">
        <P>{say('God is never depicted, in any form. The prophets appear only as distant figures of light, never with a face. There is no music, and no violence or suffering is shown on screen.')}</P>
      </More>

      <More title="Your privacy">
        <P>Your answers, progress and notes are stored only in this browser, on your device. None of them is sent to us or to anyone else. There are no cookies, no adverts and no third-party trackers.</P>
        <P>
          {USAGE_ON ? 'Anonymous counts of what is used are sent, and Settings can turn them off. ' : ''}The{' '}
          <a href="#/privacy" onClick={(e) => { e.preventDefault(); go('/privacy'); }} className="text-gold-hi underline decoration-gold/50 underline-offset-4">privacy page</a> says it in
          full, and where to back up, restore and delete your progress.
        </P>
        <P>A link to quran.com opens that site, which has its own privacy terms.</P>
      </More>

      <More title="Who it is for">
        <P>{say('Muslims who want to know the stories and what they teach, and anyone curious about what Muslims believe. You choose a view when you begin and can switch at any time. The stories and verses are the same in both; the Muslim view says Allah where the other says God, and adds a short prayer to learn.')}</P>
      </More>

      <More title="The name">
        <P>Amanah is an Arabic word for a trust: something precious placed in your care. The Quran uses it in 33:72.</P>
      </More>

      <More title="What the stories cover">
        <P>The stories run from the Creation to the signs of the Hour and the Day of Judgment. The life of the Final Messenger ﷺ is marked in its place on the map and on the story of time, and is not told in scenes.</P>
      </More>

      <More title="The two abodes">
        <P>
          {say('Paradise and the Fire, level by level, as the Quran names them: what it says leads to each, and the way back the Quran offers.')}{' '}
          <a href="#/abodes" onClick={(e) => { e.preventDefault(); go('/abodes'); }} className="text-gold-hi underline decoration-gold/50 underline-offset-4">
            Open the two abodes
          </a>
        </P>
      </More>

      <More title="What it is not">
        <P>{say(DISCLAIMER)} The meters show what you have understood in these lessons, nothing more. For rulings and personal questions, ask a scholar you trust.</P>
      </More>

      <More title="Who made this">
        <P>{MAKER || 'Details will be added here.'}</P>
      </More>

      <More title="Found a mistake?">
        {CONTACT ? (
          <P>
            Please tell us, especially about a verse, a saying or a detail of a story.{' '}
            <a href={CONTACT} className="text-gold-hi underline decoration-gold/50 underline-offset-4">
              Contact
            </a>
          </P>
        ) : IS_WEB ? (
          <P>
            Please tell us, especially about a verse, a saying or a detail of a story.{' '}
            <button
              type="button"
              className="min-h-[44px] text-gold-hi underline decoration-gold/50 underline-offset-4"
              onClick={() => go('/contact')}
            >
              Contact
            </button>
          </P>
        ) : (
          <P>Mistakes can be reported from the web site, {new URL(WEB_SITE).host}.</P>
        )}
      </More>

      <div className="mt-8 flex flex-wrap items-center gap-2">
        <button type="button" className="btn-gold" onClick={() => go('/stories')}>
          Watch the stories
        </button>
        <button type="button" className="hud-btn" onClick={() => go('/settings')}>
          Settings
        </button>
        <button type="button" className="hud-btn" onClick={async () => setNote(shareMessage(await share()))}>
          Share Amanah
        </button>
      </div>
      {note && (
        <p role="status" className="mt-2 font-body text-[1rem] italic text-ivory/70">
          {note}
        </p>
      )}
    </Shell>
  );
}
