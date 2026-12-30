import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, formatDate, telLink } from "../api.js";

// Businesses with a preview but no email address. You phone them yourself:
// the app never calls or texts anyone.
export default function CallListPage() {
  const [leads, setLeads] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(0);

  const load = useCallback(async () => {
    try {
      setLeads((await api.leads({ status: "To Call", page_size: 200 })).items);
    } catch (e) {
      setError(e.message);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function record(lead, result) {
    if (result === "never_contact" && !window.confirm(`${lead.name} asked not to be contacted? This is permanent.`)) return;
    setBusy(lead.id);
    setError("");
    try {
      await api.callResult(lead.id, result);
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(0);
    }
  }

  if (!leads) return error ? <p className="error">{error}</p> : <p className="muted">Loading…</p>;

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Call list</h1>
          <p className="muted">
            These businesses have a preview ready but no email address. Call them yourself, tell them you made them a
            free preview, and offer to send the link.
          </p>
        </div>
      </div>
      {error && <p className="error">{error}</p>}
      <p className="banner">
        Call during business hours, say who you are, and if anyone asks not to be called again, press <strong>Never contact</strong>.
        The app never dials, texts or leaves voicemails for you.
      </p>
      {leads.length === 0 && <p className="empty">Nobody to call right now. Businesses with no email address land here after "Score websites and build previews" runs.</p>}
      <div className="stack">
        {leads.map((lead) => (
          <section className="card call-row" key={lead.id}>
            <div>
              <h2><Link to={`/leads/${lead.id}`}>{lead.name}</Link></h2>
              <p className="muted">
                {[lead.category, lead.borough].filter(Boolean).join(" · ")}
                {lead.called_at && ` · Last called ${formatDate(lead.called_at, true)}`}
              </p>
              <p className="muted">{lead.site_score_reason}</p>
            </div>
            <div className="row wrap">
              <a className="button primary" href={telLink(lead.phone)}>Call {lead.phone}</a>
              <a className="button" href={`/preview/${lead.id}`} target="_blank" rel="noreferrer">Preview</a>
              <button disabled={busy === lead.id} onClick={() => record(lead, "interested")}>Interested</button>
              <button disabled={busy === lead.id} onClick={() => record(lead, "no_answer")}>No answer</button>
              <button disabled={busy === lead.id} onClick={() => record(lead, "not_interested")}>Not interested</button>
              <button className="danger ghost" disabled={busy === lead.id} onClick={() => record(lead, "never_contact")}>Never contact</button>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
