import { render, within } from "@testing-library/react";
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

describe("problem", () => {
  it("states the problem in one sentence with sourced figures", () => {
    const { container } = render(<LandingPage />);
    const statement = container.querySelector(".manifesto")!.textContent;
    expect(statement).toContain(
      "Un audit photographie votre infrastructure un jour par an.",
    );
    expect(statement).toContain("Les 364 autres, vous avancez sans filet.");
    expect(container.querySelectorAll(".facts .fact")).toHaveLength(3);
    const facts = container.querySelector(".facts") as HTMLElement;
    expect(
      within(facts).getAllByText("IBM Cost of a Data Breach, 2025"),
    ).toHaveLength(2);
    expect(within(facts).getByText("Verizon DBIR, 2024")).toBeInTheDocument();
    expect(
      within(facts).getByText(/détecter et contenir une brèche/),
    ).toBeInTheDocument();
    expect(
      within(facts).getByText(/erreur humaine ou un hameçonnage/),
    ).toBeInTheDocument();
    expect(container.querySelector(".stat")).toBeNull();
  });
});
