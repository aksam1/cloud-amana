"""Free services (OpenStreetMap, Hunter checks, mail-server check, Gemini, own mailbox),
the call list for businesses with no email, and the steps after a yes."""
import io
import zipfile

from app import ai, pipeline
from app.services import email_finder, osm, outreach

OSM_ELEMENTS = {
    "elements": [
        {"type": "node", "id": 101, "tags": {
            "name": "Bay Ridge Barbers", "shop": "hairdresser", "phone": "+1 718 555 0141",
            "addr:housenumber": "7001", "addr:street": "5th Avenue", "addr:city": "Brooklyn", "addr:postcode": "11209",
            "opening_hours": "Mo-Fr 09:00-19:00; Sa 10:00-17:00",
        }},
        {"type": "way", "id": 202, "center": {}, "tags": {
            "name": "Fifth Ave Cuts", "shop": "hairdresser", "website": "https://fifthcuts.test",
            "email": "Hello@FifthCuts.test",
        }},
        {"type": "node", "id": 303, "tags": {"shop": "hairdresser"}},  # no name: skipped
    ]
}


def test_free_map_search_adds_openstreetmap_leads_without_a_key(api, web):
    web.add(osm.OVERPASS_URL, json=OSM_ELEMENTS)
    api.put("/api/settings", json={"categories": ["barber shop"], "boroughs": ["Brooklyn"]})
    run = pipeline.run_job("search")
    assert run["ok"] and "OpenStreetMap (free), 1 searches: 2 new leads" in run["summary"]
    query = web.requests[-1].content.decode()
    assert "Q18419" in query and "hairdresser" in query  # Brooklyn by its id, and the right kind of shop

    leads = {lead["name"]: lead for lead in api.get("/api/leads").json()["items"]}
    barbers = leads["Bay Ridge Barbers"]
    assert barbers["source"] == "openstreetmap" and barbers["address"] == "7001 5th Avenue, Brooklyn, NY 11209"
    assert barbers["hours"] == ["Mo-Fr: 09:00-19:00", "Sa: 10:00-17:00"]
    assert leads["Fifth Ave Cuts"]["email"] == "hello@fifthcuts.test"

    # Running again adds no duplicates.
    assert "0 new leads" in pipeline.run_job("search")["summary"]


def test_openstreetmap_query_for_an_unknown_category_searches_by_name():
    query = osm.build_query("violin repair", "Queens")
    assert '"name"~"violin repair",i' in query and "Q18424" in query


def test_hunter_free_checks_verify_when_there_is_no_neverbounce(web, monkeypatch):
    monkeypatch.setenv("HUNTER_API_KEY", "h")
    web.add("https://api.hunter.io/v2/email-verifier", json={"data": {"status": "valid", "result": "deliverable"}})
    assert email_finder.verify_email("info@joes.test") == "valid"


def test_free_mail_server_check_throws_out_dead_domains_but_never_verifies(web):
    web.add("https://cloudflare-dns.com/dns-query", json={"Status": 3})
    assert email_finder.verify_email("info@gone.test") == "invalid"
    web.add("https://cloudflare-dns.com/dns-query", json={"Status": 0, "Answer": [{"type": 15, "data": "10 mx.joes.test."}]})
    assert email_finder.verify_email("info@joes.test") == "unchecked"


def test_an_address_from_the_map_is_checked_and_a_dead_one_is_dropped(api, db, web):
    web.add("https://cloudflare-dns.com/dns-query", json={"Status": 3})
    lead = api.post("/api/leads", json={"name": "Old Shop", "email": "old@gone.test", "phone": "718-555-0100"}).json()
    pipeline.run_job("emails")
    lead = api.get(f"/api/leads/{lead['id']}").json()
    assert lead["email"] == "" and lead["status"] == "No Email"


def test_a_verified_address_is_kept_and_the_lead_is_ready_to_email(api, web):
    lead = api.post("/api/leads", json={"name": "Trial Cafe", "email": "owner@cafe.test", "email_verified": True}).json()
    pipeline.run_job("emails")
    assert "1 ready to email" in pipeline.run_job("score")["summary"]
    lead = api.get(f"/api/leads/{lead['id']}").json()
    assert (lead["email"], lead["email_verified"], lead["status"]) == ("owner@cafe.test", True, "Preview Built")


def test_gemini_free_tier_is_used_when_there_is_no_claude_key(web, monkeypatch):
    monkeypatch.setenv("GEMINI_API_KEY", "g")
    web.add("https://generativelanguage.googleapis.com/", json={
        "candidates": [{"content": {"parts": [{"text": '{"score": 4, "reason": "Dated."}'}]}}]
    })
    schema = {"type": "object", "properties": {"score": {"type": "integer", "enum": list(range(11))}, "reason": {"type": "string"}},
              "required": ["score", "reason"], "additionalProperties": False}
    assert ai.provider() == "gemini"
    assert ai.ask_json("system", "user", schema) == {"score": 4, "reason": "Dated."}
    sent = web.requests[-1]
    assert sent.headers["x-goog-api-key"] == "g" and b"additionalProperties" not in sent.content

    # An answer outside what we asked for is ignored, so the built-in rule takes over.
    web.add("https://generativelanguage.googleapis.com/", json={
        "candidates": [{"content": {"parts": [{"text": '{"score": 42, "reason": "?"}'}]}}]
    })
    assert ai.ask_json("system", "user", schema) is None


