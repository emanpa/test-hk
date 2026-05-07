import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";
import { SiteHeader } from "@/components/hk-training/site-header";
import { SiteFooter } from "@/components/hk-training/site-footer";
import { StickyMobileCta } from "@/components/hk-training/sticky-mobile-cta";
import { CtaBanner } from "@/components/hk-training/cta-banner";
import { FreebieSection } from "@/components/hk-training/freebie-section";

const articles = [
  {
    slug: "from-play-to-progress",
    title: "Comment devenir footballeur pro : 3 étapes pour changer sa carrière",
    author: "Maya Kessler",
    date: "14 décembre 2025",
    image: "/media/article-1-v2.jpg",
    preview:
      "Les habitudes, la discipline et la structure qui permettent à un jeune joueur d’accélérer sa progression et de se rapprocher du niveau professionnel.",
  },
  {
    slug: "rising-talents",
    title: "Comment devenir titulaire au football quand on joue peu",
    author: "Theo Markovic",
    date: "26 mai 2025",
    image: "/media/article-2.png",
    preview:
      "Une lecture claire pour comprendre le manque de temps de jeu, parler avec son coach et regagner sa place avec méthode.",
  },
  {
    slug: "goalkeepers-of-tomorrow",
    title: "Signer dans un centre de formation pro : les clés pour passer un cap",
    author: "Aaron Rossi",
    date: "25 novembre 2024",
    image: "/media/article-3.jpg",
    preview:
      "Les leviers essentiels pour construire son niveau, se démarquer et se mettre dans les bonnes conditions pour obtenir de vraies opportunités.",
  },
];

const parentFaqs = [
  {
    q: "À partir de quel âge peut-on rejoindre l'académie ?",
    a: "Nous accompagnons les joueurs à partir de 13 ans, mais chaque dossier est évalué individuellement. L'important est la motivation du joueur et l'alignement du projet familial.",
  },
  {
    q: "Est-ce que ça remplace le club de mon enfant ?",
    a: "Non. HK Academy est un accompagnement complémentaire. Votre enfant continue avec son club — nous travaillons sur ce qui n'est pas couvert en entraînement collectif : développement individuel, mental, suivi personnalisé.",
  },
  {
    q: "Combien de temps par semaine faut-il consacrer ?",
    a: "En moyenne 2 à 4 heures de travail supplémentaire par semaine, étalées selon le calendrier de votre enfant. Tout est structuré pour éviter la surcharge.",
  },
  {
    q: "Comment mesure-t-on les progrès ?",
    a: "Chaque trimestre, nous produisons un bilan écrit avec le joueur et la famille : objectifs atteints, axes de progression, prochains jalons. Tout est mesurable.",
  },
  {
    q: "Que se passe-t-il si mon enfant perd sa motivation ?",
    a: "C'est normal et prévu. Le rôle de Coach Hakim est justement d'accompagner ces moments. La méthode repose sur la régularité, pas sur des pics de motivation.",
  },
];

const socials = [
  {
    label: "Instagram",
    href: "https://instagram.com/hk.academy_",
    icon: FaInstagram,
  },
  {
    label: "TikTok",
    href: "https://tiktok.com/@hk.academy_",
    icon: FaTiktok,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@hkacademy_training",
    icon: FaYoutube,
  },
];

export const metadata = {
  title: "Astuces & éducation",
  description:
    "Astuces, conseils et contenus éducatifs HK Academy pour développer le joueur et l'élève.",
  alternates: { canonical: "/astuces" },
  openGraph: {
    title: "Astuces & éducation — HK Academy",
    description:
      "Astuces, conseils et contenus éducatifs HK Academy pour développer le joueur et l'élève.",
    url: "/astuces",
    type: "website",
  },
};

