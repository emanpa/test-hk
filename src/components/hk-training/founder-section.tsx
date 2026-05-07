import Image from "next/image";
import { SectionShell } from "./section-shell";
import { SectionLabel } from "./section-label";
import { Reveal } from "./reveal";

export function FounderSection() {
  return (
    <SectionShell dark>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-14 items-center">
        {/* Portrait — zoom reveal */}
        <Reveal
          effect="zoom"
          className="relative aspect-[4/5] rounded-[30px] overflow-hidden border border-border-subtle shadow-[var(--shadow-showcase)]"
        >
          <Image
            src="/media/staff/hakim.jpg"
            alt="Coach Hakim Amrandi — Fondateur de HK Academy"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <p className="font-display text-2xl uppercase tracking-tight text-foreground">
              Coach Hakim
            </p>
            <p className="text-sm text-foreground-muted">
              Fondateur & Coach Principal
            </p>
          </div>
        </Reveal>

        {/* Copy */}
        <Reveal delay={120}>
          <SectionLabel>Le fondateur</SectionLabel>
          <h2
            className="font-display text-3xl md:text-4xl xl:text-5xl uppercase leading-[1.02] tracking-tight text-foreground mb-6"
            style={{ textWrap: "balance" }}
          >
            Hakim Amrandi
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground-muted max-w-[38rem]">
            <p>
              Coach de football de haut niveau et entrepreneur dans la performance sportive.
              Son parcours combine une expérience de terrain comme joueur aux portes du monde
              pro et semi-pro, et comme coach spécialisé dans la technique, la préparation
              physique et le développement global du joueur.
            </p>
            <p>
              En quelques années, il a bâti une méthodologie 360 degrés unique, reconnue
              pour sa rigueur et son efficacité, ayant permis à de nombreux jeunes joueurs
              de passer des divisions amateurs au niveau collégial, semi-pro et professionnel.
            </p>
            <p>
              Exigeant, structuré et passionné — il ne forme pas seulement des footballeurs,
              mais des hommes responsables, autonomes et confiants.
            </p>
          </div>

          {/* Trust cues */}
          <div className="flex flex-wrap gap-3 mt-8">
            {[
              "370 000+ abonnés",
              "294 vidéos publiées",
              "Basé à Montréal",
            ].map((cue) => (
              <span
                key={cue}
                className="inline-flex items-center px-3 py-1.5 rounded-full bg-card border border-border-subtle text-xs font-medium text-foreground-muted"
              >
                {cue}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}
