import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRoutesStub } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Route } from "./+types/contact";
import Contact, { action } from "./contact";

const send = vi.hoisted(() => vi.fn());

vi.mock("resend", () => ({
  Resend: class {
    emails = { send };
  },
}));

function postContact(fields: Record<string, string>) {
  const request = new Request("http://localhost/contact", {
    method: "POST",
    body: new URLSearchParams(fields),
  });
  return action({ request } as unknown as Route.ActionArgs);
}

const valid = {
  name: "Jane Doe",
  email: "jane@example.com",
  message: "I'd like to talk about a contract.",
};

beforeEach(() => {
  vi.stubEnv("RESEND_API_KEY", "re_test");
  vi.spyOn(console, "error").mockImplementation(() => {});
  send.mockResolvedValue({ data: { id: "email-id" }, error: null });
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  send.mockReset();
});

describe("contact action", () => {
  it("sends the message to the contact address with the visitor as reply-to", async () => {
    const result = await postContact(valid);

    expect(result.ok).toBe(true);
    expect(send).toHaveBeenCalledOnce();
    expect(send).toHaveBeenCalledWith({
      from: "Ernest Annor website <website@ernestannor.com>",
      to: "contact@ernestannor.com",
      replyTo: "jane@example.com",
      subject: "New message from Jane Doe",
      text: "Name: Jane Doe\nEmail: jane@example.com\n\nI'd like to talk about a contract.",
    });
  });

  it("uses CONTACT_FROM_EMAIL and CONTACT_TO_EMAIL when set", async () => {
    vi.stubEnv("CONTACT_FROM_EMAIL", "onboarding@resend.dev");
    vi.stubEnv("CONTACT_TO_EMAIL", "me@example.com");

    await postContact(valid);

    expect(send).toHaveBeenCalledWith(
      expect.objectContaining({
        from: "onboarding@resend.dev",
        to: "me@example.com",
      })
    );
  });

  it("returns field errors and does not send when input is invalid", async () => {
    const result = await postContact({ name: " ", email: "bad", message: "short" });

    expect(result).toEqual({
      ok: false,
      errors: {
        name: "Please add your name.",
        email: "Please add a valid email address.",
        message: "A little more detail helps me reply well.",
      },
      values: { name: "", email: "bad", message: "short" },
    });
    expect(send).not.toHaveBeenCalled();
  });

  it("pretends to succeed for bots that fill the honeypot", async () => {
    const result = await postContact({ ...valid, company: "Spam Ltd" });

    expect(result.ok).toBe(true);
    expect(send).not.toHaveBeenCalled();
  });

  it("returns a form error and keeps the input when Resend fails", async () => {
    send.mockResolvedValue({
      data: null,
      error: { name: "validation_error", message: "Domain not verified" },
    });

    const result = await postContact(valid);

    expect(result.ok).toBe(false);
    expect(result.errors?.form).toMatch(/couldn't be sent/);
    expect(result.values).toEqual(valid);
  });

  it("returns a form error without calling Resend when the API key is missing", async () => {
    vi.stubEnv("RESEND_API_KEY", "");

    const result = await postContact(valid);

    expect(result.ok).toBe(false);
    expect(result.errors?.form).toMatch(/couldn't be sent/);
    expect(send).not.toHaveBeenCalled();
  });
});

describe("contact page", () => {
  function renderContact() {
    const Stub = createRoutesStub([
      { path: "/contact", Component: Contact, action },
    ]);
    render(<Stub initialEntries={["/contact"]} />);
  }

  async function fillAndSubmit() {
    const user = userEvent.setup();
    await user.type(screen.getByLabelText("Your name"), valid.name);
    await user.type(screen.getByLabelText("Email address"), valid.email);
    await user.type(screen.getByLabelText("Message"), valid.message);
    await user.click(screen.getByRole("button", { name: /send message/i }));
  }

  it("shows the success message and moves focus to it", async () => {
    renderContact();
    await fillAndSubmit();

    const status = await screen.findByRole("status");
    expect(status).toHaveTextContent("Thanks, that's come through.");
    expect(status).toHaveFocus();
  });

  it("shows a form error and keeps what the visitor typed when sending fails", async () => {
    send.mockResolvedValue({ data: null, error: { message: "boom" } });
    renderContact();
    await fillAndSubmit();

    expect(await screen.findByRole("alert")).toHaveTextContent(
      /couldn't be sent/
    );
    expect(screen.getByLabelText("Message")).toHaveValue(valid.message);
  });

  it("marks invalid fields and links them to their error messages", async () => {
    const user = userEvent.setup();
    renderContact();
    await user.click(screen.getByRole("button", { name: /send message/i }));

    const name = screen.getByLabelText("Your name");
    expect(await screen.findByText("Please add your name.")).toBeInTheDocument();
    expect(name).toHaveAttribute("aria-invalid", "true");
    expect(name).toHaveAccessibleDescription("Please add your name.");
  });
});
