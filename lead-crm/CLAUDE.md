# Lead CRM: project brief

This is its own project. It is unrelated to the Amanah story app in the parent folder, and the content
rules in the parent `CLAUDE.md` do not apply here.

## Goal

Every day, find small businesses in New York City on Google Maps, save them as leads, find their email,
score their website, build a preview website for those with a weak site or none, email them a $500
website offer with the preview link, and track replies.

## Stack

React + Vite frontend (plain CSS), Python FastAPI backend, SQLite to start (set `DATABASE_URL` to switch
to Postgres), APScheduler for the daily job. API keys live in `.env`, never in code.

## Lead fields

id, google_place_id (unique), name, category, address, borough, phone, website, rating, email,
email_verified, site_score, preview_url, status, notes, date_added, last_contacted, followup_sent.

Statuses: New, No Email, Good Site, Preview Built, To Call, Contacted, Replied, Yes, Building, Site Live,
Paid, No, Unsubscribed. ("Good Site": scored well enough to skip. "To Call": has a preview but no email,
so the owner phones them. Building, Site Live and Paid are the steps after a yes.)

Extra fields: called_at, live_url, price_agreed, amount_paid. google_place_id holds "osm:node/123" for
OpenStreetMap leads. New columns are added to an existing leads.db at startup (db._add_missing_columns).

## Free first

The owner wants only free, reputable services. Defaults: OpenStreetMap (Overpass) for search, Hunter's
free plan for finding and verifying emails, a free MX check over Cloudflare DNS, Gemini's free tier for
AI, and the owner's own mailbox (SMTP to send, IMAP to read replies). Google Places, NeverBounce, Claude
and Instantly stay as optional paid upgrades.

## Phases (all built)

1. CRM dashboard: lead table, filters, search, detail page, status changes, stats bar.
2. Daily map search by category and borough from Settings: OpenStreetMap (services/osm.py, free) or
   Google Places (services/places.py) when its key is set. No duplicates (google_place_id).
3. Email finding: check the map's own email, scrape homepage and contact page, then Hunter.io. Verify with
   NeverBounce, else Hunter's verifier; the free MX check only rules addresses out, never verifies.
4. Website scoring with Claude or Gemini (0 to 10 plus a reason). Under 6 or no site: preview at
   `/preview/{id}`. No email but a phone: status To Call (the Call list page).
5. Outreach through the owner's mailbox (`smtp`) or Instantly, with a daily cap, one follow-up after
   4 days, CAN-SPAM footer and a List-Unsubscribe header. `OUTREACH_PROVIDER=dry_run` (the default)
   sends nothing and records each email instead.
6. Replies: read from the inbox over IMAP (read-only), pulled from Instantly, or pasted by hand, sorted
   by the AI into Yes, No, Question, Unsubscribe or Other. Unsubscribed is permanent.
7. After a yes: price agreed, Building (download the finished page as a zip from
   `/api/leads/{id}/site-files`), Site Live (live_url), Paid (amount_paid). Phone results are recorded
   with `/api/leads/{id}/call-result`.

## Rules

- Explain what you are doing in plain language. The owner mostly knows HTML and CSS.
- After each change, say exactly how to run and test it.
- Ask before installing anything big or spending money on an API.
- Email only. Never add automated cold texts or calls. The call list is for the owner to phone people.
- Never weaken the sending rules: verified emails only, the daily cap, one follow-up, the unsubscribe
  link and postal address in every email, and Unsubscribed can never be undone.
- Use an official Anthropic API key from console.anthropic.com. Do not point the app at a reseller.

## Commands

```
cd backend && .venv/bin/uvicorn app.main:app --reload   # the app, on http://localhost:8000
cd backend && .venv/bin/python -m pytest                # tests (no internet or keys needed)
cd frontend && npm run dev                              # dashboard with live reload, port 5173
cd frontend && npm run build                            # rebuild what port 8000 serves
```

## Map

- `backend/app/main.py`: starts the app, password gate, public preview and unsubscribe pages.
- `backend/app/api.py`: every `/api` route the dashboard uses.
- `backend/app/pipeline.py`: the five jobs and the daily run.
- `backend/app/services/`: one file per phase (places, email_finder, scoring, preview, outreach, replies).
- `backend/app/ai.py`: the only place that calls an AI (Claude, else Gemini). Returns None on any
  failure, and callers fall back to a checklist (scoring) or keyword rules (replies).
- `backend/app/http.py`: all outgoing web requests. Tests replace `http.transport` with fake responses.
- `frontend/src/pages/`: Leads, Lead (with ClientCard for after a yes), CallList, Automation, Settings.

## Known gaps

- The Instantly calls (`outreach.py`, `replies.py`) were written without access to Instantly's docs and
  have not run against a real account. Verify field names against the live API first.
- Nothing has run against the real OpenStreetMap, Hunter, Gemini, Google Places, NeverBounce, Claude or
  Gmail servers yet. GEMINI_MODEL defaults to the alias gemini-flash-latest; set a current model id if
  Google retires that alias.
- The upgrade step only adds new columns. Renamed or removed columns still need a fresh `data/leads.db`.
