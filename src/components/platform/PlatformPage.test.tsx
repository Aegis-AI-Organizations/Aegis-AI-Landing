import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { advance, setupLandingTestEnv } from "../home/test-utils";

vi.mock("gsap", async () => (await import("../home/test-utils")).gsapModule());
vi.mock("gsap/ScrollTrigger", async () =>
  (await import("../home/test-utils")).scrollTriggerModule(),
);
vi.mock("next/navigation", async () =>
  (await import("../home/test-utils")).navigationModule(),
);
vi.mock("lenis", async () =>
  (await import("../home/test-utils")).lenisModule(),
);

import PlatformPage from "./PlatformPage";

setupLandingTestEnv();

describe("platform page", () => {
  it("presents the technical details on their own page", () => {
    render(<PlatformPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Sous le capot d'Aegis.",
    );
    expect(
      screen.getAllByRole("link", { name: "Plateforme" })[0],
    ).toHaveAttribute("aria-current", "page");
    advance(6000);
    expect(screen.getByText("Isolation gVisor")).toBeInTheDocument();
    expect(
      screen.getByText(/aegis clone --cluster staging/),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Couper/ }),
    ).not.toBeInTheDocument();
  });
});
