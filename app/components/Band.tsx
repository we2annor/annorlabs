import type { ReactNode } from "react";

export function Band({ children }: { children: ReactNode }) {
  return <section className='band'>{children}</section>;
}
