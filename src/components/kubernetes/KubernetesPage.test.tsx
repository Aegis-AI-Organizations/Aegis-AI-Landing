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

import KubernetesPage from "./KubernetesPage";

setupLandingTestEnv();

describe("kubernetes page", () => {
  it("opens with the Kubernetes-specific promise and a tracked signup CTA", () => {
    const { container } = render(<KubernetesPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Votre cluster Kubernetes a des failles que personne ne corrige.",
    );
    const cta = within(
      container.querySelector(".tech-hero") as HTMLElement,
    ).getByRole("link", { name: /Scanner mon cluster gratuitement/ });
    expect(cta).toHaveAttribute("href", "/fr/candidature/pilot");
  });

  it("lists the four concrete problems", () => {
    render(<KubernetesPage />);
    for (const title of [
      "Configurations à risque",
      "Services exposés",
      "CVE non corrigées",
      "Visibilité fragmentée",
    ])
      expect(screen.getByText(title)).toBeInTheDocument();
  });

  it("explains the trust boundary on the cluster", () => {
    const { container } = render(<KubernetesPage />);
    expect(
      screen.getByRole("heading", {
        name: /Ce qu.Aegis lit sur votre cluster/,
      }),
    ).toBeInTheDocument();
    const transparency = within(
      container.querySelector("#securite") as HTMLElement,
    );
    expect(
      transparency.getByText(/Le contenu de vos Secrets Kubernetes/),
    ).toBeInTheDocument();
  });

  it("shows the anonymized cluster read example and the real security checks", () => {
    render(<KubernetesPage />);
    expect(screen.getByText(/checkout-api:2.4.1/)).toBeInTheDocument();
    for (const title of [
      "Audit RBAC & exposition",
      "CVE connues",
      "Injections & XSS",
    ])
      expect(screen.getByText(title)).toBeInTheDocument();
  });

  it("highlights the concrete benefits for a Kubernetes user", () => {
    render(<KubernetesPage />);
    for (const title of [
      "Zéro risque sur la prod",
      "La preuve, pas une alerte",
      "Vue unique sur le cluster",
    ])
      expect(screen.getByText(title)).toBeInTheDocument();
  });

  it("has no link to this page in the main nav menu", () => {
    render(<KubernetesPage />);
    expect(
      screen.queryByRole("link", { name: "Kubernetes" }),
    ).not.toBeInTheDocument();
  });

  it("answers Kubernetes-specific objections in its own FAQ", () => {
    render(<KubernetesPage />);
    expect(
      screen.getByRole("button", { name: /Quels droits RBAC/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", {
        name: /Le contenu de mes Secrets sort-il du cluster/,
      }),
    ).toBeInTheDocument();
  });

  it("closes the page with a signup CTA instead of the pilot application form", () => {
    const { container } = render(<KubernetesPage />);
    const signup = within(
      container.querySelector("#inscription") as HTMLElement,
    );
    expect(
      signup.getByText(/scanner votre premier cluster/),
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
        <KubernetesPage />
      </LanguageProvider>,
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Your Kubernetes cluster has flaws nobody is fixing.",
    );
  });
});
