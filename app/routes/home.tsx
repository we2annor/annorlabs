import "./home.css";
import type { Route } from "./+types/home";
import { Link } from "react-router";
import { ProofPoints } from "~/components/ProofPoints";
import { RevealSections } from "~/components/RevealSections";
import { home } from "~/content";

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
  return (
    <>
      <section className='hero' aria-labelledby='home-headline'>
        <div className='portrait-fallback' aria-hidden='true'>
          EA
        </div>
        <div>
          <h1 id='home-headline'>{home.hero.tagline}</h1>
          <p className='subtitle'>{home.hero.subtitle}</p>
        </div>
      </section>

      <p className='lead-italic'>
        Eight years turning hard requirements into products used by millions.
        Right now I&rsquo;m taking on select contract work and building a few
        things of my own.
      </p>

      {home.proofPoints ? <ProofPoints items={home.proofPoints} /> : null}

      <RevealSections sections={home.sections} />

      {home.cta ? (
        <div className='cta'>
          <p>{home.cta.text}</p>
          <Link to={home.cta.href}>Let&rsquo;s talk &rarr;</Link>
        </div>
      ) : null}
    </>
  );
}
