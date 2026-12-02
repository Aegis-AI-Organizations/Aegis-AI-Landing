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

import PlatformPage from "./PlatformPage";

setupLandingTestEnv();

describe("platform page", () => {
  it("opens with one h1 and states what the reader gets", () => {
    render(<PlatformPage />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Ce que vous recevez\.\s*Comment c'est construit\./,
    );
    expect(
      screen.getAllByRole("link", { name: "Plateforme" })[0],
    ).toHaveAttribute("aria-current", "page");
  });

  it("shows the proof and the fix as one flow, marked as an example", () => {
    render(<PlatformPage />);
    advance(6000);
    expect(screen.getByText("Injection SQL · api-users")).toBeInTheDocument();
    expect(screen.getByText("services/users/repo.py")).toBeInTheDocument();
    expect(screen.getAllByText("Exemple illustratif")).toHaveLength(2);
    expect(
      screen.getByRole("link", {
        name: /Voir comment nous protégeons votre production/,
      }),
    ).toHaveAttribute("href", "/fr#securite");
  });

  it("lists the four building blocks without cards", () => {
    const { container } = render(<PlatformPage />);
    for (const name of [
      "Agent Rust",
      "Isolation gVisor",
      "Orchestration Temporal",
      "Zero-trust de bout en bout",
    ])
      expect(screen.getByText(name)).toBeInTheDocument();
    expect(container.querySelectorAll(".surface, .chip")).toHaveLength(0);
  });

  it("states the supported scope honestly", () => {
    const { container } = render(<PlatformPage />);
    const main = within(container.querySelector("main") as HTMLElement);
    const today = screen.getByText("Pris en charge aujourd'hui")
      .parentElement as HTMLElement;
    for (const tool of [
      "Kubernetes",
      "Docker",
      "PostgreSQL",
      "MySQL",
      "MariaDB",
    ])
      expect(today).toHaveTextContent(tool);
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
    const { container } = render(<PlatformPage />);
    const pilot = container.querySelector("#pilote") as HTMLElement;
    expect(
      within(pilot).getByRole("link", { name: /Démarrer un pilote/ }),
    ).toHaveAttribute("href", "/fr/candidature/pilot");
  });

  it("has an English version", () => {
    render(
      <LanguageProvider locale="en">
        <PlatformPage />
      </LanguageProvider>,
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /What you get\.\s*How it's built\./,
    );
    expect(screen.getByText("Supported today")).toBeInTheDocument();
    expect(screen.getByText("Planned")).toBeInTheDocument();
    expect(screen.queryByText(/Pris en charge/)).toBeNull();
  });
});
