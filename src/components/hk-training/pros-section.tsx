"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { ArrowRight, Calendar, MapPin, MousePointerClick, Trophy, X } from "lucide-react";
import { SectionShell } from "./section-shell";
import { SectionLabel } from "./section-label";
import { Reveal } from "./reveal";

/* ── Responsive dimensions ───────────────────────────────────────────── */
type Dims = { CARD_W: number; CARD_H: number; EXPANDED_W: number; GAP: number };
const SSR_DIMS: Dims = { CARD_W: 215, CARD_H: 287, EXPANDED_W: 440, GAP: 16 };

function computeDims(): Dims {
  if (typeof window === "undefined") return SSR_DIMS;
  const w = window.innerWidth;
  if (w < 640) {
    return {
      CARD_W: 148,
      CARD_H: 200,
      EXPANDED_W: Math.min(320, w - 24),
      GAP: 12,
    };
  }
  if (w < 1024) {
    return { CARD_W: 188, CARD_H: 252, EXPANDED_W: 400, GAP: 14 };
  }
  return SSR_DIMS;
}

type Pro = {
  name: string;
  club: string;
  country: string;
  position: string;
  years: string;
  highlight: string;
  story: string;
  image: string;
};

const pros: Pro[] = [
  {
    name: "Antoine N'Diaye",
    club: "Bologna FC",
    country: "Italie · Serie A",
    position: "Défenseur central",
    years: "2022 — aujourd'hui",
    highlight: "Titulaire en Primavera à 18 ans",
    story:
      "Arrivé à 15 ans comme remplaçant en U17 régional. Repéré par Bologna après un an de travail ciblé sur la lecture du jeu et le jeu long. Titulaire en équipe Primavera dès la saison suivante.",
    image: "/media/joueurs-pro/antoine-ndiaye.png",
  },
  {
    name: "Ilyan Belloui",
    club: "Le Havre HAC",
    country: "France · Ligue 1",
    position: "Attaquant",
    years: "2021 — aujourd'hui",
    highlight: "Signé pro à 17 ans",
    story:
      "Découvert en club de district. Un an de préparation physique et de finition, puis un essai réussi au HAC. Signe son premier contrat pro avant son 18ᵉ anniversaire.",
    image: "/media/joueurs-pro/ilyan-belloui.png",
  },
  {
    name: "Jean-Aniel Assi",
    club: "Atletico Ottawa",
    country: "Canada · CanPL",
    position: "Milieu offensif",
    years: "2023 — aujourd'hui",
    highlight: "2 buts décisifs en playoffs",
    story:
      "Formé au Québec, bloqué en AAA. Le travail vidéo sur la prise d'info et la dernière passe a tout changé. Recruté à Ottawa après un stage d'été, titulaire dès la 4ᵉ journée.",
    image: "/media/joueurs-pro/jean-aniel-assi.png",
  },
  {
    name: "Sorin Ziane",
    club: "Al Ain FC",
    country: "Émirats · UAE Pro League",
    position: "Latéral gauche",
    years: "2022 — aujourd'hui",
    highlight: "Vainqueur de l'ADNOC Cup",
    story:
      "Milieu reconverti en latéral sur la base du diagnostic physique HK. Profil explosif taillé pour le couloir. Titulaire indiscutable après 6 mois, appelé en sélection jeune.",
    image: "/media/joueurs-pro/sorin-ziane.png",
  },
  {
    name: "Joaquim Coulanges",
    club: "Atletico Ottawa",
    country: "Canada · CanPL",
    position: "Défenseur",
    years: "2023 — aujourd'hui",
    highlight: "Capitaine U21 en un an",
    story:
      "Arrivé blessé, sans rythme. Protocole physique adapté sur 4 mois, puis montée en charge encadrée. Rejoint Ottawa après un essai filmé envoyé par le staff HK.",
    image: "/media/joueurs-pro/joaquim-coulanges.png",
  },
  {
    name: "Mastias Hammache",
    club: "MCA Alger",
    country: "Algérie · Ligue 1",
    position: "Gardien",
    years: "2021 — aujourd'hui",
    highlight: "International U20",
    story:
      "Grand gabarit timide en banc de touche. Travail sur la communication, le jeu au pied et la présence aérienne. Titularisé à 19 ans, appelé en sélection la même saison.",
    image: "/media/joueurs-pro/mastias-hammache.png",
  },
];

