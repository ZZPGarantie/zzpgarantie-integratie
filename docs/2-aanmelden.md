# 2. Aanmelden

Om de knop te gebruiken heb je een **dienst** nodig bij NB Wallet Connect. ZZP
Garantie maakt die voor je aan.

## Wat je aanlevert

Mail `<partner-e-mailadres>` met:

| | Voorbeeld |
|---|---|
| Naam van je organisatie en KvK-nummer | Voorbeeldbureau B.V., 12345678 |
| De URL van je site | https://www.voorbeeldbureau.nl |
| **Waarvoor** je de gegevens vraagt, in één zin. De zzp'er ziet die zin in de wallet. | "Aanmelding als zzp'er bij Voorbeeldbureau" |
| Welke attestaties je nodig hebt | alle vier, of alleen KvK en keurmerk |
| Bewaar je de gegevens, en deel je ze met anderen? | we bewaren naam, bedrijf en KvK-nummer zolang je bij ons staat ingeschreven; we delen niets |

Vraag alleen wat je echt gebruikt. Hoe minder je vraagt, hoe sneller de
zzp'er bevestigt. Twijfel je, dan denken we mee.

## Wat je terugkrijgt

| | Waar het hoort |
|---|---|
| **Service id**, bijvoorbeeld `EH_1A2B3C4D5E6F7A8B` | in de pagina (`VITE_SERVICE_ID`). Niet geheim. |
| **API-key** | alleen op je server (`WALLET_CONNECT_API_KEY`). Geheim: nooit in de browser, nooit in git. |

Zet ze in `voorbeeld/.env` (kopie van `.env.example`) en je kunt het voorbeeld
met een echte wallet proberen.

## Een test-wallet

Om zelf te testen heb je een wallet met de vier attestaties nodig. Vraag in
dezelfde mail om een testaccount; dan zorgen we dat je een wallet met
testgegevens kunt gebruiken.

Verder: [3. Backend](3-backend.md)