def test_no_website_and_no_email_goes_on_the_call_list(api, web):
    lead = api.post("/api/leads", json={"name": "Corner Deli", "category": "deli", "phone": "(718) 555-0199"}).json()
    pipeline.run_job("emails")
    summary = pipeline.run_job("score")["summary"]
    assert "1 added to your call list" in summary
    lead = api.get(f"/api/leads/{lead['id']}").json()
    assert lead["status"] == "To Call" and lead["preview_url"]
    assert api.get("/api/stats").json()["to_call"] == 1

    # You phone them: no answer keeps them on the list, interested makes them a Yes.
    after = api.post(f"/api/leads/{lead['id']}/call-result", json={"result": "no_answer"}).json()
    assert after["status"] == "To Call" and "No answer" in after["notes"] and after["called_at"]
    after = api.post(f"/api/leads/{lead['id']}/call-result", json={"result": "interested", "note": "Wants it by Friday"}).json()
    assert after["status"] == "Yes" and "Wants it by Friday" in after["notes"]
    assert api.get("/api/stats").json()["new_yes"][0]["name"] == "Corner Deli"


def test_never_contact_from_a_call_is_permanent(api):
    lead = api.post("/api/leads", json={"name": "Grumpy Co", "phone": "1", "status": "To Call"}).json()
    assert api.post(f"/api/leads/{lead['id']}/call-result", json={"result": "never_contact"}).json()["status"] == "Unsubscribed"
    assert api.post(f"/api/leads/{lead['id']}/call-result", json={"result": "interested"}).status_code == 409
    assert api.patch(f"/api/leads/{lead['id']}", json={"status": "Yes"}).status_code == 409


def test_after_yes_build_hand_over_and_get_paid(api):
    lead = api.post("/api/leads", json={"name": "Sunrise Bagels", "category": "bakery", "phone": "(718) 555-0105", "status": "Yes"}).json()
    api.post(f"/api/leads/{lead['id']}/build-preview")
    api.patch(f"/api/leads/{lead['id']}", json={"status": "Yes"})

    files = api.get(f"/api/leads/{lead['id']}/site-files")
    assert files.status_code == 200 and "sunrise-bagels-site.zip" in files.headers["content-disposition"]
    page = zipfile.ZipFile(io.BytesIO(files.content)).read("index.html").decode()
    assert "Sunrise Bagels" in page and "free preview" not in page and "noindex" not in page

    lead = api.patch(f"/api/leads/{lead['id']}", json={"status": "Building", "price_agreed": 500}).json()
    lead = api.patch(f"/api/leads/{lead['id']}", json={"status": "Site Live", "live_url": "https://sunrise.netlify.app"}).json()
    lead = api.patch(f"/api/leads/{lead['id']}", json={"status": "Paid", "amount_paid": 500}).json()
    assert (lead["status"], lead["live_url"], lead["amount_paid"]) == ("Paid", "https://sunrise.netlify.app", 500)
    stats = api.get("/api/stats").json()
    assert stats["clients"] == 1 and stats["paid_total"] == 500


def test_a_later_reply_does_not_move_a_paying_client_backwards(api, db):
    from app.services import replies

    lead = api.post("/api/leads", json={"name": "Client", "email": "c@client.test", "status": "Building"}).json()
    from app.models import Lead

    row = db.get(Lead, lead["id"])
    replies.record_reply(db, row, "Quick question, can you change the colours?")
    assert row.status == "Building"


def test_own_mailbox_sending_needs_its_login_and_a_public_address(monkeypatch):
    settings = {"business_address": "1 Main St", "sender_name": "A",
                "email_body": "{{unsubscribe_url}} {{business_address}}", "followup_body": "{{unsubscribe_url}} {{business_address}}"}
    monkeypatch.setenv("OUTREACH_PROVIDER", "smtp")
    problems = " ".join(outreach.setup_problems(settings))
    assert "SMTP_USER" in problems and "PUBLIC_BASE_URL" in problems
    monkeypatch.setenv("SMTP_USER", "me@gmail.test")
    monkeypatch.setenv("SMTP_PASSWORD", "app-password")
    monkeypatch.setenv("PUBLIC_BASE_URL", "https://leads.example.org")
    assert outreach.setup_problems(settings) == []


def test_new_columns_are_added_to_an_older_database(tmp_path):
    import sqlite3

    from app import db as database

    path = tmp_path / "old.db"
    with sqlite3.connect(path) as con:
        con.execute("CREATE TABLE leads (id INTEGER PRIMARY KEY, name VARCHAR(300))")
        con.execute("INSERT INTO leads (id, name) VALUES (1, 'Kept')")
    database.configure(f"sqlite:///{path}")
    with sqlite3.connect(path) as con:
        columns = {row[1] for row in con.execute("PRAGMA table_info(leads)")}
        assert {"live_url", "amount_paid", "status", "unsubscribe_token"} <= columns
        assert con.execute("SELECT name, amount_paid FROM leads").fetchone() == ("Kept", 0)
