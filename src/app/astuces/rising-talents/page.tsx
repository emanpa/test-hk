import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/hk-training/site-header";
import { SiteFooter } from "@/components/hk-training/site-footer";
import { StickyMobileCta } from "@/components/hk-training/sticky-mobile-cta";

const relatedArticles = [
  {
    slug: "from-play-to-progress",
    title: "Comment devenir footballeur pro : 3 étapes pour changer sa carrière",
    date: "14 décembre 2025",
    image: "/media/article-1-v2.jpg",
  },
];

export const metadata = {
  title: "Comment devenir titulaire au football quand on joue peu - HK Academy",
  description:
    "Pourquoi certains joueurs restent sur le banc et comment gagner plus de temps de jeu avec une approche claire, mature et structuree.",
};

export default function RisingTalentsPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-background">
        <section className="pt-[calc(72px+3rem)] md:pt-[calc(72px+5rem)] pb-12 md:pb-16">
          <div className="section-container">
            <div className="mx-auto max-w-4xl">
              <div className="flex items-center mb-8 md:mb-10 text-[11px] md:text-xs font-bold uppercase tracking-[0.22em] text-foreground-muted">
                <span>Date: 26 mai 2025</span>
              </div>

              <h1 className="font-display uppercase text-foreground leading-[0.95] tracking-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
                Comment devenir titulaire au football quand on joue peu
              </h1>
            </div>
          </div>
        </section>

        <section>
          <div className="section-container max-w-6xl">
            <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl bg-card-elevated">
              <Image
                src="/media/article-2.png"
                alt=""
                fill
                priority
                sizes="(min-width: 1280px) 1152px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <article className="py-16 md:py-24">
          <div className="section-container">
            <div className="mx-auto max-w-4xl">
              <div className="space-y-6 text-base md:text-lg leading-[1.75] font-semibold text-foreground [&_p]:text-foreground [&_h2]:text-brand-cta [&_h2]:font-bold [&_h2]:text-2xl md:[&_h2]:text-3xl [&_h2]:leading-tight [&_h2]:tracking-tight [&_h2]:mt-14 md:[&_h2]:mt-16 [&_h2]:mb-2">
                <h2>Quand le banc commence à peser</h2>
                <p>
                  Ne pas être titulaire, ou perdre sa place dans le onze de départ, est l&apos;une des situations les plus frustrantes dans la vie d&apos;un joueur. On doute plus vite, on se compare davantage, et on finit parfois par croire que le coach ne nous voit plus vraiment. Pourtant, dans la plupart des cas, le manque de temps de jeu n&apos;arrive pas sans raison.
                </p>
                <p>
                  Le vrai problème, ce n&apos;est pas seulement d&apos;être sur le banc. Le vrai problème, c&apos;est de subir la situation sans la comprendre. Tant qu&apos;un joueur reste dans l&apos;émotion, il avance à l&apos;aveugle. En revanche, dès qu&apos;il accepte d&apos;analyser sa réalité avec lucidité, il peut recommencer à progresser dans la bonne direction.
                </p>

                <h2>Comprendre ce qui bloque vraiment</h2>
                <p>
                  La première chose à faire n&apos;est pas de se plaindre, mais de regarder son niveau avec honnêteté. Si un joueur ne joue pas, ou joue moins qu&apos;il le voudrait, il doit se demander ce qui limite aujourd&apos;hui son impact dans l&apos;équipe.
                </p>
                <p>
                  Parfois, le blocage est technique. Il peut s&apos;agir d&apos;une première touche trop imprécise, de pertes de balle trop fréquentes, ou d&apos;un manque de qualité dans les enchaînements. D&apos;autres fois, la limite est physique : intensité insuffisante, manque de cardio, difficulté à répéter les efforts. Dans d&apos;autres cas encore, c&apos;est le mental qui freine la progression, avec un manque de confiance, trop de peur dans la prise de décision, ou une difficulté à rester stable après une erreur.
                </p>
                <p>
                  Il faut aussi observer ce qui se passe autour de soi. Le concurrent direct au même poste apporte peut-être plus de vitesse, plus de sécurité, plus de discipline tactique ou plus de régularité. Comprendre cela ne sert pas à se rabaisser, mais à identifier clairement ce qu&apos;il faut développer pour redevenir compétitif.
                </p>

                <h2>Avoir une vraie discussion avec son entraîneur</h2>
                <p>
                  Beaucoup de joueurs évitent d&apos;aller parler à leur coach. Ils préfèrent interpréter seuls la situation, se faire des scénarios dans leur tête ou attendre qu&apos;un changement tombe tout seul. C&apos;est une erreur.
                </p>
                <p>
                  Chercher un échange avec son entraîneur montre au contraire une vraie maturité. Cela prouve que le joueur prend sa progression au sérieux et qu&apos;il veut comprendre pour avancer. L&apos;objectif n&apos;est pas de réclamer une place, mais d&apos;obtenir des retours précis. Qu&apos;est-ce qui manque aujourd&apos;hui ? Qu&apos;est-ce qui empêche le coach de faire confiance ? Sur quel aspect du jeu faut-il progresser en priorité ?
                </p>
                <p>
                  Cette discussion est essentielle parce qu&apos;elle enlève le flou. Un joueur qui connaît précisément les attentes de son entraîneur peut enfin travailler avec direction, au lieu de fournir des efforts dispersés.
                </p>

                <h2>Transformer la frustration en progression</h2>
                <p>
                  Une fois le diagnostic posé, tout change. Le manque de temps de jeu ne doit plus être vécu comme une humiliation, mais comme une information. Il devient un point de départ.
                </p>
                <p>
                  C&apos;est là qu&apos;un vrai plan d&apos;action prend tout son sens. Si le problème principal est technique, le travail doit d&apos;abord améliorer la qualité au ballon. Si le problème est physique, il faut développer une base capable de tenir les exigences du match. Si le problème est mental, il faut créer un cadre qui aide à rester concentré, régulier et confiant.
                </p>
                <p>
                  Le plus important est de ne plus s&apos;entraîner au hasard. Un joueur qui veut devenir titulaire doit concentrer ses efforts là où ils auront le plus d&apos;impact.
                </p>

                <h2>Les habitudes qui peuvent faire basculer une saison</h2>
                <p>
                  Parmi les outils les plus utiles, certains exercices simples peuvent faire une vraie différence sur plusieurs semaines.
                </p>
                <p>
                  Le travail balle au mur reste une base extrêmement efficace pour améliorer la première touche, les contrôles, la précision des passes et la fluidité technique générale. C&apos;est un exercice accessible, répétable et très formateur.
                </p>
                <p>
                  Sur le plan physique, les courses fractionnées permettent de se rapprocher des exigences réelles du football. Un match n&apos;est jamais un effort continu à une seule intensité. Il est fait d&apos;accélérations, de récupérations, de changements de rythme et de séquences plus explosives. Travailler de manière intermittente aide donc à construire un moteur beaucoup plus utile en situation réelle.
                </p>
                <p>
                  Mentalement, le journaling est un outil sous-estimé. Écrire ses objectifs au début de la journée, puis faire un bilan le soir, permet de garder un cap clair. Cela aide le joueur à s&apos;autoévaluer, à rester exigeant avec lui-même et à ne pas laisser ses journées défiler sans intention.
                </p>

                <h2>Devenir impossible à laisser sur le banc</h2>
                <p>
                  Le but n&apos;est pas seulement de retrouver quelques minutes de jeu. Le vrai objectif est de devenir un joueur que l&apos;on ne peut plus facilement sortir de l&apos;équation.
                </p>
                <p>
                  Quand un joueur progresse techniquement, devient plus solide physiquement, gagne en clarté mentale et montre un vrai engagement dans sa progression, il change peu à peu le regard de son entraîneur. Il devient plus fiable, plus crédible, plus prêt. Et à partir de là, le temps de jeu n&apos;est plus seulement une attente : il devient une conséquence logique.
                </p>
                <p>
                  Être remplaçant n&apos;est pas une fin. C&apos;est souvent une période inconfortable, mais aussi un moment qui peut faire mûrir un joueur beaucoup plus vite. À condition d&apos;arrêter de subir et de commencer à comprendre. Analyser sa situation avec honnêteté, parler clairement avec son coach et travailler avec méthode restent les vraies clés pour regagner sa place.
                </p>
              </div>
            </div>
          </div>
        </article>

        <section className="pb-20 md:pb-28">
          <div className="section-container">
            <div className="text-center mb-12 md:mb-16">
              <p className="eyebrow-label mb-6">
                À lire aussi
              </p>
              <h2 className="font-display uppercase text-foreground leading-[1.05] tracking-tight text-3xl sm:text-4xl md:text-5xl mx-auto max-w-3xl">
                Un autre article pour approfondir ton développement
              </h2>
            </div>

            <ul className="grid grid-cols-1 max-w-4xl mx-auto">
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
                        sizes="100vw"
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
      </main>
      <SiteFooter />
      <StickyMobileCta />
    </>
  );
}