/* Duplicate enough so the loop feels seamless at any viewport width. */
const COPIES = 6;
const slides = Array.from({ length: COPIES }, () => pros).flat();
const AUTO_SCROLL_RESUME_STEPS = [
  { delayMs: 0, distance: 2, duration: 44, friction: 0.72 },
  { delayMs: 72, distance: 3, duration: 36, friction: 0.74 },
  { delayMs: 148, distance: 4, duration: 30, friction: 0.76 },
] as const;
const AUTO_SCROLL_RESUME_PLAY_DELAY_MS = 190;
const AUTO_SCROLL_DIRECTION_SIGN = -1;

type ActiveCard = {
  pro: Pro;
  rect: { top: number; left: number; width: number; height: number };
};

type ProsSectionProps = {
  label?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  ctaLabel?: string;
  ctaHref?: string;
};

export function ProsSection({
  label = "Résultats & preuves",
  title = (
    <>
      Nos joueurs, maintenant{" "}
      <span className="text-brand-accent">professionnels</span>
    </>
  ),
  description = (
    <>
      Plus de 10 joueurs accompagnés par Coach Hakim évoluent aujourd&apos;hui
      au niveau professionnel à travers le monde.
    </>
  ),
  ctaLabel = "Je suis prêt à progresser",
  ctaHref = "/contact",
}: ProsSectionProps) {
  const [dims, setDims] = useState<Dims>(SSR_DIMS);
  const resumeWarmupTimeouts = useRef<number[]>([]);
  const [active, setActive] = useState<ActiveCard | null>(null);
  const [selectedPro, setSelectedPro] = useState<Pro | null>(null);
  const deactivateTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const apply = () => setDims(computeDims());
    apply();
    window.addEventListener("resize", apply);
    window.addEventListener("orientationchange", apply);
    return () => {
      window.removeEventListener("resize", apply);
      window.removeEventListener("orientationchange", apply);
    };
  }, []);

  /* Embla handles the infinite auto-scroll, pause-on-hover, drag, and loop
   * — no custom rAF or copy-counting needed. */
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", dragFree: true, watchDrag: false },
    [
      AutoScroll({
        playOnInit: true,
        speed: 0.6,
        stopOnInteraction: false,
        stopOnMouseEnter: false,
      }),
    ],
  );

  const cancelResumeWarmup = useCallback(
    (freezeTrack = false) => {
      if (!emblaApi) return;

      const { ownerWindow, animation, target, location, previousLocation, offsetLocation, translate } =
        emblaApi.internalEngine();

      resumeWarmupTimeouts.current.forEach((timeoutId) => ownerWindow.clearTimeout(timeoutId));
      resumeWarmupTimeouts.current = [];

      if (!freezeTrack) return;

      const currentOffset = offsetLocation.get();
      animation.stop();
      target.set(currentOffset);
      location.set(currentOffset);
      previousLocation.set(currentOffset);
      offsetLocation.set(currentOffset);
      translate.to(currentOffset);
    },
    [emblaApi]
  );

  const pauseAutoScroll = useCallback(() => {
    cancelResumeWarmup(true);
    const plug = emblaApi?.plugins()?.autoScroll;
    plug?.stop();
  }, [cancelResumeWarmup, emblaApi]);

  const resumeAutoScroll = useCallback(() => {
    if (!emblaApi) return;

    cancelResumeWarmup();

    const engine = emblaApi.internalEngine();
    const plug = emblaApi.plugins().autoScroll;

    AUTO_SCROLL_RESUME_STEPS.forEach(({ delayMs, distance, duration, friction }) => {
      const timeoutId = engine.ownerWindow.setTimeout(() => {
        engine.scrollBody.useDuration(duration).useFriction(friction);
        engine.scrollTo.distance(AUTO_SCROLL_DIRECTION_SIGN * distance, false);
      }, delayMs);

      resumeWarmupTimeouts.current.push(timeoutId);
    });

    const playTimeoutId = engine.ownerWindow.setTimeout(() => {
      plug?.play(40);
    }, AUTO_SCROLL_RESUME_PLAY_DELAY_MS);

    resumeWarmupTimeouts.current.push(playTimeoutId);
  }, [cancelResumeWarmup, emblaApi]);

  const cancelDeactivate = useCallback(() => {
    clearTimeout(deactivateTimer.current);
  }, []);

  const closeSelectedCard = useCallback(() => {
    cancelDeactivate();
    setSelectedPro(null);
    setActive(null);
    resumeAutoScroll();
  }, [cancelDeactivate, resumeAutoScroll]);

  /* Grace period: when the mouse leaves a card or the expanded portal, wait
   * 80ms before dismissing. If the mouse enters the other surface within
   * that window, the pending dismissal is cancelled. This is what lets the
   * user move from portrait → expanded without the card flickering shut. */
  const scheduleDeactivate = useCallback(() => {
    if (selectedPro) return;
    clearTimeout(deactivateTimer.current);
    deactivateTimer.current = setTimeout(() => {
      setActive(null);
      resumeAutoScroll();
    }, 80);
  }, [resumeAutoScroll, selectedPro]);

  const handleCardEnter = useCallback(
    (pro: Pro, el: HTMLElement) => {
      if (selectedPro) return;
      cancelDeactivate();
      pauseAutoScroll();
      const r = el.getBoundingClientRect();
      setActive({
        pro,
        rect: { top: r.top, left: r.left, width: r.width, height: r.height },
      });
    },
    [cancelDeactivate, pauseAutoScroll, selectedPro],
  );

  const handleCardSelect = useCallback(
    (pro: Pro) => {
      cancelDeactivate();
      pauseAutoScroll();
      setActive(null);
      setSelectedPro(pro);
    },
    [cancelDeactivate, pauseAutoScroll],
  );

  /* Dismiss on page scroll — the expanded card is position:fixed and would
   * otherwise float over unrelated content. */
  useEffect(() => {
    if (!active || selectedPro) return;
    const dismiss = () => {
      setActive(null);
      resumeAutoScroll();
    };
    window.addEventListener("scroll", dismiss, { passive: true });
    window.addEventListener("wheel", dismiss, { passive: true });
    window.addEventListener("touchmove", dismiss, { passive: true });
    return () => {
      window.removeEventListener("scroll", dismiss);
      window.removeEventListener("wheel", dismiss);
      window.removeEventListener("touchmove", dismiss);
    };
  }, [active, resumeAutoScroll, selectedPro]);

  /* Dismiss when the window resizes (rect coordinates would be stale). */
  useEffect(() => {
    if (!active || selectedPro) return;
    const onResize = () => {
      setActive(null);
      resumeAutoScroll();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [active, resumeAutoScroll, selectedPro]);

  useEffect(() => {
    if (!selectedPro) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeSelectedCard();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeSelectedCard, selectedPro]);

  useEffect(() => {
    if (!selectedPro) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedPro]);

  useEffect(() => {
    return () => {
      cancelResumeWarmup();
    };
  }, [cancelResumeWarmup]);

  return (
    <SectionShell dark className="relative overflow-hidden !pb-0">
      {/* Atmospheric red glow */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(65% 55% at 50% 80%, rgba(166,44,43,0.18) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(40% 30% at 10% 60%, rgba(166,44,43,0.10) 0%, transparent 65%)",
          }}
        />
      </div>

      <Reveal className="relative mx-auto mb-8 max-w-3xl px-4 text-center md:mb-10">
        <div className="mb-4">
          <SectionLabel>{label}</SectionLabel>
        </div>
        <h2
          className="font-display text-2xl uppercase leading-[1.05] tracking-tight text-foreground sm:text-3xl md:text-4xl xl:text-5xl"
          style={{ textWrap: "balance" }}
        >
          {title}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-foreground-muted sm:text-base md:text-lg">
          {description}
        </p>
        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-brand-cta/30 bg-white/[0.035] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-accent shadow-[0_14px_34px_-22px_rgba(166,44,43,0.8)] backdrop-blur-sm">
          <span className="player-card-click-cue__icon inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-cta text-white">
            <MousePointerClick size={13} strokeWidth={2.4} />
          </span>
          <span>Cliquez sur une carte</span>
        </div>
      </Reveal>

      {/* Embla viewport with bleed + 2-axis mask */}
      <Reveal
        delay={90}
        className="relative"
        style={{
          marginLeft: "calc(-1 * min(5rem, max(0.75rem, calc((100vw - 80rem) / 2))))",
          marginRight: "calc(-1 * min(5rem, max(0.75rem, calc((100vw - 80rem) / 2))))",
        }}
      >
        <div
          ref={emblaRef}
          className="overflow-hidden py-10 sm:py-14 md:py-16"
          style={{
            maskImage: [
              "linear-gradient(90deg,  transparent 0%, #000 9%, #000 91%, transparent 100%)",
              "linear-gradient(180deg, transparent 0%, #000 18%, #000 82%, transparent 100%)",
            ].join(", "),
            WebkitMaskImage: [
              "linear-gradient(90deg,  transparent 0%, #000 9%, #000 91%, transparent 100%)",
              "linear-gradient(180deg, transparent 0%, #000 18%, #000 82%, transparent 100%)",
            ].join(", "),
            maskComposite: "intersect",
            WebkitMaskComposite: "source-in",
          }}
        >
          <div className="flex items-end" style={{ gap: `${dims.GAP}px` }}>
            {slides.map((pro, i) => (
              <PortraitCard
                key={`${pro.name}-${i}`}
                pro={pro}
                dims={dims}
                onEnter={handleCardEnter}
                onLeave={scheduleDeactivate}
                onSelect={handleCardSelect}
                isSelected={selectedPro?.name === pro.name}
              />
            ))}
          </div>
        </div>
      </Reveal>

      {/* Thin red accent line between rail and CTA */}
      <div
        aria-hidden="true"
        className="mx-auto mt-8 h-px w-24 rounded-full"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(166,44,43,0.7), transparent)",
        }}
      />

      <Reveal delay={120} className="relative z-10 mt-6 px-4 pb-10 text-center sm:pb-12 md:pb-16 xl:pb-20">
        <Link
          href={ctaHref}
          className="group inline-flex items-center justify-center h-12 sm:h-13 px-5 sm:px-7 rounded-full bg-brand-cta text-white text-[13px] sm:text-sm font-semibold uppercase tracking-wide transition-all duration-240 hover:bg-brand-cta-hover hover:text-background hover:-translate-y-0.5 hover:scale-[1.02] gap-2 max-w-full"
          style={{
            boxShadow: "0 0 40px -8px rgba(166,44,43,0.55), 0 4px 16px -4px rgba(0,0,0,0.5)",
          }}
        >
          <span className="truncate">{ctaLabel}</span>
          <ArrowRight size={16} className="shrink-0 transition-transform duration-220 group-hover:translate-x-1" />
        </Link>
      </Reveal>

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{
          background: "linear-gradient(180deg, transparent 0%, #181717 100%)",
        }}
      />

      {/* Expanded card portal — Motion handles enter/exit + A→B shared morph */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {active && !selectedPro && (
              <ExpandedCard
                key="expanded"
                active={active}
                width={dims.EXPANDED_W}
                onHoverStart={cancelDeactivate}
                onHoverEnd={scheduleDeactivate}
                onSelect={() => handleCardSelect(active.pro)}
              />
            )}
          </AnimatePresence>,
          document.body,
        )}

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedPro && <ExpandedProfileDialog key={selectedPro.name} pro={selectedPro} onClose={closeSelectedCard} />}
          </AnimatePresence>,
          document.body,
        )}
    </SectionShell>
  );
}

