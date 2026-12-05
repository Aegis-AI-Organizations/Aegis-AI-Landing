import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { setupLandingTestEnv } from "./test-utils";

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

describe("faq", () => {
  it("opens one FAQ answer at a time", () => {
    render(<LandingPage />);
    const question = screen.getByRole("button", {
      name: /Quelles données sortent/,
    });
    fireEvent.click(question);
    expect(question).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(question);
    expect(question).toHaveAttribute("aria-expanded", "false");
  });

  it("does not claim customers it does not have", () => {
    render(<LandingPage />);
    expect(
      screen.getByText(
        "Aegis est en bêta privée. Nous ouvrons trois places de pilote gratuit, pendant 90 jours, pour façonner le produit avec les premières équipes.",
      ),
    ).toBeInTheDocument();
    expect(screen.queryByText(/Trois entreprises l’utilisent/)).toBeNull();
  });
});
