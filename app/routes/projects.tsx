import { PageHero } from "~/components/PageHero";
import { ProjectBlock } from "~/components/ProjectBlock";
import { projects, projectsHero } from "~/content";
import type { Route } from "./+types/projects";
import { pageMeta } from "~/lib/seo";

export function meta(_: Route.MetaArgs) {
  return pageMeta({
    title: "Projects . Ernest Annor",
    description:
      "Things Ernest Annor has built - BarberFind, an AFL fixture viewer, this portfolio, and deliberate learning projects.",
    path: "/projects",
  });
}

export default function Projects() {
  return (
    <>
      <PageHero hero={projectsHero} />
      <div className='band'>
        <div className='inner projects-grid'>
          {projects.map((p) => (
            <ProjectBlock project={p} key={p.name} />
          ))}
        </div>
      </div>
    </>
  );
}
