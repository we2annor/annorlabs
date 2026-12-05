import type { Hero, Project } from "./types";

export const projectsHero: Hero = {
  name: "Things I've built",
  tagline:
    "Some of these are products. Some are deliberate practice. All of them taught me something I couldn't have learned from a tutorial.",
};

export const projects: Project[] = [
  {
    name: "BarberFind",
    status: "in-progress",
    problem:
      "Finding a good barber in a new area is genuinely hard, and barbershops without a web presence lose customers they'd otherwise win.",
    approach:
      "A two sided marketplace for barbershop discovery, with location search for customers and a lightweight profile and booking surface for shops.",
    insight:
      "Two sided marketplaces have a cold start problem, so the work is as much product thinking as engineering. Technically it's pushed me into geospatial querying and careful data modelling for two very different user types.",
    stack: ["Next.js", "Supabase", "PostGIS", "Prisma", "Mapbox"],
  },
  {
    name: "Portfolio & personal site",
    status: "live",
    approach:
      "A production grade personal site, built properly rather than assembled from a template.",
    insight:
      "I wanted something I fully owned and could keep evolving. It also made a useful testing ground for patterns I wanted to understand deeply rather than just use.",
    stack: ["React", "React Router", "Node.js", "PostgreSQL"],
    links: [
      { label: "Source on GitHub", href: "https://github.com/we2annor/annorlabs" },
    ],
  },
  {
    name: "Expense splitting app",
    status: "learning",
    approach:
      "A Splitwise style app for splitting shared expenses, built with a separate backend rather than an all in one framework.",
    insight:
      "I wanted to feel the full lifecycle again with clear separation between services. Deliberate practice, chosen because it stretched me.",
    stack: ["Next.js", "React", "TypeScript", "Node", "Express"],
  },
  {
    name: "Onboarding wizard",
    status: "learning",
    approach:
      "A multi step onboarding flow built to explore state machine patterns in React.",
    insight:
      "A reducer driven state machine, persistence with proper race condition guards, and a step registry pattern. Small in scope, but it clarified how I think about complex client state.",
    stack: ["Next.js App Router", "React", "TypeScript"],
  },
  {
    name: "Quality engineering course",
    status: "shipped",
    approach: "An interactive course on quality engineering practice.",
    insight:
      "Building teaching material forces a level of clarity that building features doesn't, and it sharpened how I explain technical decisions to non engineers.",
  },
];
