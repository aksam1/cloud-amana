# Amanah: record of processing

The written record behind the privacy page (`src/components/Privacy.jsx`, `#/privacy`). It follows what
GDPR Art. 30 and UK GDPR Art. 30 ask for. Keep the two in step: when one changes, change the other in the same
commit. This file is in the repository, so it names no person and no address: the controller is reached through
the site's contact form.

Last reviewed: 24 December 2026 (privacy page effective the same day).

## Controller

| | |
|---|---|
| Name | Amanah, an independent project (one person, not a company) |
| Contact | The contact form at https://amanah-stories.netlify.app/#/contact, kind "A privacy request" |
| Data protection officer | None. Not required (no public body, no large-scale monitoring, no special-category data at scale) |
| EU / UK representative (Art. 27) | None appointed. See "Open items" |

## 1. Usage counts

| | |
|---|---|
| Purpose | See which pages, stories and lessons are used and where things break, to improve the app |
| Lawful basis | Europe (EU, EEA, UK, Switzerland, judged by the device's time zone on the device): consent, asked once in How Amanah works and kept in Settings (GDPR Art. 6(1)(a); ePrivacy Art. 5(3) for the first-seen day kept on the device). Elsewhere: legitimate interests (Art. 6(1)(f)), with an off switch in Settings |
| People | Visitors to the web site who have not turned the counts off |
| Data | One record per part of a visit: version, day, the part's number in the visit, device kind (phone/tablet/desktop), two-letter browser language, referring host name, installed or not, a first-visit/returning bucket (`new`, `day`, `week`, `month`, `older`), seconds open (to 10 s), page-view counts by route name, a whitelist of event names (scene, lesson, question right first try), scrubbed error messages, the expiry time |
| Not collected | No identifier, cookie, IP address (in the record), time zone, chosen view (Muslim/curious: it would reveal faith, Art. 9), answers, reflections or anything typed |
| Source | The visitor's browser, posted by `sendBeacon`/`fetch` to Firestore's REST address (`src/lib/usage.js`) |
| Recipients | Google LLC (Google Cloud Firestore) as processor |
| Transfers | Stored in the United States (Firestore location `nam5`). Safeguard: Google's Cloud Data Processing Addendum, which incorporates the EU standard contractual clauses and the UK addendum (must be accepted in the Google Cloud console, see "Open items") |
| Retention | Each record carries `exp` = sent + 90 days; a daily Apps Script (`tools/cleanup/Code.gs`) deletes expired records. Verified 19 November 2026 |
| Security | Firestore rules (`firestore.rules`): create only, no reads, no updates or deletes; every field checked by type, size and whitelist (`src/lib/rulesSync.test.js` keeps the app and the rules in step); HTTPS only; Content-Security-Policy names only the site and Firestore; Global Privacy Control and Do Not Track stop all sending |
| Rights | The records cannot be linked to a person (no identifier), so access and erasure for one person are not possible (Art. 11). Objection and withdrawal: the Settings switch, which stops all further records |

### Legitimate interests, outside Europe (short assessment)

- Interest: knowing what helps readers and what breaks, for a free app with no other feedback loop.
- Necessity: counts by route and event are the least that answers it; no identifier, no cross-visit linking.
- Balance: nothing a reader would not expect from a web site; no profiling, no advertising, no sale; GPC/DNT honoured;
  a one-tap off switch. The interest is not overridden.

## 2. The contact form

| | |
|---|---|
| Purpose | Answer messages and fix reported mistakes; handle privacy requests |
| Lawful basis | Legitimate interests in answering and fixing (Art. 6(1)(f)); the optional email address is given to get a reply (Art. 6(1)(a)/(b)) |
| People | Anyone who writes |
| Data | Kind (mistake, privacy request, question, other), the message (up to 2,000 characters), the page it is about, an optional email address. Netlify records the sender's IP address and browser for spam filtering |
| Recipients | Netlify, Inc. (Netlify Forms) as processor; it forwards to the controller's inbox |
| Transfers | United States. Safeguard: Netlify's Data Processing Agreement with the EU standard contractual clauses (must be accepted, see "Open items") |
| Retention | Deleted once dealt with, and within 90 days at most, from Netlify's Forms list and from the inbox. A message from a child under 13 is answered once and then deleted |
| Security | HTTPS; Netlify account access only; the form asks people not to include private details |

## 3. Data that stays on the device

Progress, settings, reflections, placement answers, the answers to "What are you worth?" and the guide's
place are kept in the browser's
`localStorage` (`amanah:v1`) and never sent (a reader may choose to share their "What are you worth?" number,
link or picture through an app of their own). This is not processing by the controller, but storing it is
"storage on the user's device" under ePrivacy Art. 5(3): it is strictly necessary for the service the reader asks
for (remembering their place), so it needs no consent. The one exception is `amanah:firstSeen`, kept only to make the
first-visit/returning bucket: in Europe it is written only after the reader says yes to the counts, and it is
deleted when the counts are turned off.

## 4. Hosts' own logs

Netlify (the site) and Google (Firestore) see the IP address and browser of each request, as any server does.
Amanah does not receive or keep these logs; each provider keeps them under its own terms.

## Assessments

- **DPIA (Art. 35):** not required today. No special-category data is processed (the chosen view is never sent), no
  profiling, no systematic monitoring, no children's data by design. Screened 1 December 2026.
- **Children:** the site is for a general audience, not directed at children under 13 (COPPA). Nothing personal is
  collected through the counts; a message known to come from a child under 13 is answered once and deleted.
- **US state laws (CCPA/CPRA and others):** below their thresholds (no revenue, no sale or sharing). The privacy page
  still gives the same rights to everyone.

## Handling a request

1. A request arrives through the contact form ("A privacy request").
2. Answer within one month (GDPR/UK GDPR; extendable by two months for complex requests, with notice). Ask only
   for what is needed to find the data, normally the email address the person wrote from.
3. Search Netlify Forms and the inbox for messages from that address; the counts hold nothing to search.
4. Do what was asked (copy, correct, delete, restrict, stop), reply, and say that they may complain to their data
   protection authority (in the UK, the ICO).
5. Note the date, the kind of request and the date answered here (no names), and delete the request itself within
   90 days like any message.

## If something goes wrong (a breach)

1. Stop it (rotate the Firebase API key, tighten the rules, take the form down).
2. Within 72 hours of knowing, if it is likely to put people at risk, tell the supervisory authority of the affected
   people (for the UK, the ICO). Tell the people themselves if the risk is high.
3. Write down what happened, what was affected and what was done, here, even if nobody had to be told.

## Coming next: signing in and syncing (batch B3)

Synced progress says something about a person's faith (GDPR Art. 9). Before anything is stored on a server:
explicit consent (Art. 9(2)(a)) asked separately from the counts, a new section here and on the privacy page, a
DPIA screen, deletion of the account on request, and the provider's DPA in place.

## Open items (the owner's own steps)

- Accept Google Cloud's Data Processing Addendum (Firebase / Google Cloud console, Privacy & Security) and Netlify's
  DPA (Netlify team settings). The privacy page's sentence about standard contractual clauses relies on both.
- Restrict the Firebase API key to the Firestore and Identity Toolkit APIs and to the site's referrer.
- Deploy the current `firestore.rules` in the Firebase console.
- Delete Netlify form submissions older than 90 days, and keep doing so.
- Art. 27 representative: a controller outside the EU/UK that regularly processes EU/UK visitors' data may need a
  representative there unless the processing is occasional and low-risk. The counts are anonymous and the form is
  occasional, but this is a judgement for a lawyer, not settled here.
