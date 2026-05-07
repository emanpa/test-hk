"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";

const STORAGE_KEY = "hk-cookie-consent";

type Consent = "accepted" | "rejected";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as Consent | null;
      if (!saved) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const decide = (choice: Consent) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // ignore — banner just won't persist
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Bandeau de consentement aux témoins"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-2xl rounded-2xl border border-brand-cta/30 bg-[rgba(20,18,18,0.96)] p-5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)] backdrop-blur-md sm:inset-x-4 sm:bottom-4 sm:p-6"
    >
      <button
        type="button"
        onClick={() => decide("rejected")}
        aria-label="Refuser et fermer"
        className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full text-foreground-muted transition-colors duration-200 hover:bg-white/5 hover:text-foreground"
      >
        <X size={16} />
      </button>

      <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.28em] text-brand-cta">
        Témoins (cookies)
      </p>
      <p className="mb-5 max-w-xl pr-8 text-sm leading-relaxed text-foreground-muted">
        Nous utilisons des témoins essentiels au fonctionnement du site et,
        avec votre accord, des outils d&apos;analyse anonymes pour mesurer la
        fréquentation. Vous pouvez accepter ou refuser à tout moment.{" "}
        <Link
          href="/confidentialite"
          className="text-brand-accent underline-offset-4 hover:underline"
        >
          En savoir plus
        </Link>
        .
      </p>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
        <button
          type="button"
          onClick={() => decide("accepted")}
          className="inline-flex h-11 items-center justify-center rounded-full bg-brand-cta px-5 text-xs font-bold uppercase tracking-wide text-white shadow-[0_14px_28px_-12px_rgba(166,44,43,0.85)] transition-all duration-220 hover:-translate-y-0.5 hover:bg-brand-cta-hover hover:text-background"
        >
          Tout accepter
        </button>
        <button
          type="button"
          onClick={() => decide("rejected")}
          className="inline-flex h-11 items-center justify-center rounded-full border border-border-strong px-5 text-xs font-semibold uppercase tracking-wide text-foreground transition-colors duration-220 hover:border-brand-cta/50 hover:text-brand-cta"
        >
          Refuser
        </button>
      </div>
    </div>
  );
}
