import "./about.css";
import type { Route } from "./+types/about";
import { pageMeta } from "~/lib/seo";
import { PageHero } from "~/components/PageHero";
import { ProofRow } from "~/components/ProofRow";
import { Btn } from "~/components/Btn";
import { about } from "~/content";
import { motion, useReducedMotion } from "motion/react";
import { revealFrom } from "~/lib/hydration";
import { sectionNumber } from "~/lib/sectionNumber";

const EASE = [0.2, 0, 0, 1] as const;

export function meta(_: Route.MetaArgs) {
  return pageMeta({
    title: about.title,
    description:
      "About Ernest Annor - how I work, AI-assisted engineering, and where I'm heading.",
    path: "/about",
  });
}

export default function About() {
  const reduce = useReducedMotion();
  return (
    <>
      <PageHero hero={about.hero} />
      {about.proofPoints ? (
        <div className='band'>
          <div className='inner'>
            <ProofRow items={about.proofPoints} />
          </div>
        </div>
      ) : null}

      <div className='band'>
        <div className='inner about-sections'>
          {about.sections.map((s, i) => (
            <motion.section
              className='about-section split'
              key={s.id}
              aria-labelledby={`about-${s.id}`}
              initial={revealFrom(reduce, 20)}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: reduce ? 0 : 0.4, ease: EASE }}
            >
              <div className='split-head'>
                <span className='eyebrow'>{sectionNumber(i)}</span>
                <h2 className='section-heading' id={`about-${s.id}`}>
                  {s.heading}
                </h2>
              </div>
              <div className='split-body about-body'>
                {s.body.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
              </div>
            </motion.section>
          ))}
        </div>
      </div>

      {about.cta ? (
        <div className='band'>
          <div className='inner'>
            <div className='cta'>
              <p>{about.cta.text}</p>
              <Btn href={about.cta.href}>Get in touch</Btn>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
