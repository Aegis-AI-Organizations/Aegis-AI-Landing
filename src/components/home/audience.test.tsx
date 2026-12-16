import { render, screen } from "@testing-library/react";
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

describe("audience", () => {
  it("routes each profile to its dedicated page", () => {
    render(<LandingPage />);
    expect(
      screen.getByRole("link", { name: /Sécuriser mes clusters/ }),
    ).toHaveAttribute("href", "/fr/kubernetes");
    expect(
      screen.getByRole("link", { name: /Sécuriser mon parc client/ }),
    ).toHaveAttribute("href", "/fr/devops-infogerance");
  });
});
