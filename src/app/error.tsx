"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw } from "lucide-react";
import { BrandLogo } from "@/components/hk-training/brand-logo";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-background text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 30%, rgba(166,44,43,0.18) 0%, rgba(166,44,43,0.06) 40%, transparent 75%)",
        }}
      />

      <div className="relative section-container max-w-2xl py-20">
        <BrandLogo className="mx-auto mb-8 w-20" />

        <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.28em] text-brand-cta">
          Erreur inattendue
        </p>
        <h1 className="font-display text-[clamp(2.5rem,8vw,4.5rem)] uppercase leading-[0.95] tracking-tight text-foreground">
          Quelque chose <span className="text-brand-cta">a coincé</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-foreground-muted">
          Une erreur s&apos;est produite. Vous pouvez réessayer ou revenir à
          l&apos;accueil.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="group inline-flex h-13 min-w-[14rem] items-center justify-center gap-2 rounded-full bg-brand-cta px-7 text-sm font-bold uppercase tracking-wide text-white shadow-[0_18px_36px_-18px_rgba(166,44,43,0.82)] transition-all duration-240 hover:-translate-y-0.5 hover:bg-brand-cta-hover hover:text-background"
          >
            <RotateCcw size={16} />
            Réessayer
          </button>
          <Link
            href="/"
            className="group inline-flex h-13 min-w-[14rem] items-center justify-center gap-2 rounded-full border border-border-strong px-7 text-sm font-semibold uppercase tracking-wide text-foreground transition-colors duration-240 hover:border-brand-cta/50 hover:text-brand-cta"
          >
            Retour à l&apos;accueil
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </main>
  );
}
