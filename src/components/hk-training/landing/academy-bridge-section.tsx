import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Brain,
  ClipboardCheck,
  Dumbbell,
  ShieldCheck,
} from "lucide-react";
import { Reveal } from "../reveal";

const details = [
  {
    icon: ClipboardCheck,
    label: "Suivi complet",
    value: "Technique, tactique et objectifs",
  },
  {
    icon: Dumbbell,
    label: "Corps prêt",
    value: "Physique, nutrition et prévention",
  },
  {
    icon: Brain,
    label: "Mentalité",
    value: "Confiance, discipline et régularité",
  },
];

export function AcademyBridgeSection() {
  return (
    <section className="relative overflow-hidden bg-background py-12 md:py-16">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(55%_55%_at_24%_50%,rgba(166,44,43,0.16),transparent_68%)]"
      />

      <div className="section-container relative z-10">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[28px] border border-brand-cta/20 bg-card/55 shadow-[var(--shadow-premium)] lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal className="flex min-h-[34rem] flex-col justify-center px-6 py-10 sm:px-8 md:px-12 lg:py-16">
            <div className="mb-8 flex flex-wrap items-center gap-4">
              <div className="inline-flex min-h-11 items-center gap-2 rounded-full border border-brand-cta/35 bg-brand-cta/10 px-4 text-[10px] font-bold uppercase tracking-[0.28em] text-brand-cta">
                <ShieldCheck size={14} />
                HK Academy
              </div>
              <div className="hidden h-px w-12 bg-brand-cta/55 sm:block" />
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-foreground-muted">
                Accompagnement plus poussé
              </p>
            </div>

            <h2
              className="font-display text-[clamp(2.75rem,9vw,6rem)] uppercase leading-[0.92] tracking-tight text-foreground"
              style={{ textWrap: "balance" }}
            >
              Besoin d&apos;un{" "}
              <span className="block text-brand-cta">suivi 360&nbsp;?</span>
            </h2>

            <p className="mt-7 max-w-[42rem] text-base leading-relaxed text-foreground-muted sm:text-lg">
              HK Academy est le parcours complet pour les joueurs qui veulent
              être accompagnés au-delà de la séance terrain : technique,
              physique, mental, nutrition, prévention, tactique, opportunités
              et suivi régulier.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {details.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="rounded-[16px] border border-border-subtle bg-white/[0.035] p-4"
                >
                  <Icon className="mb-4 text-brand-cta" size={18} />
                  <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-foreground-muted">
                    {label}
                  </p>
                  <p className="mt-2 text-sm font-bold text-foreground sm:text-base">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex justify-center lg:justify-start">
              <Link
                href="/academie"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-cta px-7 text-sm font-bold uppercase tracking-wide text-white shadow-[0_18px_36px_-18px_rgba(166,44,43,0.82)] transition-all duration-240 hover:-translate-y-0.5 hover:bg-brand-cta-hover hover:text-background"
              >
                Découvrir HK Academy
                <ArrowRight
                  size={16}
                  className="transition-transform duration-220 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120} className="relative min-h-[24rem] lg:min-h-[44rem]">
            <Image
              src="/media/hakim-mastias.jpg"
              alt="Coach Hakim avec un joueur accompagné par HK"
              fill
              sizes="(min-width: 1024px) 52vw, 100vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent lg:bg-gradient-to-r lg:from-background/15 lg:via-transparent lg:to-transparent"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
