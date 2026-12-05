import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { SiteNav } from "./SiteNav";

function renderNav() {
  const Stub = createRoutesStub([{ path: "/", Component: SiteNav }]);
  render(<Stub initialEntries={["/"]} />);
  return {
    user: userEvent.setup(),
    toggle: screen.getByRole("button", { name: /menu/i }),
  };
}

describe("SiteNav", () => {
  it("does not move focus on first render", () => {
    renderNav();
    expect(document.body).toHaveFocus();
  });

  it("opens the overlay and focuses the first link", async () => {
    const { user, toggle } = renderNav();
    await user.click(toggle);

    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("dialog", { name: "Site navigation" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /work/i })).toHaveFocus();
  });

  it("closes on Escape and returns focus to the toggle", async () => {
    const { user, toggle } = renderNav();
    await user.click(toggle);
    await user.keyboard("{Escape}");

    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveFocus();
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("keeps Tab focus inside the overlay", async () => {
    const { user, toggle } = renderNav();
    await user.click(toggle);
    const first = screen.getByRole("link", { name: /work/i });
    const last = screen.getByRole("link", { name: /contact/i });

    last.focus();
    await user.tab();
    expect(first).toHaveFocus();

    await user.tab({ shift: true });
    expect(last).toHaveFocus();
  });

  it("locks page scroll while open", async () => {
    const { user, toggle } = renderNav();
    await user.click(toggle);
    expect(document.body.style.overflow).toBe("hidden");

    await user.keyboard("{Escape}");
    expect(document.body.style.overflow).toBe("");
  });
});
