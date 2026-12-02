import { VCT, type DisclosedResponse } from "./claims";

/**
 * Een fictieve disclosure voor "Bekijk een voorbeeld": zo ziet het antwoord van
 * de wallet eruit als iemand alle vier de attestaties deelt. Handig zolang je
 * bezoeker (of jij, tijdens het bouwen) nog geen wallet bij de hand heeft.
 * Bedrijf en persoon zijn verzonnen.
 */
const nl = (label: string) => ({ "nl-NL": label });

const leaf = (label: string, value: unknown) => ({ name: nl(label), value });

export const EXAMPLE_DISCLOSURE: DisclosedResponse = {
  credentials: [
    {
      type: VCT.LPID,
      name: { "en-US": "Business Wallet Owner ID", "nl-NL": "Business Wallet Owner ID" },
      attributes: {
        euid: leaf("EUID", "NLNHR.12345678"),
        legal_name: leaf("Naam van de organisatie", "De Vries Beveiliging"),
      },
    },
    {
      type: VCT.EUCC,
      name: { "en-US": "European Company Certificate", "nl-NL": "KVK Uittreksel" },
      attributes: {
        legal_person_name: leaf("Naam rechtspersoon", "De Vries Beveiliging"),
        euid: leaf("EUID", "NLNHR.12345678"),
        legal_form_type: leaf("Rechtsvorm", "EMZ"),
        registration_member_state: leaf("Lidstaat van registratie", "NL"),
        registered_address: {
          full_address: leaf("Volledig adres", "Stationsweg 12; 8401 DK; Gorredijk; NL"),
          thoroughfare: leaf("Straat", "Stationsweg"),
          locator_designator: leaf("Huisnummer", "12"),
          post_code: leaf("Postcode", "8401 DK"),
          post_name: leaf("Plaats", "Gorredijk"),
        },
        registration_date: leaf("Registratiedatum", "2018-05-14"),
        legal_person_status: leaf("Status", "active"),
        legal_person_activity: leaf("Activiteit", ["8010", "8020"]),
        legal_person_activity_name: leaf("Activiteitnaam", "Particuliere beveiliging"),
        legal_person_activity_description: leaf(
          "Bedrijfsomschrijving",
          "Objectbeveiliging, evenementenbeveiliging en mobiele surveillance.",
        ),
        contact_point: {
          contact_email: leaf("E-mail", "info@devriesbeveiliging.nl"),
          contact_page: leaf("Website", "https://devriesbeveiliging.nl"),
        },
      },
    },
    {
      type: VCT.POX,
      name: { "en-US": "Power of Representation", "nl-NL": "KVK Bevoegdheid" },
      attributes: {
        legal_name: leaf("Naam onderneming", "De Vries Beveiliging"),
        euid: leaf("EUID", "NLNHR.12345678"),
        representatives_person_name: leaf("Naam gemachtigde", "Sam de Vries"),
        representatives_role: leaf("Functie", "Eigenaar"),
        representatives_authorisation_type: leaf("Type bevoegdheid", "sole"),
        mandate_description: leaf("Machtiging voor", "Alle rechtshandelingen namens de onderneming"),
        monetary_limit: leaf("Financieel limiet", "Onbeperkt"),
      },
    },
    {
      type: VCT.KEURMERK,
      name: { "en-US": "ZZP Quality Mark", "nl-NL": "Keurmerk voor zzp'ers" },
      attributes: {
        legal_name: leaf("Naam onderneming", "De Vries Beveiliging"),
        euid: leaf("EUID", "NLNHR.12345678"),
        certainty_percentage: leaf("Zekerheid zelfstandigheid (%)", 80),
        verdict: leaf("Uitslag", "passed"),
        conclusion: leaf("Conclusie", "Waarschijnlijk kenmerken van zelfstandigheid"),
        checks_total: leaf("Controles", 27),
        checks_completed: leaf("Controles voltooid", 27),
        checks_passed: leaf("Controles geslaagd", 24),
        checks_failed: leaf("Controles afgekeurd", 3),
        checks_inconclusive: leaf("Controles niet overtuigend", 0),
        attention_items: leaf("Aandachtspunten", ["vat_number_valid", "business_insurance", "business_bank_account"]),
        assessed_at: leaf("Beoordeeld op", "2026-10-15"),
        answers: {
          situation: leaf("2. Wat is uw situatie?", "existing_freelancer"),
          earning_as_entrepreneur: leaf("4. Verdient u momenteel geld als ondernemer?", "yes"),
          intends_to_continue: leaf("5. Heeft u het doel om de komende jaren door te gaan met uw bedrijf?", "yes"),
          years_self_employed: leaf("18. Hoe lang bent u al zelfstandige?", "more_than_3_years"),
          hourly_rate: leaf("19. Wat is uw gemiddelde uurtarief?", "eur_39_50"),
          multiple_clients: leaf("20. Heeft u meer dan 1 opdrachtgever?", "yes"),
          over_70_percent_single_client: leaf("17. Werkt u meer dan 70% per jaar voor dezelfde klant of opdrachtgever?", "no"),
          business_bank_account: leaf("11. Heeft u een zakelijke bankrekening op naam van uw onderneming?", "no"),
          business_insurance: leaf("9. Heeft u één of meer zakelijke verzekeringen afgesloten?", "no"),
        },
      },
    },
  ],
  representation: { authorised: true, basis: "authorisation_type", serviceId: "EH_VOORBEELD" },
};
