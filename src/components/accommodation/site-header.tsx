import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navigation = [
  { label: "Apartmány", to: "/apartmany" as const },
  { label: "Okolí", to: "/okoli" as const },
  { label: "Galerie", to: "/galerie" as const },
  { label: "Kontakt", to: "/kontakt" as const },
];

export function SiteHeader() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isHome = pathname === "/";
  const overHero = isHome && !scrolled && !menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-all duration-500",
          overHero
            ? "border-hero-foreground/15 bg-transparent text-hero-foreground"
            : "border-border bg-background/95 text-foreground backdrop-blur-xl",
        )}
      >
        <div className="page-shell flex h-20 items-center justify-between gap-6 lg:h-24">
          <Link
            to="/"
            aria-label="Apartmány Jakubské náměstí – úvod"
            className="group flex items-center gap-3"
          >
            <span
              className={cn(
                "grid size-10 rotate-45 place-items-center border transition-colors",
                overHero ? "border-hero-foreground/55" : "border-foreground/45",
              )}
            >
              <span className="-rotate-45 font-display text-2xl leading-none">J</span>
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.23em] opacity-75">
                Apartmány
              </span>
              <span className="mt-1 block font-display text-xl tracking-tight">
                Jakubské náměstí
              </span>
            </span>
          </Link>

          <nav aria-label="Hlavní navigace" className="hidden items-center gap-8 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "relative py-3 text-[0.68rem] font-semibold uppercase tracking-[0.16em] transition-opacity hover:opacity-65",
                  pathname === item.to &&
                    "after:absolute after:inset-x-0 after:bottom-1 after:h-px after:bg-current",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/apartmany"
              className={cn(
                buttonVariants({ variant: overHero ? "outline-hero" : "default", size: "sm" }),
                "hidden md:inline-flex",
              )}
            >
              Objevte apartmány
              <ArrowUpRight />
            </Link>
            <button
              type="button"
              aria-label={menuOpen ? "Zavřít navigaci" : "Otevřít navigaci"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className={cn(
                "grid size-11 cursor-pointer place-items-center rounded-full border lg:hidden",
                overHero ? "border-hero-foreground/40" : "border-border",
              )}
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-background pt-28 text-foreground lg:hidden">
          <nav aria-label="Mobilní navigace" className="page-shell flex h-full flex-col pb-10">
            <div className="border-t border-border">
              {navigation.map((item, index) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="flex items-center justify-between border-b border-border py-5 font-display text-4xl font-light"
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-xs text-muted-foreground">0{index + 1}</span>
                </Link>
              ))}
            </div>
            <p className="mt-auto text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Česká Kamenice · Česká republika
            </p>
          </nav>
        </div>
      )}
    </>
  );
}
