import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionLabel } from "./section-label";
import { Reveal } from "./reveal";
import { BrandLogo } from "./brand-logo";

type CtaBannerProps = {
  logoVariant?: "academy" | "training";
  label?: string;
  title?: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string | null;
};

export function CtaBanner({
  logoVariant = "academy",
  label = "Investissez dans votre enfant",
  title = "Rejoignez l'Académie",
  description = "Prenez le premier pas vers un accompagnement qui fait vraiment la différence. Réservez votre appel de sélection avec Coach Hakim.",
  primaryHref = "/training#iclosed-form",
  primaryLabel = "Candidater maintenant",
  secondaryHref = "#academie",
  secondaryLabel = "Rejoignez l'Académie",
}: CtaBannerProps) {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Football field background */}
      <div className="absolute inset-0">
        <Image
          src="/media/football-field.png"
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
          aria-hidden="true"
        />
        {/* Symmetric top + bottom fade */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #181717 0%, rgba(24,23,23,0.3) 20%, rgba(24,23,23,0) 40%)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(24,23,23,0) 60%, rgba(24,23,23,0.3) 80%, #181717 100%)" }} />
        {/* Left + right fade */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, #181717 0%, rgba(24,23,23,0) 30%)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(270deg, #181717 0%, rgba(24,23,23,0) 30%)" }} />
        {/* Centre darkening so text stays readable */}
        <div className="absolute inset-0 bg-[rgba(24,23,23,0.45)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 py-16 md:py-20 lg:py-24">
        <Reveal>
          <BrandLogo
            variant={logoVariant}
            className="mx-auto mb-7 w-28 opacity-90 md:w-32"
          />
          <SectionLabel>{label}</SectionLabel>
          <h2 className="font-display text-5xl md:text-7xl xl:text-8xl uppercase leading-[0.95] tracking-tight text-foreground mt-4 mb-6 max-w-5xl mx-auto">
            {title}
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-foreground-muted max-w-[32rem] mx-auto mb-10">
            {description}
          </p>
        </Reveal>
        <Reveal delay={200} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={primaryHref}
            className="group inline-flex items-center justify-center h-14 px-8 rounded-full bg-brand-cta text-white text-base font-semibold uppercase tracking-wide shadow-[var(--shadow-subtle)] transition-all duration-240 hover:bg-brand-cta-hover hover:text-background hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-[var(--shadow-premium)] gap-2"
          >
            {primaryLabel}
            <ArrowRight size={18} className="transition-transform duration-220 group-hover:translate-x-1" />
          </Link>
          {secondaryLabel && (
            <Link
              href={secondaryHref}
              className="inline-flex items-center justify-center h-14 px-8 rounded-full bg-[#2a2725] border border-white/10 text-foreground text-base font-semibold uppercase tracking-wide transition-all duration-240 hover:bg-[#343130] hover:-translate-y-0.5 hover:scale-[1.02]"
            >
              {secondaryLabel}
            </Link>
          )}
        </Reveal>
      </div>
    </section>
  );
}
