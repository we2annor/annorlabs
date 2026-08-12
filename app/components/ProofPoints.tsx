import "./ProofPoints.css";
import type { ProofPoint } from "~/content/types";

export function ProofPoints({ items }: { items: ProofPoint[] }) {
  return (
    <div className='proof'>
      {items.map((p, i) => (
        <div className='proof-item' key={i}>
          <p className='label'>{p.label}</p>
          <p className='text'>{p.text}</p>
        </div>
      ))}
    </div>
  );
}
