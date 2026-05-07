import Image from "next/image";
import { SectionLabel } from "./section-label";
import { CountUp } from "./count-up";
import { Reveal } from "./reveal";

type Stat = {
  end: number;
  suffix: string;
  label: string;
  description: string;
  /** Optional override for the desktop display size (defaults to text-8xl xl:text-9xl). */
  sizeClassName?: string;
};

const statsLeft: Stat[] = [
  {
    end: 300,
    suffix: "+",
    label: "Joueurs pro accompagnés",
    description:
      "Des joueurs professionnels qui ont travaillé avec Coach Hakim et le staff HK sur le terrain.",
  },
  {
    end: 2,
    suffix: "+",
    label: "Divisions montées en moyenne",
    description:
      "Progression observée chez les joueurs qui appliquent les corrections avec régularité.",
  },
];

const statsRight: Stat[] = [
  {
    end: 5,
    suffix: "★",
    label: "Satisfaction des parents",
    description:
      "Des familles qui voient un cadre clair, des corrections concrètes et une meilleure confiance.",
  },
  {
    end: 370000,
    suffix: "+",
    label: "Abonnés",
    description:
      "Une communauté qui suit Coach Hakim au quotidien sur Instagram, TikTok et YouTube.",
    sizeClassName: "text-6xl xl:text-7xl",
  },
];

type StatsSectionProps = {
  label?: string;
  title?: string;
  description?: React.ReactNode;
  leftStats?: Stat[];
  rightStats?: Stat[];
};

