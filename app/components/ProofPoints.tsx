import "./ProofPoints.css";
import type { ProofPoint } from "~/content/types";
import { motion, useReducedMotion } from "motion/react";
import { revealFrom } from "~/lib/hydration";

const EASE = [0.2, 0, 0, 1] as const;

export function ProofPoints({ items }: { items: ProofPoint[] }) {
  const reduce = useReducedMotion();
  return (
    <div className='proof'>
      {items.map((p, i) => (
        <motion.div
          className='proof-item'
          key={i}
          initial={revealFrom(reduce, 20)}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{
            duration: reduce ? 0 : 0.4,
            ease: EASE,
            delay: reduce ? 0 : i * 0.09,
          }}
        >
          <p className='label'>{p.label}</p>
          <p className='text'>{p.text}</p>
        </motion.div>
      ))}
    </div>
  );
}