// ─── Portrait card ──────────────────────────────────────────────────────────

function PortraitCard({
  pro,
  dims,
  onEnter,
  onLeave,
  onSelect,
  isSelected,
}: {
  pro: Pro;
  dims: Dims;
  onEnter: (pro: Pro, el: HTMLElement) => void;
  onLeave: () => void;
  onSelect: (pro: Pro) => void;
  isSelected: boolean;
}) {
  const ref = useRef<HTMLButtonElement>(null);

  return (
    <button
      type="button"
      ref={ref}
      className="relative shrink-0 rounded-[16px] sm:rounded-[20px] overflow-hidden cursor-pointer border-0 bg-transparent p-0 text-left transition-transform duration-300 hover:-translate-y-1"
      style={{
        width: `${dims.CARD_W}px`,
        height: `${dims.CARD_H}px`,
        border: "1px solid rgba(166,44,43,0.25)",
        boxShadow: "0 8px 32px -8px rgba(0,0,0,0.7), 0 0 0 1px rgba(166,44,43,0.08)",
      }}
      onMouseEnter={() => ref.current && onEnter(pro, ref.current)}
      onMouseLeave={onLeave}
      onClick={() => onSelect(pro)}
      aria-haspopup="dialog"
      aria-expanded={isSelected}
      aria-label={`Voir le profil complet de ${pro.name}`}
    >
      <Image
        src={pro.image}
        alt={`${pro.name} — ${pro.club}`}
        fill
        className="object-cover object-top"
        sizes={`${dims.CARD_W}px`}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background: "linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,0.82) 100%)",
        }}
      />
      <div className="absolute bottom-3 left-3 right-3">
        <p className="text-sm font-semibold text-foreground leading-tight truncate">{pro.name}</p>
        <p className="text-[10px] uppercase tracking-[0.24em] text-brand-accent mt-0.5">
          {pro.club}
        </p>
      </div>
    </button>
  );
}

