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

const PRELOAD_FONTS = [
  "newsreader",
  "newsreader-italic",
  "inter",
  "ibm-plex-mono-400",
  "ibm-plex-mono-600",
];

export const links: Route.LinksFunction = () =>
  PRELOAD_FONTS.map((name) => ({
    rel: "preload",
    href: `/fonts/${name}.woff2`,
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  }));

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en'>
      <head>
        <meta charSet='utf-8' />
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <meta name='color-scheme' content='dark' />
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
