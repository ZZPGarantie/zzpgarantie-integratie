import { useState, type FormEvent } from "react";
import { createRoot } from "react-dom/client";

import { loadSession, saveSession, type Session } from "./session";
import { summarize } from "./summary";
import { Check } from "./ui";
import "./wallet.css";

/**
 * Waar het inloggen met de wallet landt. Drie blokken:
 *  1. Jouw gegevens: uit de wallet, al gecontroleerd bij de bron.
 *  2. Aanmelden: vraag alleen wat de wallet niet weet.
 *  3. Status: wat er nu gebeurt.
 */

const time = (iso: string) => new Date(iso).toLocaleString("nl-NL", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });

function Mijn() {
  const [session, setSession] = useState<Session | null>(loadSession());
  if (!session) {
    window.location.replace("/#aanmelden");
    return null;
  }
  const s = summarize(session.disclosed);
  const first = s.name?.split(" ")[0] ?? s.company;

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const next: Session = {
      ...session,
      aanmelding: { telefoon: String(f.get("telefoon")), beschikbaar: String(f.get("beschikbaar")), verstuurd: new Date().toISOString() },
    };
    saveSession(next);
    setSession(next);
  };

  return (
    <>
      <section className="mijn-hero">
        <h1>Welkom, {first}!</h1>
        <span className="zzpg-pill zzpg-pill--ok"><Check /> Ingelogd met je ZZP Garantie wallet</span>
        {session.example && <span className="zzpg-pill">Voorbeeld</span>}
      </section>

      <div className="mijn-grid">
        <section className="card">
          <h2>Jouw gegevens</h2>
          <p className="lead"><Check /> Uit je wallet, al gecontroleerd bij de bron</p>
          <dl className="facts">
            {s.facts.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          <p className="hint">Je hoeft geen KvK-uittreksel of kopie van je legitimatie op te sturen.</p>
        </section>

        {session.aanmelding ? (
          <section className="card">
            <h2>Status van je aanmelding</h2>
            <ol className="status">
              <li className="done"><Check /> Aanmelding verstuurd <small>{time(session.aanmelding.verstuurd)}</small></li>
              <li className="done"><Check /> Gegevens gecontroleerd <small>direct, via je wallet</small></li>
              <li><i /> Intakegesprek inplannen <small>we bellen je op {session.aanmelding.telefoon}</small></li>
              <li><i /> Eerste opdrachtvoorstel</li>
            </ol>
          </section>
        ) : (
          <section className="card">
            <h2>Aanmelden</h2>
            <p className="lead">Nog twee dingen die je wallet niet weet:</p>
            <form className="form" onSubmit={submit}>
              <label>Telefoon<input name="telefoon" type="tel" required /></label>
              <label>Beschikbaar vanaf<input name="beschikbaar" type="date" required /></label>
              <button className="btn" type="submit">Aanmelding versturen</button>
            </form>
          </section>
        )}
      </div>
    </>
  );
}

function User() {
  const session = loadSession();
  if (!session) return null;
  const s = summarize(session.disclosed);
  return (
    <div className="mijn-user">
      <span><strong>{s.name ?? s.company}</strong><small>{s.company}</small></span>
      <button type="button" className="zzpg-link" onClick={() => { saveSession(null); window.location.assign("/"); }}>Uitloggen</button>
    </div>
  );
}

createRoot(document.getElementById("mijn-root")!).render(<Mijn />);
createRoot(document.getElementById("mijn-user")!).render(<User />);
