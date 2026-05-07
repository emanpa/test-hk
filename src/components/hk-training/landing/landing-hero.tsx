"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { LinesReveal } from "../lines-reveal";
import { BrandLogo } from "../brand-logo";
import { VidalyticsEmbed } from "../vidalytics-embed";

type LandingHeroProps = {
  eyebrow?: React.ReactNode;
  lines?: React.ReactNode[];
  description?: React.ReactNode;
  posterSrc?: string;
  posterAlt?: string;
  playLabel?: string;
  videoBadge?: string;
  coachCaption?: string;
  coachSubcaption?: string;
  ctaLabel?: string;
  logoVariant?: "academy" | "training";
  /** When provided, swaps the poster/play UI for a real Vidalytics player. */
  vidalytics?: { embedId: string; channel: string };
};

export function LandingHero({
  eyebrow,
  lines = [
    "Offrez à votre enfant",
    <>
      sa place à <span className="text-brand-accent">HK Academy</span>
    </>,
  ],
  description = (
    <>
      Découvrez en 7 minutes comment notre méthode fait gagner{" "}
      <span className="text-brand-accent">+2 divisions en 12 mois</span>{" "}
      aux joueurs de 11 à 22 ans — peu importe leur club actuel.
    </>
  ),
  posterSrc = "/media/hakim-ilyan.jpg",
  posterAlt = "Présentation de la méthode HK Academy par Coach Hakim",
  playLabel = "Lire la présentation de 7 minutes",
  videoBadge = "Vidéo · 7 min · Gratuite",
  coachCaption = "Coach Hakim",
  coachSubcaption = "Fondateur · Méthode HK expliquée",
  ctaLabel = "Je suis prêt à progresser",
  logoVariant = "academy",
  vidalytics,
}: LandingHeroProps) {
  return (
    <section className="relative min-h-[100svh] flex items-center bg-[#0a0505] overflow-hidden">
      {/* Modern red/black gradient background */}
      <div className="absolute inset-0" aria-hidden="true">
        {/* Base deep-black wash */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #0a0505 0%, #120808 40%, #0a0505 100%)",
          }}
        />

        {/* Signature red aurora — top-left */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 55% at 15% 20%, rgba(166,44,43,0.55) 0%, rgba(166,44,43,0.18) 35%, transparent 65%)",
          }}
        />

        {/* Deeper crimson glow — bottom-right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(55% 50% at 85% 85%, rgba(120,20,20,0.55) 0%, rgba(80,10,10,0.2) 40%, transparent 70%)",
          }}
        />

        {/* Hot-spot behind the VSL — draws eye to video */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(40% 35% at 50% 65%, rgba(200,60,55,0.35) 0%, transparent 70%)",
          }}
        />

        {/* Diagonal sheen — adds modern gradient feel */}
        <div
          className="absolute inset-0 mix-blend-screen opacity-40"
          style={{
            background:
              "linear-gradient(135deg, transparent 0%, rgba(166,44,43,0.08) 35%, transparent 55%, rgba(166,44,43,0.05) 80%, transparent 100%)",
          }}
        />

        {/* Top & bottom vignette for depth + section blend */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 75%, #181717 100%)",
          }}
        />

        {/* Grain */}
        <div
          className="absolute inset-0 opacity-[0.05] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: "300px 300px",
          }}
        />
      </div>

      <div className="relative z-10 section-container pt-12 pb-10 md:pt-16 md:pb-12 w-full">
        <div className="max-w-5xl mx-auto text-center">
          <div
            className="animate-blur-in-up mb-6 flex justify-center"
            style={{ animationDelay: "0s" }}
          >
            <BrandLogo
              priority
              variant={logoVariant}
              className="w-32 opacity-95 md:w-36"
            />
          </div>

          {eyebrow && (
            <div
              className="animate-blur-in-up mb-5 inline-flex items-center gap-2 rounded-full border border-brand-cta/40 bg-brand-cta/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.22em] text-brand-accent shadow-[0_18px_42px_-30px_rgba(166,44,43,0.65)] backdrop-blur-sm"
              style={{ animationDelay: "0.08s" }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-cta" />
              {eyebrow}
            </div>
          )}

          {/* Headline — tightened for VSL-first layout */}
          <LinesReveal
            as="h1"
            lines={lines}
            immediate
            startDelay={180}
            stagger={140}
            className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-7xl uppercase leading-[0.95] tracking-tight text-foreground mb-5"
            style={{ textWrap: "balance" }}
          />

          <p
            className="animate-blur-in-up text-base md:text-lg leading-relaxed text-foreground-muted max-w-2xl mx-auto mb-8"
            style={{ animationDelay: "0.55s" }}
          >
            {description}
          </p>

          {/* VSL Frame — large, centered, dominant */}
          <div
            id="vsl"
            className="animate-blur-in-up relative group mx-auto w-full max-w-4xl rounded-[28px] overflow-hidden border border-white/10 shadow-[0_60px_140px_-30px_rgba(0,0,0,0.8),0_0_0_1px_rgba(166,44,43,0.15)]"
            style={{ animationDelay: "0.75s" }}
          >
            {/* Red glow ring */}
            <span
              aria-hidden="true"
              className="absolute -inset-6 -z-10 rounded-[40px] blur-3xl opacity-60"
              style={{
                background:
                  "radial-gradient(50% 50% at 50% 50%, rgba(166,44,43,0.45), transparent 70%)",
              }}
            />

            {vidalytics ? (
              <VidalyticsEmbed
                embedId={vidalytics.embedId}
                channel={vidalytics.channel}
              />
            ) : (
              <div className="relative aspect-video">
                {/* Poster */}
                <div className="absolute inset-0">
                  <Image
                    src={posterSrc}
                    alt={posterAlt}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 1024px"
                    priority
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.55) 100%)",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 mix-blend-overlay pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(50% 40% at 50% 50%, rgba(166,44,43,0.3), transparent 70%)",
                    }}
                  />
                </div>

                {/* Play button */}
                <button
                  className="absolute inset-0 flex items-center justify-center"
                  aria-label={playLabel}
                >
                  <span className="relative flex items-center justify-center w-24 h-24 md:w-32 md:h-32 rounded-full bg-brand-cta text-white transition-all duration-280 group-hover:scale-110 shadow-[0_30px_80px_-10px_rgba(166,44,43,0.7)]">
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full border border-brand-cta/60 animate-ping opacity-60"
                    />
                    <Play
                      size={44}
                      strokeWidth={0}
                      className="ml-2 md:ml-3 fill-current"
                    />
                  </span>
                </button>

                {/* Top badge */}
                <div className="absolute top-4 left-4 md:top-5 md:left-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/55 backdrop-blur-md text-[10px] md:text-xs font-semibold uppercase tracking-[0.2em] text-foreground border border-white/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-cta animate-pulse" />
                  {videoBadge}
                </div>

                {/* Corner caption */}
                <div className="absolute bottom-4 left-4 right-4 md:bottom-5 md:left-5 md:right-5 flex items-center gap-3 text-left">
                  <div className="w-10 h-10 md:w-11 md:h-11 rounded-full overflow-hidden border border-white/20 shrink-0">
                    <Image
                      src="/media/staff/hakim.jpg"
                      alt=""
                      width={44}
                      height={44}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-xs md:text-sm uppercase tracking-tight text-foreground leading-tight">
                      {coachCaption}
                    </p>
                    <p className="text-[10px] md:text-[11px] text-foreground-muted truncate">
                      {coachSubcaption}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Single dominant CTA */}
          <div
            className="animate-blur-in-up mt-10 flex flex-col items-center gap-4"
            style={{ animationDelay: "0.95s" }}
          >
            <Link
              href="#iclosed-form"
              className="group inline-flex items-center justify-center h-14 md:h-16 px-8 md:px-10 rounded-full bg-brand-cta text-white text-sm md:text-base font-semibold uppercase tracking-wide shadow-[0_20px_50px_-10px_rgba(166,44,43,0.6)] transition-all duration-240 hover:bg-brand-cta-hover hover:text-background hover:-translate-y-0.5 hover:scale-[1.02] gap-3"
            >
              {ctaLabel}
              <ArrowRight
                size={18}
                className="transition-transform duration-220 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
