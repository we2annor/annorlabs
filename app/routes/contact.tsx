import type { Route } from "./+types/contact";
import { useEffect, useRef } from "react";
import { Form, useNavigation } from "react-router";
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
  if (String(data.get("company") ?? "")) return { ok: true as const };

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

  return { ok: true as const };
}

export default function Contact({ actionData }: Route.ComponentProps) {
  const nav = useNavigation();
  const submitting = nav.state === "submitting";

  const ok = actionData?.ok;
  const successRef = useRef<HTMLParagraphElement>(null);

  // Move focus to the success message when the form is successfully submitted
  // so screen reader and keyboard users receive the confirmation.
  useEffect(() => {
    if (ok) successRef.current?.focus();
  }, [ok]);
  const errors = actionData && !actionData.ok ? actionData.errors : undefined;
  const values = actionData && !actionData.ok ? actionData.values : undefined;

  return (
    <>
      <PageHero hero={contact.hero} />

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

      <p className='bypass'>
        Prefer your own mail client? Email me directly at{" "}
        <a href='mailto:hello@ernestannor.com'>hello@ernestannor.com</a> and
        I&rsquo;ll reply from there.
      </p>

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
            const err = errors?.[f.name];
            const errId = `${f.name}-error`;
            const shared = {
              id: f.name,
              name: f.name,
              required: f.required,
              defaultValue: values?.[f.name as keyof typeof values] ?? "",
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

          <button type='submit' disabled={submitting}>
            {submitting ? "Sending…" : contactForm.submitLabel}
          </button>
        </Form>
      )}

      <div className='channels'>
        {contactLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith("http") ? "_blank" : undefined}
            rel={
              link.href.startsWith("http") ? "noopener noreferrer" : undefined
            }
          >
            {link.label}
          </a>
        ))}
      </div>
      <p className='channels-location'>
        Based in {location.base} · {location.note}
      </p>
    </>
  );
}
