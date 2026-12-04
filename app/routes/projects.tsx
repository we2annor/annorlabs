import { PageHero } from "~/components/PageHero";
import { ProjectBlock } from "~/components/ProjectBlock";
import { projects, projectsHero } from "~/content";
import type { Route } from "./+types/projects";

export function meta(_: Route.MetaArgs) {
  return [
    { title: "Projects . Ernest Annor" },
    {
      name: "description",
      content:
        "Things Ernest Annor has built - BarberFind, a production portfolio, and deliberate learning projects.",
    },
  ];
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
