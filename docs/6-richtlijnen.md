# 6. Richtlijnen voor een goede ervaring

Dit hebben we geleerd van de koppelingen die we tot nu toe hebben gebouwd, onder
meer bij een leasemaatschappij, een coöperatie van zzp'ers in de beveiliging en
een hypotheekadviseur.

## Waar de knop hoort

Zet de knop op het moment dat je normaal om gegevens of documenten vraagt:

- **Boven het aanmeld- of aanvraagformulier**, met "of vul het formulier zelf in"
  eronder. Het formulier blijft staan voor wie geen wallet heeft.
- **Bij "wat heb je nodig"**: als je bezoekers vraagt een KvK-uittreksel,
  legitimatie of polis klaar te leggen, zeg dan dat het met de wallet niet hoeft.
- **Als inlogknop**, als zzp'ers bij je terugkomen.

Niet: verstopt in een footer, of pas na het invullen van het formulier.

## Na het inloggen: een eigen pagina, geen ingevuld formulier

Het werkt het best als het inloggen landt op een eigen pagina ("Mijn
Voorbeeldbureau") met drie blokken:

1. **Jouw gegevens.** Laat zien wat er uit de wallet kwam, met een vinkje en
   "al gecontroleerd bij de bron". Zeg erbij dat er niets meer opgestuurd hoeft.
2. **Alleen vragen wat de wallet niet weet.** Een telefoonnummer, een
   startdatum, een keuze voor een product. Twee of drie velden, niet tien.
3. **Status.** Na versturen: verstuurd ✓, gegevens gecontroleerd ✓ ("direct,
   via je wallet"), en wat er daarna gebeurt.

![De ingelogde pagina in het voorbeeld](img/voorbeeld-ingelogd.png)

Een formulier dat vooraf is ingevuld voelt als "nog steeds een formulier". Een
pagina die zegt "we weten wie je bent, je bent bijna klaar" voelt als winst.

## Woorden

Schrijf voor de zzp'er, niet voor de techneut.

| Niet | Wel |
|---|---|
| KYC, verificatie, attestatie, credential | "we weten meteen wie je bent" |
| disclosure, SD-JWT, EUDI | "je deelt je gegevens vanuit je wallet" |
| "Upload uw KvK-uittreksel" | "geen KvK-uittreksel of kopie van je paspoort opsturen" |
| "Authenticeer met NB Wallet" | "Log in met je ZZP Garantie wallet" |

Noem wat het oplevert: sneller, niets verzamelen, niets opsturen, meteen
gecontroleerd. Drie korte punten met een vinkje werken goed.

## Het keurmerk

- Laat de uitslag zien in gewone taal: "ZZP Garantie keurmerk: behaald, 80%
  zekerheid".
- Gebruik `attention_items` om gericht door te vragen ("Heb je inmiddels een
  bedrijfsaansprakelijkheidsverzekering?"), niet om automatisch af te wijzen.
- Is de uitslag `inconclusive` of ontbreekt het keurmerk, laat de zzp'er dan
  gewoon verder gaan en verwijs naar zzpgarantie.nl om het keurmerk te halen.

## Bezoekers zonder wallet

- Het gewone formulier blijft altijd beschikbaar.
- "Bekijk een voorbeeld" laat zien wat ze missen, zonder dat ze iets hoeven te installeren.
- Een link naar de ZZP Garantie-app voor wie hem wil halen.

## Privacy

- Vraag alleen de attestaties die je gebruikt (stap 2).
- Zeg in je privacyverklaring welke gegevens je via de wallet ontvangt, waarvoor
  en hoe lang je ze bewaart. Dat moet overeenkomen met wat de zzp'er in de wallet
  te zien krijgt.

Verder: [7. Live zetten](7-live-zetten.md)
