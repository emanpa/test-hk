import type { Metadata } from "next";
import { SiteHeader } from "@/components/hk-training/site-header";
import { Hero } from "@/components/hk-training/hero";
import { AboutSection } from "@/components/hk-training/about-section";
import { StatsSection } from "@/components/hk-training/stats-section";
import { ProsSection } from "@/components/hk-training/pros-section";
import { FaqSection } from "@/components/hk-training/faq-section";
import { FreebieSection } from "@/components/hk-training/freebie-section";
import { SiteFooter } from "@/components/hk-training/site-footer";
import { StickyMobileCta } from "@/components/hk-training/sticky-mobile-cta";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://hk-academy.ca";

export const metadata: Metadata = {
  title: "HK Academy | Académie football en ligne francophone",
  description:
    "L'académie de football digitale #1 de la francophonie. Accompagnement 360° avec Coach Hakim — technique, physique, mental, tactique — pour les joueurs ambitieux de 11 à 22 ans.",
  alternates: { canonical: "/" },
  openGraph: {
    url: SITE_URL,
    title: "HK Academy | Académie football en ligne francophone",
    description:
      "Accompagnement 360° avec Coach Hakim — technique, physique, mental, tactique — pour les joueurs ambitieux de 11 à 22 ans.",
  },
};

const homepageJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "HK Academy",
      alternateName: "HK Training",
      url: SITE_URL,
      logo: `${SITE_URL}/media/hk-academy-logo.png`,
      sameAs: [
        "https://instagram.com/hk.academy_",
        "https://tiktok.com/@hk.academy_",
        "https://www.youtube.com/@hkacademy_training",
      ],
      founder: {
        "@type": "Person",
        name: "Coach Hakim",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "HK Academy",
      inLanguage: "fr-CA",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "SportsActivityLocation",
      "@id": `${SITE_URL}/#localbusiness`,
      name: "HK Training",
      description:
        "Entraînements de football privés et semi-privés en personne à Montréal avec Coach Hakim et le staff HK.",
      url: `${SITE_URL}/training`,
      image: `${SITE_URL}/media/team.png`,
      areaServed: {
        "@type": "City",
        name: "Montréal",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Montréal",
        addressRegion: "QC",
        addressCountry: "CA",
      },
      sport: "Football",
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageJsonLd) }}
      />
      <SiteHeader />
      <main>
        <Hero />
        <ProsSection />
        <AboutSection />
        <StatsSection />
        <FaqSection />
        <FreebieSection />
      </main>
      <SiteFooter />
      <StickyMobileCta />
    </>
  );
}
