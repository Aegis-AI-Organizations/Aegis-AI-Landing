import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "../../i18n/Language";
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
import { contactHref } from "../site/Chrome";

setupLandingTestEnv();

describe("pilot", () => {
  it("closes the page on one pilot call to action", () => {
    const { container } = render(<LandingPage />);
    const pilot = container.querySelector("#pilote") as HTMLElement;
    const offer = within(pilot);
    expect(offer.getByText("Programme pilote · 3 places")).toBeInTheDocument();
    expect(offer.getByText("Vos rapports restent à vous.")).toBeInTheDocument();
    expect(offer.queryByText("Comment se passe le pilote")).toBeNull();
    expect(offer.queryByText("Vous installez Aegis")).toBeNull();
    expect(pilot.querySelector(".steps, .step, .rail")).toBeNull();
    for (const item of [
      "90 jours gratuits",
      "Sans engagement",
      "Sans carte bancaire",
    ])
      expect(offer.getByText(item)).toBeInTheDocument();
    expect(
      offer.getByRole("link", { name: /Démarrer un pilote/ }),
    ).toHaveAttribute("href", "/fr/candidature/pilot");
    expect(offer.getByText(/ou écrivez-nous à/)).toBeInTheDocument();
    expect(
      offer.getByRole("link", { name: "contact@aegis-ai.fr" }),
    ).toHaveAttribute(
      "href",
      "mailto:contact@aegis-ai.fr?subject=Pilote%20Aegis%20AI",
    );
    expect(screen.queryByText("Parler à l'équipe")).toBeNull();
    expect(
      screen.queryByText(
        "Les attaquants n'attendent pas votre prochain audit.",
      ),
    ).toBeNull();
  });

  it("puts the pilot call to action after the FAQ", () => {
    const { container } = render(<LandingPage />);
    const faq = screen.getByRole("button", { name: /Quelles données sortent/ });
    const pilot = container.querySelector("#pilote") as HTMLElement;
    expect(
      faq.compareDocumentPosition(pilot) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it("lets English visitors write to the team about a pilot", () => {
    render(
      <LanguageProvider locale="en">
        <LandingPage />
      </LanguageProvider>,
    );
    expect(screen.getByText(/or write to us at/)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "contact@aegis-ai.fr" }),
    ).toHaveAttribute("href", contactHref("Aegis AI pilot"));
    for (const item of ["90 free days", "No commitment", "No credit card"])
      expect(screen.getByText(item)).toBeInTheDocument();
  });
});
