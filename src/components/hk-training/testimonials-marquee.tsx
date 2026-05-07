"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

type FullscreenVideoElement = HTMLVideoElement & {
  webkitEnterFullscreen?: () => void;
};

type Testimonial = {
  name: string;
  role: string;
  location: string;
  achievement: string;
  quote: string;
  video: string;
  poster?: string;
  runtime: string;
};

export const trainingTestimonials: Testimonial[] = [
  {
    name: "Hamadi",
    role: "HK Training",
    location: "Montréal",
    achievement: "Séance terrain",
    quote:
      "Une séance claire, intense et précise. On comprend vite ce qu'il faut corriger et comment progresser.",
    video: "/media/temoignages%20training/testimonial-training-hamadi.mp4",
    poster: "/media/temoignages%20training/testimonial-training-hamadi-poster.jpg",
    runtime: "00:38",
  },
  {
    name: "Joaquin",
    role: "HK Training",
    location: "Montréal",
    achievement: "Travail technique",
    quote:
      "Le coaching sur le terrain aide vraiment à mettre plus d'intensité, plus de précision et plus de confiance dans le jeu.",
    video: "/media/temoignages%20training/testimonial-training-joaquin.mp4",
    poster: "/media/temoignages%20training/testimonial-training-joaquin-poster.jpg",
    runtime: "00:41",
  },
  {
    name: "Julien",
    role: "HK Training",
    location: "Montréal",
    achievement: "Progression individuelle",
    quote:
      "Les exercices sont adaptés, les corrections sont directes, et tu ressors avec des choses concrètes à travailler.",
    video: "/media/temoignages%20training/testimonial-training-julien.mp4",
    poster: "/media/temoignages%20training/testimonial-training-julien-poster.jpg",
    runtime: "00:36",
  },
  {
    name: "Massil",
    role: "HK Training",
    location: "Montréal",
    achievement: "Séance semi-privée",
    quote:
      "On sent tout de suite la différence entre une séance normale et un entraînement structuré avec HK.",
    video: "/media/temoignages%20training/testimonial-training-massil.mp4",
    poster: "/media/temoignages%20training/testimonial-training-massil-poster.jpg",
    runtime: "00:41",
  },
];

const academyTestimonials: Testimonial[] = [
  {
    name: "Edouard",
    role: "U19 Espoir",
    location: "Montréal",
    achievement: "Progression mesurée sur 5 mois",
    quote:
      "Avec HK, j'ai compris comment structurer mon travail. Les progrès sont devenus visibles, constants, et je sais exactement quoi corriger.",
    video: "/media/testimonial-edouard-u19.mp4",
    poster: "/media/testimonial-edouard-u19-poster.jpg",
    runtime: "05:24",
  },
  {
    name: "Maxo",
    role: "U17 · Milieu offensif",
    location: "Montréal",
    achievement: "Sélectionné ligue semi-pro · 2025",
    quote:
      "Avant HK, je jouais sans comprendre pourquoi. Aujourd'hui chaque geste a une raison — et mon jeu a complètement changé.",
    video: "/media/Testimonial%20Maxo.mp4",
    runtime: "01:42",
  },
  {
    name: "Wassim",
    role: "U15 · Attaquant",
    location: "Laval",
    achievement: "Progression technique mesurée +40% · 2024-25",
    quote:
      "Coach Hakim m'a poussé plus loin que je croyais pouvoir aller. Je joue avec confiance, et je sais où je vais.",
    video: "/media/T%C3%A9moignage%20wassim%20.mp4",
    runtime: "02:08",
  },
];

