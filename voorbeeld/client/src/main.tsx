import { createRoot } from "react-dom/client";

import { type DisclosedResponse } from "./claims";
import { EXAMPLE_DISCLOSURE } from "./example";
import { loadSession, logIn } from "./session";
import { summarize } from "./summary";
import { Check, WalletButton } from "./ui";
import "./wallet.css";

/**
 * De toevoeging aan je bestaande pagina: één React-eiland in #zzpg-wallet.
 * Werkt ook in een site die zelf geen React gebruikt (WordPress, Webflow,
 * statische HTML): je laadt alleen dit script.
 */

function WalletBox() {
  const session = loadSession();
  if (session) {
    const s = summarize(session.disclosed);
    return (
      <a className="zzpg-box zzpg-box--done" href="/mijn.html">
        <Check /> Ingelogd als {s.name ?? s.company} · naar Mijn Voorbeeldbureau
      </a>
    );
  }
  return (
    <div className="zzpg-box">
      <div className="zzpg-box__head">
        <span className="zzpg-pill">Sneller</span>
        <strong>Heb je de ZZP Garantie wallet?</strong>
      </div>
      <p>Log dan in met je wallet. We weten meteen wie je bent en voor welk bedrijf je werkt.</p>
      <ul className="zzpg-perks">
        <li><Check /> Geen formulier invullen</li>
        <li><Check /> Geen KvK-uittreksel of legitimatie opsturen</li>
        <li><Check /> Je ZZP Garantie keurmerk telt meteen mee</li>
      </ul>
      <WalletButton onSuccess={(r: DisclosedResponse) => logIn(r, false)} />
      <p className="zzpg-box__small">
        Geen wallet bij de hand?{" "}
        <button type="button" className="zzpg-link" onClick={() => logIn(EXAMPLE_DISCLOSURE, true)}>
          Bekijk een voorbeeld
        </button>
      </p>
      <div className="zzpg-or"><span>of vul het formulier zelf in</span></div>
    </div>
  );
}

const el = document.getElementById("zzpg-wallet");
if (el) createRoot(el).render(<WalletBox />);

// Alleen in dit voorbeeld: het formulier verstuurt niets. In je eigen site laat je dit weg.
document.getElementById("aanmeldformulier")?.addEventListener("submit", (e) => {
  e.preventDefault();
  (e.target as HTMLFormElement).outerHTML = '<p class="thanks">Bedankt! (In dit voorbeeld wordt niets verstuurd.)</p>';
});
