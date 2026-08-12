//import { setDefaultCACertificates } from "tls";
import type { Page } from "./types";

//setDefaultCACertificates;
export const home: Page = {
  slug: "/",
  title: "Ernest Annor . Software Engineer",
  hero: {
    name: "Ernest Annor",
    subtitle: "Software Engineer . London",
    tagline:
      "I build the parts of a product people touch, and make sure what's underneath holds up.", //"Eight years turning hard requirements into products used by millions."
  },
  proofPoints: [
    {
      label: "Real time, at scale.",
      text: "Led feature implementations across NOW, Peacock, SkyShowtime and Showmax, including live match experience built on WebSockets, MQTT, SSE and polling.",
    },
    {
      label: "End to end ownership.",
      text: "I take features from ambiguous requirement to shipped, tested and monitored, not just the code in the middle.",
    },
    {
      label: "Beyond the feature.",
      text: "Accessibility and keyboard navigation, testing strategy, observability, and release process across four brands.",
    },
    {
      label: "AI fluent, done seriously.",
      text: "Claude, Claude Code and Cursor in my daily workflow, used with judgment rather than as a novelty.",
    },
  ],

  sections: [
    {
      id: "positioning",
      heading: "In short",
      defaultOpen: true,
      body: [
        "I'm a software engineer with 8+ years across streaming, SaaS and consultancy, operating at a senior level and owning features end to end.",
        "I work primarily in React, TypeScript, Next.js and Node, and I care as much about the architecture behind a feature as the interface in front of it.",
        "Right now I'm taking on select contract work and building a few things of my own.",
      ],
    },
  ],
  cta: {
    text: "Looking for someone who can own the hard parts and communicate like a human? Let's talk.",
    href: "/contact",
  },
};
