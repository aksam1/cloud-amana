import { go } from '../lib/router.js';
import { IS_WEB } from '../lib/pwa.js';
import { USAGE_ON } from '../lib/usage.js';
import { MAKER, PRIVACY_EFFECTIVE, WEB_SITE } from '../lib/site.js';
import { Shell } from './Pyramid.jsx';

const P = ({ children }) => <p className="mt-2 font-body text-[1.08rem] leading-snug text-ivory/85">{children}</p>;
const L = ({ children }) => <li className="font-body text-[1.08rem] leading-snug text-ivory/85">{children}</li>;
const H = ({ id, children }) => (
  <h2 id={id} className="font-display text-[1.2rem] font-semibold text-gold-hi">
    {children}
  </h2>
);

/**
 * What this site collects and where (#/privacy). Plain English, one subject at a time: the reader
 * should be able to check every sentence, and see how to undo what is kept.
 *
 * This page changes in the same commit as anything that sends data away. If a sentence here is no
 * longer true, the sentence is wrong, not the page.
 *
 * Two builds read it. The web site (IS_WEB, USAGE_ON) can send the counts and the contact form; the
 * hosted artifact sends nothing at all, and its page says only that.
 *
 * What European law asks a notice like this to say (GDPR Art. 13), and where it is: who is responsible (Who is
 * responsible), why each thing is done and on what basis (Usage counts, The contact form), who else receives it and
 * that it goes to the United States (Who else is involved), how long it is kept (each section), the rights and the
 * right to complain (Your rights), and that consent can be taken back (Usage counts). docs/processing-record.md
 * is the record behind it.
 */
