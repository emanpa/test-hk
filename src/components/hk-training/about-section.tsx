import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3, MapPin, Users } from "lucide-react";
import { SectionShell } from "./section-shell";
import { Reveal } from "./reveal";

const trainingDetails = [
  { icon: Clock3, label: "Durée", value: "1 heure" },
  { icon: Users, label: "Format", value: "Privé ou semi-privé" },
];

export function AboutSection() {
  return (
    <section id="academie" className="relative overflow-hidden bg-background">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(56% 64% at 70% 50%, rgba(166,44,43,0.18) 0%, rgba(166,44,43,0.06) 40%, transparent 72%), linear-gradient(180deg, rgba(255,255,255,0.02) 0%, transparent 50%)",
        }}
      />

      <SectionShell dark className="relative">
        <div className="relative mx-auto max-w-[88rem]">
          <div
            aria-hidden="true"
            className="absolute -inset-x-8 bottom-0 h-32 bg-brand-cta/10 blur-3xl"
          />

          <div className="relative overflow-hidden rounded-[34px] border border-brand-cta/20 shadow-[0_42px_120px_-46px_rgba(0,0,0,0.95)]">
            <div className="grid min-h-[48rem] lg:min-h-[54rem] lg:grid-cols-[1fr_1.1fr]">

              {/* Content column */}
              <div className="relative z-10 flex flex-col justify-center px-7 py-12 sm:px-10 xl:px-14 xl:py-16">
                {/* Subtle left accent bar */}
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-1/2 h-52 w-[2px] -translate-y-1/2 rounded-r-full bg-brand-cta/30"
                />

                <Reveal>
                  <div className="mb-6 flex flex-wrap items-center gap-3">
                    <div className="inline-flex min-h-11 items-center gap-2 rounded-full border border-brand-cta/35 bg-brand-cta/10 px-3 py-1.5">
                      <MapPin size={14} className="text-brand-cta" />
                      <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-brand-cta">
                        HK Training · Montréal
                      </span>
                    </div>

                    <span className="h-px min-w-10 flex-1 bg-brand-cta/45" />

                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-accent/80">
                      En personne sur le terrain
                    </span>
                  </div>

                  <h2
                    className="font-display text-[clamp(2.9rem,5.5vw,6rem)] uppercase leading-[0.88] tracking-tight text-foreground"
                    style={{ textWrap: "balance" }}
                  >
                    Êtes-vous de{" "}
                    <span className="text-brand-cta">Montréal&nbsp;?</span>
                  </h2>
                </Reveal>

                <Reveal delay={80}>
                  <p className="mt-6 max-w-[38rem] text-base leading-relaxed text-foreground-muted md:text-lg">
                    HK Training est la branche terrain de HK Academy : des séances
                    en personne pour les joueurs qui veulent travailler leurs gestes,
                    leur intensité et leurs décisions avec un vrai cadre de progression.
                  </p>
                </Reveal>

                <Reveal delay={140} className="mt-7 flex flex-col divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] sm:mt-8 sm:grid sm:grid-cols-2 sm:gap-3 sm:divide-y-0 sm:border-0 sm:bg-transparent sm:overflow-visible">
                  {trainingDetails.map(({ icon: Icon, label, value }) => (
                    <div
                      key={label}
                      className="flex items-center gap-4 px-4 py-3 sm:flex-col sm:items-start sm:gap-0 sm:min-h-[6.4rem] sm:rounded-2xl sm:border sm:border-white/10 sm:bg-white/[0.055] sm:p-4 sm:transition-colors sm:duration-200 sm:hover:bg-white/[0.085]"
                    >
                      <Icon size={18} className="shrink-0 text-brand-cta sm:mb-3" />
                      <div className="min-w-0 flex-1 sm:flex-initial">
                        <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-foreground-muted">
                          {label}
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-foreground sm:mt-1">
                          {value}
                        </p>
                      </div>
                    </div>
                  ))}
                </Reveal>

                <Reveal delay={190} className="mt-9 flex justify-center">
                  <Link
                    href="/contact"
                    className="group inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-brand-cta px-7 text-sm font-semibold uppercase tracking-wide text-white shadow-[0_18px_38px_-20px_rgba(166,44,43,0.85)] transition-all duration-240 hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-brand-cta-hover hover:text-background"
                  >
                    Réserver une séance
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-220 group-hover:translate-x-1"
                    />
                  </Link>
                </Reveal>
              </div>

              {/* Image column — fully visible, no heavy overlay */}
              <Reveal
                delay={80}
                effect="zoom"
                className="relative order-first min-h-[22rem] lg:order-last"
              >
                <Image
                  src="/media/seance-groupe.jpg"
                  alt="Groupe HK Training sur un terrain à Montréal"
                  fill
                  priority
                  className="object-cover object-[62%_18%]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />


                {/* Top + bottom vignette (mobile only) */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 lg:hidden"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(13,12,12,0.55) 0%, transparent 25%, transparent 72%, rgba(13,12,12,0.7) 100%)",
                  }}
                />

                {/* Red atmospheric glow */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-30"
                  style={{
                    background:
                      "radial-gradient(60% 55% at 55% 85%, rgba(166,44,43,0.45) 0%, transparent 70%)",
                  }}
                />

              </Reveal>

            </div>
          </div>
        </div>
      </SectionShell>
    </section>
  );
}
