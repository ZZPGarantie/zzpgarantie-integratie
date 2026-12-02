# 5. De gegevens gebruiken

## Het antwoord

`onSuccess` krijgt één object:

```jsonc
{
  "credentials": [
    {
      "type": "urn:eudi:eucc:nl:1",
      "name": { "nl-NL": "KVK Uittreksel" },
      "attributes": {
        "legal_person_name": { "name": { "nl-NL": "Naam rechtspersoon" }, "value": "De Vries Beveiliging" },
        "registered_address": {
          "post_code": { "name": { "nl-NL": "Postcode" }, "value": "8401 DK" }
        }
      }
    }
    // ... één entry per gedeelde attestatie
  ],
  "representation": { "authorised": true, "basis": "authorisation_type" }
}
```

- Elke waarde is een `{ name, value }`-blad. `name` is het label in de wallet
  (handig om te tonen), `value` de waarde.
- Geneste velden (zoals het adres) staan in gewone objecten.
- `representation.authorised` zegt of de persoon die inlogt namens het bedrijf
  mag handelen. Dat beoordeelt NB Wallet Connect op basis van de KVK Bevoegdheid.

Een volledig voorbeeld staat in [`example.ts`](../voorbeeld/client/src/example.ts).

## Uitlezen

[`claims.ts`](../voorbeeld/client/src/claims.ts) heeft kleine hulpfuncties.
[`summary.ts`](../voorbeeld/client/src/summary.ts) gebruikt ze zo:

```ts
const eucc = findCredential(gegevens, VCT.EUCC);
const pox = findCredential(gegevens, VCT.POX);
const keurmerk = findCredential(gegevens, VCT.KEURMERK);

const bedrijf = claimString(eucc, "legal_person_name");
const kvk = claimString(eucc, "euid")?.replace(/^NLNHR\./, "");   // EUID "NLNHR.12345678" -> KvK 12345678
const adres = claimString(eucc, "registered_address", "full_address");
const naam = claimString(pox, "representatives_person_name");
const uitslag = claimString(keurmerk, "verdict");                  // "passed" | "failed" | "inconclusive"
const zekerheid = claimNumber(keurmerk, "certainty_percentage");   // 0-100
```

## Alle velden

Wat je krijgt hangt af van wat er in je registratie staat (stap 2). Dit is de
volledige set die we standaard aanbieden.

### KvK-uittreksel · `urn:eudi:eucc:nl:1`

| Veld | Betekenis |
|---|---|
| `legal_person_name` | bedrijfsnaam |
| `euid` | Europees id, `NLNHR.` + KvK-nummer |
| `legal_form_type` | rechtsvorm (bijv. `EMZ` voor eenmanszaak) |
| `registration_member_state` | land van inschrijving |
| `registered_address.full_address`, `.post_code`, `.post_name` | vestigingsadres |
| `registration_date` | datum van inschrijving |
| `legal_person_status` | `active` als het bedrijf actief is |
| `legal_person_activity` | SBI-code(s). **Let op:** één waarde bij één activiteit, een lijst (hoofdactiviteit eerst) bij meer. |
| `legal_person_activity_name`, `legal_person_activity_description` | omschrijving van de activiteit |
| `contact_point.contact_email`, `.contact_page` | e-mail en website |

### Business Wallet Owner ID · `urn:eudi:lpid:nl:1`

| Veld | Betekenis |
|---|---|
| `legal_name` | naam van de organisatie die de wallet bezit |
| `euid` | Europees id |

### KVK Bevoegdheid · `urn:eudi:pox:nl:1`

| Veld | Betekenis |
|---|---|
| `representatives_person_name` | naam van wie inlogt |
| `representatives_role` | rol, bijv. "Eigenaar" |
| `representatives_authorisation_type` | soort bevoegdheid, bijv. `sole` (zelfstandig bevoegd) |
| `mandate_scope`, `mandate_description`, `monetary_limit` | waarvoor de bevoegdheid geldt, en tot welk bedrag |
| `legal_name`, `euid` | het bedrijf |

### ZZP Garantie keurmerk · `urn:zzpgarantie:keurmerk:nl:1`

| Veld | Betekenis |
|---|---|
| `verdict` | `passed` (behaald), `failed` (niet behaald), `inconclusive` (nog niet af te ronden) |
| `certainty_percentage` | hoe zeker de toets is van zelfstandig ondernemerschap, 0-100 |
| `conclusion` | de conclusie in woorden |
| `checks_total`, `checks_completed`, `checks_passed`, `checks_failed`, `checks_inconclusive` | aantallen controles |
| `attention_items` | lijst met aandachtspunten, bijv. `business_insurance` |
| `assessed_at` | datum van de beoordeling |
| `answers.*` | de belangrijkste antwoorden uit de toets: situatie, aantal opdrachtgevers, meer dan 70% bij één klant, uurtarief, jaren zelfstandig, zakelijke rekening en verzekering |
| `legal_name`, `euid` | het bedrijf |

Het keurmerk is een hulpmiddel, geen oordeel van de Belastingdienst. Gebruik het
om te zien waar je op moet letten, niet als enige grond om iemand af te wijzen.

## Een account aanmaken

In het voorbeeld blijft alles in de browser. In je eigen site stuur je de
gegevens na `onSuccess` naar je backend en maak je daar een sessie of account aan.

- **Sleutel:** gebruik het KvK-nummer (uit `euid`) als vaste sleutel voor het
  bedrijf, en de naam van de gemachtigde voor de persoon.
- **Haal de gegevens zelf op.** Vertrouw voor belangrijke beslissingen niet
  blind op wat de browser naar je backend stuurt: dat kan gewijzigd zijn. Vraag
  ons naar het ophalen van de gedeelde gegevens vanaf je server, met het
  sessie-id.
- **Bewaar alleen wat je nodig hebt**, en niet langer dan je in je aanvraag
  (stap 2) hebt opgegeven.

Verder: [6. Richtlijnen](6-richtlijnen.md)
