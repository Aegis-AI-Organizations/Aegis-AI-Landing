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

import Pricing from "./Pricing";

setupLandingTestEnv();

describe("pricing page", () => {
  it("shows the four offers with only the pilot highlighted", () => {
    const { container } = render(<Pricing />);
    const cols = container.querySelectorAll(".plans .plan");
    expect([...cols].map((c) => c.getAttribute("data-plan"))).toEqual([
      "pilote",
      "starter",
      "pro",
      "entreprise",
    ]);
    expect(container.querySelectorAll(".plan.lead-plan")).toHaveLength(1);
    const plan = (id: string) =>
      within(
        container.querySelector(`.plan[data-plan="${id}"]`) as HTMLElement,
      );
    expect(plan("pilote").getByText("0 €")).toBeInTheDocument();
    expect(plan("starter").getByText("99 €")).toBeInTheDocument();
    expect(
      plan("starter").getByText("900 tokens par mois"),
    ).toBeInTheDocument();
    expect(plan("pro").getByText("249 €")).toBeInTheDocument();
    expect(plan("pro").getByText("3 000 tokens par mois")).toBeInTheDocument();
    expect(plan("entreprise").getByText("Sur devis")).toBeInTheDocument();
    expect(
      plan("pilote").getByRole("link", { name: /Démarrer un pilote/ }),
    ).toHaveAttribute("href", "/fr/candidature/pilot");
    expect(
      plan("entreprise").getByRole("link", { name: /Nous contacter/ }),
    ).toHaveAttribute("href", expect.stringContaining("mailto:"));
    expect(
      plan("starter").getByText("Ouverture prochaine"),
    ).toBeInTheDocument();
  });

  it("never shows internal figures or old offers", () => {
    const { container } = render(<Pricing />);
    const main = within(container.querySelector("main") as HTMLElement);
    for (const gone of [/699/, /Scale/, /marge/i, /break-even/i])
      expect(main.queryAllByText(gone)).toHaveLength(0);
    expect(
      container.querySelectorAll("main .surface, main .chip"),
    ).toHaveLength(0);
  });

  it("reassures with the guarantees and explains tokens in the FAQ", () => {
    const { container } = render(<Pricing />);
    const trust = container.querySelector(".plan-trust") as HTMLElement;
    expect(trust).toHaveTextContent(/Tokens non utilisés reportés/);
    expect(trust).toHaveTextContent(/Hébergé en France/);
    expect(
      screen.getByText(/3 pour une API et 5 pour une application web/),
    ).toBeInTheDocument();
  });

  it("compares the features plan by plan", () => {
    render(<Pricing />);
    const table = screen.getByRole("table", { name: /Comparer les offres/ });
    const t = within(table);
    expect(t.getAllByRole("columnheader").map((h) => h.textContent)).toEqual([
      "",
      "Pilote",
      "Starter",
      "Pro",
      "Entreprise",
    ]);
    const row = (name: string) =>
      within(t.getByRole("rowheader", { name }).closest("tr") as HTMLElement);
    expect(
      row("Tokens par mois")
        .getAllByRole("cell")
        .map((c) => c.textContent),
    ).toEqual(["Définis avec vous", "900", "3 000", "Sur mesure"]);
    expect(
      row("Agent Rust en lecture seule").getAllByLabelText("Inclus"),
    ).toHaveLength(4);
    expect(row("Revente MSP / MSSP").getAllByLabelText("Inclus")).toHaveLength(
      1,
    );
    expect(
      row("Revente MSP / MSSP").getAllByLabelText("Non inclus"),
    ).toHaveLength(3);
  });

  it("points hesitant visitors to the pilot", () => {
    const { container } = render(<Pricing />);
    const unsure = within(
      container.querySelector(".plan-unsure") as HTMLElement,
    );
    expect(unsure.getByText(/Pas sûr de votre offre/)).toBeInTheDocument();
    // La question et les garanties partagent une seule barre sous les offres.
    expect(container.querySelector(".plan-foot .plan-trust")).not.toBeNull();
    expect(
      unsure.getByRole("link", { name: /Démarrer un pilote/ }),
    ).toHaveAttribute("href", "/fr/candidature/pilot");
    expect(container.querySelector(".estimate-sentence")).toBeNull();
  });

  it("ends on the shared pilot block", () => {
    const { container } = render(<Pricing />);
    const pilot = within(container.querySelector("#pilote") as HTMLElement);
    expect(
      pilot.getByRole("link", { name: /Démarrer un pilote/ }),
    ).toHaveAttribute("href", "/fr/candidature/pilot");
  });

  it("keeps the pricing route when switching language", () => {
    render(<Pricing />);
    expect(screen.getByRole("link", { name: "English" })).toHaveAttribute(
      "href",
      "/en/pricing",
    );
    expect(screen.getAllByRole("link", { name: "Tarifs" })[0]).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("has an English version", () => {
    const { container } = render(
      <LanguageProvider locale="en">
        <Pricing />
      </LanguageProvider>,
    );
    const main = within(container.querySelector("main") as HTMLElement);
    expect(main.getAllByText("On quote").length).toBeGreaterThan(0);
    expect(main.getByText(/Not sure which plan/)).toBeInTheDocument();
    expect(main.queryAllByText(/Sur devis|reportés|Ouverture/)).toHaveLength(0);
  });
});
