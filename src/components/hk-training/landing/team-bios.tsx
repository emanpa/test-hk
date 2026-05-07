import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionShell } from "../section-shell";
import { SectionLabel } from "../section-label";
import { Reveal } from "../reveal";

const team = [
  {
    name: "Coach Hakim",
    role: "Fondateur · Responsable pédagogique",
    img: "/media/staff/hakim.jpg",
    bio: "15 ans d'expérience auprès de joueurs pros et de centres de formation. Forme la nouvelle génération avec une méthode taillée pour le haut niveau.",
  },
  {
    name: "Coach Momo",
    role: "Technique & analyse vidéo",
    img: "/media/staff/momo.png",
    bio: "Ancien analyste de club pro. Décrypte les matchs image par image pour faire progresser la prise de décision.",
  },
  {
    name: "Coach Kenny",
    role: "Préparation physique",
    img: "/media/staff/kenny.jpg",
    bio: "Préparateur physique spécialisé jeunes. Protocoles adaptés à l'âge et au gabarit, zéro blessure avant tout.",
  },
  {
    name: "Coach Abdullah",
    role: "Préparation mentale",
    img: "/media/staff/abdullah.jpg",
    bio: "Accompagne les joueurs sur la confiance, la gestion du stress et la constance dans les moments qui comptent.",
  },
];

type TeamBiosProps = {
  id?: string;
  label?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  ctaLabel?: string;
};

export function TeamBios({
  id,
  label = "L'équipe",
  title = (
    <>
      Les coachs qui suivent{" "}
      <span className="text-brand-accent">votre enfant</span>
    </>
  ),
  description = (
    <>
      Quatre spécialités, une même exigence. Chaque joueur est entouré
      d&apos;une équipe complète, pas juste un coach isolé.
    </>
  ),
  ctaLabel = "Je suis prêt à progresser",
}: TeamBiosProps) {
  return (
    <SectionShell id={id}>
      <Reveal className="text-center max-w-3xl mx-auto mb-14">
        <SectionLabel>{label}</SectionLabel>
        <h2
          className="font-display text-3xl md:text-4xl xl:text-5xl uppercase leading-[1.02] tracking-tight text-foreground mb-4"
          style={{ textWrap: "balance" }}
        >
          {title}
        </h2>
        <p className="text-base md:text-lg leading-relaxed text-foreground-muted">
          {description}
        </p>
      </Reveal>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 md:gap-6">
        {team.map((m, i) => (
          <Reveal
            key={m.name}
            delay={i * 90}
            className="group relative overflow-hidden rounded-[18px] border border-border-subtle bg-card transition-all duration-300 hover:border-brand-cta/40 hover:shadow-[var(--shadow-premium)] sm:rounded-[24px]"
          >
            <div className="relative aspect-[5/6] overflow-hidden sm:aspect-[4/5]">
              <Image
                src={m.img}
                alt={m.name}
                fill
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(24,23,23,0.9) 100%)",
                }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(60% 50% at 50% 90%, rgba(166,44,43,0.45), transparent 65%)",
                }}
              />
            </div>
            <div className="p-3 sm:p-6">
              <p className="font-display text-sm uppercase leading-tight tracking-tight text-foreground sm:text-lg">
                {m.name}
              </p>
              <p className="mb-2 mt-1 text-[8px] font-bold uppercase tracking-[0.18em] text-brand-cta sm:mb-4 sm:text-[10px] sm:tracking-[0.28em]">
                {m.role}
              </p>
              <p className="text-[11px] leading-snug text-foreground-muted sm:text-sm sm:leading-relaxed">
                {m.bio}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={420} className="mt-8 flex justify-center sm:mt-10">
        <Link
          href="#iclosed-form"
          className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand-cta px-6 text-xs font-bold uppercase tracking-wide text-white shadow-[0_18px_36px_-18px_rgba(166,44,43,0.82)] transition-all duration-240 hover:-translate-y-0.5 hover:bg-brand-cta-hover hover:text-background sm:h-12 sm:px-7 sm:text-sm"
        >
          {ctaLabel}
          <ArrowRight
            size={16}
            className="transition-transform duration-220 group-hover:translate-x-1"
          />
        </Link>
      </Reveal>
    </SectionShell>
  );
}
