import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "../../i18n/Language";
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

  it("shows the proof and the fix as one flow, marked as an example", () => {
    render(<TechnologyPage />);
    advance(6000);
    expect(
      screen.getByRole("figure", { name: /Injection SQL · api-users/ }),
    ).toBeInTheDocument();
    expect(screen.getByText("services/users/repo.py")).toBeInTheDocument();
    expect(screen.getAllByText("Exemple illustratif")).toHaveLength(1);
    const win = screen.getByRole("figure", { name: /Constat/ });
    expect(within(win).getByText("CVSS 9.8")).toBeInTheDocument();
    expect(within(win).getByText("La preuve")).toBeInTheDocument();
    expect(within(win).getByText("Le correctif")).toBeInTheDocument();
    expect(
      screen.getByRole("link", {
        name: /Voir comment nous protégeons votre production/,
      }),
    ).toHaveAttribute("href", "/fr#securite");
  });

  it("lists the four building blocks without cards", () => {
    const { container } = render(<TechnologyPage />);
    for (const name of [
      "Agent Rust",
      "Isolation gVisor",
      "Orchestration Temporal",
      "Zero-trust de bout en bout",
    ])
      expect(screen.getAllByText(name).length).toBeGreaterThan(0);
    expect(container.querySelectorAll(".surface, .chip")).toHaveLength(0);
  });

  it("draws the architecture as a map whose nodes match the legend", () => {
    render(<TechnologyPage />);
    const map = within(screen.getByRole("figure", { name: /Architecture/ }));
    for (const label of [
      "Chez vous",
      "Chez Aegis · France",
      "Frontière",
      "Clone isolé",
      "mTLS",
      "Cilium",
    ])
      expect(map.getAllByText(label).length).toBeGreaterThan(0);
    for (const n of ["1", "2", "3", "4"])
      expect(map.getAllByText(n).length).toBeGreaterThan(0);
  });

  it("states the supported scope honestly", () => {
    const { container } = render(<TechnologyPage />);
    const main = within(container.querySelector("main") as HTMLElement);
    const infra = screen.getByText("Infrastructure découverte")
      .parentElement as HTMLElement;
    expect(infra).toHaveTextContent("Kubernetes");
    expect(infra).toHaveTextContent("Docker");
    const dbs = screen.getByText("Bases de données, en lecture seule")
      .parentElement as HTMLElement;
    for (const tool of ["PostgreSQL", "MySQL", "MariaDB"])
      expect(dbs).toHaveTextContent(tool);
    expect(dbs).toHaveTextContent(/jamais le contenu/);
    const planned = screen.getByText("Prévu").parentElement as HTMLElement;
    expect(planned).toHaveTextContent("VM et Linux classiques");
    for (const gone of [
      /Hyperviseurs/,
      /GitLab/,
      /SOC 2/,
      /50 Mo/,
      /Design Partner/i,
    ])
      expect(main.queryByText(gone)).toBeNull();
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
    expect(screen.getByText("Discovered infrastructure")).toBeInTheDocument();
    expect(screen.getByText("Planned")).toBeInTheDocument();
    expect(screen.queryByText(/Infrastructure découverte/)).toBeNull();
    expect(screen.queryByText("Chez vous")).toBeNull();
  });
});
