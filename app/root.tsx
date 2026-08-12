import { useEffect, useState } from "react";
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
} from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import type { Route } from "./+types/root";
import { SiteNav } from "./components/SiteNav";
import "./app.css";
import { SiteFooter } from "./components/SiteFooter";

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
        <main id='main' className='band'>
          <div className='inner'>{children}</div>
        </main>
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

  // isClient flips to true after hydration. We use a useState (not ref)
  // so that the component re-renders and swaps plain div → motion.div
  // only on the client, after SSR HTML is already painted.
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  const transition = {
    duration: reduce ? 0 : 0.28,
    ease: [0.2, 0, 0, 1] as const,
  };

  // On server + first hydration paint: plain div, no animation.
  // Motion never touches opacity so there's nothing to flash.
  if (!isClient) {
    return (
      <div key={location.pathname}>
        <Outlet />
      </div>
    );
  }

  // After hydration: full animated transitions on every navigation.
  return (
    <AnimatePresence mode='wait' initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: reduce ? 0 : 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: reduce ? 0 : -8 }}
        transition={transition}
      >
        <Outlet />
      </motion.div>
    </AnimatePresence>
  );
}
