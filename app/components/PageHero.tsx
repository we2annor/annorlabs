import "./PageHero.css";
import type { Hero } from "~/content/types";

export function PageHero({ hero }: { hero: Hero }) {
  return (
    <section className='page-hero'>
      <h1>{hero.name}</h1>
      {hero.tagline ? <p className='tagline'>{hero.tagline}</p> : null}
    </section>
  );
}
