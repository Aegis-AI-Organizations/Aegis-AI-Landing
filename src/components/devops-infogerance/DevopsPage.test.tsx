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

import DevopsPage from "./DevopsPage";

setupLandingTestEnv();

describe("devops-infogerance page", () => {
  it("opens with the multi-client promise and a tracked signup CTA", () => {
    const { container } = render(<DevopsPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Prouvez la sécurité de chaque cluster client, sans auditer tout votre parc à la main.",
    );
    const cta = within(
      container.querySelector(".tech-hero") as HTMLElement,
    ).getByRole("link", { name: /Déployer un pilote sur mon parc/ });
    expect(cta).toHaveAttribute("href", "/fr/candidature/pilot");
  });

  it("lists the four problems reframed for a multi-client provider", () => {
    render(<DevopsPage />);
    expect(
      screen.getByText(
        /impossible d’auditer dix ou cinquante clusters à la main/,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/engage votre réputation d’infogérant/),
    ).toBeInTheDocument();
  });

  it("explains the trust boundary at the scale of a fleet of clients", () => {
    render(<DevopsPage />);
    expect(
      screen.getByRole("heading", {
        name: /Un agent par client/,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/consolidés dans un seul tableau de bord/),
    ).toBeInTheDocument();
  });

  it("shows the per-client anonymized isolation example and the real guarantees", () => {
    render(<DevopsPage />);
    expect(screen.getByText(/aegis-war-room-c8a1/)).toBeInTheDocument();
    for (const title of [
      "Agent et token dédiés",
      "Scan isolé, par client",
      "Un seul endroit pour tout voir",
    ])
      expect(screen.getByText(title)).toBeInTheDocument();
  });

  it("highlights the concrete benefits for an infogérant", () => {
    render(<DevopsPage />);
    for (const title of [
      "Un tableau, pas 50 audits manuels",
      "Réputation protégée, infra intacte",
      "De quoi prouver enfin votre sérieux",
    ])
      expect(screen.getByText(title)).toBeInTheDocument();
  });

  it("answers multi-client objections in its own FAQ", () => {
    render(<DevopsPage />);
    expect(
      screen.getByRole("button", { name: /Mes clients partagent-ils/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", {
        name: /Un test peut-il perturber l'infrastructure d'un client/,
      }),
    ).toBeInTheDocument();
  });

  it("closes the page with a signup CTA instead of the pilot application form", () => {
    const { container } = render(<DevopsPage />);
    const signup = within(
      container.querySelector("#inscription") as HTMLElement,
    );
    expect(
      signup.getByText(/scanner votre premier client/),
    ).toBeInTheDocument();
    expect(signup.getByText("100 tokens offerts")).toBeInTheDocument();
    expect(
      signup.queryByText("Programme pilote · 3 places"),
    ).not.toBeInTheDocument();
    expect(
      signup.getByRole("link", { name: /Créer mon compte gratuit/ }),
    ).toHaveAttribute("href", "/fr/candidature/pilot");
  });

  it("renders the English version", () => {
    render(
      <LanguageProvider locale="en">
        <DevopsPage />
      </LanguageProvider>,
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Prove the security of every client cluster, without auditing your whole fleet by hand.",
    );
  });
});
