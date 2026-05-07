import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/hk-training/site-header";
import { SiteFooter } from "@/components/hk-training/site-footer";
import { StickyMobileCta } from "@/components/hk-training/sticky-mobile-cta";

const relatedArticles = [
  {
    slug: "rising-talents",
    title: "Comment devenir titulaire au football quand on joue peu",
    author: "Theo Markovic",
    date: "26 mai 2025",
    image: "/media/article-2.png",
  },
  {
    slug: "goalkeepers-of-tomorrow",
    title: "Signer dans un centre de formation pro : les clés pour passer un cap",
    author: "Aaron Rossi",
    date: "25 novembre 2024",
    image: "/media/article-3.jpg",
  },
];

export const metadata = {
  title:
    "From play to progress: the importance of early motor skills growth — HK Academy",
  description:
    "Pourquoi le développement moteur précoce pose les fondations d'un jeune joueur performant.",
};

export default function FromPlayToProgressPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-background">
        {/* Article header */}
        <section className="pt-[calc(72px+3rem)] md:pt-[calc(72px+5rem)] pb-12 md:pb-16">
          <div className="section-container">
            <div className="mx-auto max-w-4xl">
            {/* Meta row */}
              <div className="flex items-center mb-8 md:mb-10 text-[11px] md:text-xs font-bold uppercase tracking-[0.22em] text-foreground-muted">
                <span>Date: 14 décembre 2025</span>
              </div>

            {/* Headline */}
            <h1 className="font-display uppercase text-foreground leading-[0.95] tracking-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
              Comment devenir footballeur pro : 3 étapes pour changer sa carrière
            </h1>
            </div>
          </div>
        </section>

        {/* Hero image */}
        <section>
          <div className="section-container max-w-6xl">
            <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl bg-card-elevated">
              <Image
                src="/media/article-1-v2.jpg"
                alt=""
                fill
                priority
                sizes="(min-width: 1280px) 1152px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Article body */}
        <article className="py-16 md:py-24">
          <div className="section-container">
            <div className="mx-auto max-w-4xl">
              <div className="space-y-6 text-base md:text-lg leading-[1.75] font-semibold text-foreground [&_p]:text-foreground [&_h2]:text-brand-cta [&_h2]:font-bold [&_h2]:text-2xl md:[&_h2]:text-3xl [&_h2]:leading-tight [&_h2]:tracking-tight [&_h2]:mt-14 md:[&_h2]:mt-16 [&_h2]:mb-2">
              <p>
                De nombreux jeunes joueurs vivent la même frustration : ils voient d&apos;autres avancer, signer, progresser, pendant qu&apos;eux ont l&apos;impression de stagner. À force de comparer sa vie aux réseaux sociaux, de manquer de structure et d&apos;alterner entre motivation et découragement, on finit par perdre le cap.
              </p>
              <p>
                Pourtant, changer sa trajectoire ne demande pas forcément une révolution compliquée. Il faut surtout retrouver de la clarté, de la discipline et une vraie logique de progression. Voici les trois étapes essentielles à mettre en place pour relancer sa carrière et se rapprocher concrètement du niveau professionnel.
              </p>

              <h2>1. Passer en mode focus pendant 60 jours</h2>
              <p>
                La première étape consiste à entrer dans une phase de concentration totale. Pas pour toute la vie, mais pour une période suffisamment sérieuse pour créer un vrai décalage avec la majorité des autres joueurs.
              </p>
              <p>
                L&apos;idée est simple : couper les distractions et remettre sa mission au centre. Si ton objectif est de devenir footballeur, alors ton quotidien doit commencer à ressembler à celui d&apos;un joueur ambitieux.
              </p>
              <p>
                Ce mode focus repose sur trois règles non négociables.
              </p>
              <p>
                La première, c&apos;est de mieux manger. L&apos;alimentation influence directement l&apos;énergie, la récupération, la concentration et la qualité des performances. Avant l&apos;effort, il faut privilégier des sources de glucides utiles comme le riz, les pâtes ou les pommes de terre. Après l&apos;effort, il faut aider le corps à reconstruire avec des protéines de qualité. L&apos;objectif n&apos;est pas d&apos;être parfait, mais d&apos;arrêter de nourrir son rêve avec de mauvaises habitudes.
              </p>
              <p>
                La deuxième règle, c&apos;est de réduire drastiquement le temps perdu sur les réseaux sociaux. Le scroll permanent fatigue l&apos;attention, dérègle les émotions et installe une dépendance à la gratification immédiate. À long terme, cela rend plus difficile tout ce qui demande de la patience, de la répétition et de l&apos;effort. Réduire son temps d&apos;écran et rendre l&apos;accès aux applications moins automatique peut déjà faire une énorme différence.
              </p>
              <p>
                La troisième règle, c&apos;est de dormir sérieusement. Le sommeil n&apos;est pas un détail : c&apos;est le moment où le corps récupère, progresse et s&apos;adapte. Un joueur qui dort mal s&apos;expose davantage aux blessures, à l&apos;irrégularité et à la baisse de concentration. Dormir huit heures par nuit, se coucher plus tôt et réserver le lit au repos sont des habitudes simples, mais déterminantes.
              </p>

              <h2>2. S&apos;entraîner avec constance, pas seulement avec motivation</h2>
              <p>
                Beaucoup de joueurs pensent qu&apos;il faut faire toujours plus. En réalité, ce qui compte le plus, c&apos;est la répétition de gestes utiles, semaine après semaine.
              </p>
              <p>
                Si tu veux progresser, tu dois toucher le ballon fréquemment. Pas une fois de temps en temps quand la motivation revient, mais plusieurs fois par semaine. Des séances simples suffisent : travail technique, conduite de balle, contrôles, passes contre un mur, enchaînements, frappes. Ce n&apos;est pas la complexité de la séance qui fait la différence, c&apos;est la régularité.
              </p>
              <p>
                Les joueurs qui avancent sont souvent ceux qui acceptent de répéter les bases jusqu&apos;à les maîtriser. La progression vient moins des séances « incroyables » que des efforts accumulés dans le temps.
              </p>
              <p>
                Autrement dit, il vaut mieux un travail clair, répété et discipliné qu&apos;un grand pic d&apos;intensité suivi de plusieurs jours de relâchement.
              </p>

              <h2>3. Traiter le football comme une vraie carrière</h2>
              <p>
                La troisième étape est souvent celle que beaucoup évitent : considérer enfin le football comme un projet professionnel.
              </p>
              <p>
                Dans tous les domaines, les gens investissent pour progresser. Ils paient des études, des formations, des accompagnements, des cours privés. Pourtant, quand il s&apos;agit du football, beaucoup espèrent réussir seuls, en avançant au hasard, en testant des conseils trouvés partout sans véritable cadre.
              </p>
              <p>
                Mais si tu veux aller plus vite, éviter certaines erreurs et bénéficier d&apos;un accompagnement sérieux, il faut accepter que progresser demande aussi un investissement. Pas seulement en argent, mais en temps, en énergie et en engagement réel.
              </p>
              <p>
                Traiter le football comme une carrière, c&apos;est arrêter de fonctionner au jour le jour. C&apos;est chercher une structure, un plan, des repères, un suivi. C&apos;est comprendre que si tu n&apos;es pas encore au niveau que tu vises, il te manque peut-être moins de talent que de méthode.
              </p>

              <h2>Le vrai cap à franchir</h2>
              <p>
                Changer sa carrière ne commence pas par une annonce publique ni par un grand discours. Cela commence par une décision personnelle, puis par des habitudes appliquées avec rigueur.
              </p>
              <p>
                Pendant 60 jours, vis comme un joueur qui veut vraiment passer un cap. Mange mieux. Dors mieux. Réduis les distractions. Entraîne-toi avec constance. Et surtout, traite ton développement avec le sérieux qu&apos;il mérite.
              </p>
              <p>
                Le temps passe vite. Chaque journée repoussée est une journée pendant laquelle un autre joueur prend de l&apos;avance. La vraie question n&apos;est donc pas de savoir si tu rêves assez grand, mais si tu es prêt à organiser ta vie autour de ce rêve.
              </p>
            </div>
          </div>
          </div>
        </article>

        {/* Related articles */}
        <section className="pb-20 md:pb-28">
          <div className="section-container">
            <div className="text-center mb-12 md:mb-16">
              <p className="eyebrow-label mb-6">
                You may also be interested in
              </p>
              <h2 className="font-display uppercase text-foreground leading-[1.05] tracking-tight text-3xl sm:text-4xl md:text-5xl mx-auto max-w-3xl">
                Discover the Training, Growth, and Journeys of Our Young Athletes
              </h2>
            </div>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 max-w-6xl mx-auto">
              {relatedArticles.map((article) => (
                <li key={article.slug} className="h-full">
                  <Link
                    href={`/astuces/${article.slug}`}
                    className="group flex h-full flex-col"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-card-elevated mb-6">
                      <Image
                        src={article.image}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <h3 className="font-display uppercase text-foreground text-lg md:text-xl leading-[1.15] tracking-tight mb-6 transition-colors duration-220 group-hover:text-brand-cta">
                        {article.title}
                      </h3>
                      <div className="mt-auto flex items-center justify-between text-sm text-foreground-muted">
                        <span>Author: {article.author}</span>
                        <span>{article.date}</span>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
      <StickyMobileCta />
    </>
  );
}
