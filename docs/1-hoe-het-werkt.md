# 1. Hoe het werkt

## Wat de zzp'er ziet

1. Op jouw site klikt de zzp'er op **Log in met je ZZP Garantie wallet**.
2. Er verschijnt een QR-code (op de telefoon zelf: een knop die de wallet opent).
3. De zzp'er scant de code met de wallet-app en ziet welke gegevens jij vraagt, en waarom.
4. Bevestigen met de pincode. Klaar.
5. Jouw site krijgt de gegevens en laat de zzp'er meteen verder gaan.

Dat duurt minder dan een halve minuut.

## Wat jij krijgt

Vier attestaties, elk afgegeven door de bron:

| Attestatie | Van | Waar je het voor gebruikt |
|---|---|---|
| **KvK-uittreksel** (EUCC) | KVK | bedrijfsnaam, KvK-nummer, rechtsvorm, adres, inschrijfdatum, status, activiteiten (SBI), e-mail en website |
| **Business Wallet Owner ID** (LPID) | KVK | van wie de wallet is: bedrijfsnaam en EUID |
| **KVK Bevoegdheid** (POX) | KVK | wie er inlogt, in welke rol, en of die persoon namens het bedrijf mag handelen |
| **ZZP Garantie keurmerk** | ZZP Garantie | de uitkomst van de ZZP Garantie-toets: uitslag, zekerheidspercentage, aandachtspunten en de belangrijkste antwoorden |

Welke velden je precies krijgt, staat in [5. De gegevens gebruiken](5-gegevens.md).

## Hoe het technisch in elkaar zit

```
┌──────────────────┐  /api/*   ┌────────────────┐  /api/* + API-key  ┌────────────────────┐
│  jouw pagina     │──────────▶│  jouw backend  │───────────────────▶│ NB Wallet Connect  │
│  + wallet-knop   │           │  (proxy)       │                    │ connect.nbwallet.org│
└────────┬─────────┘           └────────────────┘                    └─────────┬──────────┘
         │ QR-code / universal link                                            │
         ▼                                                                     ▼
   wallet-app van de zzp'er ───────────── deelt de gegevens ─────────▶  verificatieserver
```

- **De knop** (`wallet-connect-button-react`, op npm) start een sessie, toont de
  QR-code, wacht tot de zzp'er heeft gedeeld en geeft je de gegevens.
- **Je backend** doet maar één ding: verzoeken van de knop doorsturen naar NB
  Wallet Connect, met jouw API-key erbij. Zo komt de key nooit in de browser.
- **NB Wallet Connect** regelt de rest: welke gegevens worden gevraagd, de
  controle van de handtekeningen, en het terugzetten van de gegevens in een
  leesbaar formaat. Welke gegevens je vraagt, ligt vast in de registratie van je
  dienst (stap 2), niet in je code.

Je hoeft dus geen wallet-infrastructuur te bouwen of te beheren.

## Wat je niet hoeft te doen

- Geen KvK-API, geen eigen controle van uittreksels of paspoorten.
- Geen cryptografie: de handtekeningen worden voor je gecontroleerd.
- Geen account of wachtwoord voor de zzp'er (wil je wel een account, dan maak je
  dat aan op basis van het KvK-nummer; zie [5](5-gegevens.md#een-account-aanmaken)).

Verder: [2. Aanmelden](2-aanmelden.md)
