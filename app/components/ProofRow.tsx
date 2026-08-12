import "./ProofRow.css";
import type { ProofPoint } from "~/content/types";

export function ProofRow({ items }: { items: ProofPoint[] }) {
  return (
    <div className='proof-row'>
      {items.map((p, i) => (
        <span key={i}>
          <strong>{p.label}</strong>
          {p.text}
        </span>
      ))}
    </div>
  );
}
