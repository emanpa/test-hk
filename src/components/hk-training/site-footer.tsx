import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";
import { BrandLogo } from "./brand-logo";

type FooterVariant = "academy" | "training";

const navLinks = [
  { label: "L'Académie", href: "/academie" },
  { label: "Services", href: "/services" },
  { label: "Notre Staff", href: "/notre-staff" },
  { label: "Astuces", href: "/astuces" },
];

const academyNavGroups = [{ title: "Navigation", links: navLinks }];
const trainingNavGroups = [{ title: "Navigation", links: navLinks }];

const academySocials = [
  {
    label: "Instagram",
    handle: "@hk.academy_",
    href: "https://instagram.com/hk.academy_",
    Icon: FaInstagram,
  },
  {
    label: "TikTok",
    handle: "@hk.academy_",
    href: "https://tiktok.com/@hk.academy_",
    Icon: FaTiktok,
  },
  {
    label: "YouTube",
    handle: "@hkacademy_training",
    href: "https://www.youtube.com/@hkacademy_training",
    Icon: FaYoutube,
  },
];

const trainingSocials = academySocials.map((social) => ({
  ...social,
  handle: "HK Training",
}));

const legalLinks = [
  { label: "Confidentialité", href: "/confidentialite" },
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Contact", href: "/contact" },
];

export function SiteFooter({ variant = "academy" }: { variant?: FooterVariant }) {
  const year = new Date().getFullYear();
  const isTraining = variant === "training";
  const navGroups = isTraining ? trainingNavGroups : academyNavGroups;
  const socials = isTraining ? trainingSocials : academySocials;
  const logoVariant = isTraining ? "training" : "academy";
  const eyebrow = isTraining ? "HK Training · Montréal" : "Rejoignez l'académie";
  const description = isTraining
    ? "Séances de football en personne pour travailler technique, décisions, intensité et confiance sur le terrain avec Coach Hakim et le staff HK."
    : "Le 1er centre de formation de football en ligne francophone. Accompagnement premium, structuré et 100% personnalisé pour les joueurs ambitieux.";
  const copyrightName = isTraining ? "HK Training" : "HK Academy";
  const ctaHref = isTraining ? "#iclosed-form" : "/contact";
  const ctaLabel = isTraining ? "Réserver une séance" : "Appel de sélection";

  return (
    <footer className="relative overflow-hidden bg-background">
      {/* Hairline divider — barely-there separator, not a hard band */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-brand-cta/25 to-transparent"
      />

      {/* Smooth top fade — easing the hand-off from the section above */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40"
        style={{
          background:
            "linear-gradient(180deg, rgba(24,23,23,0.85) 0%, rgba(24,23,23,0.4) 45%, transparent 100%)",
        }}
      />

      {/* Soft brand gradient wash, pushed lower so it doesn't fight the hand-off */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 55% at 50% 70%, rgba(166,44,43,0.12) 0%, rgba(166,44,43,0.04) 45%, transparent 78%), linear-gradient(180deg, transparent 0%, transparent 30%, rgba(0,0,0,0.3) 100%)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 right-[8%] h-[22rem] w-[22rem] rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, rgba(166,44,43,0.1), rgba(166,44,43,0) 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="section-container relative py-12 md:py-16">
        <div className="grid grid-cols-1 items-end gap-8 border-b border-border-subtle pb-12 md:pb-16 lg:grid-cols-[1fr_auto] lg:gap-12">
          <div>
            <p className="eyebrow-label mb-5">{eyebrow}</p>
            <h2
              className="font-display text-[clamp(2.25rem,5.5vw,3.75rem)] uppercase leading-[0.95] tracking-tight text-foreground"
              style={{ textWrap: "balance" }}
            >
              Prêt à passer au{" "}
              <span className="text-brand-cta">niveau supérieur&nbsp;?</span>
            </h2>
          </div>

          <Link
            href={ctaHref}
            className="group inline-flex h-13 items-center justify-center gap-2 self-start whitespace-nowrap rounded-full bg-brand-cta px-7 text-sm font-semibold uppercase tracking-wide text-white shadow-[var(--shadow-subtle)] transition-all duration-240 hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-brand-cta-hover hover:text-background hover:shadow-[var(--shadow-premium)] lg:self-end"
          >
            {ctaLabel}
            <ArrowUpRight
              size={16}
              className="transition-transform duration-220 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-10 pt-12 md:grid-cols-12 md:gap-8 md:pt-16">
          <div className="flex flex-col items-center text-center md:col-span-5 md:items-start md:text-left">
            <Link
              href={isTraining ? "/training" : "/"}
              className="inline-flex min-h-12 items-center"
              aria-label={`${copyrightName} — Accueil`}
            >
              <BrandLogo variant={logoVariant} className="w-36 md:w-40" />
            </Link>
            <p className="mt-5 max-w-[26rem] text-sm leading-relaxed text-foreground-muted">
              {description}
            </p>

            {isTraining && (
              <p className="mt-6 inline-flex items-center gap-2.5 text-sm text-foreground-muted">
                <MapPin size={14} className="text-brand-cta" />
                <span>Montréal, Québec — Canada</span>
              </p>
            )}
          </div>

          {navGroups.map((group) => (
            <nav key={group.title} className="hidden text-center md:col-span-3 md:block md:text-left" aria-label={group.title}>
              <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.28em] text-brand-cta">
                {group.title}
              </p>
              <ul className="mx-auto grid max-w-[16rem] grid-cols-2 gap-x-4 gap-y-3 justify-items-center md:mx-0 md:max-w-none md:block md:space-y-3 md:justify-items-start">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 text-sm text-foreground-muted transition-colors duration-220 hover:text-foreground"
                    >
                      <span>{link.label}</span>
                      <span
                        aria-hidden="true"
                        className="h-px w-0 bg-brand-cta transition-all duration-240 group-hover:w-4"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="md:col-span-4">
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.28em] text-brand-cta">
              Suivez-nous
            </p>
            <ul className="space-y-2.5">
              {socials.map(({ label, handle, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} — ${handle}`}
                    className="group flex items-center gap-3 rounded-xl border border-border-subtle bg-card-elevated px-3 py-2.5 transition-all duration-240 hover:-translate-y-0.5 hover:border-brand-cta/50 hover:bg-brand-cta/10"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-cta/10 text-brand-cta transition-colors duration-240 group-hover:bg-brand-cta group-hover:text-white">
                      <Icon size={14} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11px] font-semibold uppercase leading-none tracking-[0.22em] text-foreground">
                        {label}
                      </span>
                      <span className="mt-1 block truncate text-[11px] text-foreground-muted">
                        {handle}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={14}
                      className="text-foreground-muted transition-all duration-240 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-cta"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border-subtle pt-6 sm:flex-row md:mt-16">
          <p className="text-[11px] uppercase tracking-[0.22em] text-foreground-muted">
            &copy; {year} {copyrightName}. Tous droits réservés.
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {legalLinks.map((link, i) => (
              <li key={link.label} className="flex items-center gap-5">
                <Link
                  href={link.href}
                  className="text-[11px] uppercase tracking-[0.22em] text-foreground-muted transition-colors duration-220 hover:text-brand-cta"
                >
                  {link.label}
                </Link>
                {i < legalLinks.length - 1 && (
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-border-strong" />
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
