import "./about.css";
import type { Route } from "./+types/about";
import { Link } from "react-router";
import { PageHero } from "~/components/PageHero";
import { ProofRow } from "~/components/ProofRow";
import { RevealSections } from "~/components/RevealSections";
import { about } from "~/content";

export function meta(_: Route.MetaArgs) {
  return [
    { title: about.title },
    {
      name: "description",
      content:
        "About Ernest Annor - how I work, AI-assisted engineering, and where I'm heading.",
    },
  ];
}

export default function About() {
  return (
    <>
      <PageHero hero={about.hero} />
      {about.proofPoints ? <ProofRow items={about.proofPoints} /> : null}
      <RevealSections sections={about.sections} />
      {about.cta ? (
        <div className='cta'>
          <p>{about.cta.text}</p>
          <Link to={about.cta.href}>Get in touch &rarr;</Link>
        </div>
      ) : null}
    </>
  );
}