const GRAIN_SVG =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.55 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")";

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function TestimonialPoster({
  t,
  index,
  activeAudio,
  setActiveAudio,
  featured = false,
}: {
  t: Testimonial;
  index: number;
  activeAudio: string | null;
  setActiveAudio: (name: string | null) => void;
  featured?: boolean;
}) {
  const articleRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [typed, setTyped] = useState("");
  const [typingDone, setTypingDone] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const isAudible = activeAudio === t.name;

  const openFullscreen = async () => {
    const vid = videoRef.current as FullscreenVideoElement | null;
    if (!vid) return;

    setActiveAudio(t.name);
    setShowControls(true);
    vid.muted = false;
    await vid.play().catch(() => {});

    if (vid.requestFullscreen) {
      await vid.requestFullscreen().catch(() => setShowControls(false));
      return;
    }

    if (vid.webkitEnterFullscreen) {
      vid.webkitEnterFullscreen();
      return;
    }

    setShowControls(false);
  };

  // Sync mute state with activeAudio
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !isAudible;
    if (isAudible) {
      vid.currentTime = 0;
      vid.play().catch(() => {});
    }
  }, [isAudible]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setShowControls(false);
      }
    };
    const handleWebkitEndFullscreen = () => setShowControls(false);

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    vid.addEventListener("webkitendfullscreen", handleWebkitEndFullscreen);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      vid.removeEventListener("webkitendfullscreen", handleWebkitEndFullscreen);
    };
  }, []);

  // Typewriter reveal when quote enters viewport
  useEffect(() => {
    const el = articleRef.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      setTyped(t.quote);
      setTypingDone(true);
      return;
    }

    let rafId = 0;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        obs.disconnect();
        const total = t.quote.length;
        const duration = Math.min(3600, 32 * total);
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          // ease-out curve so it slows at the tail like a typist
          const eased = 1 - Math.pow(1 - p, 2.2);
          const count = Math.floor(eased * total);
          setTyped(t.quote.slice(0, count));
          if (p < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            setTypingDone(true);
          }
        };
        rafId = requestAnimationFrame(tick);
      },
      { threshold: 0.45 },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [t.quote]);

  // Pause video when offscreen (perf)
  useEffect(() => {
    const el = articleRef.current;
    const vid = videoRef.current;
    if (!el || !vid) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      },
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const posterNumber = `N\u00B0 0${index + 1}`;

  return (
    <article
      ref={articleRef}
      className={featured ? "grid min-w-0 gap-6 lg:grid-cols-[1.35fr_0.65fr] lg:items-end" : "flex min-w-0 flex-col"}
    >
      {/* Poster frame */}
      <figure
        role="button"
        tabIndex={0}
        aria-label={`Ouvrir le témoignage de ${t.name} en plein écran`}
        onClick={openFullscreen}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openFullscreen();
          }
        }}
        className={
          featured
            ? "relative aspect-video cursor-zoom-in overflow-hidden rounded-[18px] bg-black ring-1 ring-white/10 shadow-[var(--shadow-showcase)]"
            : "relative aspect-[9/16] cursor-zoom-in overflow-hidden rounded-[2px] bg-black ring-1 ring-white/10 shadow-[var(--shadow-showcase)] sm:aspect-[3/4]"
        }
      >
        <video
          ref={videoRef}
          src={t.video}
          poster={t.poster}
          controls={showControls}
          loop
          muted
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Grain overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-overlay opacity-[0.22]"
          style={{ backgroundImage: GRAIN_SVG, backgroundSize: "220px 220px" }}
        />

        {/* Top letterbox */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/70 to-transparent"
        />
        {/* Bottom letterbox */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/70 to-transparent"
        />

        {/* Editorial chrome — top */}
        <figcaption className="absolute inset-x-3 top-3 flex items-center justify-between text-[8px] font-bold uppercase tracking-[0.22em] text-foreground/80 sm:inset-x-5 sm:top-5 sm:text-[10px] sm:tracking-[0.32em] md:inset-x-6 md:top-6">
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block h-[1px] w-4 bg-brand-cta"
            />
            {posterNumber}
          </span>
          <span className="tabular-nums">{t.runtime}</span>
        </figcaption>

        {/* Listen toggle */}
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            setActiveAudio(isAudible ? null : t.name);
          }}
          aria-label={
            isAudible
              ? `Couper le son du témoignage de ${t.name}`
              : `Écouter le témoignage de ${t.name}`
          }
          aria-pressed={isAudible}
          className={`absolute right-3 top-10 flex h-8 items-center gap-1.5 rounded-full border px-2.5 transition-all duration-240 backdrop-blur-sm sm:right-5 sm:top-16 sm:h-9 sm:gap-2 sm:pl-3 sm:pr-4 md:right-6 md:top-20 md:h-10 ${
            isAudible
              ? "bg-brand-cta border-brand-cta text-white"
              : "bg-black/40 border-white/25 text-foreground hover:bg-black/60 hover:border-white/50"
          }`}
        >
          {isAudible ? (
            <Volume2 size={14} strokeWidth={2.2} />
          ) : (
            <VolumeX size={14} strokeWidth={2.2} />
          )}
          <span className="hidden text-[10px] font-bold uppercase tracking-[0.24em] sm:inline">
            {isAudible ? "En écoute" : "Écouter"}
          </span>
        </button>

        {/* Bottom identity block */}
        <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-6 md:p-8">
          <p className="mb-2 text-[8px] font-bold uppercase tracking-[0.22em] text-brand-cta sm:mb-3 sm:text-[10px] sm:tracking-[0.32em] md:text-[11px]">
            {t.role}
          </p>
          <h3
            className={
              featured
                ? "mb-3 font-display text-4xl uppercase leading-[0.88] tracking-tight text-foreground sm:mb-4 sm:text-6xl md:text-7xl"
                : "mb-3 font-display text-3xl uppercase leading-[0.88] tracking-tight text-foreground sm:mb-4 sm:text-5xl md:text-6xl lg:text-7xl"
            }
          >
            {t.name}
          </h3>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[8px] font-bold uppercase tracking-[0.18em] text-foreground/75 sm:gap-3 sm:text-[10px] sm:tracking-[0.28em] md:text-[11px]">
            <span>{t.location}</span>
            <span aria-hidden="true" className="h-[1px] w-4 bg-foreground/40" />
            <span className="text-foreground/90">{t.achievement}</span>
          </div>
        </div>
      </figure>

      {/* Typed quote */}
      <blockquote className={featured ? "max-w-[34rem] lg:pb-2" : "mt-4 max-w-[38rem] sm:mt-8 md:mt-10"}>
        <p
          className={
            featured
              ? "font-display text-xl normal-case leading-[1.2] tracking-tight text-foreground sm:text-2xl md:text-3xl"
              : "font-display text-sm normal-case leading-[1.25] tracking-tight text-foreground sm:text-xl md:text-2xl lg:text-[1.75rem]"
          }
        >
          <span className="text-brand-cta mr-1" aria-hidden="true">
            &ldquo;
          </span>
          {typed}
          <span
            aria-hidden="true"
            className={`inline-block align-baseline ml-[0.12em] translate-y-[0.08em] w-[0.08em] h-[0.85em] bg-brand-cta ${
              typingDone ? "opacity-0" : "animate-caret"
            }`}
          />
          {typingDone && (
            <span className="text-brand-cta ml-1" aria-hidden="true">
              &rdquo;
            </span>
          )}
        </p>
      </blockquote>
    </article>
  );
}

