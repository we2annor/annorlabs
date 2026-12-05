import "./home.css";
import type { Route } from "./+types/home";
import { pageMeta } from "~/lib/seo";
import { Btn } from "~/components/Btn";
import { home } from "~/content";
import { motion, useReducedMotion } from "motion/react";
import { revealFrom } from "~/lib/hydration";

const EASE = [0.2, 0, 0, 1] as const;

export function meta(_: Route.MetaArgs) {
  return pageMeta({
    title: home.title,
    description:
      home.description,
    path: "/",
  });
}

export default function Home() {
  const reduce = useReducedMotion();
  const lastSpace = home.name.lastIndexOf(" ");
  const transition = (delay: number) => ({
    duration: reduce ? 0 : 0.45,
    ease: EASE,
    delay: reduce ? 0 : delay,
  });

  return (
    <section className='band' aria-labelledby='home-headline'>
      <div className='inner home-hero'>
        <div className='home-text'>
          <motion.p
            className='home-role'
            initial={revealFrom(reduce, 12)}
            animate={{ opacity: 1, y: 0 }}
            transition={transition(0)}
          >
            {home.role}
          </motion.p>
          <motion.h1
            id='home-headline'
            className='home-name'
            initial={revealFrom(reduce, 22)}
            animate={{ opacity: 1, y: 0 }}
            transition={transition(0.06)}
          >
            {home.name.slice(0, lastSpace)}{" "}
            <span>{home.name.slice(lastSpace + 1)}</span>
          </motion.h1>
          <motion.p
            className='home-tagline'
            initial={revealFrom(reduce, 16)}
            animate={{ opacity: 1, y: 0 }}
            transition={transition(0.14)}
          >
            {home.tagline}
          </motion.p>
          <motion.div
            className='home-ctas'
            initial={revealFrom(reduce, 16)}
            animate={{ opacity: 1, y: 0 }}
            transition={transition(0.22)}
          >
            <Btn href={home.primaryCta.href}>{home.primaryCta.text}</Btn>
            <Btn href={home.secondaryCta.href} variant='ghost'>
              {home.secondaryCta.text}
            </Btn>
          </motion.div>
        </div>

        <figure className='home-portrait'>
          <img
            src={home.portrait.src}
            alt={home.portrait.alt}
            width={home.portrait.width}
            height={home.portrait.height}
            fetchPriority='high'
            decoding='async'
          />
        </figure>
      </div>
    </section>
  );
}
