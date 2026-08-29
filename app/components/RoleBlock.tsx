import "./RoleBlock.css";
import type { Role } from "~/content";

export function RoleBlock({ role }: { role: Role }) {
  const titleLine = role.workLevel
    ? `${role.title} . ${role.workLevel}`
    : role.title;

  return (
    <div className='band band-divider'>
      <div className='inner'>
        <div className='role'>
          {/* ── 2-col grid: meta left, narrative right ── */}
          <div className='role-cols'>
            <div className='role-meta'>
              <h2 className='company'>{role.company}</h2>
              {role.period ? (
                <span className='period'>{role.period}</span>
              ) : null}
              <p className='title-line'>{titleLine}</p>
              {role.brands && role.brands.length ? (
                <div className='brands'>
                  {role.brandsCaption ? (
                    <p className='caption'>{role.brandsCaption}</p>
                  ) : null}
                  <div className='brand-marks'>
                    {role.brands.map((b) => (
                      <div className='brand-mark' key={b.name}>
                        {b.name}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <div className='role-narrative'>
              <p className='context'>{role.context}</p>
              {role.body ? (
                <div className='body'>
                  {role.body.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
          {/* {role.highlightGroups
        ? role.highlightGroups.map((g) => (
            <div className='hl-group' key={g.heading}>
              <p className='hl-heading'>{g.heading}</p>
              <ul className='hl-list'>
                {g.items.map((it, i) => (
                  <li key={i}>{it}</li>
                ))}
              </ul>
            </div>
          ))
        : null} */}
          {/* {role.highlights && role.highlights.length ? (
        <div className='hl-group'>
          <ul className='hl-list'>
            {role.highlights.map((it, i) => (
              <li key={i}>{it}</li>
            ))}
          </ul>
        </div>
      ) : null} */}
          {/* {role.stack && role.stack.length ? (
        <div className='stack'>
          {role.stack.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      ) : null} */}
        </div>
      </div>
    </div>
  );
}
