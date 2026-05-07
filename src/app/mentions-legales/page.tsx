import type { Metadata } from "next";
import { SiteHeader } from "@/components/hk-training/site-header";
import { SiteFooter } from "@/components/hk-training/site-footer";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales de HK Academy — éditeur du site, hébergement et propriété intellectuelle.",
  alternates: { canonical: "/mentions-legales" },
  robots: { index: true, follow: true },
};

export default function MentionsLegalesPage() {
  return (
    <>
      <SiteHeader />
      <main className="pt-[72px] bg-background">
        <section className="section-container max-w-3xl py-16 md:py-20">
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-brand-cta mb-4">
            Légal
          </p>
          <h1 className="font-display text-3xl md:text-4xl uppercase tracking-tight text-foreground mb-8">
            Mentions légales
          </h1>

          <div className="space-y-6 text-sm md:text-base leading-relaxed text-foreground-muted">
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                Éditeur du site
              </h2>
              <p>
                HK Academy
                <br />
                Montréal, Québec, Canada
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                Contact
              </h2>
              <p>
                Pour toute question relative au site ou aux services, écrivez
                via le formulaire de contact.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                Hébergement
              </h2>
              <p>
                Le site est hébergé chez WebHosting Canada — 1255 Phillips
                Square, Montréal, QC, Canada.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                Propriété intellectuelle
              </h2>
              <p>
                L&apos;ensemble des contenus (textes, images, vidéos,
                logos, marques) présents sur ce site sont la propriété de HK
                Academy ou de leurs auteurs respectifs. Toute reproduction,
                représentation ou diffusion sans autorisation écrite préalable
                est interdite.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                Responsabilité
              </h2>
              <p>
                HK Academy s&apos;efforce d&apos;assurer l&apos;exactitude des
                informations diffusées sur ce site. Les contenus peuvent
                toutefois être modifiés sans préavis et HK Academy ne saurait
                être tenue responsable d&apos;éventuelles erreurs ou omissions.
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
