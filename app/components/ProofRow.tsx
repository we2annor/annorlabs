import "./ProofRow.css";
import type { ProofPoint } from "~/content/types";
import { motion, useReducedMotion } from "motion/react";
import { revealFrom } from "~/lib/hydration";

const EASE = [0.2, 0, 0, 1] as const;

export function ProofRow({ items }: { items: ProofPoint[] }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className='proof-row'
      initial={revealFrom(reduce, 16)}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: reduce ? 0 : 0.4, ease: EASE }}
    >
      {items.map((p, i) => (
        <span key={i}>
          <strong>{p.label}</strong>
          {p.text}
        </span>
      ))}
    </motion.div>
  );
}