export default function Privacy() {
  return (
    <Shell here="about" back="/">
      <h1 className="mt-4 font-display text-[1.9rem] font-semibold leading-tight text-gold-hi">Your privacy</h1>
      <p className="mt-2 font-body text-[1.12rem] leading-snug text-ivory/80">
        This page says everything Amanah collects, in plain words. It takes effect on {PRIVACY_EFFECTIVE}, and when it
        changes, that date changes.
      </p>

      <section className="mt-6" aria-labelledby="p1">
        <H id="p1">On this device</H>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <L>Which scenes you have watched, which map events the story has reached, and the last thing you opened.</L>
          <L>Which story lessons you have finished, and which of their questions you have answered.</L>
          <L>
            Your pyramid lessons: how far each has come (from your answers and the choice you made), when, and any you left half done.
          </L>
          <L>If you took the placement questions: your path, your answers, the day, and the level they suggested.</L>
          <L>Your private reflections, in your own words, and when you wrote each one.</L>
          <L>If you answered What are you worth?: your answers and the day. They are sent nowhere. If you choose to share your result, the app you pick gets the number, link or picture you send.</L>
          <L>Where your guide stands, whether you closed it, and which places in the app you have found.</L>
          <L>
            Your settings: the view you chose, ambient and tap sounds, whether scenes play on their own, whether the
            captions show, whether places are revealed as you go, which tips you closed, and whether you have taken How
            Amanah works{IS_WEB ? ' or been asked about installing the app' : ''}
            {USAGE_ON ? ', and whether you share usage counts and have answered about them' : ''}.
          </L>
          {USAGE_ON && (
            <L>Once the counts may be sent: the first day this browser was here, so the counts can tell a first visit from a return.</L>
          )}
          {IS_WEB && <L>The app&rsquo;s own files, so it opens quickly and with no connection.</L>}
        </ul>
        <P>
          All of it is kept in this browser&rsquo;s storage, on this device, only so the app can do what you ask of it,
          such as remember your place. None of this record is sent to us or to anyone else. In Settings you can save a
          copy of it as a backup file, bring one back, or delete everything.
        </P>
      </section>

      {USAGE_ON ? (
        <section className="mt-6" aria-labelledby="p2">
          <H id="p2">Usage counts</H>
          <P>
            Amanah can count what people use, so the app can be improved. The counts are anonymous, and you can turn
            them on or off at any time in Settings.
          </P>
          <P>
            In Europe (the European Union, the EEA, the UK and Switzerland), nothing is counted until you say yes, in How
            Amanah works or in Settings. To know whether to ask, Amanah looks at your device&rsquo;s time zone, on the
            device itself; the time zone is never sent. Elsewhere, the counts are on unless you turn them off.
          </P>
          <P>
            Why we may: in Europe, because you said yes (your consent). You can take it back at any time in Settings;
            nothing more is sent, and what was sent before is deleted on its usual day. Elsewhere, because we have a
            legitimate interest in seeing what helps and what breaks; you can object at any time by turning the counts
            off.
          </P>
          <P>What is counted:</P>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <L>Which pages were opened, and which stories, lessons and units were started and finished.</L>
            <L>Where a story was left: which moment of it.</L>
            <L>Whether a lesson question was right on the first try. The questions are about the story, never about you.</L>
            <L>The kind of device (phone, tablet or desktop), the browser language, and whether the app is running installed.</L>
            <L>The name of the site you came from, and nothing more about it.</L>
            <L>
              The day, and roughly how long ago this browser was first here: a first visit, a day, up to a week, up to a
              month, or longer.
            </L>
            <L>How long the page was open, and any error, with anything personal removed from it.</L>
          </ul>
          <P>What is never sent:</P>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <L>Your reflections, the placement answers, or your notes.</L>
            <L>Anything you type.</L>
            <L>The view you chose, Muslim or curious: that says something about a person&rsquo;s faith.</L>
            <L>Your time zone, or the first day this browser was here (only the rough word above is sent).</L>
            <L>Any identifier or cookie. There is none, so there is nothing that follows you.</L>
          </ul>
          <P>
            The counts are sent as small records, one each time the page is hidden or closed, numbered in order (first,
            second, and so on), so one visit can send a few. Nothing in a record ties it to another record, or to a
            person.
          </P>
          <P>
            The records are stored in Google Cloud Firestore, in the United States, and each one is deleted about 90
            days after it was sent.
          </P>
          <P>
            To turn the counts off: Settings, then &ldquo;Share anonymous usage counts&rdquo;. Nothing more is sent, and
            the first day this browser was here is forgotten.
          </P>
          <P>
            If your browser sends Global Privacy Control or Do Not Track, Amanah sends nothing at all, whatever the
            switch says.
          </P>
        </section>
      ) : (
        <section className="mt-6" aria-labelledby="p2">
          <H id="p2">Nothing is sent</H>
          <P>
            This copy of Amanah sends nothing anywhere: no counts, no messages, no requests to any other company. The web
            site at {new URL(WEB_SITE).host} can send anonymous usage counts, and its own privacy page describes them.
          </P>
        </section>
      )}

      {IS_WEB && (
        <section className="mt-6" aria-labelledby="p3">
          <H id="p3">The contact form</H>
          <P>
            If you write to us, we get what you wrote, the kind you chose (a mistake, a privacy request, a question, or
            something else), the page it is about, and an email address if you gave one. The site&rsquo;s host, Netlify,
            receives it, filters out spam, and notes the sender&rsquo;s internet address and browser to do so.
          </P>
          <P>
            Why we may: to answer you and to fix what you point out, which is a legitimate interest of ours and of
            yours. If you give an email address, it is because you want a reply, and it is used for that alone.
          </P>
          <P>
            The message is used for nothing but answering it, and is deleted once it has been dealt with, and within 90
            days at most.
          </P>
          <P>Please don&rsquo;t include private details. If you&rsquo;re under 13, ask a parent to write for you.</P>
        </section>
      )}

      {IS_WEB && (
        <section className="mt-6" aria-labelledby="p4">
          <H id="p4">Who else is involved</H>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <L>Netlify, in the United States, which hosts the site and receives the contact form.</L>
            {USAGE_ON && <L>Google Cloud Firestore, in the United States, which holds the usage counts.</L>}
          </ul>
          <P>
            They handle it only for Amanah, under their data-processing terms. For what comes from Europe, those terms
            include the standard contractual clauses the European Commission approved for sending data outside Europe.
          </P>
          <P>
            Their servers see the internet address each request comes from, as any server does. It is not part of the
            counts, and Amanah does not keep it.
          </P>
          <P>
            There are no adverts, no cookies, no third-party trackers, and nothing is sold or shared for advertising. No
            profiles are made, and nothing is decided automatically about you. The fonts are bundled with the app, so
            nothing is fetched from a font service. A link to quran.com opens that site, which has its own privacy terms.
          </P>
        </section>
      )}

      <section className="mt-6" aria-labelledby="p5">
        <H id="p5">Children</H>
        <P>
          Amanah is for a general audience and is not directed at children under 13.
          {USAGE_ON ? ' The counts are anonymous, so nothing personal is collected through them.' : ''}
          {IS_WEB
            ? ' If you are under 13, please ask a parent to write to us for you. If a message comes from a child under 13, we answer it once and then delete it.'
            : ''}
        </P>
      </section>

      <section className="mt-6" aria-labelledby="p6">
        <H id="p6">Your rights</H>
        <P>
          Wherever you live, you can ask to see your data, to correct it, to delete it, to have a copy of it, to limit
          what is done with it, or to object to it being used at all. The data on this device is yours to manage: in
          Settings you can save a copy of it, and the &ldquo;Delete my data&rdquo; button erases it.
          {IS_WEB ? ' For anything else, write to us and we answer within a month.' : ''}
        </P>
        {USAGE_ON && (
          <P>
            The anonymous counts hold nothing that points to a person, so they cannot be found, shown or deleted for one
            person. Turning them off stops them.
          </P>
        )}
        {IS_WEB && (
          <P>
            If you are in Europe and think your data has been handled wrongly, you can complain to the data protection
            authority where you live (in the UK, the Information Commissioner&rsquo;s Office). We would rather hear from
            you first, and put it right.
          </P>
        )}
      </section>

      {IS_WEB && (
        <section className="mt-6" aria-labelledby="p7">
          <H id="p7">Security</H>
          <P>
            What is sent goes over an encrypted connection. The counts and messages can be read by the person who makes
            Amanah, and are held for them by Google and Netlify, as above. Nobody else is given them.
          </P>
        </section>
      )}

      <section className="mt-6" aria-labelledby="p8">
        <H id="p8">Who is responsible</H>
        <P>
          {MAKER}, made by one person, who is responsible for the data on this page (the &ldquo;controller&rdquo;, in
          European law).
          {IS_WEB
            ? ' To reach them about your data, use the contact form and choose a privacy request.'
            : ` To reach them, use the contact form on the web site, ${new URL(WEB_SITE).host}.`}
        </P>
        <div className="mt-3 flex flex-wrap gap-2">
          {IS_WEB && (
            <button type="button" className="btn-gold" onClick={() => go('/contact?kind=privacy')}>
              Make a privacy request
            </button>
          )}
          <button type="button" className="hud-btn" onClick={() => go('/settings')}>
            Open Settings
          </button>
          <button type="button" className="hud-btn" onClick={() => go('/')}>
            Back home
          </button>
        </div>
      </section>

      {/* The sync batch adds its own section here: signing in and keeping progress on more than one
          device. Its progress says something about a reader's faith (GDPR Art. 9), so it needs the reader's
          explicit consent before anything is stored. Until then, there are no accounts and everything stays on
          this device. */}
    </Shell>
  );
}
