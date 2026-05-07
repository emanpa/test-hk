import type { Metadata } from "next";
import { SiteHeader } from "@/components/hk-training/site-header";
import { SiteFooter } from "@/components/hk-training/site-footer";
import { StickyMobileCta } from "@/components/hk-training/sticky-mobile-cta";
import { CtaBanner } from "@/components/hk-training/cta-banner";
import { FreebieSection } from "@/components/hk-training/freebie-section";
import { FaqSection } from "@/components/hk-training/faq-section";
import { ProsSection } from "@/components/hk-training/pros-section";
import { StatsSection } from "@/components/hk-training/stats-section";
import { TestimonialsMarquee } from "@/components/hk-training/testimonials-marquee";

import { LandingHero } from "@/components/hk-training/landing/landing-hero";
import { TeamBios } from "@/components/hk-training/landing/team-bios";
import { IclosedFormPlaceholder } from "@/components/hk-training/landing/iclosed-form-placeholder";

export const metadata: Metadata = {
  title:
    "L'académie digitale #1 pour jeunes joueurs francophones",
  description:
    "Offrez à votre enfant sa place dans l'académie digitale francophone #1. Accompagnement 100% personnalisé, coachs professionnels, suivi mesurable sur 12 mois.",
  alternates: { canonical: "/academie" },
  openGraph: {
    title: "L'académie digitale #1 pour jeunes joueurs francophones",
    description:
      "Accompagnement 100% personnalisé, coachs professionnels, suivi mesurable sur 12 mois.",
    url: "/academie",
    type: "website",
  },
};

export default function LandingPage() {
  return (
    <>
      <SiteHeader revealAfterHero />
      <main>
        {/* 1 — HOOK: hero with main pitch + single CTA */}
        <LandingHero
          vidalytics={{ embedId: "592beuUPiyoHLoQn", channel: "w8Yplnf_" }}
        />

        {/* 2 — PROOF: alumni gone pro (carousel) */}
        <ProsSection />

        {/* 3 — VIDEO TESTIMONIALS marquee (same as Notre Équipe page) */}
        <TestimonialsMarquee />

        {/* 4 — FORM: iClosed embed placeholder (moved up in the timeline) */}
        <IclosedFormPlaceholder />

        {/* 5 — FOUNDERS: who runs the academy */}
        <TeamBios />

        {/* 6 — STATS: quantified experience */}
        <StatsSection />

        {/* 7 — FAQ: answer common family objections */}
        <FaqSection />

        {/* 8 — LEAD MAGNET: the free roadmap-style freebie */}
        <FreebieSection />

        {/* 9 — FINAL CLOSE */}
        <CtaBanner />
      </main>
      <SiteFooter />
      <StickyMobileCta />
    </>
  );
}
