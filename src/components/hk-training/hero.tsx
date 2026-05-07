"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LinesReveal } from "./lines-reveal";
import { Flag } from "./flag";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-[#0f0d0d] pt-[72px] text-foreground">
      <div className="relative z-20 bg-brand-cta text-white">
        <Link
          href="/contact"
          className="group section-container flex min-h-11 items-center justify-center gap-x-3 text-center text-xs font-bold uppercase tracking-[0.16em] sm:text-sm"
        >
          <span className="rounded-full bg-white px-2.5 py-1 text-[10px] tracking-[0.14em] text-brand-cta">
            Nouveau
          </span>
          <span>Prochaine cohorte ouverte</span>
          <span className="hidden items-center gap-1 normal-case tracking-normal text-white/92 sm:inline-flex">
            Découvrir si vous êtes un bon fit
            <ArrowRight size={16} className="transition-transform duration-220 group-hover:translate-x-1" />
          </span>
          <ArrowRight size={14} className="sm:hidden transition-transform duration-220 group-hover:translate-x-1" />
        </Link>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(58% 46% at 50% 52%, rgba(166,44,43,0.30) 0%, rgba(166,44,43,0.12) 34%, transparent 72%), radial-gradient(42% 52% at 16% 82%, rgba(166,44,43,0.18) 0%, transparent 70%), radial-gradient(38% 48% at 86% 78%, rgba(166,44,43,0.16) 0%, transparent 72%), linear-gradient(180deg, #131111 0%, #0f0d0d 48%, #181717 100%)",
        }}
      />
      {/* Bottom fade into next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-40"
        style={{ background: "linear-gradient(180deg, transparent 0%, #181717 100%)" }}
      />

      <div className="section-container relative z-10 grid grid-cols-1 gap-0 pb-0 pt-10 md:pt-14 lg:min-h-[calc(100svh-116px)] lg:grid-cols-[minmax(20rem,1fr)_minmax(34rem,1.4fr)_minmax(20rem,1fr)] lg:gap-2 lg:items-center xl:gap-4">
        <div
          className="animate-reveal-zoom relative order-2 hidden w-full lg:flex lg:items-center lg:justify-start lg:self-stretch"
          style={{ minHeight: "25rem", animationDelay: "0.16s" }}
        >
          <Image
            src="/media/staff/Hakim_NoBG.png"
            alt="Coach Hakim — HK Academy"
            width={624}
            height={1044}
            priority
            className="h-auto w-[80%]"
          />
        </div>

        <div className="order-1 flex flex-col items-center pb-8 pt-2 text-center lg:order-2 lg:pb-24 lg:pt-0">
          <LinesReveal
            as="h1"
            lines={[
              "Votre enfant",
              "veut passer",
              "au niveau",
              <><span className="italic text-brand-cta">Supérieur</span>&nbsp;<span className="text-brand-cta">?</span></>,
            ]}
            immediate
            startDelay={140}
            stagger={110}
            className="font-display text-[clamp(2.6rem,11.5vw,5rem)] uppercase leading-[0.9] tracking-tight text-foreground sm:text-[clamp(4.3rem,9vw,7.2rem)] lg:text-[clamp(3.6rem,4.6vw,5.6rem)]"
          />

          <div
            className="animate-blur-in-up mt-6 max-w-[38rem] space-y-4 text-center"
            style={{ animationDelay: "0.68s" }}
          >
            {/* Who */}
            <p className="font-display text-lg uppercase tracking-wide text-foreground sm:text-xl">
              HK Academy.
            </p>

            {/* Claim + flags */}
            <div className="space-y-2">
              <p className="text-base leading-snug text-foreground-muted sm:text-lg">
                L&apos;académie de football{" "}
                <span className="font-bold text-brand-cta">#1</span>{" "}
                de la francophonie.
              </p>
              <div className="flex items-center justify-center gap-2 lg:hidden" aria-label="France, Canada, Belgique, Suisse, Luxembourg">
                {(["fr", "ca", "be", "ch", "lu"] as const).map((code) => (
                  <Flag key={code} code={code} className="shadow-sm" />
                ))}
              </div>
            </div>

            {/* Social proof */}
            <p className="text-sm leading-relaxed text-foreground-muted sm:text-base">
              Le coaching qui a transformé plus de{" "}
              <span className="font-semibold text-foreground-muted">10+ athlètes</span>{" "}
              en joueurs professionnels.
            </p>
            <p className="mx-auto max-w-[34rem] text-sm leading-relaxed text-foreground-muted sm:text-base">
              Un cadre clair, un plan individualisé et un suivi régulier pour
              aider chaque joueur à transformer son ambition en progression
              concrète.
            </p>
          </div>

          <div
            className="animate-blur-in-up mt-8 flex w-full max-w-[28rem] flex-col items-center gap-3"
            style={{ animationDelay: "0.8s" }}
          >
            <Link
              href="/contact"
              className="group inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-brand-cta px-7 text-sm font-bold uppercase tracking-wide text-white shadow-[0_18px_36px_-18px_rgba(166,44,43,0.82)] transition-all duration-240 hover:-translate-y-0.5 hover:bg-brand-cta-hover hover:text-background hover:shadow-[0_22px_46px_-20px_rgba(237,230,216,0.5)] sm:w-auto sm:min-w-[20rem]"
            >
              Je suis prêt à progresser
              <ArrowRight size={17} className="transition-transform duration-220 group-hover:translate-x-1" />
            </Link>
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-foreground-muted">
              Suivie par plus de 360&nbsp;000 familles
            </p>
          </div>
        </div>

        <div
          className="animate-reveal-zoom relative order-3 hidden w-full lg:flex lg:items-center lg:justify-end lg:self-stretch"
          style={{ minHeight: "25rem", animationDelay: "0.22s" }}
        >
          <Image
            src="/media/team.png"
            alt="L'équipe HK Academy"
            width={1200}
            height={1500}
            priority
            className="h-auto w-full"
          />
        </div>

        <div
          className="animate-reveal-zoom order-2 flex justify-center lg:hidden"
          style={{ animationDelay: "0.18s" }}
        >
          <img
            src="/media/staff/Hakim_NoBG.png"
            alt="Coach Hakim — HK Academy"
            className="block h-auto w-full max-w-[28rem]"
          />
        </div>

        {/* Separator — mobile only, sits at the floor under Hakim */}
        <div className="order-3 lg:hidden w-full border-t border-white/15" />
      </div>
    </section>
  );
}
