# 7. Live zetten en testen

## Lokaal

```bash
cd voorbeeld && cp .env.example .env    # vul de twee waarden in
(cd server && npm install && npm run dev)   # :7040
(cd client && npm install && npm run dev)   # :7041, stuurt /api door naar :7040
```

Open <http://localhost:7041>. Klik op de knop: verschijnt de QR-code, dan werken
je service id, je API-key en je proxy.

## Op een telefoon

De wallet-app moet je pagina kunnen bereiken, en `localhost` kan dat niet. Twee
mogelijkheden:

- Start de site op je netwerk: `(cd client && npm run dev -- --host)` en open
  `http://<ip-van-je-laptop>:7041` op de telefoon (zelfde wifi).
- Of test op je testomgeving of productie.

Op de telefoon zelf toont de knop geen QR-code maar een knop die de wallet-app
opent. Test beide: desktop met QR, en mobiel.

## Productie

Het belangrijkste: **pagina en `/api` op hetzelfde domein.** De knop roept `/api/*`
aan op de origin van de pagina.

Met de meegeleverde [`Dockerfile`](../voorbeeld/Dockerfile) draaien site en
backend in één container:

```bash
cd voorbeeld
docker build --build-arg VITE_SERVICE_ID=EH_... -t zzpg-voorbeeld .
docker run --env-file .env -p 8080:8080 zzpg-voorbeeld
```

- `VITE_SERVICE_ID` is een build-argument: Vite zet hem tijdens het bouwen in de
  pagina. Ander id = opnieuw bouwen.
- De API-key komt pas bij het starten binnen (`--env-file`), en
  [`.dockerignore`](../voorbeeld/.dockerignore) houdt `.env` uit het image.
- `GET /healthz` geeft `{"status":"ok"}` voor je monitoring.

Heb je al een site en backend? Dan heb je de container niet nodig: voeg de route
uit stap 3 toe aan je backend, en het script uit stap 4 aan je pagina.

## Checklist voor livegang

- [ ] De API-key staat alleen op de server, niet in git en niet in de pagina (zoek in je build op een deel van de key).
- [ ] `/api/*` gaat via je proxy; de knop toont een QR-code.
- [ ] Inloggen met een echte (test)wallet werkt, op desktop en op mobiel.
- [ ] Na het inloggen land je op een pagina die de gegevens laat zien en alleen vraagt wat ontbreekt.
- [ ] Het gewone formulier werkt nog voor bezoekers zonder wallet.
- [ ] "Bekijk een voorbeeld" levert geen echte aanmelding op.
- [ ] Je privacyverklaring noemt de gegevens uit de wallet.
- [ ] Een Content-Security-Policy staat `connect.nbwallet.org` toe in `connect-src`.

Verder: [8. Veelgestelde vragen](8-faq.md)
