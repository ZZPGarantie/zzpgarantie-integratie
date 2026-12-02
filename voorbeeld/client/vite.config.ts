import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // voorbeeld/.env bevat VITE_SERVICE_ID naast de API-key van de server;
  // alleen waarden met VITE_-prefix komen in de pagina.
  envDir: "..",
  server: {
    port: 7041,
    // De knop roept /api/* aan op dezelfde origin; de backend voegt de API-key toe.
    proxy: { "/api": { target: process.env.BACKEND_URL || "http://localhost:7040", changeOrigin: true } },
  },
  // Twee pagina's: je eigen site, en de pagina waar het inloggen landt.
  build: { rollupOptions: { input: { main: "index.html", mijn: "mijn.html" } } },
  optimizeDeps: { include: ["wallet-connect-button-react"] },
});
