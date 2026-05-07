"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";
import { SectionLabel } from "./section-label";
import { Reveal } from "./reveal";

const faqs = [
  {
    question: "Quelle est la différence entre HK Academy et les entraînements privés ?",
    answer:
      "HK Academy est un programme d'accompagnement 360° en ligne (technique, tactique, mental, physique, nutrition, prévention, opportunités). Les entraînements privés sont des séances sur terrain en personne sur la Rive-Sud de Montréal. Les deux sont complémentaires mais indépendants.",
  },
  {
    question: "Est-ce que l'accompagnement est vraiment personnalisé ?",
    answer:
      "Oui. L'objectif n'est pas de t'envoyer un programme standard, mais de construire un cadre adapté à ton niveau, tes objectifs, ton contexte et ton évolution dans le temps. Chaque joueur a son propre espace, son agenda personnalisé et des appels de suivi individuels.",
  },
  {
    question: "Qui suit réellement mon enfant ?",
    answer:
      "Coach Hakim supervise l'ensemble. Kenny assure les appels de suivi mensuels et l'évaluation des tests. Justin coordonne l'onboarding et les agendas. Momo, Abdullah et JP interviennent dans leurs domaines d'expertise respectifs. Chaque famille a son groupe WhatsApp dédié avec Hakim.",
  },
  {
    question: "Est-ce que cela fonctionne vraiment à distance ?",
    answer:
      "Oui, à condition d'avoir une vraie méthode, des points de contact clairs et un suivi réel. C'est précisément ce qui fait la différence entre un simple programme en ligne et un accompagnement structuré. Nos joueurs viennent du Canada, de France, de Belgique, de Suisse et du Luxembourg.",
  },
  {
    question: "Est-ce adapté à mon niveau ?",
    answer:
      "L'Académie accueille des joueurs de 11-12 ans et plus, de tous niveaux — du joueur de club au semi-pro. Le programme est personnalisé selon ton palier technique et tes objectifs. Un appel de sélection permet de s'assurer que c'est le bon fit.",
  },
  {
    question: "Pourquoi un engagement sur 6 à 12 mois ?",
    answer:
      "Parce qu'un vrai cap ne se construit pas en quelques semaines. La progression durable repose sur la constance, les ajustements et la profondeur du travail. Nos forfaits de 6 et 12 mois permettent de mettre en place un vrai système de progression.",
  },
];

type Faq = {
  question: string;
  answer: string;
};

function FaqItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-border-subtle last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-start justify-between w-full py-5 text-left group"
        aria-expanded={isOpen}
      >
        <span className="text-base md:text-lg font-semibold text-foreground pr-4 group-hover:text-brand-accent transition-colors duration-220">
          {question}
        </span>
        <ChevronDown
          size={20}
          className={cn(
            "shrink-0 mt-1 text-foreground-muted transition-transform duration-280",
            isOpen && "rotate-180"
          )}
        />
      </button>
      <div
        className={cn(
          "overflow-hidden transition-all duration-280",
          isOpen ? "max-h-[500px] opacity-100 pb-5" : "max-h-0 opacity-0"
        )}
      >
        <p className="text-sm md:text-base leading-relaxed text-foreground-muted max-w-[38rem]">
          {answer}
        </p>
      </div>
    </div>
  );
}

export function FaqSection({
  items = faqs,
  label = "Questions fréquentes",
  title = "Tout ce que vous devez savoir",
  description = "Des réponses directes aux questions que les familles se posent avant de démarrer avec HK Academy.",
}: {
  items?: Faq[];
  label?: string;
  title?: string;
  description?: string;
}) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="py-12 md:py-16 xl:py-20 bg-background" id="faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="section-container">
        <div className="max-w-3xl mx-auto">
          <Reveal className="mb-12 text-center">
            <div className="mb-4">
              <SectionLabel>{label}</SectionLabel>
            </div>
            <h2
              className="font-display text-3xl md:text-4xl xl:text-5xl uppercase leading-[1.02] tracking-tight text-foreground"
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
            className="rounded-[24px] bg-card border border-border-subtle p-6 md:p-8 shadow-[var(--shadow-premium)]"
          >
            {items.map((faq) => (
              <FaqItem key={faq.question} {...faq} />
            ))}
          </Reveal>

          <Reveal delay={160} className="mt-8 flex justify-center">
            <Link
              href="#iclosed-form"
              className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand-cta px-6 text-xs font-bold uppercase tracking-wide text-white shadow-[0_18px_36px_-18px_rgba(166,44,43,0.82)] transition-all duration-240 hover:-translate-y-0.5 hover:bg-brand-cta-hover hover:text-background sm:h-12 sm:px-7 sm:text-sm"
            >
              Je suis prêt à progresser
              <ArrowRight
                size={16}
                className="transition-transform duration-220 group-hover:translate-x-1"
              />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
