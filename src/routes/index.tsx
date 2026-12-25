import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  Coffee,
  CookingPot,
  Expand,
  MapPin,
  Maximize2,
  Mountain,
  ShowerHead,
  Users,
  Wifi,
} from "lucide-react";
import { apartments, images } from "@/lib/accommodation";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/accommodation/reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Apartmány Jakubské náměstí | Ubytování v České Kamenici" },
      {
        name: "description",
        content:
          "Objevte atmosféru apartmánů na Jakubském náměstí. Historický dům, moderní pohodlí a výlety do Lužických hor i Českého Švýcarska.",
      },
      { property: "og:title", content: "Apartmány Jakubské náměstí v České Kamenici" },
      {
        property: "og:description",
        content: "Historie za oknem, pohodlí uvnitř. Prohlédněte si apartmány a jejich vybavení.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const amenities = [
  {
    icon: CookingPot,
    title: "Vlastní kuchyň",
    text: "Snídaně i večeře přesně podle vlastního rytmu.",
  },
  {
    icon: Wifi,
    title: "Wi-Fi zdarma",
    text: "Pro plánování výletů i chvíle, kdy potřebujete být online.",
  },
  { icon: ShowerHead, title: "Vlastní koupelna", text: "Soukromí a pohodlí jako samozřejmost." },
  { icon: Coffee, title: "Káva a čaj", text: "První dobrý začátek pomalého rána." },
];

