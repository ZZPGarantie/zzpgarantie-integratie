import WalletConnectButton from "wallet-connect-button-react";

import { type DisclosedResponse } from "./claims";

/** Het id van je dienst bij NB Wallet Connect, uit .env (VITE_SERVICE_ID). */
const SERVICE_ID = import.meta.env.VITE_SERVICE_ID;

export const WALLET_LABEL = "Log in met je ZZP Garantie wallet";

/**
 * De wallet-knop. Geen `apiKey`-prop: zonder die prop roept de knop /api/* aan
 * op je eigen domein, en je backend zet de key erbij. Zo komt de key nooit in
 * de browser.
 */
export function WalletButton({ onSuccess }: { onSuccess: (r: DisclosedResponse) => void }) {
  if (!SERVICE_ID) return <p className="zzpg-error">VITE_SERVICE_ID ontbreekt in .env</p>;
  return (
    <div className="zzpg-button">
      <WalletConnectButton
        serviceId={SERVICE_ID}
        nbwallet
        label={WALLET_LABEL}
        lang="nl"
        onSuccess={(r) => onSuccess((r ?? {}) as DisclosedResponse)}
      />
    </div>
  );
}

export const Check = () => (
  <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" className="zzpg-check">
    <circle cx="10" cy="10" r="10" fill="#6FBC85" />
    <path d="M5.5 10.2l3 3 6-6.4" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
