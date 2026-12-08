import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { advance, lenisScroll, setupLandingTestEnv } from "./test-utils";

vi.mock("gsap", async () => (await import("./test-utils")).gsapModule());
vi.mock("gsap/ScrollTrigger", async () =>
  (await import("./test-utils")).scrollTriggerModule(),
);
vi.mock("next/navigation", async () =>
  (await import("./test-utils")).navigationModule(),
);
vi.mock("lenis", async () => (await import("./test-utils")).lenisModule());

import LandingPage from "./LandingPage";
import gsap from "gsap";

setupLandingTestEnv();

describe("tour", () => {
  it("switches the console view from the pills and shows its caption", () => {
    const { container } = render(<LandingPage />);
    const tabs = screen.getByRole("tablist", { name: "Choisir une vue" });
    const findings = within(tabs).getByRole("tab", {
      name: "Les failles trouvées",
    });
    fireEvent.click(findings);
    expect(findings).toHaveAttribute("aria-selected", "true");
    expect(findings).toHaveAttribute("tabindex", "0");
    for (const tab of within(tabs).getAllByRole("tab"))
      if (tab !== findings) expect(tab).toHaveAttribute("tabindex", "-1");
    expect(
      screen.getByRole("heading", { name: "Failles trouvées" }),
    ).toBeInTheDocument();
    expect(container.querySelector(".tour-caption")).toHaveTextContent(
      "La preuve, puis la correction prête à appliquer.",
    );
    expect(lenisScroll).not.toHaveBeenCalled();
  });

  it("rotates views on its own until the visitor interacts", () => {
    render(<LandingPage />);
    const tabs = screen.getByRole("tablist", { name: "Choisir une vue" });
    const tab = (name: string) => within(tabs).getByRole("tab", { name });
    advance(6100);
    expect(tab("Votre infrastructure")).toHaveAttribute(
      "aria-selected",
      "true",
    );
    fireEvent.click(tab("Le rapport"));
    advance(13000);
    expect(tab("Le rapport")).toHaveAttribute("aria-selected", "true");
  });

  it("links each console tab to the panel it controls", () => {
    const { container } = render(<LandingPage />);
    const tabs = screen.getByRole("tablist", { name: "Choisir une vue" });
    const panel = container.querySelector(".tour-stage") as HTMLElement;
    expect(panel).toHaveAttribute("role", "tabpanel");
    for (const tab of within(tabs).getAllByRole("tab")) {
      expect(tab.id).not.toBe("");
      expect(tab).toHaveAttribute("aria-controls", panel.id);
    }
    const active = within(tabs).getByRole("tab", { selected: true });
    expect(panel).toHaveAttribute("aria-labelledby", active.id);
    fireEvent.click(within(tabs).getByRole("tab", { name: "Le rapport" }));
    expect(panel).toHaveAttribute(
      "aria-labelledby",
      within(tabs).getByRole("tab", { name: "Le rapport" }).id,
    );
  });

  it("stops rotating once the visitor hovers or focuses the console", () => {
    const { container } = render(<LandingPage />);
    const tabs = screen.getByRole("tablist", { name: "Choisir une vue" });
    fireEvent.pointerEnter(container.querySelector("#console") as Element);
    advance(13000);
    expect(
      within(tabs).getByRole("tab", { name: "Vue d'ensemble" }),
    ).toHaveAttribute("aria-selected", "true");
  });

  it("moves between pills with the arrow keys", () => {
    render(<LandingPage />);
    const tabs = screen.getByRole("tablist", { name: "Choisir une vue" });
    const tab = (name: string) => within(tabs).getByRole("tab", { name });
    act(() => tab("Vue d'ensemble").focus());
    fireEvent.keyDown(tab("Vue d'ensemble"), { key: "ArrowRight" });
    expect(tab("Votre infrastructure")).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(document.activeElement).toBe(tab("Votre infrastructure"));
    fireEvent.keyDown(tab("Votre infrastructure"), { key: "ArrowLeft" });
    fireEvent.keyDown(tab("Vue d'ensemble"), { key: "ArrowLeft" });
    expect(tab("Le rapport")).toHaveAttribute("aria-selected", "true");
    expect(document.activeElement).toBe(tab("Le rapport"));
    advance(7000);
    expect(tab("Le rapport")).toHaveAttribute("aria-selected", "true");
  });

  it("keeps the console still on small screens", () => {
    window.matchMedia = ((query: string) => ({
      matches: query.includes("pointer: fine"),
    })) as never;
    vi.mocked(gsap.fromTo).mockClear();
    const { container } = render(<LandingPage />);
    advance(13000);
    expect(screen.getByRole("tab", { name: "Vue d'ensemble" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    const dash = container.querySelector(".tour-dash");
    expect(dash).not.toBeNull();
    expect(
      vi.mocked(gsap.fromTo).mock.calls.some(([target]) => target === dash),
    ).toBe(false);
  });

  it("does not rotate or tilt the console with reduced motion", () => {
    window.matchMedia = ((query: string) => ({
      matches:
        query.includes("min-width") ||
        query.includes("prefers-reduced-motion: reduce"),
    })) as never;
    vi.mocked(gsap.fromTo).mockClear();
    const { container } = render(<LandingPage />);
    advance(13000);
    expect(screen.getByRole("tab", { name: "Vue d'ensemble" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    const dash = container.querySelector(".tour-dash");
    expect(dash).not.toBeNull();
    expect(
      vi.mocked(gsap.fromTo).mock.calls.some(([target]) => target === dash),
    ).toBe(false);
  });
});
