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

import Pricing from "./Pricing";
import { recommend, tokensPerTest } from "./pricingContent";
import { meterPosition } from "./sections/Simulator";

setupLandingTestEnv();

describe("pricing page", () => {
  it("shows the four offers with only the pilot highlighted", () => {
    const { container } = render(<Pricing />);
    const cols = container.querySelectorAll(".plans .plan");
    expect([...cols].map((c) => c.getAttribute("data-plan"))).toEqual([
      "pilote",
      "starter",
      "pro",
      "business",
    ]);
    expect(container.querySelectorAll(".plan.lead-plan")).toHaveLength(1);
    const plan = (id: string) =>
      within(
        container.querySelector(`.plan[data-plan="${id}"]`) as HTMLElement,
      );
    expect(plan("pilote").getByText("Gratuit")).toBeInTheDocument();
    expect(plan("starter").getByText("99 €")).toBeInTheDocument();
    expect(
      plan("starter").getByText("900 tokens par mois"),
    ).toBeInTheDocument();
    expect(plan("pro").getByText("249 €")).toBeInTheDocument();
    expect(plan("pro").getByText("3 000 tokens par mois")).toBeInTheDocument();
    expect(plan("business")).toBeTruthy();
    expect(
      container.querySelector('.plan[data-plan="business"] .plan-price'),
    ).toHaveTextContent(/^699 €$/);
    expect(plan("starter").getByText("3 utilisateurs")).toBeInTheDocument();
    expect(plan("pro").getByText("10 utilisateurs")).toBeInTheDocument();
    expect(
      plan("pilote").getByRole("link", { name: /Démarrer un pilote/ }),
    ).toHaveAttribute("href", "/fr/candidature/pilot");
    expect(
      plan("business").getByRole("link", { name: /Nous contacter/ }),
    ).toHaveAttribute("href", expect.stringContaining("mailto:"));
    for (const id of ["starter", "pro"])
      expect(
        plan(id).getByRole("link", { name: /Être prévenu à l.ouverture/ }),
      ).toHaveAttribute(
        "href",
        expect.stringContaining("mailto:contact@aegis-ai.fr"),
      );
  });

  it("never shows internal figures or old offers", () => {
    const { container } = render(<Pricing />);
    const main = within(container.querySelector("main") as HTMLElement);
    for (const gone of [/Scale/, /Sur devis/, /marge/i, /break-even/i])
      expect(main.queryAllByText(gone)).toHaveLength(0);
    expect(
      container.querySelectorAll("main .surface, main .chip"),
    ).toHaveLength(0);
  });

  it("reassures with the guarantees and explains tokens in the FAQ", () => {
    const { container } = render(<Pricing />);
    const trust = container.querySelector(".plan-trust") as HTMLElement;
    expect(trust).toHaveTextContent(/Un mois calme ne vous coûte rien/);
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
      "Business",
    ]);
    const row = (name: string) =>
      within(t.getByRole("rowheader", { name }).closest("tr") as HTMLElement);
    expect(
      row("Tokens par mois")
        .getAllByRole("cell")
        .map((c) => c.textContent),
    ).toEqual(["Sur mesure", "900", "3 000", "Dès 9 000"]);
    expect(row("Produit complet").getAllByLabelText("Inclus")).toHaveLength(4);
    expect(row("Revente MSP / MSSP").getAllByLabelText("Inclus")).toHaveLength(
      1,
    );
    expect(
      row("Revente MSP / MSSP").getAllByLabelText("Non inclus"),
    ).toHaveLength(3);
  });

  it("recommends a plan from the perimeter", () => {
    const { container } = render(<Pricing />);
    const status = () => screen.getByRole("status");
    expect(status()).toHaveTextContent("Starter");
    expect(status()).toHaveTextContent(/99 € \/ mois/);
    expect(status()).toHaveTextContent(/900 tokens par mois/);
    expect(
      container.querySelector(".sim-total") as HTMLElement,
    ).toHaveTextContent(/Un test\s*30 tokens/);
    const api = screen.getByRole("spinbutton", { name: "API" });
    fireEvent.click(screen.getByRole("button", { name: "Ajouter : API" }));
    expect(api).toHaveValue(6);
    expect(status()).toHaveTextContent("Pro");
    fireEvent.change(api, { target: { value: "30" } });
    expect(status()).toHaveTextContent("Business");
    expect(status()).toHaveTextContent(/dès 699 €/);
    expect(
      within(status()).getByRole("link", { name: /Nous contacter/ }),
    ).toHaveAttribute("href", expect.stringContaining("mailto:"));
    fireEvent.change(api, { target: { value: "-5" } });
    expect(api).toHaveValue(0);
    expect(
      screen.getByRole("button", { name: "Retirer : API" }),
    ).toBeDisabled();
    for (const name of ["Adresses IP", "Applications web"])
      fireEvent.change(screen.getByRole("spinbutton", { name }), {
        target: { value: "0" },
      });
    expect(status()).toHaveTextContent(/Indiquez votre périmètre/);
  });

  it("fills the plan meter according to the tokens of one test", () => {
    const { container } = render(<Pricing />);
    const fill = () =>
      (container.querySelector(".sim-fill") as HTMLElement).style.width;
    const lit = () => container.querySelector(".sim-scale .on")?.textContent;
    expect(fill()).toBe("33.33333333333333%");
    expect(lit()).toMatch(/Starter/);
    fireEvent.change(screen.getByRole("spinbutton", { name: "API" }), {
      target: { value: "30" },
    });
    // 10 + 30×3 + 5 = 105 tokens : juste au-delà du seuil Business.
    expect(parseFloat(fill())).toBeCloseTo(68.33, 1);
    expect(lit()).toMatch(/Business/);
    expect([0, 30, 100, 200, 999].map(meterPosition)).toEqual([
      0,
      1 / 3,
      2 / 3,
      1,
      1,
    ]);
  });

  it("says the recommended plan opens later and points to the pilot today", () => {
    render(<Pricing />);
    const status = screen.getByRole("status");
    expect(status).toHaveTextContent(/à l'ouverture des souscriptions/);
    expect(
      within(status).getByRole("link", { name: /Aujourd.hui.*pilote gratuit/ }),
    ).toHaveAttribute("href", "/fr/candidature/pilot");
    expect(screen.queryByText(/design partner/i)).toBeNull();
    expect(screen.getByText("Programme pilote")).toBeInTheDocument();
  });

  it("says who is behind Aegis in the FAQ", () => {
    render(<Pricing />);
    expect(
      screen.getByRole("button", { name: /Qui est derrière Aegis/ }),
    ).toBeInTheDocument();
  });

  it("follows the platform token rule", () => {
    expect(tokensPerTest({ ip: 10, api: 5, webapp: 1 })).toBe(30);
    expect([0, 30, 31, 100, 101].map(recommend)).toEqual([
      null,
      "starter",
      "pro",
      "pro",
      "business",
    ]);
  });

  it("reassures right under the offers", () => {
    const { container } = render(<Pricing />);
    const items = container.querySelectorAll(".offers .plan-trust li");
    expect([...items].map((li) => li.querySelector("b")?.textContent)).toEqual([
      "Sans engagement",
      "Tokens reportés",
      "Lecture seule",
      "Hébergé en France",
    ]);
    expect(container.querySelector(".plan-unsure")).toBeNull();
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
    expect(main.getAllByText("Business").length).toBeGreaterThan(0);
    expect(main.getByText("Tokens roll over")).toBeInTheDocument();
    expect(
      main.queryAllByText(/Sur devis|reportés|Être prévenu|utilisateurs/),
    ).toHaveLength(0);
  });
});
