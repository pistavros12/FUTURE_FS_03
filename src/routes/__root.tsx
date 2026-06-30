import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold">404</p>
        <h1 className="mt-4 text-4xl text-foreground">Page not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This page may have walked off the runway.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block border border-gold px-6 py-3 text-xs uppercase tracking-[0.25em] text-gold transition-colors hover:bg-gold hover:text-gold-foreground"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-2xl text-foreground">Something went wrong</h1>
        <p className="mt-2 text-sm text-muted-foreground">Please try again.</p>
        <button
          onClick={() => { router.invalidate(); reset(); }}
          className="mt-6 border border-gold px-6 py-3 text-xs uppercase tracking-[0.25em] text-gold hover:bg-gold hover:text-gold-foreground"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Fashtex Fashion Design School — Addis Ababa" },
      {
        name: "description",
        content:
          "Fashtex Fashion Design School in Addis Ababa offers nationally accredited Level 2 training in Fashion Design and Fashion Styling. Apply today.",
      },
      { name: "author", content: "Fashtex Fashion Design School" },
      { property: "og:title", content: "Fashtex Fashion Design School — Addis Ababa" },
      {
        property: "og:description",
        content: "Ethiopia's home for Fashion Design and Fashion Styling. National Level 2 accredited.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Fashtex Fashion Design School" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Fashtex Fashion Design School — Addis Ababa" },
      { name: "description", content: "Fashtex Style Hub is a professional website for a fashion school in Addis Ababa, Ethiopia." },
      { property: "og:description", content: "Fashtex Style Hub is a professional website for a fashion school in Addis Ababa, Ethiopia." },
      { name: "twitter:description", content: "Fashtex Style Hub is a professional website for a fashion school in Addis Ababa, Ethiopia." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/f53a14b4-375b-46f1-8ead-9536e8c335b3/id-preview-543bc013--6b79cf9b-3315-4385-bd26-eeff463aa9a1.lovable.app-1782835272833.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/f53a14b4-375b-46f1-8ead-9536e8c335b3/id-preview-543bc013--6b79cf9b-3315-4385-bd26-eeff463aa9a1.lovable.app-1782835272833.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&family=Inter:wght@200;300;400;500;600&display=swap",
      },
    ],
    scripts: [
      {
        children:
          "(function(){try{var t=localStorage.getItem('theme')||'dark';if(t==='dark')document.documentElement.classList.add('dark');}catch(e){document.documentElement.classList.add('dark');}})();",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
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
      <Outlet />
    </QueryClientProvider>
  );
}