// ─── Expanded card (Motion-driven) ──────────────────────────────────────────

function ExpandedCard({
  active,
  width,
  onHoverStart,
  onHoverEnd,
  onSelect,
}: {
  active: ActiveCard;
  width: number;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onSelect: () => void;
}) {
  const { pro, rect } = active;

  /* Anchor the expanded card's bottom to the portrait's bottom so it grows
   * upward — same vertical position as the hover target. Horizontal center
   * matches the portrait's center, then clamps to viewport edges. */
  const anchored = useMemo(() => {
    if (typeof window === "undefined") {
      return { bottom: 0, left: 0 };
    }
    const bottom = window.innerHeight - (rect.top + rect.height);
    const desiredLeft = rect.left + rect.width / 2 - width / 2;
    const left = Math.max(12, Math.min(desiredLeft, window.innerWidth - width - 12));
    return { bottom, left };
  }, [rect, width]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 6, scale: 0.97 }}
      transition={{
        layout: { type: "spring", duration: 0.35, bounce: 0.15 },
        opacity: { duration: 0.18, ease: [0.22, 1, 0.36, 1] },
        scale: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
        y: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
      }}
      style={{
        position: "fixed",
        bottom: anchored.bottom,
        left: anchored.left,
        width,
        zIndex: 9999,
        transformOrigin: "bottom center",
      }}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect();
        }
      }}
      className="cursor-pointer rounded-[20px] overflow-hidden border border-brand-cta/35 bg-card"
    >
      <div
        aria-hidden="true"
        style={{
          boxShadow:
            "0 -32px 64px -16px rgba(0,0,0,0.6), 0 24px 64px -12px rgba(0,0,0,0.75), 0 0 0 1px rgba(166,44,43,0.12)",
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          borderRadius: "inherit",
        }}
      />

      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-brand-cta to-transparent z-10 pointer-events-none"
      />

      {/* Content crossfades on pro change via motion.div `key={pro.name}` inside
       * AnimatePresence mode="popLayout" — gives a subtle dissolve without a
       * full layout re-measure. */}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={pro.name}
          initial={{ opacity: 0, filter: "blur(6px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative" style={{ aspectRatio: "16/9" }}>
            <Image
              src={pro.image}
              alt={pro.name}
              fill
              className="object-cover object-center"
              sizes={`${width}px`}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0,0,0,0.06) 22%, rgba(0,0,0,0.26) 48%, rgba(16,14,14,0.88) 78%, rgba(24,23,23,0.98) 100%)",
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 mix-blend-overlay pointer-events-none"
              style={{
                background:
                  "radial-gradient(55% 45% at 15% 85%, rgba(166,44,43,0.5), transparent 65%)",
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[58%] pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(12,11,11,0.2) 24%, rgba(18,16,16,0.82) 72%, rgba(24,23,23,1) 100%)",
              }}
            />

            <div className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-brand-cta/90 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white shadow-[0_10px_24px_rgba(0,0,0,0.35)]">
              <Trophy size={10} />
              {pro.highlight}
            </div>

            <div className="absolute bottom-4 left-4 right-[8.75rem] z-10">
              <p className="font-display text-lg uppercase leading-tight tracking-tight text-[#f2c3b3] drop-shadow-[0_8px_18px_rgba(0,0,0,0.85)]">
                {pro.name}
              </p>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.26em] text-[#f7e0d6]/88 drop-shadow-[0_6px_14px_rgba(0,0,0,0.82)]">
                {pro.club}
              </p>
            </div>
          </div>

          <div className="p-4">
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 h-6 px-2.5 rounded-full border border-border-subtle bg-white/[0.03] text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground-muted">
                <MapPin size={10} className="text-brand-cta shrink-0" />
                {pro.country}
              </span>
              <span className="inline-flex items-center gap-1.5 h-6 px-2.5 rounded-full border border-border-subtle bg-white/[0.03] text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground-muted">
                {pro.position}
              </span>
              <span className="inline-flex items-center gap-1.5 h-6 px-2.5 rounded-full border border-border-subtle bg-white/[0.03] text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground-muted">
                <Calendar size={10} className="text-brand-cta shrink-0" />
                {pro.years}
              </span>
            </div>
            <p className="text-[13px] leading-relaxed text-foreground-muted">{pro.story}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

function DetailMeta({ pro }: { pro: Pro }) {
  return (
    <div className="flex flex-wrap gap-2">
      <span className="inline-flex items-center gap-1.5 h-6 px-2.5 rounded-full border border-border-subtle bg-white/[0.03] text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground-muted">
        <MapPin size={10} className="text-brand-cta shrink-0" />
        {pro.country}
      </span>
      <span className="inline-flex items-center gap-1.5 h-6 px-2.5 rounded-full border border-border-subtle bg-white/[0.03] text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground-muted">
        {pro.position}
      </span>
      <span className="inline-flex items-center gap-1.5 h-6 px-2.5 rounded-full border border-border-subtle bg-white/[0.03] text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground-muted">
        <Calendar size={10} className="text-brand-cta shrink-0" />
        {pro.years}
      </span>
    </div>
  );
}

function DetailStat({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
      <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-foreground-muted">
        {label}
      </p>
      <p className="mt-1 text-sm font-semibold text-foreground">{value}</p>
    </div>
  );
}

function ExpandedProfileDialog({
  pro,
  onClose,
}: {
  pro: Pro;
  onClose: () => void;
}) {
  const titleId = useMemo(
    () => `player-dialog-title-${pro.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    [pro.name],
  );

  return (
    <motion.div
      className="fixed inset-0 z-[10010] flex items-center justify-center p-4 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.button
        type="button"
        aria-label="Fermer la fiche joueur"
        className="absolute inset-0 bg-black/72 backdrop-blur-[4px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 w-full max-w-[760px] max-h-[88vh] overflow-hidden rounded-[28px] border border-brand-cta/35 bg-card"
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{
          duration: 0.26,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{
          boxShadow:
            "0 28px 90px -24px rgba(0,0,0,0.82), 0 0 0 1px rgba(166,44,43,0.12)",
        }}
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-brand-cta to-transparent z-20 pointer-events-none"
        />

        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-black/45 text-white transition-colors duration-200 hover:border-brand-cta/50 hover:bg-black/65"
          aria-label="Fermer"
        >
          <X size={18} />
        </button>

        <div className="max-h-[88vh] overflow-y-auto">
          <div className="relative h-[46vh] min-h-[320px] max-h-[560px] overflow-hidden bg-[#0f0f10]">
            <div className="absolute inset-0 scale-110 opacity-35 blur-2xl">
              <Image
                src={pro.image}
                alt=""
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 92vw, 760px"
              />
            </div>
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.18)_0%,rgba(0,0,0,0.34)_40%,rgba(10,9,9,0.72)_76%,rgba(24,23,23,0.96)_100%)]" />
            <div className="absolute inset-x-0 bottom-0 top-0 flex items-center justify-center p-4 sm:p-6">
              <div
                className="relative h-full w-full max-w-[680px] overflow-hidden rounded-[24px] border border-white/10"
                style={{
                  boxShadow: "0 22px 60px -26px rgba(0,0,0,0.78), 0 0 0 1px rgba(255,255,255,0.04)",
                }}
              >
                <Image
                  src={pro.image}
                  alt={`${pro.name} — ${pro.club}`}
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="(max-width: 768px) calc(100vw - 2rem), 680px"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.02)_18%,rgba(0,0,0,0.22)_44%,rgba(11,10,10,0.78)_76%,rgba(20,18,18,0.98)_100%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(58%_48%_at_18%_82%,rgba(166,44,43,0.34),transparent_72%)]" />
                <div className="absolute inset-x-0 bottom-0 h-[60%] bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(10,10,10,0.16)_20%,rgba(16,14,14,0.76)_74%,rgba(24,23,23,1)_100%)]" />

                <div className="absolute bottom-5 left-5 right-5 z-10 flex flex-col gap-3 sm:bottom-6 sm:left-6 sm:right-6">
                  <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-cta/92 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white shadow-[0_12px_30px_rgba(0,0,0,0.38)]">
                    <Trophy size={10} />
                    {pro.highlight}
                  </div>
                  <div className="max-w-[26rem]">
                    <p
                      id={titleId}
                      className="font-display text-2xl uppercase tracking-tight text-[#f2c3b3] drop-shadow-[0_10px_20px_rgba(0,0,0,0.85)] sm:text-[2rem]"
                    >
                      {pro.name}
                    </p>
                    <p className="mt-1 text-xs font-bold uppercase tracking-[0.28em] text-[#f7e0d6]/88 drop-shadow-[0_8px_16px_rgba(0,0,0,0.82)]">
                      {pro.club}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-5 p-5 sm:space-y-6 sm:p-6">
            <DetailMeta pro={pro} />

            <div className="grid gap-3 sm:grid-cols-2">
              <DetailStat label="Club actuel" value={pro.club} />
              <DetailStat label="Poste" value={pro.position} />
              <DetailStat label="Championnat" value={pro.country} />
              <DetailStat label="Période" value={pro.years} />
            </div>

            <div className="space-y-3">
              <p className="text-sm leading-relaxed text-foreground">
                Aujourd&apos;hui, {pro.name} évolue à {pro.club} avec un profil de{" "}
                {pro.position.toLowerCase()}. Son parcours récent est déjà marqué par un fait
                fort: {pro.highlight.toLowerCase()}.
              </p>
              <p className="text-[14px] leading-relaxed text-foreground-muted">{pro.story}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
