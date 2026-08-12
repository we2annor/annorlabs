import type { Page } from "./types";

export const about: Page = {
  slug: "/about",
  title: "About · Ernest Annor",
  hero: {
    name: "A bit about me",
    tagline:
      "I'm Ernest, a software engineer who takes features from \u201cwe think we want this\u201d all the way to \u201cit's live for millions of people\u201d, and enjoys every messy step in between.",
  },
  proofPoints: [
    { label: "8+ years", text: "across streaming, SaaS and consultancy" },
    { label: "Millions of viewers", text: "on four streaming brands" },
    {
      label: "End to end ownership",
      text: "requirement through to production",
    },
    { label: "AI fluent", text: "daily practice, used with judgment" },
    { label: "London", text: "open to hybrid and remote" },
  ],
  sections: [
    {
      id: "what-i-do",
      heading: "What I do",
      defaultOpen: true,
      body: [
        "I build user facing product and make sure the architecture underneath holds up.",
        "My core stack is React, TypeScript, Next.js and Node, with GraphQL and real comfort across DevOps including AWS, Docker, Kubernetes and CI/CD.",
        "I'm not precious about which layer I work in. If the frontend needs a component library and the backend needs a GraphQL schema rethought, I'm happy in both.",
      ],
    },
    {
      id: "how-i-work",
      heading: "How I work",
      revealLabel: "How I work",
      body: [
        "I write for the person who reads the code next, and I document decisions rather than just make them.",
        "Good engineering, to me, is less about any one stack and more about judgment. That's why I've deliberately worked across streaming, SaaS and consultancy rather than staying in one lane.",
      ],
    },
    {
      id: "ai-assisted-engineering",
      heading: "AI assisted engineering, done well",
      revealLabel: "How I work with AI",
      body: [
        "I use Claude, Claude Code and Cursor daily, not to write code I don't understand, but to move faster on what's mechanical and think harder on what isn't.",
        "I scaffold and explore approaches with AI, then review, test and own every line that ships.",
        "The point isn't that I use these tools. It's that I've built a real practice around using them well.",
      ],
    },
    {
      id: "where-im-heading",
      heading: "Where I'm heading",
      revealLabel: "Where I'm heading",
      body: [
        "I'm ready to take on senior roles formally, and I'm increasingly drawn to the architect side of the work.",
        "I've already been doing a fair amount of it, choosing between real time transports for live sport where latency and failure behaviour genuinely matter, and working inside a configuration driven platform where one codebase serves four products.",
        "I've also owned the cross cutting concerns that decide whether a platform stays healthy, including accessibility, testing strategy, observability and release process.",
      ],
    },
    {
      id: "right-now",
      heading: "Right now",
      revealLabel: "What I'm doing now",
      body: [
        "I'm taking on select contract work through my own company and building products of my own, including BarberFind, a two sided marketplace for barbershop discovery.",
        "If you're working on something hard and want someone who'll own it properly, I'd love to hear from you.",
      ],
    },
    {
      id: "longer-version",
      heading: "The longer version",
      revealLabel: "Read the longer version",
      body: [
        "Most recently I spent my time at Sky building the platform behind NOW, Peacock, SkyShowtime and Showmax. All four brands run from a single codebase, with behaviour driven by configuration, APIs and a BFF layer, which means every feature has to hold up across four products serving different markets.",
        "Although my title was software engineer, the work was senior in every practical sense. I led feature implementations end to end, from shaping the problem with product and design through to release and the inevitable question of why something is behaving differently in production.",
        "Before Sky I worked through AND Digital, a consultancy that placed me with clients including Sky and Frasers Group. Earlier I built SaaS for the care, health and education sectors at OLM Systems, and cut my teeth at smaller studios where you do a bit of everything.",
        "That range is deliberate. I've seen enough contexts to trust that judgment travels further than any single stack.",
      ],
    },
  ],
  cta: { text: "Want to talk?", href: "/contact" },
};
