import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { Btn } from "./Btn";

function renderInRouter(ui: React.ReactNode) {
  return render(<MemoryRouter>{ui}</MemoryRouter>);
}

describe("Btn", () => {
  it("renders an internal link in the same tab", () => {
    renderInRouter(<Btn href='/contact'>Let's talk</Btn>);
    const link = screen.getByRole("link", { name: "Let's talk" });

    expect(link).toHaveAttribute("href", "/contact");
    expect(link).not.toHaveAttribute("target");
  });

  it("opens external links in a new tab without exposing the opener", () => {
    renderInRouter(<Btn href='https://github.com/we2annor'>GitHub</Btn>);
    const link = screen.getByRole("link", { name: "GitHub" });

    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("renders a non-submitting button by default", async () => {
    const onClick = vi.fn();
    renderInRouter(<Btn onClick={onClick}>Reveal</Btn>);
    const button = screen.getByRole("button", { name: "Reveal" });

    expect(button).toHaveAttribute("type", "button");
    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("supports submit buttons and the disabled state", () => {
    renderInRouter(
      <Btn type='submit' disabled>
        Send
      </Btn>
    );
    const button = screen.getByRole("button", { name: "Send" });

    expect(button).toHaveAttribute("type", "submit");
    expect(button).toBeDisabled();
  });

  it("hides the decorative arrow from assistive technology", () => {
    renderInRouter(<Btn href='/about'>About</Btn>);
    expect(screen.getByText("→")).toHaveAttribute("aria-hidden", "true");
  });
});
