import { type DisclosedResponse } from "./claims";

/**
 * De ingelogde toestand van het voorbeeld: de disclosure uit de wallet (en, na
 * versturen, de aanmelding) in sessionStorage. Tab dicht = uitgelogd.
 *
 * In je eigen site stuur je de disclosure naar je eigen backend en maak je
 * daar een sessie of account aan (zie docs/5-gegevens.md).
 */
const KEY = "zzpg-session";

export interface Aanmelding {
  telefoon: string;
  beschikbaar: string;
  /** ISO-tijd van versturen. */
  verstuurd: string;
}

export interface Session {
  disclosed: DisclosedResponse;
  /** Ingelogd met de voorbeelddata in plaats van een echte wallet. */
  example: boolean;
  aanmelding?: Aanmelding;
}

export function loadSession(): Session | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

export function saveSession(session: Session | null) {
  try {
    if (session) sessionStorage.setItem(KEY, JSON.stringify(session));
    else sessionStorage.removeItem(KEY);
  } catch {
    // Privémodus zonder storage: de pagina werkt tot je navigeert.
  }
}

/** Inloggen: bewaar de disclosure en ga naar de ingelogde pagina. */
export function logIn(disclosed: DisclosedResponse, example: boolean) {
  saveSession({ disclosed, example });
  window.location.assign("/mijn.html");
}
