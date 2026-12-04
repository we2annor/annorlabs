import "./home.css";
import type { Route } from "./+types/home";
import { ProofPoints } from "~/components/ProofPoints";
import { Btn } from "~/components/Btn";
import { home } from "~/content";
import { Section } from "~/components/Section";
import { motion, useReducedMotion } from "motion/react";
import { revealFrom } from "~/lib/hydration";

const EASE = [0.2, 0, 0, 1] as const;

export function meta(_: Route.MetaArgs) {
  return [
    { title: home.title },
    {
      name: "description",
      content:
        "Ernest Annor - Software engineer with 8+ years across streaming, SaaS and consultancy. Real time at scale, end to end ownership, AI-fluent.",
    },
  ];
}

export default function Home() {
  const reduce = useReducedMotion();
  return (
    <>
      <Section divider pad='lg'>
        <motion.section
          className='hero'
          aria-labelledby='home-headline'
          initial={revealFrom(reduce, 22)}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
        >
          <div className='portrait-fallback' aria-hidden='true'>
            EA
          </div>
          <div>
            <h1 id='home-headline'>{home.hero.tagline}</h1>
            <p className='subtitle'>{home.hero.subtitle}</p>
          </div>
        </motion.section>
        <motion.p
          className='lead-italic'
          initial={revealFrom(reduce, 16)}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduce ? 0 : 0.45,
            ease: EASE,
            delay: reduce ? 0 : 0.14,
          }}
        >
          Eight years turning hard requirements into products used by millions.
          Right now I&rsquo;m taking on select contract work and building a few
          things of my own.
        </motion.p>
      </Section>
      <Section pad='none'>
        {home.proofPoints ? <ProofPoints items={home.proofPoints} /> : null}
      </Section>
      <Section pad='none'>
        {home.sections.map((s) => (
          <div className='home-section' key={s.id}>
            <h2 className='home-section-heading'>{s.heading}</h2>
            {s.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        ))}
      </Section>

      <Section pad='none'>
        {home.cta ? (
          <div className='cta'>
            <p>{home.cta.text}</p>
            <Btn href={home.cta.href}>Let&rsquo;s talk</Btn>
          </div>
        ) : null}
      </Section>
    </>
  );
}
