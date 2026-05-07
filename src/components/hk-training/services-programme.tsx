"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Target,
  Activity,
  Brain,
  Apple,
  Shield,
  Dumbbell,
  LayoutGrid,
  Sparkles,
  TrendingUp,
  Phone,
  Users,
  ArrowRight,
  Check,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/cn";

gsap.registerPlugin(ScrollTrigger);

type Service = {
  num: string;
  name: string;
  tagline: string;
  desc: string;
  cadence: string;
  owner: string;
  icon: LucideIcon;
  media?: { type: "image" | "video"; src: string };
};

const services: Service[] = [
  {
    num: "01",
    name: "Plan technique",
    tagline: "Le geste. Décortiqué.",
    desc: "Précision du geste, qualité du premier contact, prise de décision sous pression. Chaque mouvement filmé, analysé, corrigé.",
    cadence: "Vidéo-analyse hebdomadaire",
    owner: "Coach technique dédié",
    icon: Target,
    media: { type: "video", src: "/media/services/1.mov" },
  },
  {
    num: "02",
    name: "Physique",
    tagline: "Un corps qui suit.",
    desc: "Condition physique globale, mobilité, capacités cardio et récupération. La base athlétique d'un joueur qui ne casse pas.",
    cadence: "Bilan mensuel + suivi continu",
    owner: "Préparateur athlétique",
    icon: Activity,
    media: { type: "video", src: "/media/services/2.mp4" },
  },
  {
    num: "03",
    name: "Plan mental",
    tagline: "Performer quand ça compte.",
    desc: "Gestion de la pression, confiance, concentration. Le joueur apprend à rester lucide dans les moments décisifs.",
    cadence: "Sessions 1-à-1 bimensuelles",
    owner: "Coach mental",
    icon: Brain,
    media: { type: "image", src: "/media/services/3.jpg" },
  },
  {
    num: "04",
    name: "Nutrition",
    tagline: "Le carburant du performeur.",
    desc: "Plans alimentaires construits pour la performance et la récupération. Ce qui se passe dans l'assiette compte autant que sur le terrain.",
    cadence: "Plan ajusté chaque mois",
    owner: "Nutritionniste sportif",
    icon: Apple,
    media: { type: "image", src: "/media/services/4.PNG" },
  },
  {
    num: "05",
    name: "Prévention des blessures",
    tagline: "Protégé sur la durée.",
    desc: "Protocoles de prévention, mobilité fonctionnelle et récupération active. On construit un athlète qui dure, pas qui casse.",
    cadence: "Routine mobilité quotidienne",
    owner: "Préparateur athlétique",
    icon: Shield,
    media: { type: "image", src: "/media/services/5.jpg" },
  },
  {
    num: "06",
    name: "Préparation physique",
    tagline: "Explosif. Puissant. Endurant.",
    desc: "Vitesse, explosivité, force, endurance. Programmes de S&C individualisés au poste, à la morphologie et au niveau du joueur.",
    cadence: "3 séances S&C / semaine",
    owner: "Préparateur athlétique",
    icon: Dumbbell,
    media: { type: "video", src: "/media/services/6.mov" },
  },
  {
    num: "07",
    name: "Côté tactique",
    tagline: "L'intelligence des pros.",
    desc: "Lecture de jeu, positionnement, placement en système. Développer le cerveau footballistique d'un joueur de haut niveau.",
    cadence: "Décryptage de match hebdomadaire",
    owner: "Analyste tactique",
    icon: LayoutGrid,
    media: { type: "image", src: "/media/services/7.png" },
  },
  {
    num: "08",
    name: "Création d'opportunités",
    tagline: "Des portes qui s'ouvrent.",
    desc: "Mise en relation avec des clubs, structures et partenaires. On ouvre activement des portes — on n'attend pas que la chance passe.",
    cadence: "Mise en relation active",
    owner: "Coach Hakim Amrandi",
    icon: Sparkles,
  },
  {
    num: "09",
    name: "Suivi de la progression",
    tagline: "Mesurer pour progresser.",
    desc: "Progrès mesurés semaine après semaine. Ajustement continu du plan en fonction de données concrètes, pas d'intuitions.",
    cadence: "Dashboard en temps réel",
    owner: "L'app HK Academy",
    icon: TrendingUp,
  },
  {
    num: "10",
    name: "Appels avec joueurs pros",
    tagline: "Apprendre de ceux qui y sont.",
    desc: "Appels directs avec des joueurs professionnels. Le joueur apprend la réalité du métier de la bouche de ceux qui le vivent.",
    cadence: "1 appel invité / mois",
    owner: "Réseau pro HK",
    icon: Phone,
  },
];

