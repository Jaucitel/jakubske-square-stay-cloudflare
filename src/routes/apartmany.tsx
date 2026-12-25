import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BedDouble,
  Check,
  CookingPot,
  Maximize2,
  ShowerHead,
  Users,
  Wifi,
} from "lucide-react";
import { PageIntro } from "@/components/accommodation/page-intro";
import { Reveal } from "@/components/accommodation/reveal";
import { apartments } from "@/lib/accommodation";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/apartmany")({
  head: () => ({
    meta: [
      { title: "Apartmány a vybavení | Apartmány Jakubské náměstí" },
      {
        name: "description",
        content:
          "Prohlédněte si Apartmán 1 a Apartmán 2. Kapacita, dispozice a vybavení ubytování v České Kamenici.",
      },
      { property: "og:title", content: "Apartmány na Jakubském náměstí" },
      {
        property: "og:description",
        content: "Dva různé apartmány, stejné důrazné pohodlí a respekt k historickému domu.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ApartmentsPage,
});

function ApartmentsPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Ubytování"
        index="01 / Apartmány"
        title="Každý má svůj charakter."
        description="Od útulného ubytování pro dva po prostor pro celou rodinu. Vyberte si místo, které bude odpovídat vašemu tempu."
      />

      <section className="section-space pt-16 lg:pt-24">
        <div className="page-shell space-y-24 lg:space-y-36">
          {apartments.map((apartment, index) => (
            <article key={apartment.slug} id={apartment.slug} className="scroll-mt-28">
              <Reveal>
                <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                  <div className={cn("lg:col-span-7", index % 2 === 1 && "lg:order-2")}>
                    <div className="image-frame aspect-[4/3]">
                      <img
                        src={apartment.image}
                        alt={apartment.alt}
                        loading={index === 0 ? "eager" : "lazy"}
                      />
                    </div>
                  </div>
                  <div className={cn("lg:col-span-5 lg:px-8", index % 2 === 1 && "lg:order-1")}>
                    <div className="flex items-center justify-between gap-4">
                      <span className="eyebrow text-clay">0{index + 1}</span>
                      <span className="text-[0.6rem] uppercase tracking-[0.14em] text-muted-foreground">
                        {apartment.eyebrow}
                      </span>
                    </div>
                    <h2 className="display-title mt-6 text-5xl sm:text-6xl">{apartment.name}</h2>
                    <p className="body-large mt-6 text-muted-foreground">{apartment.description}</p>
                    <div className="mt-8 grid grid-cols-3 gap-3 border-y border-border py-5">
                      <div>
                        <Users className="size-5 text-clay" />
                        <p className="mt-2 text-xs font-semibold">{apartment.guests}</p>
                      </div>
                      <div>
                        <Maximize2 className="size-5 text-clay" />
                        <p className="mt-2 text-xs font-semibold">{apartment.size}</p>
                      </div>
                      <div>
                        <BedDouble className="size-5 text-clay" />
                        <p className="mt-2 text-xs font-semibold leading-5">{apartment.bed}</p>
                      </div>
                    </div>
                    <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                      {apartment.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-sm leading-6 text-muted-foreground"
                        >
                          <Check className="mt-1 size-4 shrink-0 text-clay" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-primary py-20 text-primary-foreground sm:py-24">
        <div className="page-shell grid gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <span className="eyebrow text-primary-foreground/65">Společné vybavení</span>
            <h2 className="display-title mt-6 text-5xl sm:text-7xl">
              Méně starostí.
              <br />
              Více prostoru pro zážitky.
            </h2>
          </Reveal>
          <Reveal className="grid gap-5 sm:grid-cols-3 lg:col-span-5" delay={100}>
            <div>
              <CookingPot className="size-6 text-sand" />
              <p className="mt-3 text-sm font-semibold">Vlastní kuchyň</p>
            </div>
            <div>
              <ShowerHead className="size-6 text-sand" />
              <p className="mt-3 text-sm font-semibold">Vlastní koupelna</p>
            </div>
            <div>
              <Wifi className="size-6 text-sand" />
              <p className="mt-3 text-sm font-semibold">Wi-Fi zdarma</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 text-center sm:py-28">
        <Reveal>
          <span className="eyebrow text-clay">Podívejte se blíže</span>
          <h2 className="display-title mx-auto mt-6 max-w-3xl text-5xl sm:text-7xl">
            Detaily vyprávějí víc.
          </h2>
          <Link to="/galerie" className={cn(buttonVariants({ size: "xl" }), "mt-9")}>
            Otevřít galerii <ArrowRight />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
