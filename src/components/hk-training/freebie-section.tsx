import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { SectionShell } from "./section-shell";
import { Reveal } from "./reveal";

const LOOM_SHARE_URL =
  "https://www.loom.com/share/edfdbeb238af42e1b26150a1354ac3dc";
const LOOM_EMBED_URL =
  "https://www.loom.com/embed/edfdbeb238af42e1b26150a1354ac3dc?hide_owner=true&hide_share=true&hide_title=true&hideEmbedTopBar=true";

export function FreebieSection() {
  return (
    <section className="relative bg-background pb-12 md:pb-16">
      <SectionShell dark className="relative">
        <div className="relative mx-auto max-w-3xl lg:max-w-5xl">
          {/* Soft brand-cta glow behind the card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 -inset-y-10 -z-0"
            style={{
              background:
                "radial-gradient(60% 70% at 50% 50%, rgba(166,44,43,0.22) 0%, rgba(166,44,43,0.08) 45%, transparent 75%)",
              filter: "blur(20px)",
            }}
          />

          <div className="relative mt-6 overflow-hidden rounded-[22px] border border-brand-cta/25 bg-gradient-to-br from-[rgba(28,20,20,0.92)] via-[rgba(20,18,18,0.92)] to-[rgba(16,14,14,0.95)] px-5 py-7 shadow-[0_30px_70px_-30px_rgba(166,44,43,0.45),0_0_0_1px_rgba(237,230,216,0.05)] sm:px-8 sm:py-8">
            {/* Top accent gradient line */}
            <span
              aria-hidden="true"
              className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-brand-cta to-transparent"
            />
            {/* Subtle corner glow inside the card */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-cta/15 blur-3xl"
            />

            {/* Gratuit chip */}
            <div className="absolute right-4 top-4 z-20 sm:right-5 sm:top-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-cta/50 bg-brand-cta/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-white shadow-[0_8px_22px_-6px_rgba(166,44,43,0.7)] backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-white/90" />
                Cadeau gratuit
              </span>
            </div>

            <div className="relative grid items-center gap-6 pt-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] sm:gap-10 sm:pt-0">
              <Reveal delay={70} className="min-w-0 text-center sm:text-left">
                <p className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.28em] text-brand-cta">
                  <Play size={11} className="fill-current" />
                  Vidéo offerte par Coach Hakim
                </p>
                <p className="font-display text-[clamp(1.5rem,3vw,2.25rem)] uppercase leading-[1.05] tracking-tight text-foreground">
                  Les 5 étapes pour{" "}
                  <span className="text-brand-cta">exceller</span>{" "}
                  sur le terrain
                </p>
                <p className="mx-auto mt-3 max-w-[28rem] text-sm leading-relaxed text-foreground-muted sm:mx-0 sm:text-base">
                  Préparer ton environnement, visualiser tes actions, fixer
                  tes objectifs, encourager tes coéquipiers et gérer les
                  erreurs — la routine concrète de Coach Hakim, accessible
                  gratuitement et sans formulaire.
                </p>

                <Link
                  href={LOOM_SHARE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand-cta px-6 text-sm font-semibold uppercase tracking-wide text-white shadow-[0_14px_32px_-14px_rgba(166,44,43,0.85)] transition-all duration-240 hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-brand-cta-hover hover:text-background"
                >
                  Regarder sur Loom
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-220 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </Reveal>

              <Reveal delay={120} className="relative">
                <div className="relative aspect-video w-full overflow-hidden rounded-[14px] border border-white/10 bg-black shadow-[0_22px_55px_-22px_rgba(0,0,0,0.9)]">
                  <iframe
                    src={LOOM_EMBED_URL}
                    title="Cadeau gratuit — Coach Hakim"
                    frameBorder={0}
                    allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
                    allowFullScreen
                    loading="lazy"
                    className="absolute inset-0 h-full w-full"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </SectionShell>
    </section>
  );
}
