import { useEffect, useState } from "react";
import { api } from "../api.js";

// The steps after a business says yes: build their site, put it online, get paid.
const STEPS = [
  { status: "Yes", label: "1. Agree the price" },
  { status: "Building", label: "2. Finish their site" },
  { status: "Site Live", label: "3. Put it online" },
  { status: "Paid", label: "4. Get paid" },
];

export default function ClientCard({ lead, run, busy }) {
  const [price, setPrice] = useState(lead.price_agreed ?? "");
  const [liveUrl, setLiveUrl] = useState(lead.live_url || "");
  const [paid, setPaid] = useState(lead.amount_paid || "");

  useEffect(() => {
    setPrice(lead.price_agreed ?? "");
    setLiveUrl(lead.live_url || "");
    setPaid(lead.amount_paid || "");
  }, [lead]);

  const at = STEPS.findIndex((s) => s.status === lead.status);
  const save = (changes, message) => run("client", () => api.updateLead(lead.id, changes), () => message);
  const number = (value) => (value === "" || value == null ? null : Math.max(0, parseInt(value, 10) || 0));

  return (
    <section className="card client">
      <h2>They said yes: next steps</h2>
      <ol className="client-steps">
        {STEPS.map((step, i) => (
          <li key={step.status} className={i < at ? "done" : i === at ? "now" : ""}>{step.label}</li>
        ))}
      </ol>

      {lead.status === "Yes" && (
        <>
          <p className="muted">Reply to them or call them, agree the price and what they want changed, then start the site.</p>
          <label>Price agreed ($)<input type="number" min="0" value={price} onChange={(e) => setPrice(e.target.value)} /></label>
          <button className="primary" disabled={!!busy} onClick={() => save({ status: "Building", price_agreed: number(price) }, "Moved to Building.")}>
            Price agreed, start building
          </button>
        </>
      )}

      {lead.status === "Building" && (
        <>
          <p className="muted">
            Download their site, make the changes they asked for (it is one plain HTML file), and check their name,
            phone, address and hours with them.
          </p>
          <p><a className="button" href={api.siteFilesUrl(lead.id)}>Download site files</a></p>
          <p className="muted">
            To put it online for free, drag the downloaded zip onto Netlify Drop (app.netlify.com/drop), then paste the address it gives you here.
          </p>
          <label>Live website address<input value={liveUrl} onChange={(e) => setLiveUrl(e.target.value)} placeholder="https://" /></label>
          <button className="primary" disabled={!!busy || !liveUrl.trim().startsWith("http")} onClick={() => save({ status: "Site Live", live_url: liveUrl.trim() }, "Marked as live.")}>
            Site is online
          </button>
        </>
      )}

      {(lead.status === "Site Live" || lead.status === "Paid") && (
        <>
          {lead.live_url && <p>Live at <a href={lead.live_url} target="_blank" rel="noreferrer">{lead.live_url}</a></p>}
          <p className="muted">
            Agreed: {lead.price_agreed != null ? `$${lead.price_agreed}` : "no price saved"}.
            {lead.status === "Paid" ? ` Paid: $${lead.amount_paid}.` : " Ask them to pay, then record it here."}
          </p>
          <label>Amount paid ($)<input type="number" min="0" value={paid} onChange={(e) => setPaid(e.target.value)} /></label>
          <div className="row wrap">
            <button className="primary" disabled={!!busy || !number(paid)} onClick={() => save({ status: "Paid", amount_paid: number(paid) }, "Payment saved.")}>
              {lead.status === "Paid" ? "Update payment" : "Mark as paid"}
            </button>
            <a className="button" href={api.siteFilesUrl(lead.id)}>Download site files</a>
          </div>
        </>
      )}
    </section>
  );
}
