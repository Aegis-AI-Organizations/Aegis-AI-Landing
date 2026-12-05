import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { lenisScroll, route, setupLandingTestEnv } from "./test-utils";

vi.mock("gsap", async () => (await import("./test-utils")).gsapModule());
vi.mock("gsap/ScrollTrigger", async () =>
  (await import("./test-utils")).scrollTriggerModule(),
);
vi.mock("next/navigation", async () =>
  (await import("./test-utils")).navigationModule(),
);
vi.mock("lenis", async () => (await import("./test-utils")).lenisModule());

import LandingPage from "./LandingPage";
import { apiDocsUrl, contactHref } from "../site/Chrome";

setupLandingTestEnv();

describe("chrome", () => {
  it.each([
    ["header", () => screen.getByRole("link", { name: "Aegis AI — accueil" })],
    [
      "footer",
      () =>
        within(document.querySelector(".foot") as HTMLElement).getByRole(
          "link",
          { name: /AEGIS AI/ },
        ),
    ],
  ])(
    "takes the %s logo back to the top of the home page without a hash",
    (_name, getLogo) => {
      window.history.replaceState(null, "", "/fr#fonctionnement");
      render(<LandingPage />);
      lenisScroll.mockClear();
      const notPrevented = fireEvent.click(getLogo());
      expect(notPrevented).toBe(false);
      expect(lenisScroll).toHaveBeenCalledWith(
        0,
        expect.objectContaining({ offset: 0 }),
      );
      expect(window.location.hash).toBe("");
    },
  );

  it("lets the logo navigate normally from another page", () => {
    route.pathname = "/fr/technologie";
    render(<LandingPage />);
    lenisScroll.mockClear();
    const notPrevented = fireEvent.click(
      screen.getByRole("link", { name: "Aegis AI — accueil" }),
    );
    expect(notPrevented).toBe(true);
    expect(lenisScroll).not.toHaveBeenCalled();
  });

  it("toggles the mobile menu", () => {
    render(<LandingPage />);
    fireEvent.click(screen.getByRole("button", { name: "Ouvrir le menu" }));
    expect(
      screen.getByRole("button", { name: "Fermer le menu" }),
    ).toHaveAttribute("aria-expanded", "true");
  });
});

describe("links", () => {
  it("points the API docs link at the French docs for fr and at the root for en", () => {
    expect(apiDocsUrl("fr")).toMatch(
      /\/Aegis-AI-Documentation\/fr\/docs\/Swagger-API\/aegis-ai-gateway-api\/$/,
    );
    expect(apiDocsUrl("en")).not.toContain("/fr");
    expect(apiDocsUrl("en")).toMatch(
      /\/Aegis-AI-Documentation\/docs\/Swagger-API\/aegis-ai-gateway-api\/$/,
    );
  });

  it("builds a contact mailto with an encoded subject", () => {
    expect(contactHref("Pilote Aegis AI")).toBe(
      "mailto:contact@aegis-ai.fr?subject=Pilote%20Aegis%20AI",
    );
  });
});
