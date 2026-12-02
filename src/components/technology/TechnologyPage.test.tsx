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

import TechnologyPage from "./TechnologyPage";

setupLandingTestEnv();

describe("technology page", () => {
  it("opens with one h1 and states what the reader gets", () => {
    render(<TechnologyPage />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Ce que vous recevez\.\s*Comment c'est construit\./,
    );
    expect(
      screen.getAllByRole("link", { name: "Technologie" })[0],
    ).toHaveAttribute("aria-current", "page");
  });

  it("shows the real console in the hero, then what each finding contains", () => {
    const { container } = render(<TechnologyPage />);
    const hero = container.querySelector(".tech-hero") as HTMLElement;
    expect(hero.querySelector(".tour-dash")).not.toBeNull();
    const steps = within(container.querySelector(".tech-steps") as HTMLElement);
    for (const title of ["La preuve", "Le correctif", "La validation"])
      expect(steps.getByText(title)).toBeInTheDocument();
    expect(
      screen.getByRole("link", {
        name: /Voir comment nous protégeons votre production/,
      }),
    ).toHaveAttribute("href", "/fr#securite");
  });

  it("explains the architecture with the home diagram and numbered blocks", () => {
    const { container } = render(<TechnologyPage />);
    const map = within(
      screen.getByRole("img", { name: /Architecture d'Aegis/ }),
    );
    for (const label of [/Agent Rust/, /gVisor/, /Temporal/, /mTLS/])
      expect(map.getAllByText(label).length).toBeGreaterThan(0);
    const blocks = within(container.querySelector(".tech-arch") as HTMLElement);
    for (const name of [
      "Agent Rust",
      "Isolation gVisor",
      "Orchestration Temporal",
      "Zero-trust de bout en bout",
    ])
      expect(blocks.getByText(name)).toBeInTheDocument();
    expect(
      container.querySelectorAll("main .surface, main .chip"),
    ).toHaveLength(0);
  });

  it("states the supported scope honestly", () => {
    const { container } = render(<TechnologyPage />);
    const main = within(container.querySelector("main") as HTMLElement);
    const today = main.getByText("Pris en charge aujourd'hui")
      .parentElement as HTMLElement;
    for (const tool of [
      "Kubernetes",
      "Docker",
      "PostgreSQL",
      "MySQL",
      "MariaDB",
    ])
      expect(today).toHaveTextContent(tool);
    expect(today).toHaveTextContent(/jamais le contenu/);
    const planned = main.getByText("Prévu").parentElement as HTMLElement;
    expect(planned).toHaveTextContent("VM et Linux classiques");
    // La console de démo (données fictives) est la seule exception admise.
    for (const gone of [
      /Hyperviseurs/,
      /GitLab/,
      /SOC 2/,
      /50 Mo/,
      /Design Partner/i,
    ])
      for (const el of main.queryAllByText(gone))
        expect(el.closest(".tour-dash")).not.toBeNull();
  });

  it("ends on the pilot offer", () => {
    const { container } = render(<TechnologyPage />);
    const pilot = container.querySelector("#pilote") as HTMLElement;
    expect(
      within(pilot).getByRole("link", { name: /Démarrer un pilote/ }),
    ).toHaveAttribute("href", "/fr/candidature/pilot");
  });

  it("has an English version", () => {
    render(
      <LanguageProvider locale="en">
        <TechnologyPage />
      </LanguageProvider>,
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /What you get\.\s*How it's built\./,
    );
    expect(screen.getAllByText("Supported today").length).toBeGreaterThan(0);
    expect(screen.getByText("Planned")).toBeInTheDocument();
    expect(screen.queryByText(/Pris en charge/)).toBeNull();
    expect(screen.queryByText("Chez vous")).toBeNull();
  });
});
