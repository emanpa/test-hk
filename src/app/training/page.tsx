import type { Metadata } from "next";
import { SiteHeader } from "@/components/hk-training/site-header";
import { SiteFooter } from "@/components/hk-training/site-footer";
import { StickyMobileCta } from "@/components/hk-training/sticky-mobile-cta";
import { CtaBanner } from "@/components/hk-training/cta-banner";
import { FreebieSection } from "@/components/hk-training/freebie-section";
import { FaqSection } from "@/components/hk-training/faq-section";
import { ProsSection } from "@/components/hk-training/pros-section";
import { StatsSection } from "@/components/hk-training/stats-section";
import {
  TestimonialsMarquee,
  trainingTestimonials,
} from "@/components/hk-training/testimonials-marquee";

import { LandingHero } from "@/components/hk-training/landing/landing-hero";
import { TeamBios } from "@/components/hk-training/landing/team-bios";
import { IclosedFormPlaceholder } from "@/components/hk-training/landing/iclosed-form-placeholder";
import { AcademyBridgeSection } from "@/components/hk-training/landing/academy-bridge-section";

const trainingFaqs = [
  {
    question: "À qui s'adressent les séances HK Training ?",
    answer:
      "Aux joueurs motivés qui veulent travailler en personne leur technique, leur prise de décision, leur intensité, leur vitesse et leur condition physique.",
  },
  {
    question: "Où ont lieu les entraînements ?",
    answer:
      "Les séances se font en personne sur la Rive-Sud de Montréal pour l'instant, avec une expansion prévue vers Montréal et ses environs.",
  },
  {
    question: "Quel format de séance est proposé ?",
    answer:
      "Les séances peuvent être en 1-à-1 ou en semi-privé, selon le profil du joueur et le travail à prioriser.",
  },
  {
    question: "Qui encadre les séances ?",
    answer:
      "Coach Hakim encadre les séances avec le soutien du staff HK selon les besoins techniques, physiques ou mentaux du joueur.",
  },
  {
    question: "Qu'est-ce qu'on travaille sur le terrain ?",
    answer:
      "Les gestes, la précision, la prise d'information, la vitesse d'exécution, l'intensité et les décisions en situation réelle.",
  },
  {
    question: "Comment réserver une séance ?",
    answer:
      "Le plus simple est de passer par l'appel de sélection pour comprendre le profil du joueur et l'orienter vers le bon format.",
  },
];

export const metadata: Metadata = {
  title: "HK Training — Entraînements privés de football à Montréal",
  description:
    "Séances de football en personne avec Coach Hakim et le staff HK pour travailler technique, décisions, intensité et confiance sur le terrain.",
  alternates: { canonical: "/training" },
  openGraph: {
    title: "HK Training — Entraînements privés de football à Montréal",
    description:
      "Séances de football en personne avec Coach Hakim et le staff HK pour travailler technique, décisions, intensité et confiance sur le terrain.",
    url: "/training",
    type: "website",
    locale: "fr_CA",
    images: [
      {
        url: "/media/seance-groupe.jpg",
        width: 1200,
        height: 630,
        alt: "Joueurs HK Training sur un terrain à Montréal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HK Training",
    description:
      "Entraînements privés de football à Montréal avec Coach Hakim et le staff HK.",
    images: ["/media/seance-groupe.jpg"],
  },
};

export default function TrainingLandingPage() {
  return (
    <>
      <SiteHeader revealAfterHero />
      <main>
        <LandingHero
          logoVariant="training"
          eyebrow="Êtes-vous à Montréal ?"
          lines={[
            "Travaillez vos gestes",
            <>
              sur le <span className="text-brand-accent">terrain</span>
            </>,
          ]}
          description={
            <>
              Des séances en personne avec Coach Hakim et le staff HK pour
              améliorer technique, prise de décision, vitesse, précision et
              condition physique dans un vrai cadre d&apos;entraînement.
            </>
          }
          posterSrc="/media/seance-groupe.jpg"
          posterAlt="Joueurs HK Training sur un terrain à Montréal"
          playLabel="Lire les témoignages HK Training"
          videoBadge="Témoignages · Terrain"
          coachSubcaption="Entraînements privés HK Training"
          ctaLabel="Réserver une séance"
        />

        <ProsSection
          label="Preuves terrain"
          title={
            <>
              Des joueurs pro font confiance à{" "}
              <span className="text-brand-accent">HK Training</span>
            </>
          }
          description={
            <>
              On accompagne des joueurs pros sur le terrain — technique, lecture
              du jeu, intensité et confiance, calibrés au profil de chacun.
            </>
          }
          ctaHref="#iclosed-form"
          ctaLabel="Je suis prêt à progresser"
        />

        <TestimonialsMarquee
          id="testimonials"
          testimonials={trainingTestimonials}
          titleLines={["Quatre joueurs.", "Une séance. Un déclic."]}
          featuredFirst={false}
        />

        <IclosedFormPlaceholder
          label="Réservation"
          title="Réservez votre séance HK Training"
          description="Choisissez un créneau qui vous convient — Coach Hakim vous rappelle pour comprendre votre profil et orienter la séance."
        />

        <TeamBios
          id="coachs"
          label="Le staff terrain"
          title={
            <>
              Les coachs qui encadrent{" "}
              <span className="text-brand-accent">les séances</span>
            </>
          }
          description={
            <>
              Technique, vidéo, préparation physique et mental : le staff HK
              apporte des corrections concrètes pour repartir avec un plan de
              travail clair.
            </>
          }
          ctaLabel="Réserver une séance"
        />

        <StatsSection
          label="Notre expérience terrain"
          title="Des chiffres qui parlent"
          description={
            <>
              Chaque chiffre représente du travail répété sur le terrain :
              technique, discipline, décisions et confiance.
            </>
          }
          leftStats={[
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
          ]}
          rightStats={[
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
          ]}
        />

        <FaqSection
          items={trainingFaqs}
          label="Questions fréquentes"
          title="Tout ce que vous devez savoir"
          description="Des réponses directes aux questions que les familles se posent avant de réserver une séance HK Training."
        />

        <AcademyBridgeSection />

        <FreebieSection />

        <CtaBanner
          logoVariant="training"
          label="HK Training · terrain"
          title="Prêt à travailler plus sérieusement ?"
          description="Réservez un appel pour comprendre le profil du joueur et l'orienter vers la séance terrain la plus utile."
          primaryHref="#iclosed-form"
          primaryLabel="Réserver une séance"
          secondaryLabel={null}
        />
      </main>
      <SiteFooter variant="training" />
      <StickyMobileCta href="#iclosed-form" label="Réserver" />
    </>
  );
}
