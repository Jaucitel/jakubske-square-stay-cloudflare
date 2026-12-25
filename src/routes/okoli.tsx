import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Footprints, Landmark, Mountain, Trees } from "lucide-react";
import { PageIntro } from "@/components/accommodation/page-intro";
import { Reveal } from "@/components/accommodation/reveal";
import { images, trips } from "@/lib/accommodation";

export const Route = createFileRoute("/okoli")({
  head: () => ({
    meta: [
      { title: "Výlety a okolí | Apartmány Jakubské náměstí" },
      {
        name: "description",
        content:
          "Objevte Českou Kamenici, Panskou skálu, Děčínský Sněžník a České Švýcarsko. Tipy na výlety z Jakubského náměstí.",
      },
      { property: "og:title", content: "Okolí České Kamenice a tipy na výlety" },
      {
        property: "og:description",
        content:
          "Historie, příroda i horské výhledy. Místa, která stojí za to objevit během pobytu.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SurroundingsPage,
});

function SurroundingsPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Okolí a výlety"
        index="02 / Objevovat"
        title="Za dveřmi začíná dobrodružství."
        description="Jednou směrem historické ulice, druhým lesní stezky. Česká Kamenice je skvělým základem pro poznávání severních Čech."
      />

      <section className="pt-14 lg:pt-20">
        <Reveal className="page-shell">
          <div className="image-frame aspect-[4/3] sm:aspect-[16/8]">
            <img src={images.landscape} alt="Ranní krajina Lužických hor" fetchPriority="high" />
            <div className="absolute bottom-5 left-5 bg-background/95 px-5 py-4 sm:bottom-8 sm:left-8">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-clay">
                Příroda severních Čech
              </p>
              <p className="mt-1 font-display text-2xl sm:text-3xl">Vyražte za výhledy</p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="section-space">
        <div className="page-shell">
          <Reveal className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="eyebrow text-clay">Naše tipy</span>
            </div>
            <h2 className="display-title text-5xl sm:text-7xl lg:col-span-8">
              Čtyři důvody vzít si jeden den navíc.
            </h2>
          </Reveal>
          <div className="mt-16 border-t border-border">
            {trips.map((trip, index) => (
              <Reveal key={trip.name} delay={index * 60}>
                <article className="grid gap-5 border-b border-border py-9 sm:grid-cols-12 sm:items-start lg:py-12">
                  <span className="font-display text-xl text-clay sm:col-span-1">
                    {trip.number}
                  </span>
                  <div className="sm:col-span-4">
                    <p className="text-[0.6rem] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                      {trip.tag}
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-light sm:text-4xl">
                      {trip.name}
                    </h3>
                  </div>
                  <p className="body-large text-muted-foreground sm:col-span-6 sm:col-start-7">
                    {trip.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary/60 py-20 sm:py-28">
        <div className="page-shell grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <span className="eyebrow text-clay">Vlastním tempem</span>
            <h2 className="display-title mt-6 text-5xl sm:text-6xl">
              Den může vypadat třeba takto.
            </h2>
            <p className="body-large mt-6 text-muted-foreground">
              Žádný pevný program. Jen pár nápadů, které si můžete poskládat podle počasí a nálady.
            </p>
          </Reveal>
          <Reveal className="grid gap-px bg-border sm:grid-cols-3 lg:col-span-7" delay={100}>
            <div className="bg-background p-7 sm:min-h-64">
              <Landmark className="size-6 text-clay" />
              <p className="mt-10 text-xs uppercase tracking-[0.15em] text-muted-foreground">
                Ráno
              </p>
              <h3 className="mt-2 font-display text-2xl">Káva a historické centrum</h3>
            </div>
            <div className="bg-background p-7 sm:min-h-64">
              <Footprints className="size-6 text-clay" />
              <p className="mt-10 text-xs uppercase tracking-[0.15em] text-muted-foreground">
                Odpoledne
              </p>
              <h3 className="mt-2 font-display text-2xl">Lesní stezka a rozhledna</h3>
            </div>
            <div className="bg-background p-7 sm:min-h-64">
              <Trees className="size-6 text-clay" />
              <p className="mt-10 text-xs uppercase tracking-[0.15em] text-muted-foreground">
                Večer
              </p>
              <h3 className="mt-2 font-display text-2xl">Večeře a ticho apartmánu</h3>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 text-center sm:py-28">
        <Reveal>
          <Mountain className="mx-auto size-7 text-clay" />
          <h2 className="display-title mx-auto mt-6 max-w-3xl text-5xl sm:text-7xl">
            Po výletu je nejlepší návrat domů.
          </h2>
          <Link to="/apartmany" className="text-link mt-9">
            Prohlédnout apartmány <ArrowUpRight />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
