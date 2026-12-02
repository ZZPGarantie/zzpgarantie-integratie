import path from "node:path";
import { fileURLToPath } from "node:url";

import dotenv from "dotenv";

// Eén .env voor het hele voorbeeld, in voorbeeld/. Daar staat ook VITE_SERVICE_ID,
// die Vite uit hetzelfde bestand leest. De API-key heeft geen VITE_-prefix, dus
// Vite zet hem nooit in de pagina.
dotenv.config({ path: path.join(path.dirname(fileURLToPath(import.meta.url)), "..", ".env") });

export const PORT = Number(process.env.PORT || 7040);

/** NB Wallet Connect, de dienst achter de wallet-knop. */
export const WALLET_CONNECT_URL = process.env.WALLET_CONNECT_URL || "https://connect.nbwallet.org";

/** De API-key die je van ZZP Garantie krijgt. Hoort alleen op de server, nooit in git. */
export const API_KEY = process.env.WALLET_CONNECT_API_KEY;

if (!API_KEY) {
  console.error("WALLET_CONNECT_API_KEY ontbreekt. Kopieer .env.example naar .env en vul hem in.");
  process.exit(1);
}
