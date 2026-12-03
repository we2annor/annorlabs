import "./PageHero.css";
import type { Hero } from "~/content/types";
import { motion, useReducedMotion } from "motion/react";
import { Band } from "./Band";

const EASE = [0.2, 0, 0, 1] as const;

export function PageHero({ hero }: { hero: Hero }) {
  const reduce = useReducedMotion();
  return (
    <Band>
      <div className='inner page-hero'>
        <motion.h1
          initial={{ opacity: 0, y: reduce ? 0 : 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
        >
          {hero.name}
        </motion.h1>
        {hero.tagline ? (
          <motion.p
            className='tagline'
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduce ? 0 : 0.45,
              ease: EASE,
              delay: reduce ? 0 : 0.12,
            }}
          >
            {hero.tagline}
          </motion.p>
        ) : null}
      </div>
    </Band>
  );
}
