import "./ProjectBlock.css";
import type { Project } from "~/content/types";

const STATUS_LABEL: Record<Project["status"], string> = {
  live: "Live",
  "in-progress": "In progress",
  learning: "Learning",
  shipped: "Shipped",
};

export function ProjectBlock({ project }: { project: Project }) {
  const fields: [string, string | undefined][] = [
    ["The problem", project.problem],
    ["Approach", project.approach],
    ["Why it matters", project.insight],
    ["Stack", project.stack?.join(" . ")],
  ];
  return (
    <div className='project'>
      <div className='project-head'>
        <h2>{project.name}</h2>
        <span className={`status ${project.status}`}>
          {STATUS_LABEL[project.status]}
        </span>
      </div>
      {fields
        .filter(([, value]) => value)
        .map(([key, value]) => (
          <div className='field' key={key}>
            <span className='k'>{key}</span>
            <p className='v'>{value}</p>
          </div>
        ))}
    </div>
  );
}