export default function EducationPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="relative w-full min-h-[100svh] flex items-center justify-center overflow-hidden bg-background">
          {/* Background image */}
          <Image
            src="/media/astuces-hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            unoptimized
            className="object-cover"
            aria-hidden="true"
          />

          {/* Overall legibility wash */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(24,23,23,0.45) 0%, rgba(24,23,23,0.5) 40%, rgba(24,23,23,0.55) 70%)",
            }}
          />
          {/* Bottom — image dissolves to page background before section ends */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(24,23,23,0) 75%, rgba(24,23,23,0.65) 90%, #181717 100%)",
            }}
          />
          {/* Top — just enough to show the nav */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(24,23,23,0.5) 0%, rgba(24,23,23,0) 18%)",
            }}
          />

          {/* Content */}
          <div className="relative z-10 section-container pt-28 pb-20 md:pt-32 md:pb-28 text-center">
            {/* Eyebrow */}
            <div className="mb-8 md:mb-10">
              <p className="eyebrow-label eyebrow-label--hero">
                Blog de l&apos;académie
              </p>
            </div>

            {/* Headline */}
            <h1 className="font-display uppercase text-brand-cta leading-[0.9] tracking-tight text-[15vw] md:text-[12vw] xl:text-[10.5rem] mb-8 md:mb-10">
              Trucs et astuces
              <br />
              pertinents
            </h1>

            {/* Subheadline */}
            <p className="mx-auto max-w-2xl text-base md:text-lg leading-relaxed text-foreground mb-10 md:mb-12">
              Lisez nos articles pour découvrir des trucs astuces, des
              histoires inspirantes, et des moments éducatifs.
            </p>

            {/* CTA */}
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 h-13 px-8 rounded-full bg-brand-cta text-white text-sm font-semibold uppercase tracking-wide shadow-[var(--shadow-subtle)] transition-all duration-240 hover:bg-brand-cta-hover hover:text-background hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-[var(--shadow-premium)]"
            >
              Appel de sélection
              <ArrowRight
                size={16}
                className="transition-transform duration-220 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </section>

        {/* Article de la semaine — featured */}
        <section className="bg-background pt-20 md:pt-28 pb-12 md:pb-16">
          <div className="section-container">
            <div className="mb-10 md:mb-12">
              <p className="eyebrow-label">
                Article de la semaine
              </p>
            </div>

            <Link
              href={`/astuces/${articles[0].slug}`}
              className="group grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center"
            >
              <div className="relative aspect-[4/3] lg:aspect-[5/4] w-full overflow-hidden rounded-2xl bg-card-elevated">
                <Image
                  src={articles[0].image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div>
                <p className="eyebrow-label mb-5">
                  À la une
                </p>
                <h2 className="font-display uppercase text-foreground text-3xl md:text-4xl xl:text-5xl leading-[1.05] tracking-tight mb-6 transition-colors duration-220 group-hover:text-brand-cta">
                  {articles[0].title}
                </h2>
                <p className="max-w-2xl text-sm md:text-base leading-relaxed text-foreground-muted mb-6">
                  {articles[0].preview}
                </p>
                <div className="flex items-center gap-4 text-sm text-foreground-muted mb-8">
                  <span>{articles[0].date}</span>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-foreground group-hover:text-brand-cta transition-colors duration-220">
                  Lire l&apos;article
                  <ArrowRight
                    size={14}
                    className="transition-transform duration-220 group-hover:translate-x-1"
                  />
                </span>
              </div>
            </Link>
          </div>
        </section>

        {/* Articles grid */}
        <section className="bg-background py-12 md:py-16">
          <div className="section-container">
            <div className="mb-10 md:mb-12">
              <p className="eyebrow-label">
                Tous les articles
              </p>
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
              {articles.map((article) => (
                <li key={article.slug} className="h-full">
                  <Link
                    href={`/astuces/${article.slug}`}
                    className="group flex h-full flex-col"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-card-elevated mb-6">
                      <Image
                        src={article.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <h3 className="font-display uppercase text-foreground text-lg md:text-xl leading-[1.15] tracking-tight mb-6 transition-colors duration-220 group-hover:text-brand-cta">
                        {article.title}
                      </h3>
                      <div className="mt-auto flex items-center justify-end text-sm text-foreground-muted">
                        <span>{article.date}</span>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <FreebieSection />

        {/* Philosophy quote — Coach Hakim */}
        <section className="relative overflow-hidden py-24 md:py-32">
          {/* Background image */}
          <Image
            src="/media/background-quote.png"
            alt=""
            fill
            sizes="100vw"
            unoptimized
            className="object-cover object-center"
            style={{ filter: "brightness(0.96) contrast(1.08) saturate(1.06)" }}
            aria-hidden="true"
          />
          {/* Dim + fade to page bg on both edges */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[rgba(24,23,23,0.4)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, #181717 0%, rgba(24,23,23,0) 18%, rgba(24,23,23,0) 82%, #181717 100%)",
            }}
          />

          <div className="relative z-10 section-container">
            <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-10 md:gap-14 items-center max-w-5xl mx-auto">
              <div className="relative w-44 h-44 md:w-64 md:h-64 rounded-full overflow-hidden bg-card-elevated ring-1 ring-white/15 mx-auto md:mx-0">
                <Image
                  src="/media/staff/hakim.jpg"
                  alt="Coach Hakim"
                  fill
                  sizes="(min-width: 768px) 256px, 176px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="eyebrow-label mb-5">
                  La philosophie derrière le blog
                </p>
                <blockquote className="font-display uppercase text-foreground text-2xl md:text-3xl xl:text-4xl leading-[1.2] tracking-tight mb-6">
                  « On ne forme pas un joueur pro avec du talent seul. On le forme avec de la clarté, de la discipline et un cadre qui tient sur la durée. »
                </blockquote>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-foreground-muted">
                  Coach Hakim — Fondateur, HK Academy
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ — Questions que les parents nous posent */}
        <section className="bg-background py-20 md:py-28">
          <div className="section-container max-w-3xl">
            <div className="mb-10 md:mb-12">
              <p className="eyebrow-label">
                Foire aux questions
              </p>
            </div>
            <h2 className="font-display uppercase text-foreground text-3xl md:text-4xl xl:text-5xl leading-[1.05] tracking-tight mb-12">
              Les questions que les parents nous posent
            </h2>
            <ul className="divide-y divide-border-subtle border-y border-border-subtle">
              {parentFaqs.map((faq) => (
                <li key={faq.q}>
                  <details className="group">
                    <summary className="flex items-center justify-between gap-6 py-6 cursor-pointer list-none">
                      <span className="text-base md:text-lg font-semibold text-foreground">
                        {faq.q}
                      </span>
                      <Plus
                        size={20}
                        className="shrink-0 text-foreground-muted transition-transform duration-220 group-open:rotate-45"
                      />
                    </summary>
                    <p className="pb-6 text-base leading-relaxed text-foreground-muted">
                      {faq.a}
                    </p>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Socials */}
        <section className="bg-background py-20 md:py-28">
          <div className="section-container max-w-5xl text-center">
            <p className="eyebrow-label mb-6">
              Suivez le quotidien de l&apos;académie
            </p>
            <h2 className="font-display uppercase text-foreground text-3xl md:text-4xl xl:text-5xl leading-[1.05] tracking-tight mb-10 md:mb-12">
              Du contenu chaque jour sur nos réseaux
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-center gap-3 h-16 rounded-2xl border border-border-subtle bg-card-elevated text-foreground transition-all duration-240 hover:-translate-y-0.5 hover:border-brand-cta/40 hover:text-brand-cta"
                  >
                    <s.icon size={22} />
                    <span className="text-sm font-bold uppercase tracking-[0.22em]">
                      {s.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Final CTA */}
        <CtaBanner />
      </main>
      <SiteFooter />
      <StickyMobileCta />
    </>
  );
}
