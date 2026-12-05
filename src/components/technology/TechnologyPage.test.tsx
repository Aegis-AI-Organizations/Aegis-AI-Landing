import { fireEvent, render, screen, within } from "@testing-library/react";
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

import en from "../../i18n/en.json";
import { DEFINITIONS } from "./Term";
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

  it("tells the life of a session in the hero", () => {
    render(<TechnologyPage />);
    const line = screen.getByRole("list", { name: /La vie d'une session/ });
    const items = within(line).getAllByRole("listitem");
    expect(items).toHaveLength(6);
    expect(items[0]).toHaveTextContent("Lecture");
    expect(items[5]).toHaveTextContent("Destruction");
  });

  it("dissects one finding with its four parts", () => {
    const { container } = render(<TechnologyPage />);
    const anatomy = within(container.querySelector(".anatomy") as HTMLElement);
    for (const title of [
      "Ce qui a été exploité",
      "La preuve",
      "Le correctif",
      "La validation",
    ])
      expect(anatomy.getByText(title)).toBeInTheDocument();
    expect(container.querySelector(".anat-code .crit")).toHaveTextContent(
      /CVSS.*9\.8/,
    );
    expect(anatomy.getByText("Exemple illustratif")).toBeInTheDocument();
    expect(
      screen.getByRole("link", {
        name: /Voir comment nous protégeons votre production/,
      }),
    ).toHaveAttribute("href", "/fr#securite");
  });

  it("draws its own visuals, not the home page ones", () => {
    const { container } = render(<TechnologyPage />);
    expect(container.querySelector(".tour-dash, .td, .prism")).toBeNull();
    expect(
      container.querySelectorAll("main .surface, main .chip"),
    ).toHaveLength(0);
  });

  it("stacks the architecture from your side to the clone", () => {
    render(<TechnologyPage />);
    const layers = within(
      screen.getByRole("figure", { name: /Architecture d'Aegis/ }),
    );
    for (const label of [
      "Agent Rust",
      "Frontière",
      "Orchestration Temporal",
      "Isolation gVisor",
      "Clone isolé",
    ])
      expect(layers.getByText(label)).toBeInTheDocument();
    expect(document.querySelector(".layers-edge")).toHaveTextContent(
      /mTLS.*Cilium/,
    );
  });

  it("states the supported scope honestly", () => {
    const { container } = render(<TechnologyPage />);
    const main = within(container.querySelector("main") as HTMLElement);
    const today = main.getByText("Aujourd'hui").parentElement as HTMLElement;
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
    for (const gone of [
      /Hyperviseurs/,
      /GitLab/,
      /SOC 2/,
      /50 Mo/,
      /Design Partner/i,
    ])
      expect(main.queryByText(gone)).toBeNull();
  });

  it("shows how to install the agent, one tab per method", () => {
    render(<TechnologyPage />);
    const tabs = within(
      screen.getByRole("tablist", { name: "Méthode d'installation" }),
    ).getAllByRole("tab");
    expect(tabs.map((tab) => tab.textContent)).toEqual([
      "Kubernetes",
      "Docker",
      "Linux",
    ]);
    const panel = screen.getByRole("tabpanel");
    expect(panel).toHaveTextContent(/helm install aegis-agent/);
    fireEvent.click(tabs[1]);
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent(/--cap-drop=ALL/);
    fireEvent.keyDown(tabs[1], { key: "ArrowRight" });
    const linux = screen.getByRole("tabpanel");
    expect(linux).toHaveTextContent(
      'curl -fsSL "https://api.aegis-ai.fr/install.sh?token=<VOTRE_JETON>" | sudo bash',
    );
    expect(linux).toHaveTextContent(/jeton de déploiement \(ag_…\)/);
  });

  it("shows what the agent masks before sending", () => {
    render(<TechnologyPage />);
    const mask = within(
      screen.getByRole("figure", { name: /Avant et après le masquage/ }),
    );
    expect(mask.getByText("[REDACTED]")).toBeInTheDocument();
    expect(mask.getByText("S3cr3t")).toHaveClass("mask-secret");
    expect(mask.getByText("aegis-mock-secret")).toHaveClass("mask-out");
    expect(mask.getByText("inchangé")).toBeInTheDocument();
  });

  it("lists why the agent cannot break anything", () => {
    const { container } = render(<TechnologyPage />);
    const facts = container.querySelectorAll(".harmless li");
    expect(facts).toHaveLength(4);
    expect(facts[2]).toHaveTextContent("cap-drop=ALL");
  });

  it("explains the three AI agents and their only target", () => {
    const { container } = render(<TechnologyPage />);
    const crew = container.querySelectorAll(".crew li");
    expect(crew).toHaveLength(3);
    expect(crew[0]).toHaveTextContent("L'orchestrateur");
    expect(screen.getByText(/Jamais votre production\./)).toBeInTheDocument();
  });

  it("defines technical terms on demand", () => {
    render(<TechnologyPage />);
    const term = screen.getAllByRole("button", { name: "mTLS" })[0];
    const tip = document.getElementById(
      term.getAttribute("aria-describedby") as string,
    ) as HTMLElement;
    expect(tip).toHaveTextContent(/prouvent leur identité par certificat/);
    expect(term).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(term);
    expect(term).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(term, { key: "Escape" });
    expect(term).toHaveAttribute("aria-expanded", "false");
    for (const id of [
      "gvisor",
      "temporal",
      "cilium",
      "helm",
      "daemonset",
      "systemd",
      "cvss",
      "sqli",
    ])
      expect(Object.keys(DEFINITIONS)).toContain(id);
    expect(
      document.querySelectorAll(".term-word").length,
    ).toBeGreaterThanOrEqual(15);
  });

  it("translates every term definition", () => {
    const missing = Object.values(DEFINITIONS).filter(
      (fr) => !Object.hasOwn(en, fr),
    );
    expect(missing).toEqual([]);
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
    expect(screen.getByText("Today")).toBeInTheDocument();
    expect(screen.getByText("Planned")).toBeInTheDocument();
    expect(screen.queryByText(/Aujourd\x27hui/)).toBeNull();
    expect(screen.queryByText("Chez vous")).toBeNull();
  });
});
