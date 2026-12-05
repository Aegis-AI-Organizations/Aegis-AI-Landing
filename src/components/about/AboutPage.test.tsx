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
import { PROJECT_START, monthsSince } from "./aboutContent";

setupLandingTestEnv();

describe("about page", () => {
  it("presents the project, the team and what we look for", () => {
    const { container } = render(<AboutPage months={10} />);
    const main = within(container.querySelector("main") as HTMLElement);
    expect(
      main.getByRole("heading", {
        level: 1,
        name: /Rendre l.attaque continue/,
      }),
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
      main.getAllByRole("link", { name: /Démarrer un pilote/ })[0],
    ).toHaveAttribute("href", "/fr/candidature/pilot");
    expect(main.getByRole("link", { name: /Partenariat/ })).toHaveAttribute(
      "href",
      expect.stringContaining("mailto:contact@aegis-ai.fr"),
    );
    expect(main.getByRole("link", { name: /Tests UX/ })).toHaveAttribute(
      "href",
      "/fr/candidature/ux",
    );
    expect(main.getByRole("link", { name: /Bêta/ })).toHaveAttribute(
      "href",
      "/fr/candidature/beta",
    );
  });

  it("is linked from the navigation and footer, and translated", () => {
    render(
      <LanguageProvider locale="en">
        <AboutPage months={10} />
      </LanguageProvider>,
    );
    expect(
      screen.getByRole("heading", { level: 1, name: /Continuous attacks/ }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/company/aegis-ai-cyber",
    );
    expect(screen.getByRole("link", { name: "Discord" })).toHaveAttribute(
      "href",
      "https://discord.gg/dFqWTb5PZd",
    );
    const links = screen.getAllByRole("link", { name: "About" });
    expect(links).toHaveLength(2);
    for (const link of links)
      expect(link).toHaveAttribute("href", "/en/a-propos");
  });

  it("counts the months of development from the first commit", () => {
    const at = (iso: string) => monthsSince(PROJECT_START, new Date(iso));
    expect(at("2026-02-20")).toBe(1);
    expect(at("2026-12-05")).toBe(10);
    expect(at("2027-02-17")).toBe(12);
    const { container } = render(<AboutPage months={11} />);
    expect(container.querySelector(".figures li b")).toHaveTextContent(
      /^11\s*mois$/,
    );
  });
});
