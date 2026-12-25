import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { PageIntro } from "@/components/accommodation/page-intro";
import { Reveal } from "@/components/accommodation/reveal";
import { images } from "@/lib/accommodation";

const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=Jakubsk%C3%A9+n%C3%A1m%C4%9Bst%C3%AD+%C4%8Cesk%C3%A1+Kamenice";

export const Route = createFileRoute("/kontakt")({
  head: () => ({
    meta: [
      { title: "Kontakt a poloha | Apartmány Jakubské náměstí" },
      {
        name: "description",
        content: "Kontakt a poloha Apartmánů Jakubské náměstí v historickém centru České Kamenice.",
      },
      { property: "og:title", content: "Kontakt na Apartmány Jakubské náměstí" },
      { property: "og:description", content: "Najdete nás na Jakubském náměstí v České Kamenici." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Kontakt a poloha"
        index="04 / Najdete nás"
        title="Přímo v rytmu města."
        description="Historické centrum máte za dveřmi a okolní přírodu na dosah. Tady začíná vaše cesta do České Kamenice."
      />

      <section className="section-space pt-14 lg:pt-20">
        <div className="page-shell grid gap-14 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-7">
            <div className="image-frame aspect-[4/3]">
              <img
                src={images.townhouse}
                alt="Historický dům na Jakubském náměstí"
                fetchPriority="high"
              />
              <a
                href={mapUrl}
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-background px-5 py-3 text-[0.65rem] font-semibold uppercase tracking-[0.13em] text-foreground transition-transform hover:-translate-y-1"
              >
                Otevřít v mapách <ArrowUpRight className="size-4" />
              </a>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:pl-8" delay={100}>
            <span className="eyebrow text-clay">Apartmány Jakubské náměstí</span>
            <h2 className="display-title mt-6 text-5xl sm:text-6xl">Jsme tu pro vás.</h2>
            <div className="mt-10 divide-y divide-border border-y border-border">
              <div className="flex gap-5 py-6">
                <MapPin className="mt-1 size-5 shrink-0 text-clay" />
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    Adresa
                  </p>
                  <p className="mt-2 font-display text-2xl">
                    Jakubské náměstí
                    <br />
                    Česká Kamenice
                  </p>
                </div>
              </div>
              <div className="flex gap-5 py-6">
                <Phone className="mt-1 size-5 shrink-0 text-clay" />
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    Telefon
                  </p>
                  <p className="mt-2 font-display text-2xl">+420 000 000 000</p>
                </div>
              </div>
              <div className="flex gap-5 py-6">
                <Mail className="mt-1 size-5 shrink-0 text-clay" />
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    E-mail
                  </p>
                  <p className="mt-2 break-all font-display text-2xl">info@jakubskenamesti.cz</p>
                </div>
              </div>
            </div>
            <p className="mt-5 text-xs leading-6 text-muted-foreground">
              Telefon a e-mail jsou v této ukázkové verzi ilustrační a budou nahrazeny skutečnými
              údaji.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-primary py-16 text-primary-foreground sm:py-20">
        <Reveal className="page-shell flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="eyebrow text-primary-foreground/65">Snadná orientace</span>
            <h2 className="mt-5 font-display text-4xl font-light sm:text-5xl">
              Jakubské náměstí, Česká Kamenice
            </h2>
          </div>
          <a href={mapUrl} target="_blank" rel="noreferrer" className="text-link shrink-0">
            Naplánovat cestu <ArrowUpRight />
          </a>
        </Reveal>
      </section>
    </main>
  );
}
