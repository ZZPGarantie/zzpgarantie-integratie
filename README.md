# ZZP Garantie op je eigen site

Laat zzp'ers inloggen met hun **ZZP Garantie wallet**. Ze delen in één keer hun
KvK-gegevens, wie bevoegd is om voor het bedrijf te tekenen, en hun ZZP Garantie
keurmerk. Jij krijgt gegevens die al bij de bron zijn gecontroleerd, en de zzp'er
hoeft geen formulier in te vullen en geen uittreksel of kopie van een paspoort op
te sturen.

Deze repo legt uit hoe je dat aan je eigen site toevoegt, en bevat een werkend
voorbeeld dat je kunt kopiëren.

![Het voorbeeld: de wallet-knop boven een bestaand aanmeldformulier](docs/img/voorbeeld-knop.png)

## In vier stappen

| | Stap | Wat je doet | Tijd |
|---|---|---|---|
| 1 | [Aanmelden](docs/2-aanmelden.md) | Je vraagt een dienst aan bij ZZP Garantie en krijgt een **service id** en een **API-key**. | 1 mail |
| 2 | [Backend](docs/3-backend.md) | Eén route `/api/*` die doorstuurt naar NB Wallet Connect, met je API-key erbij. | ~30 regels |
| 3 | [De knop](docs/4-knop.md) | De knop "Log in met je ZZP Garantie wallet" op je pagina. | ~20 regels |
| 4 | [De gegevens gebruiken](docs/5-gegevens.md) | Je leest naam, bedrijf, KvK, bevoegdheid en keurmerk uit het antwoord. | |

Lees eerst [hoe het werkt](docs/1-hoe-het-werkt.md) (vijf minuten). Daarna:

- [Richtlijnen voor een goede ervaring](docs/6-richtlijnen.md): waar de knop hoort, wat je na het inloggen laat zien, welke woorden je gebruikt.
- [Live zetten en testen](docs/7-live-zetten.md): Docker, testen op een telefoon, checklist.
- [Veelgestelde vragen](docs/8-faq.md)

## Het voorbeeld draaien

```bash
cd voorbeeld
cp .env.example .env                       # vul WALLET_CONNECT_API_KEY en VITE_SERVICE_ID in
(cd server && npm install && npm run dev)  # backend op :7040
(cd client && npm install && npm run dev)  # site op http://localhost:7041
```

Nog geen API-key? "Bekijk een voorbeeld" werkt zonder: dat logt in met fictieve
gegevens, zodat je de hele flow kunt zien. Zie [voorbeeld/README.md](voorbeeld/README.md).

## Wat er in deze repo staat

```
docs/          de uitleg, stap voor stap
voorbeeld/
  server/      de backend: één proxy-route, plus /healthz
  client/      een fictieve partnersite ("Voorbeeldbureau") met de knop erin
    index.html   je bestaande pagina, met één placeholder <div id="zzpg-wallet">
    mijn.html    waar het inloggen landt
    src/         de koppeling: knop, uitlezen van de gegevens, ingelogde pagina
  Dockerfile   site en backend in één container
```

## Hulp nodig?

Mail ZZP Garantie: `<partner-e-mailadres>`. We helpen je met de aanvraag van je
dienst, en kijken mee als je de koppeling test.
