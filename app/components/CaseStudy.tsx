import "./CaseStudy.css";
import { Link } from "react-router";
import type { CaseStudy as CaseStudyContent } from "~/content/types";
import { Btn } from "./Btn";
import { PageHero } from "./PageHero";
import { sectionNumber } from "~/lib/sectionNumber";

export function CaseStudy({ study }: { study: CaseStudyContent }) {
  return (
    <>
      <PageHero hero={study.hero} />
      <div className='band'>
        <div className='inner case-study'>
          <dl className='case-facts'>
            {study.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>

          {study.sections.map((s, i) => (
            <section
              className='case-section split'
              key={s.id}
              aria-labelledby={`case-${s.id}`}
            >
              <div className='split-head'>
                <span className='eyebrow'>{sectionNumber(i)}</span>
                <h2 className='section-heading' id={`case-${s.id}`}>
                  {s.heading}
                </h2>
              </div>
              <div className='case-body split-body'>
                {s.body?.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                {s.steps ? (
                  <ol className='case-steps'>
                    {s.steps.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                ) : null}
                {s.items?.map((item) => (
                  <div className='case-item' key={item.heading}>
                    <h3>{item.heading}</h3>
                    {item.body.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                ))}
                {s.list ? (
                  <ul className='case-list'>
                    {s.list.map((it, i) => (
                      <li key={i}>{it}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </section>
          ))}

          <div className='case-footer'>
            <Link to='/work' className='case-back'>
              ← Back to work
            </Link>
            <Btn href='/contact'>Get in touch</Btn>
          </div>
        </div>
      </div>
    </>
  );
}
