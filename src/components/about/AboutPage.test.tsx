import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "../../i18n/Language";
import { setupLandingTestEnv } from "../home/test-utils";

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

import { AboutPage } from "./AboutPage";

setupLandingTestEnv();

describe("about page", () => {
  it("presents the project, the team and what we look for", () => {
    const { container } = render(<AboutPage />);
    const main = within(container.querySelector("main") as HTMLElement);
    expect(
      main.getByRole("heading", { level: 1, name: /Des étudiants/ }),
    ).toBeInTheDocument();
    expect(
      main.getByText(/projet étudiant d'Epitech Lyon/),
    ).toBeInTheDocument();
    for (const name of [
      "Enzo Gaggiotti",
      "Antoine Béal",
      "Axel Deliaud",
      "Charly Palliere",
      "Noé Merle",
    ])
      expect(
        main.getByRole("link", { name: `LinkedIn — ${name}` }),
      ).toHaveAttribute("href", expect.stringContaining("linkedin.com/in/"));
    expect(container.querySelectorAll(".legal-todo")).toHaveLength(0);
    expect(
      main.getByRole("link", { name: /Candidater au pilote/ }),
    ).toHaveAttribute("href", "/fr/candidature/pilot");
    expect(main.getByRole("link", { name: /Nous écrire/ })).toHaveAttribute(
      "href",
      expect.stringContaining("mailto:contact@aegis-ai.fr"),
    );
  });

  it("is linked from the navigation and footer, and translated", () => {
    render(
      <LanguageProvider locale="en">
        <AboutPage />
      </LanguageProvider>,
    );
    expect(
      screen.getByRole("heading", { level: 1, name: /Students/ }),
    ).toBeInTheDocument();
    const links = screen.getAllByRole("link", { name: "About" });
    expect(links).toHaveLength(2);
    for (const link of links)
      expect(link).toHaveAttribute("href", "/en/a-propos");
  });
});
