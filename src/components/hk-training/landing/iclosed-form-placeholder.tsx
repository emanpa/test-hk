import { Reveal } from "../reveal";
import { SectionLabel } from "../section-label";
import { IclosedEmbed } from "../iclosed-embed";

const ICLOSED_URL =
  "https://app.iclosed.io/e/hktrainingacademy/appel-de-s-lection-hk-training-academy";

type IclosedFormPlaceholderProps = {
  label?: string;
  title?: string;
  description?: string;
};

export function IclosedFormPlaceholder({
  label = "Candidature",
  title = "Réservez votre appel de sélection",
  description = "Choisissez un créneau qui vous convient — Coach Hakim et l'équipe vous rappellent pour comprendre votre profil et vous orienter vers le bon programme.",
}: IclosedFormPlaceholderProps) {
  return (
    <section
      id="iclosed-form"
      className="relative scroll-mt-24 overflow-hidden bg-background py-12 md:py-16"
    >
      {/* Soft brand glow behind the form */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 50% 35%, rgba(166,44,43,0.18) 0%, rgba(166,44,43,0.05) 45%, transparent 78%)",
        }}
      />

      <div className="section-container relative">
        <div className="mx-auto max-w-4xl">
          <Reveal className="mb-10 text-center md:mb-12">
            <div className="mb-4">
              <SectionLabel>{label}</SectionLabel>
            </div>
            <h2
              className="font-display text-3xl uppercase leading-[1.02] tracking-tight text-foreground md:text-4xl xl:text-5xl"
              style={{ textWrap: "balance" }}
            >
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-foreground-muted">
              {description}
            </p>
          </Reveal>

          <Reveal
            delay={90}
            className="relative overflow-hidden rounded-[24px] border border-brand-cta/25 bg-gradient-to-br from-[rgba(28,20,20,0.95)] via-[rgba(20,18,18,0.95)] to-[rgba(16,14,14,0.96)] shadow-[0_30px_70px_-30px_rgba(166,44,43,0.45),0_0_0_1px_rgba(237,230,216,0.05)]"
          >
            {/* Top brand accent line */}
            <span
              aria-hidden="true"
              className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-brand-cta to-transparent"
            />
            {/* Inside corner glow */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-brand-cta/15 blur-3xl"
            />

            <div className="relative p-3 sm:p-5 md:p-6">
              <div className="overflow-hidden rounded-[16px] bg-white shadow-[0_18px_44px_-18px_rgba(0,0,0,0.55)]">
                <IclosedEmbed
                  url={ICLOSED_URL}
                  title="Appel de Sélection HK Academy ⚽"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <p className="mt-6 text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground-muted">
              Sans engagement · Réponse sous 48h
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
