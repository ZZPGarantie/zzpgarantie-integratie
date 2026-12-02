import { VCT, claim, claimString, findCredential, type DisclosedResponse } from "./claims";

/** Wat de pagina uit een disclosure nodig heeft. */
export interface Summary {
  name?: string;
  company?: string;
  email?: string;
  kvk?: string;
  /** Uitslag van het keurmerk: "passed", "failed" of "inconclusive". */
  verdict?: string;
  /** [label, waarde] voor het blok "Jouw gegevens". */
  facts: [string, string][];
}

const VERDICT: Record<string, string> = { passed: "Behaald", failed: "Niet behaald", inconclusive: "In behandeling" };

/** Eerste claim met deze naam in een van de credentials, diep gezocht. */
function deepClaim(disclosed: DisclosedResponse, key: string): string | undefined {
  const walk = (node: unknown): string | undefined => {
    if (typeof node !== "object" || node === null) return undefined;
    if (Array.isArray(node)) return node.map(walk).find(Boolean);
    const record = node as Record<string, unknown>;
    const hit = record[key] as { value?: unknown } | undefined;
    if (hit && typeof hit === "object" && "value" in hit && hit.value != null && hit.value !== "") return String(hit.value);
    return Object.values(record).map(walk).find(Boolean);
  };
  return disclosed.credentials?.map((c) => walk(c.attributes)).find(Boolean);
}

export function summarize(disclosed: DisclosedResponse): Summary {
  const eucc = findCredential(disclosed, VCT.EUCC);
  const pox = findCredential(disclosed, VCT.POX);
  const keurmerk = findCredential(disclosed, VCT.KEURMERK);

  const name = claimString(pox, "representatives_person_name");
  const role = claimString(pox, "representatives_role");
  const company = claimString(eucc, "legal_person_name") ?? deepClaim(disclosed, "legal_name");
  const email = claimString(eucc, "contact_point", "contact_email");
  const kvk = deepClaim(disclosed, "euid")?.replace(/^NLNHR\./, "");
  const address = claimString(eucc, "registered_address", "full_address")?.replace(/;\s*NL$/, "").replace(/;\s*/g, ", ");
  const verdict = claimString(keurmerk, "verdict");

  const facts: [string, string][] = [];
  if (company) facts.push(["Onderneming", company]);
  if (kvk) facts.push(["KvK-nummer", kvk]);
  if (address) facts.push(["Vestigingsadres", address]);
  if (name) facts.push(["Gemachtigde", role ? `${name} (${role.toLowerCase()})` : name]);
  if (email) facts.push(["E-mail", email]);
  if (keurmerk) {
    const pct = claim(keurmerk, "certainty_percentage");
    const label = (verdict && VERDICT[verdict]) ?? "Gedeeld";
    facts.push(["ZZP Garantie keurmerk", pct != null ? `${label} · ${pct}% zekerheid` : label]);
  }
  return { name, company, email, kvk, verdict, facts };
}
