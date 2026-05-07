import type { Metadata } from "next";
import { FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";
import { SiteHeader } from "@/components/hk-training/site-header";
import { SiteFooter } from "@/components/hk-training/site-footer";
import { IclosedFormPlaceholder } from "@/components/hk-training/landing/iclosed-form-placeholder";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Réservez votre appel de sélection avec HK Academy ou retrouvez-nous sur les réseaux.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact — HK Academy",
    description:
      "Réservez votre appel de sélection avec HK Academy ou retrouvez-nous sur les réseaux.",
    url: "/contact",
    type: "website",
  },
};

const socials = [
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

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="pt-[72px]">
        <h1 className="sr-only">Contact — HK Academy</h1>
        <IclosedFormPlaceholder
          label="Contact"
          title="Réservez votre appel de sélection"
          description="Choisissez un créneau qui vous convient — Coach Hakim et l'équipe vous rappellent pour comprendre votre profil et vous orienter vers le bon programme."
        />

        <section className="bg-background pb-16 md:pb-20">
          <div className="section-container max-w-3xl text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-brand-cta mb-4">
              Suivez-nous
            </p>
            <h2 className="font-display text-2xl md:text-3xl uppercase tracking-tight text-foreground mb-8">
              Le quotidien HK sur les réseaux
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
              {socials.map(({ label, handle, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} — ${handle}`}
                    className="group flex h-16 items-center justify-center gap-3 rounded-2xl border border-border-subtle bg-card-elevated text-foreground transition-all duration-240 hover:-translate-y-0.5 hover:border-brand-cta/40 hover:text-brand-cta"
                  >
                    <Icon size={20} />
                    <span className="text-sm font-bold uppercase tracking-[0.22em]">
                      {label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
