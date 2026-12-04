import "./ProjectBlock.css";
import type { Project } from "~/content/types";
import { motion, useReducedMotion } from "motion/react";
import { revealFrom } from "~/lib/hydration";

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
  ];
  return (
    <motion.article
      className='project'
      initial={revealFrom(reduce, 20)}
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
      {project.stack?.length ? (
        <ul className='project-stack' aria-label='Stack'>
          {project.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      ) : null}
      {project.links?.length ? (
        <ul className='project-links'>
          {project.links.map((link) => (
            <li key={link.href}>
              <a href={link.href} target='_blank' rel='noopener noreferrer'>
                {link.label}
                <span aria-hidden='true'> ↗</span>
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </motion.article>
  );
}
