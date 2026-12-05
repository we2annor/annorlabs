import "./RoleBlock.css";
import { Link } from "react-router";
import type { Role } from "~/content";
import { motion, useReducedMotion } from "motion/react";
import { revealFrom } from "~/lib/hydration";
import { sectionNumber } from "~/lib/sectionNumber";

const EASE = [0.2, 0, 0, 1] as const;

export function RoleBlock({ role, index }: { role: Role; index: number }) {
  const reduce = useReducedMotion();
  const titleLine = role.workLevel
    ? `${role.title} . ${role.workLevel}`
    : role.title;

  return (
    <div className='band'>
      <div className='inner'>
        <motion.div
          className='role'
          initial={revealFrom(reduce, 20)}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
        >
          {/* ── 2-col grid: meta left, narrative right ── */}
          <div className='role-cols split'>
            <div className='role-meta split-head'>
              <span className='eyebrow'>
                {sectionNumber(index)} {role.period}
              </span>
              <h2 className='company section-heading'>{role.company}</h2>
              <p className='title-line'>{titleLine}</p>
              {role.brands && role.brands.length ? (
                <div className='brands'>
                  {role.brandsCaption ? (
                    <p className='caption'>{role.brandsCaption}</p>
                  ) : null}
                  <div className='brand-marks'>
                    {role.brands.map((b) => (
                      <div className='brand-mark' key={b.name}>
                        {b.name}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <div className='role-narrative split-body'>
              <p className='context'>{role.context}</p>
              {role.body ? (
                <div className='body'>
                  {role.body.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              ) : null}
              {role.highlightGroups?.map((g) => (
                <div className='hl-group' key={g.heading}>
                  <h3 className='hl-heading'>{g.heading}</h3>
                  <ul className='hl-list'>
                    {g.items.map((it, i) => (
                      <li key={i}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
              {!role.highlightGroups && role.highlights?.length ? (
                <div className='hl-group'>
                  <ul className='hl-list'>
                    {role.highlights.map((it, i) => (
                      <li key={i}>{it}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {role.caseStudy ? (
                <Link className='case-link' to={role.caseStudy.href}>
                  {role.caseStudy.title}
                  <span aria-hidden='true'> →</span>
                </Link>
              ) : null}
              {role.stack?.length ? (
                <ul className='stack' aria-label='Stack'>
                  {role.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
