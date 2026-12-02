import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import express from "express";
import axios from "axios";

import { API_KEY, PORT, WALLET_CONNECT_URL } from "./config.js";

const PUBLIC_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), "public");

const app = express();
app.use(express.json());

/**
 * De hele backend-koppeling: stuur `/api/*` door naar NB Wallet Connect, met
 * jouw API-key erbij.
 *
 * Welke gegevens de wallet deelt (KvK, bevoegdheid, keurmerk) staat in de
 * registratie van je dienst bij NB Wallet Connect, niet in deze code. Deze
 * proxy zorgt alleen dat de API-key nooit in de browser komt.
 *
 * Bewust één catch-all: de knop roept `/api/create-session` aan, pollt de
 * sessie en haalt daarna `/api/disclosed-attributes` op, allemaal op dezelfde
 * origin. Komt er in de knop een aanroep bij, dan werkt dit nog steeds.
 */
async function proxyToWalletConnect(req, res) {
  try {
    const response = await axios({
      method: req.method,
      url: `${WALLET_CONNECT_URL}${req.originalUrl}`,
      headers: { Authorization: `Bearer ${API_KEY}`, "Content-Type": "application/json" },
      data: req.body,
    });
    res.status(response.status).json(response.data);
  } catch (error) {
    if (error.response) res.status(error.response.status).json(error.response.data);
    else res.status(502).json({ error: "Proxy error", message: error.message });
  }
}

app.all("/api/*", proxyToWalletConnect);

app.get("/healthz", (_req, res) => res.json({ status: "ok", upstream: WALLET_CONNECT_URL }));

// In de container staat de gebouwde site in ./public en serveert dit proces hem,
// zodat de pagina en /api dezelfde origin delen. Lokaal doet Vite dat (met een proxy).
if (fs.existsSync(PUBLIC_DIR)) {
  app.use(express.static(PUBLIC_DIR, { extensions: ["html"] }));
}

app.listen(PORT, () => {
  console.log(`Backend op http://localhost:${PORT}, /api/* -> ${WALLET_CONNECT_URL}`);
});
