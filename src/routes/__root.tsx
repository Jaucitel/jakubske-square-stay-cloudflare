import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/accommodation/site-header";
import { SiteFooter } from "@/components/accommodation/site-footer";

function NotFoundComponent() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center px-4 pb-20 pt-36">
      <div className="max-w-2xl text-center">
        <span className="eyebrow text-clay">Stránka nenalezena</span>
        <h1 className="display-title mt-8 text-8xl sm:text-9xl">404</h1>
        <p className="body-large mt-6 text-muted-foreground">
          Tato cesta nevede do žádného z našich apartmánů. Vraťte se na úvod a pokračujte odtud.
        </p>
        <Link to="/" className="text-link mt-8">
          Zpět na úvod
        </Link>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main className="flex min-h-[75vh] items-center justify-center px-4 pb-20 pt-36">
      <div className="max-w-lg text-center">
        <span className="eyebrow text-clay">Něco se nepodařilo</span>
        <h1 className="display-title mt-8 text-5xl sm:text-6xl">Stránku se nepodařilo načíst</h1>
        <p className="mt-5 text-muted-foreground">
          Zkuste to prosím znovu, nebo se vraťte na úvodní stránku.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-5">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="text-link"
          >
            Zkusit znovu
          </button>
          <Link to="/" className="text-link">
            Zpět na úvod
          </Link>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Apartmány Jakubské náměstí" },
      {
        name: "description",
        content: "Prezentace apartmánů na Jakubském náměstí v České Kamenici.",
      },
      { name: "author", content: "Apartmány Jakubské náměstí" },
      { property: "og:title", content: "Apartmány Jakubské náměstí" },
      { property: "og:description", content: "Pohodlné apartmány v historické České Kamenici." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;0,6..72,500;1,6..72,300;1,6..72,400&display=swap",
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="cs">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <SiteHeader />
      <Outlet />
      <SiteFooter />
    </QueryClientProvider>
  );
}
