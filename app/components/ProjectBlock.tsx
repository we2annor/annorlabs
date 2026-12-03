import "./ProjectBlock.css";
import type { Project } from "~/content/types";
import { motion, useReducedMotion } from "motion/react";

const EASE = [0.2, 0, 0, 1] as const;

const STATUS_LABEL: Record<Project["status"], string> = {
  live: "Live",
  "in-progress": "In progress",
  learning: "Learning",
  shipped: "Shipped",
};

export function ProjectBlock({ project }: { project: Project }) {
  const reduce = useReducedMotion();
  const fields: [string, string | undefined][] = [
    ["The problem", project.problem],
    ["Approach", project.approach],
    ["Why it matters", project.insight],
    ["Stack", project.stack?.join(" . ")],
  ];
  return (
    <motion.div
      className='project'
      initial={{ opacity: 0, y: reduce ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
    >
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
    </motion.div>
  );
}