function Index() {
  return (
    <main>
      <section className="grain relative flex h-[100svh] min-h-[44rem] items-end overflow-hidden bg-primary text-hero-foreground">
        <img
          src={images.townhouse}
          alt="Historický dům apartmánů na Jakubském náměstí"
          className="absolute inset-0 size-full object-cover"
          fetchPriority="high"
        />
        <div className="hero-veil absolute inset-0" />
        <div className="page-shell relative z-10 pb-10 pt-32 sm:pb-12 lg:pb-14">
          <div className="max-w-4xl">
            <p className="eyebrow animate-in fade-in slide-in-from-bottom-3 duration-700">
              Apartmány v srdci České Kamenice
            </p>
            <h1 className="display-title mt-6 animate-in text-[clamp(3.6rem,8.7vw,8.2rem)] fade-in slide-in-from-bottom-5 duration-1000">
              Historie za oknem.
              <br />
              <span className="font-light italic text-hero-muted">Pohodlí uvnitř.</span>
            </h1>
            <p className="body-large mt-7 max-w-xl animate-in text-hero-muted fade-in slide-in-from-bottom-3 delay-300 duration-700">
              Dva apartmány v historickém duchu, kde se staré dřevo potkává s moderním vybavením.
              Uprostřed města, a přece jen pro vás.
            </p>
            <div className="mt-8 flex animate-in flex-wrap gap-3 fade-in slide-in-from-bottom-3 delay-500 duration-700">
              <Link to="/apartmany" className={buttonVariants({ variant: "hero", size: "xl" })}>
                Prohlédnout apartmány <ArrowRight />
              </Link>
              <Link to="/okoli" className={buttonVariants({ variant: "outline-hero", size: "xl" })}>
                Poznat okolí
              </Link>
            </div>
          </div>
          <div className="mt-12 flex items-end justify-between border-t border-hero-foreground/25 pt-5 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-hero-muted">
            <span className="flex items-center gap-2">
              <MapPin className="size-4" /> Jakubské náměstí
            </span>
            <span className="hidden sm:block">Lužické hory · České Švýcarsko</span>
            <ArrowDown className="size-4 animate-bounce" />
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="page-shell grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <span className="eyebrow text-clay">Vítejte doma</span>
            <p className="mt-8 font-display text-2xl text-muted-foreground">
              50°47′ N<br />
              14°25′ E
            </p>
          </Reveal>
          <Reveal className="lg:col-span-9" delay={100}>
            <h2 className="display-title max-w-5xl text-[clamp(3rem,6.4vw,6.2rem)]">
              Dům s příběhem.
              <br />
              <span className="italic text-clay">Prostor pro váš.</span>
            </h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:ml-[25%]">
              <p className="body-large text-muted-foreground">
                Na Jakubském náměstí má historie stále co říct. Naše apartmány respektují charakter
                domu a zároveň nabízejí vše, co od dnešního ubytování očekáváte.
              </p>
              <p className="body-large text-muted-foreground">
                Ráno se vydejte za kávou na náměstí, odpoledne do lesa. Večer se vraťte do místa,
                které je na pár dní výhradně vaše.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-secondary/55 section-space">
        <div className="page-shell">
          <Reveal className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow text-clay">Dvě různé nálady</span>
              <h2 className="display-title mt-6 text-5xl sm:text-7xl">Vyberte si svůj apartmán</h2>
            </div>
            <Link to="/apartmany" className="text-link shrink-0">
              Všechny apartmány <ArrowUpRight />
            </Link>
          </Reveal>

          <div className="mt-14 grid gap-x-6 gap-y-14 md:grid-cols-2">
            {apartments.map((apartment, index) => (
              <Reveal key={apartment.slug} delay={index * 100}>
                <Link to="/apartmany" className="group block">
                  <div className="image-frame aspect-[4/5]">
                    <img src={apartment.image} alt={apartment.alt} loading="lazy" />
                    <span className="absolute left-4 top-4 grid size-10 place-items-center rounded-full bg-background/90 text-[0.65rem] font-semibold">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-6 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-clay">
                    {apartment.eyebrow}
                  </p>
                  <h3 className="mt-2 font-display text-4xl font-light">{apartment.name}</h3>
                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-2">
                      <Users className="size-4" />
                      {apartment.guests}
                    </span>
                    <span className="flex items-center gap-2">
                      <Maximize2 className="size-4" />
                      {apartment.size}
                    </span>
                    <span className="flex items-center gap-2">
                      <BedDouble className="size-4" />
                      {apartment.bed}
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space overflow-hidden">
        <div className="page-shell grid gap-14 lg:grid-cols-12 lg:items-center">
          <Reveal className="relative lg:col-span-7">
            <div className="image-frame aspect-[4/3] lg:aspect-[5/4]">
              <img
                src={images.kitchen}
                alt="Vybavená kuchyň apartmánu se snídaňovým stolem"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-7 -right-2 hidden max-w-[15rem] bg-clay p-6 text-clay-foreground sm:block lg:-right-8">
              <CookingPot className="size-6" />
              <p className="mt-4 font-display text-2xl leading-tight">
                Jako doma.
                <br />
                Jen s lepšími výhledy.
              </p>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:pl-8" delay={120}>
            <span className="eyebrow text-clay">Vše pro pohodlí</span>
            <h2 className="display-title mt-6 text-5xl sm:text-6xl">
              Nechte si prostor na to podstatné
            </h2>
            <div className="mt-10 divide-y divide-border border-y border-border">
              {amenities.map((item) => (
                <div key={item.title} className="grid grid-cols-[2.5rem_1fr] gap-4 py-5">
                  <item.icon className="mt-1 size-5 text-clay" />
                  <div>
                    <h3 className="font-display text-2xl">{item.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="grid lg:min-h-[44rem] lg:grid-cols-2">
          <div className="relative min-h-[26rem] overflow-hidden lg:min-h-full">
            <img
              src={images.landscape}
              alt="Podzimní krajina Lužických hor"
              className="absolute inset-0 size-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-primary/15" />
            <span className="absolute bottom-6 left-6 rounded-full bg-background/90 px-4 py-2 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-foreground">
              Lužické hory
            </span>
          </div>
          <div className="flex items-center px-6 py-20 sm:px-12 lg:px-20">
            <Reveal>
              <span className="eyebrow text-primary-foreground/65">Kam za zážitky</span>
              <h2 className="display-title mt-7 text-5xl sm:text-7xl">
                Město na dlani.
                <br />
                <span className="italic text-sand">Hory na dosah.</span>
              </h2>
              <p className="body-large mt-7 max-w-lg text-primary-foreground/70">
                Česká Kamenice je ideálním východiskem pro pomalé procházky i celodenní výlety.
                Objevujte historii, čedičové skály i stezky národního parku.
              </p>
              <div className="mt-9 flex items-start gap-4 border-t border-primary-foreground/20 pt-6">
                <Mountain className="mt-1 size-6 text-sand" />
                <p className="max-w-md text-sm leading-7 text-primary-foreground/70">
                  Panská skála, Děčínský Sněžník, České Švýcarsko a další místa, která stojí za to.
                </p>
              </div>
              <Link to="/okoli" className="text-link mt-10">
                Objevte okolí <ArrowUpRight />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="page-shell">
          <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow text-clay">Nahlédněte dovnitř</span>
              <h2 className="display-title mt-6 text-5xl sm:text-7xl">Atmosféra v obrazech</h2>
            </div>
            <Link to="/galerie" className="text-link">
              Celá galerie <Expand />
            </Link>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-12">
            <Reveal className="sm:col-span-7">
              <Link to="/galerie" className="image-frame block aspect-[4/3]">
                <img src={images.square} alt="Interiér Apartmánu 1" loading="lazy" />
              </Link>
            </Reveal>
            <Reveal className="sm:col-span-5" delay={100}>
              <Link to="/galerie" className="image-frame block aspect-[4/3] sm:h-full">
                <img src={images.family} alt="Interiér Apartmánu 2" loading="lazy" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-sand/35">
        <div className="page-shell py-20 text-center sm:py-28">
          <Reveal>
            <MapPin className="mx-auto size-7 text-clay" />
            <h2 className="display-title mx-auto mt-7 max-w-4xl text-5xl sm:text-7xl">
              Ať je Česká Kamenice na chvíli i váš domov.
            </h2>
            <p className="body-large mx-auto mt-6 max-w-xl text-muted-foreground">
              Prohlédněte si detaily apartmánů nebo zjistěte, kde nás na Jakubském náměstí najdete.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link to="/apartmany" className={buttonVariants({ size: "xl" })}>
                Prohlédnout apartmány <ArrowRight />
              </Link>
              <Link to="/kontakt" className={buttonVariants({ variant: "outline", size: "xl" })}>
                Kde nás najdete
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
