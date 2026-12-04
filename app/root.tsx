import { useEffect } from "react";
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
} from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { isHydrated, markHydrated } from "./lib/hydration";

import type { Route } from "./+types/root";
import { SiteNav } from "./components/SiteNav";
import "./app.css";
import { SiteFooter } from "./components/SiteFooter";
import { ErrorBoundary as SiteErrorBoundary } from "./components/ErrorBoundary";

export const ErrorBoundary = SiteErrorBoundary;

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,200..800;1,6..72,200..800&family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=IBM+Plex+Mono:ital,wght@0,400;0,600;1,400&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en'>
      <head>
        <meta charSet='utf-8' />
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <Meta />
        <Links />
      </head>
      <body>
        <a className='skip' href='#main'>
          Skip to content
        </a>

        <SiteNav />
        <main id='main'>{children}</main>
        <SiteFooter />

        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const location = useLocation();
  const reduce = useReducedMotion();

  // The first page renders at full opacity (it is already painted from
  // SSR), keeping the same element tree so nothing remounts on hydration.
  // Later navigations cross-fade (no y movement to avoid the opacity gap
  // that mode="wait" + y offset creates).
  useEffect(() => {
    markHydrated();
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        key={location.pathname}
        initial={isHydrated() ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduce ? 0 : 0.22, ease: "easeInOut" }}
        style={{ position: "relative" }}
      >
        <Outlet />
      </motion.div>
    </AnimatePresence>
  );
}
