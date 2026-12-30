# Lead CRM

Finds New York City businesses on the map, saves them as leads, finds their email, scores their
website, builds a preview site for the ones that need it, emails them a website offer (or puts them on
your call list), tracks who says yes, and walks you through building, launching and getting paid.

It works with no API keys at all, using only free services. Each extra feature stays off until you add its key.

**Safe by default:** the app starts in *dry run* mode. No real email is sent until you change a setting
on purpose.

---

## 1. Start it (first time)

You need [Python 3.11+](https://www.python.org/downloads/) and [Node.js 20+](https://nodejs.org).

Open a terminal in this `lead-crm` folder and run these, one at a time.

**Mac or Linux**

```bash
cd backend
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
cd ../frontend
npm install
npm run build
cd ../backend
.venv/bin/uvicorn app.main:app
```

**Windows (PowerShell)**

```powershell
cd backend
python -m venv .venv
.venv\Scripts\pip install -r requirements.txt
cd ..\frontend
npm install
npm run build
cd ..\backend
.venv\Scripts\uvicorn app.main:app
```

Then open **http://localhost:8000** in your browser.

To stop it, press `Ctrl+C` in the terminal. To start it again later, you only need the last two lines
(`cd backend`, then the `uvicorn` line).

## 2. Free services, and the keys to add

The whole system runs for free. Each service below is optional: the app works without it and
just does less. Add them in this order, testing each step before the next.

1. Copy the file `.env.example` and name the copy `.env`.
2. Paste each key after its `=` sign.
3. Stop and restart the app.

The **Automation** page shows a tick next to each service that is connected.

| Step | Service | Cost | Key in `.env` | What it adds |
|---|---|---|---|---|
| Map search | OpenStreetMap | Free, no account | none | Finds businesses. Used automatically when there is no Google key. |
| Find and check emails | Hunter.io free plan | Free: 50 credits a month, shared by finding and checking | `HUNTER_API_KEY` | Finds emails a website doesn't show, and marks good ones as verified. |
| Score sites, sort replies | Google Gemini free tier | Free, with daily limits | `GEMINI_API_KEY` | AI scoring and reply sorting. Without it, a basic checklist and keyword rules are used. |
| Send emails | Your own mailbox (for example a separate Gmail) | Free | `SMTP_USER`, `SMTP_PASSWORD` | Real sending, once you set `OUTREACH_PROVIDER=smtp`. |

Paid upgrades, only if you want them later: Google Places (more businesses than OpenStreetMap; Google
gives a monthly free allowance but needs a billing card), NeverBounce (better email checks), Claude
(`ANTHROPIC_API_KEY`) and Instantly (sending from many warmed-up inboxes, see `docs/instantly-setup.md`).

Never share the `.env` file. It is already excluded from git.

### Getting each free key

- **Hunter.io:** sign up at hunter.io, open **API** in your account, and copy the key.
- **Gemini:** sign in at aistudio.google.com with a Google account and choose **Get API key**. On the
  free tier Google may use what is sent to improve its products. Here that is the text of business
  websites and the replies businesses send you.
- **Your own mailbox:** use a separate Gmail account just for this, not your personal one. Turn on
  2-Step Verification in that Google account, then create an **app password** and use it as
  `SMTP_PASSWORD`. Keep the daily email limit at 20 to 30, because a mailbox that sends many cold
  emails can be flagged as spam or suspended.

---

## 3. Test each step, in order

### Step 1: the CRM (no keys needed)

1. Open the **Leads** page and click **Add 10 sample leads**.
2. Type in the search box, and try the category and status filters.
3. Click a lead, change its notes, and click **Save changes**.

### Step 2: map search (free, no key)

1. On **Settings**, list your categories and boroughs, then **Save settings**.
2. On **Automation**, click **Run now** next to "Search the map".
3. Check **Recent runs** for how many leads were added, then look at the Leads page.
4. Click **Run now** again. It adds only businesses you don't have yet.

OpenStreetMap is made by volunteers, so it lists fewer small businesses than Google Maps. Keep the
searches small: it is a free shared server.

### Step 3: find emails

1. On **Automation**, click **Run now** next to "Find emails".
2. It checks any email the map listed, reads each lead's own website, then asks Hunter (with its key).
3. Good addresses get a green ✓ only when Hunter or NeverBounce confirms them. Without either, a free
   check still throws out addresses whose domain can't receive email, but nothing is marked verified.

Only **verified** emails are ever sent to. You can also verify one by hand on a lead's page.

### Step 4: score websites and build previews

1. On **Automation**, click **Run now** next to "Score websites and build previews".
2. Each lead gets a score from 0 to 10 and a one-line reason. No website counts as 0.
3. A score under 6 gets a preview page. With an email, the lead becomes **Preview Built**.
   With no email but a phone number, it goes on your **Call list** as **To Call**.
4. Open a lead and click **Open preview** to see the page.

### Step 5: the call list (for businesses with no email)

1. Open **Call list**. Each business has a **Call** button and its preview.
2. Phone them yourself, tell them you made a free preview, and offer to send the link.
3. Press **Interested**, **No answer**, **Not interested** or **Never contact**. Each is noted on the lead.

The app never dials, texts or leaves voicemails. Calling businesses yourself is fine, but automated
calls and texts can break the TCPA law.

### Step 6: email outreach (practice mode first)

1. On **Settings**, fill in your name, business name and **postal address**. Sending is blocked without them.
2. Read the two email templates and change the wording if you like. Keep `{{unsubscribe_url}}` and
   `{{business_address}}` in both.
3. On **Automation**, click **Run now** next to "Send emails".
4. Open a contacted lead. Under **Outreach** you can read exactly what would have been sent.

That is practice mode (`OUTREACH_PROVIDER=dry_run`). To send for real from your own mailbox, the app
must be online first (see "Putting it online"), then set `OUTREACH_PROVIDER=smtp`. Send one test to your
own address first.

### Step 7: replies

1. Open a lead, paste a reply into **Paste a reply you received**, and click **Sort this reply**.
2. The reply is sorted into Yes, No, Question, Unsubscribe or Other, and the lead's status updates.
3. With your own mailbox connected, "Read replies" on the Automation page reads your inbox for you. It
   only looks at mail from businesses you have emailed, and never marks anything as read.

### Step 8: after a yes

A lead that says yes (by email or on the phone) gets a **They said yes: next steps** box on its page:

1. **Agree the price:** save it and press **Price agreed, start building**.
2. **Finish their site:** press **Download site files**. You get their page as one `index.html` file,
   without the "free preview" notice. Make the changes they asked for and check their details with them.
3. **Put it online:** drag the zip onto Netlify Drop (app.netlify.com/drop, free), and paste the address
   it gives you. Press **Site is online**.
4. **Get paid:** record the amount and press **Mark as paid**. The Leads page shows your clients and the
   total paid.

---

## The rules the app enforces

- **Practice mode by default.** Nothing is sent until `OUTREACH_PROVIDER` is set to `smtp` or `instantly` in `.env`.
- **Only verified emails** are sent to.
- **Daily limit** on first emails (30 by default). Keep it at 30 to 50 per inbox.
- **One follow-up**, 4 days later, then no more.
- **Every email** must contain your postal address and an unsubscribe link (CAN-SPAM law).
- **Unsubscribed is permanent.** It cannot be undone or deleted, and that address is never emailed again.
- **Email only.** There are no automated texts or calls. The call list is for you to phone people yourself.
- **Never contact is permanent** too: it works like Unsubscribed.

## Where things are

| Path | What it is |
|---|---|
| `backend/app/` | The Python backend. `services/` has one file per phase. |
| `backend/tests/` | Automated tests. Run them with `.venv/bin/python -m pytest` from `backend`. |
| `frontend/src/` | The React dashboard. `styles.css` is plain CSS. |
| `data/leads.db` | Your leads (created on first run). Back this file up. |
| `.env` | Your keys. Never share it. |

## Changing the dashboard

For live reloading while you edit the frontend, run the backend as above, then in a second terminal:

```bash
cd frontend
npm run dev
```

Open http://localhost:5173. When you are happy, run `npm run build` so port 8000 shows the new version.

## Putting it online

Real sending needs a public address, because the preview and unsubscribe links in your emails must open
for other people, and they must keep working for weeks.

- **Free:** an Oracle Cloud "Always Free" virtual machine keeps running and keeps your `data/leads.db`
  file. Sign-up asks for a card to check who you are, but the Always Free machines are not charged.
- **Not suitable:** free plans that go to sleep or wipe files on restart (for example Render's free
  plan), because you would lose your leads.

Then, in `.env` on the server, set `PUBLIC_BASE_URL` to that address and set `ADMIN_PASSWORD`. The
dashboard then asks for the password (any username). Preview and unsubscribe pages stay public.

## What has and has not been tested

- Tested automatically (60 tests): every step, using made-up responses in place of the outside services.
- Tried by hand in practice mode: sample leads, finding emails, scoring, the call list, a practice
  email, sorting a yes, and downloading the finished site.
- **Not yet tested against the real services:** OpenStreetMap, Hunter, Gemini, Google Places, Claude,
  Gmail sending and inbox reading, and Instantly, because that needs your computer's internet and your
  keys. Try each with one or two leads first, and send the first real email to your own address.
