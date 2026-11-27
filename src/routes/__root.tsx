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

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Jantar no Modo Sobrevivência" },
      {
        name: "description",
        content: "Receitas caseiras para jantares mais fáceis e noites mais tranquilas.",
      },
      { property: "og:title", content: "Jantar no Modo Sobrevivência" },
      {
        property: "og:description",
        content: "Receitas caseiras para jantares mais fáceis e noites mais tranquilas.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Poppins:wght@600;700;800&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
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
    <html lang="pt-BR">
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

  useEffect(() => {
    if (typeof document === "undefined") return;
    const selector = [
      "#lovable-badge",
      '[id*="lovable" i]',
      '[class*="lovable" i]',
      "[data-lovable-badge]",
      '[data-testid="lovable-badge"]',
      '[aria-label*="lovable" i]',
      '[title*="lovable" i]',
      "lovable-badge",
      'a[href*="lovable.dev"]',
      'a[href*="lovable.app"]',
      'a[href*="gptengineer.app"]',
      'iframe[src*="lovable" i]',
      "tanstack-devtools",
      "#tanstack-devtools",
      "[data-tanstack-devtools]",
      ".tsqd-parent-container",
      ".tsqd-open-btn-container",
    ].join(", ");

    const protectedTags = new Set(["HTML", "HEAD", "BODY", "SCRIPT", "STYLE", "LINK", "META"]);

    const removeBadges = () => {
      document.querySelectorAll(selector).forEach((el) => {
        if (!protectedTags.has(el.tagName)) {
          el.remove();
        }
      });

      document.querySelectorAll("*").forEach((el) => {
        if (protectedTags.has(el.tagName)) return;
        const shadowHtml = el.shadowRoot?.innerHTML ?? "";
        if (
          shadowHtml &&
          /lovable|gptengineer|edit with lovable|built with lovable/i.test(shadowHtml)
        ) {
          el.remove();
        }
      });

      document
        .querySelectorAll("body > a, body > div, body > aside, body > button, html > div, html > a")
        .forEach((el) => {
          const text = el.textContent?.trim() ?? "";
          if (/^(edit|built|made)\s+with\s+lovable$/i.test(text) || /^lovable$/i.test(text)) {
            el.remove();
          }
        });
    };

    removeBadges();
    const observer = new MutationObserver(removeBadges);
    observer.observe(document.documentElement, { childList: true, subtree: true });
    const interval = window.setInterval(removeBadges, 400);
    const stopTimer = window.setTimeout(() => window.clearInterval(interval), 12000);

    return () => {
      observer.disconnect();
      window.clearInterval(interval);
      window.clearTimeout(stopTimer);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
