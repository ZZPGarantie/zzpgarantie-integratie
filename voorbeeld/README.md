# Voorbeeld: Voorbeeldbureau met de ZZP Garantie wallet

Een fictieve partnersite met de koppeling erin. Kopieer wat je nodig hebt.

| Bestand | Wat het doet | Overnemen? |
|---|---|---|
| `server/index.js` | proxy `/api/*` → NB Wallet Connect, met API-key; `/healthz` | ja, of het equivalent in je eigen backend |
| `client/src/ui.tsx` | de knop | ja |
| `client/src/claims.ts` | hulpfuncties om velden uit het antwoord te lezen | ja |
| `client/src/summary.ts` | naam, bedrijf, KvK, adres, keurmerk uit het antwoord | ja, aanpassen aan wat jij nodig hebt |
| `client/src/example.ts` | fictieve gegevens voor "Bekijk een voorbeeld" | ja |
| `client/src/main.tsx` | het blok met de knop in je bestaande pagina | als voorbeeld |
| `client/src/mijn.tsx` | de pagina na het inloggen: gegevens, aanvullen, status | als voorbeeld |
| `client/src/session.ts` | bewaart het inloggen in sessionStorage | nee: in je eigen site maak je een sessie op je server |
| `client/src/wallet.css` | stijl van het blok, de knop en de ingelogde pagina | naar je eigen huisstijl |
| `client/index.html`, `site.css` | "je bestaande site" | nee |

## Draaien

```bash
cp .env.example .env                       # WALLET_CONNECT_API_KEY en VITE_SERVICE_ID
(cd server && npm install && npm run dev)  # :7040
(cd client && npm install && npm run dev)  # http://localhost:7041
```

Zonder API-key start de server niet. Wil je alleen rondkijken, zet dan een
willekeurige waarde in `WALLET_CONNECT_API_KEY` en gebruik "Bekijk een voorbeeld";
de echte knop werkt pas met de key van ZZP Garantie.

In Docker: zie [docs/7-live-zetten.md](../docs/7-live-zetten.md#productie).

Het formulier op de homepage verstuurt in dit voorbeeld niets, en de aanmelding
op de ingelogde pagina blijft in de browser.