const features = [
  "Accès illimité à l'application HK",
  "Plans d'entraînement 100 % personnalisés",
  "Appels de suivi hebdomadaires",
  "Mentor personnel + communauté d'athlètes",
];

const DESKTOP_SCROLL_QUERY =
  "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
const HEADER_OFFSET = 96;
const EASE = "cubic-bezier(0.22,1,0.36,1)";

function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      if (typeof window === "undefined") return () => {};
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onStoreChange);
      return () => mq.removeEventListener("change", onStoreChange);
    },
    [query],
  );
  const getSnapshot = useCallback(
    () =>
      typeof window === "undefined" ? false : window.matchMedia(query).matches,
    [query],
  );
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function ServicesProgramme() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const isEnhancedDesktop = useMediaQuery(DESKTOP_SCROLL_QUERY);

  // GSAP pin + scrub through services
  useEffect(() => {
    if (!isEnhancedDesktop) return;
    const trigger = triggerRef.current;
    const pin = pinRef.current;
    if (!trigger || !pin) return;

    const sync = (progress: number) => {
      const idx = Math.min(
        services.length - 1,
        Math.floor(progress * services.length),
      );
      if (idx !== activeIndexRef.current) {
        activeIndexRef.current = idx;
        setActiveIndex(idx);
      }
    };

    const st = ScrollTrigger.create({
      trigger,
      start: `top top+=${HEADER_OFFSET}`,
      end: () =>
        `+=${Math.max(window.innerHeight * 1.8, services.length * 220)}`,
      pin,
      pinSpacing: true,
      scrub: 0.6,
      anticipatePin: 1,
      fastScrollEnd: true,
      invalidateOnRefresh: true,
      onUpdate: (self) => sync(self.progress),
      onRefresh: (self) => sync(self.progress),
    });
    scrollTriggerRef.current = st;

    return () => {
      st.kill();
      scrollTriggerRef.current = null;
      activeIndexRef.current = 0;
    };
  }, [isEnhancedDesktop]);

  // Click-to-jump — scrolls to the point in the scrub that activates a service
  const jumpToService = useCallback((index: number) => {
    const st = scrollTriggerRef.current;
    if (!st) return;
    const ratio = services.length > 1 ? index / services.length : 0;
    // Land just inside the band for this index (+ small offset past the floor boundary)
    const target = st.start + (st.end - st.start) * (ratio + 0.5 / services.length);
    window.scrollTo({ top: target, behavior: "smooth" });
  }, []);

  const active = services[activeIndex];
  const progressPercent =
    services.length > 1 ? (activeIndex / (services.length - 1)) * 100 : 100;

  return (
    <section className="relative overflow-hidden bg-background">
      {/* ── Background image + fade overlays ────────────── */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/media/services-background-scroll.jpg"
          alt=""
          fill
          priority
          quality={100}
          unoptimized
          className="object-cover object-center"
          sizes="100vw"
          aria-hidden="true"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #181717 0%, rgba(24,23,23,0.45) 12%, rgba(24,23,23,0.35) 50%, rgba(24,23,23,0.55) 78%, #181717 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(24,23,23,0.92) 0%, rgba(24,23,23,0.75) 35%, rgba(24,23,23,0.25) 72%, rgba(24,23,23,0.1) 100%)",
          }}
        />
      </div>

      <div className="relative z-10">
        {/* ── Magazine spread intro (desktop only — redundant with the services header on mobile) ──── */}
        <div className="hidden lg:block section-container pt-24 md:pt-32 pb-8 md:pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end border-b border-border-subtle pb-10 md:pb-14">
            <div className="lg:col-span-7">
              <p className="eyebrow-label mb-6">Programme phare</p>
              <h2
                className="font-display uppercase text-foreground text-4xl md:text-5xl xl:text-7xl leading-[0.92] tracking-tight mb-6"
                style={{ textWrap: "balance" }}
              >
                HK Academy —
                <br />
                <span className="text-brand-cta">l&apos;accompagnement 360°</span>
                <br />
                des joueurs élite.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-5">
              <p className="text-base md:text-lg leading-relaxed text-foreground-muted">
                Un accompagnement premium, 100 % sur notre application,
                accessible partout dans le monde. Construit pour le joueur de
                club — ou sans club — qui refuse de se contenter du collectif
                et veut progresser individuellement, aux standards du niveau
                pro.
              </p>
              <ul className="space-y-2.5 pt-2">
                {features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-3 text-sm md:text-base text-foreground"
                  >
                    <span className="mt-[0.35em] flex items-center justify-center w-4 h-4 rounded-full bg-brand-cta shrink-0">
                      <Check
                        size={10}
                        strokeWidth={3}
                        className="text-background"
                      />
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ── Services (pinned scrub, mirrors homepage methodology) ── */}
        <div
          ref={triggerRef}
          className="relative section-container py-12 md:py-16 lg:py-12 xl:py-16"
        >
          <div ref={pinRef} className="relative">
            {/* Mobile-only header (kept above grid on small screens) */}
            <div className="max-w-[44rem] mb-8 md:mb-12 lg:hidden">
              <p className="eyebrow-label mb-4">Un suivi total</p>
              <h3
                className="font-display uppercase text-foreground text-3xl md:text-4xl leading-[1.02] tracking-tight mb-4"
                style={{ textWrap: "balance" }}
              >
                Dix services. Un seul joueur.
              </h3>
              <p className="text-sm md:text-base leading-relaxed text-foreground-muted">
                Chaque dimension du jeu est couverte par un expert dédié.
                Technique, physique, mental, tactique, nutrition — rien n&apos;est
                laissé de côté.
              </p>
            </div>

            {/* Card wrapper — encompasses both columns on desktop */}
            <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-14 lg:items-center lg:rounded-[36px] lg:border lg:border-white/10 lg:bg-white/[0.035] lg:p-7 lg:backdrop-blur-sm xl:p-10">
              {/* RIGHT (desktop) — title + 360° orbit stacked */}
              <div className="relative lg:order-2 lg:col-span-5 flex flex-col items-center gap-8 lg:items-end">
                {/* Title above orbit (desktop only) */}
                <div className="hidden lg:block lg:max-w-[26rem] lg:text-right">
                  <p className="eyebrow-label mb-5 lg:justify-end">Un suivi total</p>
                  <h3
                    className="font-display uppercase text-foreground text-3xl xl:text-4xl leading-[1.02] tracking-tight mb-5"
                    style={{ textWrap: "balance" }}
                  >
                    Dix services. Un seul joueur.
                  </h3>
                  <p className="text-sm xl:text-base leading-relaxed text-foreground-muted">
                    Chaque dimension du jeu est couverte par un expert dédié —
                    rien n&apos;est laissé de côté.
                  </p>
                </div>

                {isEnhancedDesktop ? (
                  <OrbitStage activeIndex={activeIndex} />
                ) : null}
              </div>

              {/* LEFT (now) — cycling service card + progress */}
              <div className="relative lg:order-1 lg:col-span-7 flex flex-col gap-5">
                {isEnhancedDesktop ? (
                  <>
                  {/* Media above the card */}
                  {active.media ? (
                    <div
                      key={`media-${active.num}`}
                      className="relative w-full overflow-hidden rounded-[20px] border border-white/10 bg-black/40 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.85)] animate-blur-in-up"
                      style={{ height: "min(28vh, 18rem)" }}
                    >
                      {active.media.type === "video" ? (
                        <video
                          key={active.media.src}
                          src={active.media.src}
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="metadata"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <img
                          src={active.media.src}
                          alt={active.name}
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>
                  ) : null}

                  <div className="relative overflow-hidden rounded-[28px] border border-border-strong/60 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-9 backdrop-blur-sm shadow-[var(--shadow-premium)]">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] bg-brand-cta"
                    />

                    {/* Ghost number watermark — the single status signal */}
                    <span
                      key={`bg-${active.num}`}
                      aria-hidden="true"
                      className="absolute -top-6 right-4 font-display text-[11rem] leading-none text-brand-accent/[0.07] select-none pointer-events-none animate-blur-in-up"
                    >
                      {active.num}
                    </span>

                    <div
                      key={active.num}
                      className="relative animate-blur-in-up"
                    >
                      {/* Icon badge */}
                      <div className="mb-7 flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-cta/15 border border-brand-cta/30 text-brand-cta">
                        <active.icon size={28} strokeWidth={1.6} />
                      </div>

                      <h4 className="font-display text-3xl xl:text-4xl uppercase leading-[1.02] tracking-tight text-foreground mb-4">
                        {active.name}
                      </h4>
                      <p className="text-base leading-relaxed text-foreground-muted mb-7">
                        {active.desc}
                      </p>

                      {/* Detail row — cadence + owner */}
                      <dl className="grid grid-cols-2 gap-x-6 gap-y-4 pt-6 border-t border-border-subtle/60">
                        <div>
                          <dt className="text-[10px] font-bold uppercase tracking-[0.28em] text-brand-cta mb-1.5">
                            Rythme
                          </dt>
                          <dd className="text-sm text-foreground leading-snug">
                            {active.cadence}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[10px] font-bold uppercase tracking-[0.28em] text-brand-cta mb-1.5">
                            Pilote
                          </dt>
                          <dd className="text-sm text-foreground leading-snug">
                            {active.owner}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  </>
                ) : (
                  /* Mobile: compact stacked list — tap a card to expand its description */
                  <ol className="space-y-3">
                    {services.map((s) => {
                      const Icon = s.icon;
                      return (
                        <li key={s.num}>
                          <details className="group relative overflow-hidden rounded-[18px] border border-border-subtle bg-card/95 transition-colors duration-220 open:border-brand-cta/35">
                            {s.media ? (
                              <div className="relative w-full overflow-hidden bg-black/40" style={{ height: "140px" }}>
                                {s.media.type === "video" ? (
                                  <video
                                    src={s.media.src}
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    preload="metadata"
                                    className="h-full w-full object-cover"
                                  />
                                ) : (
                                  <img
                                    src={s.media.src}
                                    alt={s.name}
                                    className="h-full w-full object-cover"
                                  />
                                )}
                                <div
                                  aria-hidden="true"
                                  className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-card/95 to-transparent"
                                />
                              </div>
                            ) : null}
                            <summary className="flex cursor-pointer list-none items-center gap-4 px-4 py-4 [&::-webkit-details-marker]:hidden">
                              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-cta/15 border border-brand-cta/30 text-brand-cta">
                                <Icon size={20} strokeWidth={1.6} />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-brand-cta">
                                  {s.num.toString().padStart(2, "0")} · {s.name}
                                </p>
                                <h4 className="font-display text-base uppercase leading-tight tracking-tight text-foreground mt-1">
                                  {s.tagline}
                                </h4>
                              </div>
                              <span
                                aria-hidden="true"
                                className="shrink-0 text-foreground-muted transition-transform duration-220 group-open:rotate-180"
                              >
                                <ChevronDown size={18} />
                              </span>
                            </summary>
                            <p className="px-4 pb-4 text-sm leading-relaxed text-foreground-muted">
                              {s.desc}
                            </p>
                          </details>
                        </li>
                      );
                    })}
                  </ol>
                )}
              </div>
            </div>

            {/* Desktop CTA (below grid) */}
            {isEnhancedDesktop && (
              <div className="hidden lg:flex justify-center mt-12 md:mt-16">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center h-13 px-7 rounded-full bg-brand-cta text-white text-sm font-semibold uppercase tracking-wide shadow-[var(--shadow-subtle)] transition-all duration-240 hover:bg-brand-cta-hover hover:text-background hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-[var(--shadow-premium)] gap-2"
                >
                  Appel de sélection
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-220 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            )}
          </div>

          {/* Mobile CTA */}
          <div
            className={cn(
              "mt-12 text-center lg:text-left",
              isEnhancedDesktop && "lg:hidden",
            )}
          >
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center h-13 px-7 rounded-full bg-brand-cta text-white text-sm font-semibold uppercase tracking-wide shadow-[var(--shadow-subtle)] transition-all duration-240 hover:bg-brand-cta-hover hover:text-background hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-[var(--shadow-premium)] gap-2"
            >
              Appel de sélection
              <ArrowRight
                size={16}
                className="transition-transform duration-220 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}

/* ──────────────────────────────────────
   Orbit stage — morphing 360° visual + fused copy
   ────────────────────────────────────── */
function OrbitStage({ activeIndex }: { activeIndex: number }) {
  const s = services[activeIndex];
  const ActiveIcon = s.icon;

  return (
    <div className="flex flex-col items-center w-full">
      <div className="relative w-full aspect-square max-w-[300px] mx-auto">
        {/* Concentric rings */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-border-subtle"
        />
        <div
          aria-hidden="true"
          className="absolute inset-[8%] rounded-full border border-border-subtle/60"
        />
        <div
          aria-hidden="true"
          className="absolute inset-[18%] rounded-full border border-brand-cta/25"
        />

        {/* Rotating 360° annotation along outer ring */}
        <svg
          aria-hidden="true"
          viewBox="0 0 200 200"
          className="absolute inset-0 w-full h-full"
          style={{ animation: "stage-spin 40s linear infinite" }}
        >
          <defs>
            <path
              id="orbit-ring"
              d="M 100,100 m -92,0 a 92,92 0 1,1 184,0 a 92,92 0 1,1 -184,0"
            />
          </defs>
          <text
            fill="var(--brand-cta)"
            fontFamily="VTF Redzone Classic, sans-serif"
            fontSize="6.5"
            letterSpacing="3"
            opacity="0.65"
          >
            <textPath href="#orbit-ring">
              ACCOMPAGNEMENT 360° · TECHNIQUE · PHYSIQUE · MENTAL · NUTRITION · TACTIQUE · PRÉVENTION · SUIVI · OPPORTUNITÉS · MENTOR ·
            </textPath>
          </text>
        </svg>

        {/* Ghost number watermark */}
        <div
          key={`num-${activeIndex}`}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <span
            className="font-display uppercase text-foreground/[0.04] tracking-tight select-none"
            style={{
              fontSize: "clamp(100px, 12vw, 180px)",
              lineHeight: 1,
              animation:
                "stage-num-in 700ms cubic-bezier(0.22, 1, 0.36, 1) both",
            }}
          >
            {s.num}
          </span>
        </div>

        {/* Active icon medallion */}
        <div
          key={`icon-${activeIndex}`}
          className="absolute inset-0 flex items-center justify-center"
          style={{
            animation: "stage-icon-in 550ms cubic-bezier(0.22, 1, 0.36, 1) both",
          }}
        >
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full blur-2xl bg-brand-cta/25 scale-150"
            />
            <div className="relative flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-background border border-brand-cta/40">
              <ActiveIcon size={32} strokeWidth={1.4} className="text-brand-cta" />
            </div>
          </div>
        </div>

        {/* Service dots around the outer edge */}
        <div className="absolute inset-0 pointer-events-none">
          {services.map((_, i) => {
            const angle = (i / services.length) * Math.PI * 2 - Math.PI / 2;
            const r = 50;
            const x = 50 + r * Math.cos(angle);
            const y = 50 + r * Math.sin(angle);
            const isActive = i === activeIndex;
            return (
              <span
                key={i}
                aria-hidden="true"
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-500 ${
                  isActive
                    ? "w-3 h-3 bg-brand-cta shadow-[0_0_14px_var(--brand-cta)]"
                    : "w-1.5 h-1.5 bg-foreground/25"
                }`}
                style={{ left: `${x}%`, top: `${y}%` }}
              />
            );
          })}
        </div>
      </div>

      {/* Tagline — kept as an italic, quiet counterpoint to the card's technical name */}
      <div
        key={s.num}
        className="mt-8 w-full max-w-[300px] text-center animate-blur-in-up"
        aria-live="polite"
      >
        <p
          className="font-display italic text-foreground/70 text-base xl:text-lg leading-snug tracking-tight"
          style={{ fontStyle: "oblique" }}
        >
          &ldquo;{s.tagline}&rdquo;
        </p>
      </div>
    </div>
  );
}
