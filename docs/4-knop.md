# 4. De knop

## Installeren

```bash
npm install wallet-connect-button-react react react-dom axios
```

## Gebruiken

Uit [`voorbeeld/client/src/ui.tsx`](../voorbeeld/client/src/ui.tsx):

```tsx
import WalletConnectButton from "wallet-connect-button-react";

<WalletConnectButton
  serviceId={import.meta.env.VITE_SERVICE_ID}   // je service id (niet geheim)
  nbwallet                                       // gebruik connect.nbwallet.org en de NB Wallet-app
  label="Log in met je ZZP Garantie wallet"
  lang="nl"
  onSuccess={(gegevens) => { /* zie stap 5 */ }}
/>
```

- **Geen `apiKey`-prop.** Zonder die prop roept de knop `/api/*` op je eigen
  domein aan, en voegt je backend (stap 3) de key toe.
- `onSuccess` krijgt de gedeelde gegevens. Wat je daarmee doet: [stap 5](5-gegevens.md).

## Je site gebruikt geen React

Geen probleem. Je laadt de knop als een klein "eiland" in een bestaande pagina
(WordPress, Webflow, statische HTML, een server-gerenderde site). Zo doen alle
demo's het, ook die op een gekopieerde WordPress-site.

1. Zet een placeholder op de plek waar de knop moet komen:

   ```html
   <div id="zzpg-wallet"></div>
   <script type="module" src="/zzpg/main.js"></script>
   ```

2. Render de knop daarin ([`voorbeeld/client/src/main.tsx`](../voorbeeld/client/src/main.tsx)):

   ```tsx
   import { createRoot } from "react-dom/client";
   createRoot(document.getElementById("zzpg-wallet")!).render(<WalletBox />);
   ```

3. Bouw het script met Vite (`npm run build`) en zet het resultaat op je site.

Wil je de knop op meerdere plekken (bijvoorbeeld bovenaan en bij het formulier),
gebruik dan één React-root met `createPortal` per placeholder.

## Stijlen

De knop is een web component (`<nl-wallet-button>`). Je stijlt hem via zijn
*parts*, zodat hij eruitziet als je eigen knoppen
([`wallet.css`](../voorbeeld/client/src/wallet.css)):

```css
.zzpg-button nl-wallet-button::part(button) {
  width: 100%; height: 48px; border-radius: 8px;
  background: var(--brand); border: 1px solid var(--brand);
}
.zzpg-button nl-wallet-button::part(button-span) {
  font: 600 16px inherit; color: #fff;
}
```

## "Bekijk een voorbeeld"

Zet naast de knop een link die inlogt met fictieve gegevens
([`example.ts`](../voorbeeld/client/src/example.ts)). Bezoekers zonder wallet zien
dan wat ze krijgen, en jij kunt je hele flow bouwen en testen zonder wallet.

```tsx
<button onClick={() => logIn(EXAMPLE_DISCLOSURE, true)}>Bekijk een voorbeeld</button>
```

Markeer de ingelogde pagina dan duidelijk als voorbeeld, en verwerk deze
gegevens nooit als echte aanmelding.

Verder: [5. De gegevens gebruiken](5-gegevens.md)
