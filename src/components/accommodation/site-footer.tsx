import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="page-shell py-14 lg:py-20">
        <div className="grid gap-12 border-b border-primary-foreground/20 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow text-primary-foreground/70">Váš domov v České Kamenici</span>
            <p className="mt-7 max-w-md font-display text-4xl font-light leading-tight sm:text-5xl">
              Apartmány
              <br />
              Jakubské náměstí
            </p>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7 lg:pl-12">
            <div>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-primary-foreground/60">
                Prozkoumat
              </p>
              <nav className="mt-5 flex flex-col items-start gap-3" aria-label="Navigace v patičce">
                <Link to="/apartmany" className="text-sm transition-opacity hover:opacity-60">
                  Apartmány
                </Link>
                <Link to="/okoli" className="text-sm transition-opacity hover:opacity-60">
                  Okolí a výlety
                </Link>
                <Link to="/galerie" className="text-sm transition-opacity hover:opacity-60">
                  Galerie
                </Link>
                <Link to="/kontakt" className="text-sm transition-opacity hover:opacity-60">
                  Kontakt
                </Link>
              </nav>
            </div>
            <div>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-primary-foreground/60">
                Najdete nás
              </p>
              <p className="mt-5 flex gap-3 text-sm leading-7">
                <MapPin className="mt-1 size-4 shrink-0" />
                Jakubské náměstí
                <br />
                Česká Kamenice
              </p>
              <Link
                to="/kontakt"
                className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] transition-opacity hover:opacity-60"
              >
                Kontaktní údaje <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-7 text-[0.65rem] leading-5 text-primary-foreground/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Apartmány Jakubské náměstí</p>
          <p>Ukázková verze webu · ilustrační fotografie a vybavení</p>
        </div>
      </div>
    </footer>
  );
}
