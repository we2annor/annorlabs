import "./contact.css";
import type { Route } from "./+types/contact";
import { useEffect, useRef, useState } from "react";
import { Form, useNavigation } from "react-router";
import { Btn } from "~/components/Btn";
import { contact, contactForm, contactLinks, location } from "~/content";
import { PageHero } from "~/components/PageHero";

export function meta(_: Route.MetaArgs) {
  return [
    { title: contact.title },
    {
      name: "description",
      content:
        "Get in touch with Ernest Annor — open to senior engineering roles, contract work and interesting conversations.",
    },
  ];
}

export async function action({ request }: Route.ActionArgs) {
  const data = await request.formData();
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();

  // Honeypot: bots fill hidden fields; humans never see them.
  if (String(data.get("company") ?? "")) {
    return { ok: true as const, errors: undefined, values: undefined };
  }

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Please add your name.";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))
    errors.email = "Please add a valid email address.";
  if (message.length < 10)
    errors.message = "A little more detail helps me reply well.";

  if (Object.keys(errors).length) {
    return { ok: false as const, errors, values: { name, email, message } };
  }

  // TODO: deliver the message (email service or form backend).

  return { ok: true as const, errors: undefined, values: undefined };
}

export default function Contact({ actionData }: Route.ComponentProps) {
  const nav = useNavigation();
  const submitting = nav.state === "submitting";

  const ok = actionData?.ok;
  const errors = actionData && !actionData.ok ? actionData.errors : undefined;
  const values = actionData && !actionData.ok ? actionData.values : undefined;

  const successRef = useRef<HTMLParagraphElement>(null);
  const [edited, setEdited] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setEdited({});
  }, [actionData]);

  // Move focus to the success message on success so screen reader and
  // keyboard users receive the confirmation.
  useEffect(() => {
    if (ok) successRef.current?.focus();
  }, [ok]);

  return (
    <>
      <PageHero hero={contact.hero} />

      <div className='band'>
        <div className='inner'>
          <div className='contact-grid'>
            {contact.sections.map((s) => (
              <div className='contact-block' key={s.id}>
                <h2>{s.heading}</h2>
                {s.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            ))}
          </div>

          {ok ? (
            <p
              ref={successRef}
              role='status'
              aria-live='polite'
              tabIndex={-1}
              className='form-success'
            >
              {contactForm.successMessage}
            </p>
          ) : (
            <div className='contact-columns'>
              <div className='contact-form-col'>
                <p className='bypass'>
                  Prefer your own mail client? Email me directly at{" "}
                  <a href='mailto:we2annor@gmail.com'>we2annor@gmail.com</a> and
                  I&rsquo;ll reply from there.
                </p>

                <Form method='post' className='contact' noValidate>
                  {/* Honeypot: off-screen, hidden from real users and AT. */}
                  <div
                    aria-hidden='true'
                    style={{ position: "absolute", left: "-9999px" }}
                  >
                    <label htmlFor='company'>Company</label>
                    <input
                      id='company'
                      name='company'
                      tabIndex={-1}
                      autoComplete='off'
                    />
                  </div>

                  {contactForm.fields.map((f) => {
                    const rawErr = errors?.[f.name];
                    const err = edited[f.name] ? undefined : rawErr;
                    const errId = `${f.name}-error`;
                    const shared = {
                      id: f.name,
                      name: f.name,
                      required: f.required,
                      defaultValue:
                        values?.[f.name as keyof typeof values] ?? "",
                      "aria-invalid": err ? (true as const) : undefined,
                      "aria-describedby": err ? errId : undefined,
                    };
                    return (
                      <div className='field-row' key={f.name}>
                        <label htmlFor={f.name}>{f.label}</label>
                        {f.type === "textarea" ? (
                          <textarea rows={f.rows ?? 6} {...shared} />
                        ) : (
                          <input type={f.type} {...shared} />
                        )}
                        {err ? (
                          <span id={errId} role='alert' className='field-error'>
                            {err}
                          </span>
                        ) : null}
                      </div>
                    );
                  })}

                  <Btn type='submit' disabled={submitting}>
                    {submitting ? "Sending…" : contactForm.submitLabel}
                  </Btn>
                </Form>
              </div>

              <aside className='contact-channels' aria-label='Direct channels'>
                <p className='channels-heading'>Or reach me directly</p>
                <ul className='channels-list'>
                  {contactLinks.map((link) => {
                    const external = link.href.startsWith("http");
                    return (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          {...(external
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                        >
                          {link.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
                <p className='channels-location'>
                  Based in {location.base} &middot; {location.note}
                </p>
              </aside>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
