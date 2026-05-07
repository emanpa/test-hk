import type { Metadata } from "next";
import { SiteHeader } from "@/components/hk-training/site-header";
import { SiteFooter } from "@/components/hk-training/site-footer";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité de HK Academy : données collectées, utilisation et droits des utilisateurs.",
  alternates: { canonical: "/confidentialite" },
  robots: { index: true, follow: true },
};

export default function ConfidentialitePage() {
  return (
    <>
      <SiteHeader />
      <main className="pt-[72px] bg-background">
        <section className="section-container max-w-3xl py-16 md:py-20">
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-brand-cta mb-4">
            Légal
          </p>
          <h1 className="font-display text-3xl md:text-4xl uppercase tracking-tight text-foreground mb-8">
            Politique de confidentialité
          </h1>

          <div className="space-y-6 text-sm md:text-base leading-relaxed text-foreground-muted">
            <p>
              HK Academy respecte votre vie privée. Cette page résume les
              informations que nous collectons et la manière dont nous les
              utilisons.
            </p>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                Données collectées
              </h2>
              <p>
                Lors d&apos;une candidature ou d&apos;une réservation, nous
                collectons votre nom, votre adresse courriel, votre numéro de
                téléphone et toute information que vous choisissez de partager
                via le formulaire iClosed.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                Utilisation des données
              </h2>
              <p>
                Vos données servent uniquement à vous contacter, à organiser
                votre appel de sélection et à vous accompagner dans le
                programme. Elles ne sont ni vendues ni partagées avec des tiers
                à des fins commerciales.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                Témoins (cookies)
              </h2>
              <p>
                Le site utilise des témoins essentiels au fonctionnement et,
                potentiellement, des outils d&apos;analyse anonymes pour mesurer
                la fréquentation.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                Vos droits
              </h2>
              <p>
                Vous pouvez demander en tout temps l&apos;accès, la rectification
                ou la suppression de vos données en écrivant à l&apos;adresse de
                contact indiquée dans les mentions légales.
              </p>
            </div>

            <p className="text-xs text-foreground-muted pt-4">
              Dernière mise à jour&nbsp;: {new Date().getFullYear()}.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
