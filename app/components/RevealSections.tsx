import "./RevealSections.css";
import { useId, useState } from "react";
import type { Section } from "~/content";

/**
 * Progressive-disclosure sections.
 *
 * Accessibility / no-JS:
 * - Each toggle is a real <button> with aria-expanded / aria-controls.
 * - Content is always in the DOM (only the wrapper animates), so it is
 *   findable by search, indexable, and fully present without JS.
 * - Sections flagged defaultOpen start open; the reduced-motion CSS rule
 *   forces everything open, so no content is ever unreachable.
 */
export function RevealSections({ sections }: { sections: Section[] }) {
  const [open, setOpen] = useState<boolean[]>(
    sections.map((s) => Boolean(s.defaultOpen))
  );
  const baseId = useId();
  const allOpen = open.every(Boolean);

  function toggle(i: number) {
    setOpen((prev) => prev.map((v, idx) => (idx === i ? !v : v)));
  }

  function toggleAll() {
    const next = !allOpen;
    setOpen(sections.map(() => next));
  }

  return (
    <>
      <div>
        <button
          type='button'
          className='reveal-all'
          aria-pressed={allOpen}
          onClick={toggleAll}
        >
          <span>{allOpen ? "Collapse all" : "Reveal everything"}</span>
        </button>
      </div>

      <div id='sections'>
        {sections.map((s, i) => {
          const panelId = `${baseId}-panel-${i}`;
          const btnId = `${baseId}-btn-${i}`;
          const num = String(i + 1).padStart(2, "0");
          return (
            <div className='section' data-open={open[i]} key={s.id}>
              <h2 style={{ margin: 0 }}>
                <button
                  id={btnId}
                  type='button'
                  className='section-btn'
                  aria-expanded={open[i]}
                  aria-controls={panelId}
                  onClick={() => toggle(i)}
                >
                  <span className='num'>{num} /</span>
                  <span className='heading'>{s.heading}</span>
                  <span className='chev' aria-hidden='true'>
                    ⌄
                  </span>
                </button>
              </h2>
              <div
                className='section-body'
                id={panelId}
                role='region'
                aria-labelledby={btnId}
              >
                <div className='inner'>
                  {s.body.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
