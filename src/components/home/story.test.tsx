import { act, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { advance, triggerFor, setupLandingTestEnv } from "./test-utils";

vi.mock("gsap", async () => (await import("./test-utils")).gsapModule());
vi.mock("gsap/ScrollTrigger", async () =>
  (await import("./test-utils")).scrollTriggerModule(),
);
vi.mock("next/navigation", async () =>
  (await import("./test-utils")).navigationModule(),
);
vi.mock("lenis", async () => (await import("./test-utils")).lenisModule());

import LandingPage from "./LandingPage";

setupLandingTestEnv();

describe("story", () => {
  it("targets the story content with the fonctionnement anchor", () => {
    const { container } = render(<LandingPage />);
    const anchor = container.querySelector("#fonctionnement");
    const story = container.querySelector(".story");
    expect(anchor).not.toBeNull();
    expect(anchor).toHaveClass("story-anchor");
    expect(story?.contains(anchor)).toBe(true);
    expect(story).not.toHaveAttribute("id");
    // Simple ancre de l'accueil : plus de lien dédié dans la navigation.
    expect(screen.queryByRole("link", { name: "Fonctionnement" })).toBeNull();
  });

  it("tells the story step by step as the page scrolls", () => {
    const { container } = render(<LandingPage />);
    const story = triggerFor(".story");
    expect(container.querySelectorAll(".story .cap")).toHaveLength(3);
    act(() => story.onUpdate?.({ progress: 0.4 }));
    expect(container.querySelector(".story .cap.on")).toHaveTextContent(
      "Des agents IA l'attaquent, jour et nuit.",
    );
    act(() => story.onUpdate?.({ progress: 0.75 }));
    expect(container.querySelector(".story .cap.on")).toHaveTextContent(
      "Vous recevez la faille et sa correction, déjà testée.",
    );
    expect(container.querySelector(".story .callout.on")).not.toBeNull();
    expect(container.querySelector(".story .tile.crit")).not.toBeNull();
    act(() => story.onUpdate?.({ progress: 0.95 }));
    expect(container.querySelector(".story .prcard.on")).not.toBeNull();
    expect(container.querySelector(".story .tile.fixed")).not.toBeNull();
    expect(container.querySelector(".story .callout.on")).toBeNull();
  });

  it.each([
    ["narrow screens", (q: string) => q.includes("pointer: fine")],
    [
      "reduced motion",
      (q: string) =>
        q.includes("min-width") || q.includes("prefers-reduced-motion: reduce"),
    ],
  ])("shows the story's end state on %s", (_name, match) => {
    window.matchMedia = ((query: string) => ({
      matches: match(query),
    })) as never;
    const { container } = render(<LandingPage />);
    advance(100);
    expect(container.querySelectorAll(".story .cap")).toHaveLength(3);
    expect(container.querySelector(".story .prcard.on")).not.toBeNull();
    expect(container.querySelector(".story .prodok.on")).not.toBeNull();
    expect(container.querySelector(".story .tile.fixed")).not.toBeNull();
    expect(container.querySelector(".story .callout.on")).toBeNull();
  });

  it("explains the isolated copy without touching production", () => {
    const { container } = render(<LandingPage />);
    expect(container.querySelector(".story")).toHaveTextContent(
      "Vos services sont reproduits sur une copie isolée, hébergée chez Aegis, sans jamais toucher votre production.",
    );
  });
});
