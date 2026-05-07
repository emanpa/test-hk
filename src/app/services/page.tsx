import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";
import { SiteHeader } from "@/components/hk-training/site-header";
import { SiteFooter } from "@/components/hk-training/site-footer";
import { StickyMobileCta } from "@/components/hk-training/sticky-mobile-cta";
import { CtaBanner } from "@/components/hk-training/cta-banner";
import { ServicesProgramme } from "@/components/hk-training/services-programme";
import { AboutSection } from "@/components/hk-training/about-section";

const socials = [
  {
    label: "Instagram",
    href: "https://instagram.com/hk.academy_",
    icon: FaInstagram,
  },
  {
    label: "TikTok",
    href: "https://tiktok.com/@hk.academy_",
    icon: FaTiktok,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@hkacademy_training",
    icon: FaYoutube,
  },
];

export const metadata = {
  title: "Services & programmes",
  description:
    "Découvrez les programmes d'entraînement de HK Academy : technique, préparation physique, mental, tactique, nutrition et suivi 360°.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services & programmes — HK Academy",
    description:
      "Programmes d'entraînement HK Academy : technique, physique, mental, tactique, nutrition et suivi 360°.",
    url: "/services",
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="relative w-full min-h-[100svh] flex items-center justify-center overflow-hidden bg-background">
          {/* Background image */}
          <Image
            src="/media/background-services.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            unoptimized
            className="object-cover"
            aria-hidden="true"
          />

          {/* Overall legibility wash */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(24,23,23,0.45) 0%, rgba(24,23,23,0.5) 40%, rgba(24,23,23,0.55) 70%)",
            }}
          />
          {/* Bottom — image dissolves to page background before section ends */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(24,23,23,0) 55%, rgba(24,23,23,0.7) 78%, #181717 95%)",
            }}
          />
          {/* Top — just enough to show the nav */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(24,23,23,0.5) 0%, rgba(24,23,23,0) 18%)",
            }}
          />

          {/* Content */}
          <div className="relative z-10 section-container pt-28 pb-20 md:pt-32 md:pb-28 text-center">
            {/* Eyebrow */}
            <div className="mb-8 md:mb-10">
              <p className="eyebrow-label eyebrow-label--hero">
                Nos programmes
              </p>
            </div>

            {/* Headline */}
            <h1 className="font-display uppercase text-brand-cta leading-[0.9] tracking-tight text-[15vw] md:text-[12vw] xl:text-[10.5rem] mb-8 md:mb-10">
              Des services
              <br />
              sur-mesure
            </h1>

            {/* Subheadline */}
            <p className="mx-auto max-w-2xl text-base md:text-lg leading-relaxed text-foreground mb-10 md:mb-12">
              Une méthodologie 360° conçue pour faire progresser votre enfant —
              technique, physique, mental et stratégique. Chaque programme est
              pensé pour le niveau professionnel.
            </p>

            {/* CTA */}
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 h-13 px-8 rounded-full bg-brand-cta text-white text-sm font-semibold uppercase tracking-wide shadow-[var(--shadow-subtle)] transition-all duration-240 hover:bg-brand-cta-hover hover:text-background hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-[var(--shadow-premium)]"
            >
              Appel de sélection
              <ArrowRight
                size={16}
                className="transition-transform duration-220 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </section>

        <ServicesProgramme />

        <AboutSection />

        {/* Socials */}
        <section className="bg-background py-20 md:py-28">
          <div className="section-container max-w-5xl text-center">
            <p className="eyebrow-label mb-6">
              Suivez le quotidien de l&apos;académie
            </p>
            <h2 className="font-display uppercase text-foreground text-3xl md:text-4xl xl:text-5xl leading-[1.05] tracking-tight mb-10 md:mb-12">
              Du contenu chaque jour sur nos réseaux
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-center gap-3 h-16 rounded-2xl border border-border-subtle bg-card-elevated text-foreground transition-all duration-240 hover:-translate-y-0.5 hover:border-brand-cta/40 hover:text-brand-cta"
                  >
                    <s.icon size={22} />
                    <span className="text-sm font-bold uppercase tracking-[0.22em]">
                      {s.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Final CTA */}
        <CtaBanner />
      </main>
      <SiteFooter />
      <StickyMobileCta />
    </>
  );
}
