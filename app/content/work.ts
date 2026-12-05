import type { Hero, Role } from "./types";

export const workHero: Hero = {
  name: "Where I've worked",
  tagline:
    "Eight years across streaming, SaaS and consultancy. Below is what I actually did, not what the job descriptions said.",
};

export const roles: Role[] = [
  {
    company: "Sky",
    title: "Software Engineer",
    workLevel: "Operating at senior level",
    period: "2022 to 2026",
    context:
      "NOW, Peacock, SkyShowtime and Showmax. Four streaming brands serving millions of viewers across the UK, US and Europe, delivered from a single codebase.",
    brandsCaption: "One codebase, four products:",
    brands: [
      { name: "NOW" },
      { name: "Peacock" },
      { name: "SkyShowtime" },
      { name: "Showmax" },
    ],
    body: [
      "Although my title was software engineer, the work was senior in practice. I led feature implementations end to end, from the first conversation with product through to release and production support.",
      "The platform drives all four applications from one codebase, with brand specific behaviour driven by configuration, APIs and a backend for frontend layer.",
    ],
    highlightGroups: [
      {
        heading: "Feature delivery",
        items: [
          "Led feature implementations end to end across four consumer streaming brands built from a shared codebase",
          "Worked within a configuration driven architecture where features are shaped by config, APIs and a BFF layer rather than forked per brand",
          "Built real time update mechanisms using WebSockets, MQTT, server sent events and polling, choosing the right transport for each use case based on latency needs, connection cost and failure behaviour",
          "Delivered live real time experiences for football matches and live events, where updates have to arrive within seconds and traffic spikes sharply around kickoff",
          "Collaborated directly with product and design to shape requirements before any code was written",
        ],
      },
      {
        heading: "Cross cutting ownership",
        items: [
          "Owned accessibility across the platform, including full keyboard navigation and focus management, which on TV and set top devices is the primary way people move through the product",
          "Shaped testing strategy across unit, integration and end to end layers, deciding what was worth testing at which level rather than testing everything everywhere",
          "Built observability into features so problems surfaced through monitoring and alerting rather than through customer reports",
          "Implemented analytics instrumentation so product decisions were made against real usage rather than assumption",
          "Contributed to release process across four brands, where a single deployment reaches four products in different markets and a bad release has a wide blast radius",
        ],
      },
    ],
    caseStudy: {
      title: "Case study: Quick Subscribe on Amazon Fire",
      href: "/work/quick-subscribe",
    },
    stack: [
      "React",
      "TypeScript",
      "Next.js",
      "Node",
      "GraphQL",
      "BFF",
      "WebSockets",
      "MQTT",
      "SSE",
      "AWS",
      "CI/CD",
    ],
  },
  {
    company: "AND Digital",
    title: "Software Engineer",
    period: "2021 to 2022",
    context:
      "A consultancy that embeds engineers with client teams. Placements included Sky and Frasers Group.",
    body: [
      "Consultancy taught me to walk into an unfamiliar codebase and an unfamiliar team and become useful fast. That skill has been worth more than any single technology I've learned.",
    ],
    highlights: [
      "Delivered client work across multiple industries and codebases",
      "Adapted quickly to established conventions, tooling and team practices",
      "Built working relationships with client stakeholders alongside the engineering work",
    ],
  },
  {
    company: "OLM Systems",
    title: "Software Engineer",
    period: "2019 to 2021",
    context: "SaaS for the care, health and education sectors.",
    body: [
      "Building software used by social workers and care professionals taught me that reliability is a feature. When the people using your product are managing vulnerable cases, small failures matter.",
    ],
    highlights: [
      "Built and maintained SaaS products for regulated, high responsibility sectors",
      "Worked on features where correctness and reliability mattered more than speed",
    ],
  },
  {
    company: "Bliss Design & Caiman",
    title: "Software Engineer",
    context: "Earlier roles at smaller studios.",
    body: [
      "Smaller studios where you do a bit of everything. This is where I learned breadth, and where I found out I liked owning a problem all the way through rather than being handed a ticket.",
    ],
  },
];