export function StatsSection({
  label = "Notre expérience, quantifiée",
  title = "Des chiffres qui parlent",
  description = (
    <>
      Chacun de ces chiffres représente une histoire de{" "}
      <span className="text-brand-accent">progrès</span>, de{" "}
      <span className="text-brand-accent">discipline</span>, et
      d&apos;<span className="text-brand-accent">amour</span> pour le jeu chez HK Academy.
    </>
  ),
  leftStats = statsLeft,
  rightStats = statsRight,
}: StatsSectionProps) {
  const allStats = [...leftStats, ...rightStats];

  return (
    <section className="relative overflow-hidden bg-background">
      {/* Ambient brand glow — only visible behind the desktop layout */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
      >
        <div
          className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(166,44,43,0.22), rgba(166,44,43,0) 70%)",
            filter: "blur(20px)",
          }}
        />
        <div
          className="absolute left-[10%] top-[10%] h-[18rem] w-[18rem] rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(240,184,182,0.08), transparent 70%)",
            filter: "blur(40px)",
          }}
        />
      </div>


      {/* ── MOBILE: stacked — header / image / stats ── */}
      <div className="lg:hidden pt-14 pb-14">

        <Reveal className="section-container mb-8">
          <div className="mb-4">
            <SectionLabel>{label}</SectionLabel>
          </div>
          <h2 className="font-display text-3xl uppercase leading-[1.02] tracking-tight text-foreground">
            {title}
          </h2>
          <p className="mt-4 max-w-[28rem] text-base leading-relaxed text-foreground-muted">
            {description}
          </p>
        </Reveal>

        {/* Image — fully visible portrait card */}
        <Reveal delay={80}>
          <div className="section-container">
            <div
              className="relative mx-auto w-full max-w-[22rem] rounded-[24px] overflow-hidden border border-brand-cta/20"
              style={{ aspectRatio: "3 / 4" }}
            >
              <Image
                src="/media/hakim-ilyan.jpg"
                alt="Coach Hakim avec un joueur"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 88vw, 420px"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(60% 50% at 15% 85%, rgba(166,44,43,0.35), transparent 65%)",
                }}
              />
            </div>
          </div>
        </Reveal>

        {/* Stats grid — 2×2, all 4 stats */}
        <div className="section-container mt-8 grid grid-cols-2 gap-x-6 gap-y-7">
          {allStats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 80}>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-brand-accent mb-2 leading-snug">{stat.label}</p>
              <p className="font-display text-5xl uppercase leading-none text-foreground">
                <CountUp
                  end={stat.end}
                  suffix={stat.suffix}
                  suffixClassName="text-brand-cta"
                />
              </p>
            </Reveal>
          ))}
        </div>

      </div>

      {/* ── DESKTOP: image in center, 2 stats each side ── */}
      <div className="hidden lg:block py-16 xl:py-20">
        <div className="section-container">
          {/* Centered header */}
          <Reveal className="mb-10 text-center">
            <div className="mb-4">
              <SectionLabel>{label}</SectionLabel>
            </div>
            <h2 className="font-display text-4xl uppercase leading-[1.02] tracking-tight text-foreground xl:text-5xl">
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-[34rem] text-lg leading-relaxed text-foreground-muted">
              {description}
            </p>
          </Reveal>

          {/* 3-column: stats | image | stats */}
          <div className="grid grid-cols-[1fr_auto_1fr] gap-8 xl:gap-12 items-center">

            {/* Left column: stats — right-aligned */}
            <div className="flex flex-col gap-8 items-end text-right">
              {leftStats.map((stat, i) => (
                <Reveal key={stat.label} delay={i * 120}>
                  <p className={`font-display ${stat.sizeClassName ?? "text-8xl xl:text-9xl"} uppercase leading-none tracking-tight text-foreground`}>
                    <CountUp
                      end={stat.end}
                      suffix={stat.suffix}
                      suffixClassName="text-brand-cta"
                    />
                  </p>
                  <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-brand-accent mt-3 mb-1">
                    <span aria-hidden="true" className="h-[2px] w-6 bg-brand-cta" />
                    {stat.label}
                  </p>
                  <p className="text-sm leading-relaxed text-foreground-muted max-w-[200px] ml-auto">{stat.description}</p>
                </Reveal>
              ))}
            </div>

            {/* Center image */}
            <Reveal className="relative w-[340px] xl:w-[400px]" delay={100}>
              {/* Soft red bloom behind the portrait */}
              <div
                aria-hidden="true"
                className="absolute -inset-8 rounded-[32px] pointer-events-none"
                style={{
                  background:
                    "radial-gradient(closest-side, rgba(166,44,43,0.35), rgba(166,44,43,0) 70%)",
                  filter: "blur(24px)",
                }}
              />
              {/* Gradient ring wrapper */}
              <div
                className="relative aspect-[3/4] rounded-[26px] p-[1.5px] shadow-[var(--shadow-showcase)]"
                style={{
                  background:
                    "linear-gradient(160deg, rgba(240,184,182,0.45) 0%, rgba(166,44,43,0.6) 40%, rgba(24,23,23,0.2) 100%)",
                }}
              >
                <div className="relative h-full w-full rounded-[24px] overflow-hidden">
                  <Image
                    src="/media/hakim-ilyan.jpg"
                    alt="Coach Hakim Mastias"
                    fill
                    className="object-cover object-top"
                    sizes="420px"
                  />
                  {/* Brand red wash in corner for warmth */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 mix-blend-overlay pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(60% 50% at 15% 85%, rgba(166,44,43,0.45), transparent 65%)",
                    }}
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(ellipse at 50% 50%, rgba(24,23,23,0) 50%, rgba(24,23,23,0.4) 100%)",
                    }}
                  />
                </div>
              </div>
            </Reveal>

            {/* Right column: stats — left-aligned */}
            <div className="flex flex-col gap-8 items-start text-left">
              {rightStats.map((stat, i) => (
                <Reveal key={stat.label} delay={i * 120 + 60}>
                  <p className={`font-display ${stat.sizeClassName ?? "text-8xl xl:text-9xl"} uppercase leading-none tracking-tight text-foreground`}>
                    <CountUp
                      end={stat.end}
                      suffix={stat.suffix}
                      suffixClassName="text-brand-cta"
                    />
                  </p>
                  <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-brand-accent mt-3 mb-1">
                    <span aria-hidden="true" className="h-[2px] w-6 bg-brand-cta" />
                    {stat.label}
                  </p>
                  <p className="text-sm leading-relaxed text-foreground-muted max-w-[200px]">{stat.description}</p>
                </Reveal>
              ))}
            </div>

          </div>
        </div>
      </div>

    </section>
  );
}