type TestimonialsMarqueeProps = {
  id?: string;
  testimonials?: Testimonial[];
  titleLines?: [string, string];
  featuredFirst?: boolean;
};

export function TestimonialsMarquee({
  id,
  testimonials = academyTestimonials,
  titleLines = ["Trois joueurs.", "Un parcours. Un changement."],
  featuredFirst = true,
}: TestimonialsMarqueeProps) {
  const [activeAudio, setActiveAudio] = useState<string | null>(null);
  const remainingTestimonials = featuredFirst
    ? testimonials.slice(1)
    : testimonials;

  return (
    <section id={id} className="relative overflow-hidden bg-background py-12 md:py-20">
      {/* Very subtle section grain for texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-screen"
        style={{ backgroundImage: GRAIN_SVG, backgroundSize: "220px 220px" }}
      />

      <div className="relative z-10 section-container">
        {/* Editorial masthead */}
        <header className="mb-10 md:mb-24">
          <div className="border-b border-border-subtle pb-8 md:pb-10">
            <h2
              className="font-display uppercase text-foreground text-4xl md:text-5xl xl:text-6xl leading-[0.95] tracking-tight max-w-3xl"
              style={{ textWrap: "balance" }}
            >
              {titleLines[0]}
              <br />
              {titleLines[1]}
            </h2>
          </div>
        </header>

        <div className="space-y-12 md:space-y-16">
          {featuredFirst && testimonials[0] && (
            <TestimonialPoster
              t={testimonials[0]}
              index={0}
              activeAudio={activeAudio}
              setActiveAudio={setActiveAudio}
              featured
            />
          )}

          <div className={featuredFirst ? "grid grid-cols-2 gap-4 sm:gap-6 md:gap-14 lg:gap-20" : "grid grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:grid-cols-4 lg:gap-8"}>
            {remainingTestimonials.map((t, i) => (
              <TestimonialPoster
                key={t.name}
                t={t}
                index={featuredFirst ? i + 1 : i}
                activeAudio={activeAudio}
                setActiveAudio={setActiveAudio}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
