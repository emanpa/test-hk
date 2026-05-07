import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TestimonialsMarquee } from "@/components/hk-training/testimonials-marquee";
import { SiteHeader } from "@/components/hk-training/site-header";
import { FounderSection } from "@/components/hk-training/founder-section";
import { CtaBanner } from "@/components/hk-training/cta-banner";
import { SiteFooter } from "@/components/hk-training/site-footer";
import { StickyMobileCta } from "@/components/hk-training/sticky-mobile-cta";

const coaches = [
  {
    name: "Abdullah",
    role: "Coach technique",
    experience: "10+ ans en développement de jeunes joueurs, ex-entraîneur académie semi-pro.",
    image: "/media/staff/abdullah.jpg",
    linkedin: "https://linkedin.com/",
  },
  {
    name: "Jean-Philippe",
    role: "Coach préparation physique",
    experience: "Préparateur athlétique, spécialisé dans la performance des 13-18 ans.",
    image: "/media/staff/jean-philippe.png",
    linkedin: "https://linkedin.com/",
  },
  {
    name: "Kenny",
    role: "Coach mental",
    experience: "Accompagnement mental et gestion de la pression pour joueurs en développement.",
    image: "/media/staff/kenny.jpg",
    linkedin: "https://linkedin.com/",
  },
  {
    name: "Momo",
    role: "Coach technique",
    experience: "Ex-joueur professionnel, focus sur la technique individuelle et la prise de décision.",
    image: "/media/staff/momo.png",
    linkedin: "https://linkedin.com/",
  },
];

export const metadata = {
  title: "Notre Staff — Coach Hakim & l'équipe",
  description:
    "Rencontrez Coach Hakim Amrandi et l'équipe derrière HK Academy, l'académie digitale francophone #1.",
  alternates: { canonical: "/notre-staff" },
  openGraph: {
    title: "Notre Staff — Coach Hakim & l'équipe HK Academy",
    description:
      "Rencontrez Coach Hakim et l'équipe derrière HK Academy, l'académie digitale francophone #1.",
    url: "/notre-staff",
    type: "website",
  },
};

export default function EquipePage() {
  return (
    <>
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="relative w-full min-h-[100svh] flex items-center justify-center overflow-hidden bg-background">
          {/* Background image */}
          <Image
            src="/media/background-team.jpg"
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
                Derrière l&apos;académie
              </p>
            </div>

            {/* Headline */}
            <h1 className="font-display uppercase text-brand-cta leading-[0.9] tracking-tight text-[15vw] md:text-[12vw] xl:text-[10.5rem] mb-8 md:mb-10">
              Rencontrez
              <br />
              l&apos;équipe
            </h1>

            {/* Subheadline */}
            <p className="mx-auto max-w-2xl text-base md:text-lg leading-relaxed text-foreground mb-10 md:mb-12">
              Des coachs professionnels et un fondateur exigeant, unis autour
              d&apos;une même mission : faire progresser votre enfant au niveau
              des pros.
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

        <FounderSection />

        {/* Coaches grid */}
        <section className="relative overflow-hidden py-20 md:py-28">
          {/* Background image */}
          <Image
            src="/media/background-coaches.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
            aria-hidden="true"
          />
          {/* Legibility wash */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[rgba(24,23,23,0.72)]"
          />
          {/* Fade to page bg top + bottom */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, #181717 0%, rgba(24,23,23,0) 15%, rgba(24,23,23,0) 85%, #181717 100%)",
            }}
          />

          <div className="relative z-10 section-container">
            <div className="text-center max-w-4xl mx-auto mb-14 md:mb-16">
              <div className="mb-6">
                <p className="eyebrow-label">
                  Nos coachs
                </p>
              </div>
              <h2 className="font-display uppercase text-foreground text-3xl md:text-4xl xl:text-5xl leading-[1.05] tracking-tight">
                Rencontrez l&apos;équipe dévouée au succès de votre enfant
              </h2>
            </div>

            <ul
              id="all-coaches"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
            >
              {coaches.map((coach) => (
                <li key={coach.name}>
                  <article className="group flex flex-col h-full rounded-2xl overflow-hidden bg-card-elevated border border-border-subtle">
                    <div className="relative aspect-[3/4] w-full overflow-hidden">
                      <Image
                        src={coach.image}
                        alt={coach.name}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="font-display uppercase text-foreground text-xl leading-tight tracking-tight mb-2">
                        {coach.name}
                      </h3>
                      <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-cta mb-4">
                        {coach.role}
                      </p>
                      <p className="text-sm leading-relaxed text-foreground-muted">
                        <span className="font-bold uppercase tracking-wider text-foreground/80 mr-1">
                          Expérience :
                        </span>
                        {coach.experience}
                      </p>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <TestimonialsMarquee />

        {/* Team growing teaser */}
        <section className="bg-background py-20 md:py-28">
          <div className="section-container max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-cta/35 bg-brand-cta/10 mb-8">
              <span className="w-2 h-2 rounded-full bg-brand-cta animate-pulse" />
              <span className="text-[11px] md:text-xs font-bold uppercase tracking-[0.32em] text-brand-accent">
                Bientôt — nouveaux coachs
              </span>
            </div>
            <h2 className="font-display uppercase text-foreground text-3xl md:text-4xl xl:text-5xl leading-[1.05] tracking-tight mb-6">
              L&apos;équipe s&apos;agrandit
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-foreground-muted mb-10">
              Pour répondre à la demande croissante des familles francophones, de
              nouveaux coachs spécialisés rejoindront bientôt l&apos;académie —
              préparateurs physiques, coachs mentaux et experts techniques triés sur
              le volet.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-brand-cta text-white text-sm font-semibold uppercase tracking-wide shadow-[var(--shadow-subtle)] transition-all duration-240 hover:bg-brand-cta-hover hover:text-background hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-[var(--shadow-premium)]"
            >
              Restez informés
              <ArrowRight
                size={14}
                className="transition-transform duration-220 group-hover:translate-x-1"
              />
            </Link>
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
