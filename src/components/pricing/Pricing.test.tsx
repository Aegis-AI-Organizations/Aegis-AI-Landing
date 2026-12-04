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

setupLandingTestEnv();

describe("token model", () => {
  it("prices a test like the platform does: IP 1, API 3, web app 5", () => {
    expect(tokensPerTest({ ip: 10, api: 5, webapp: 1 })).toBe(30);
    expect(tokensPerTest({ ip: 25, api: 20, webapp: 3 })).toBe(100);
  });

  it("recommends a plan from the tokens of one daily test", () => {
    expect(recommend(0)).toBeNull();
    expect(recommend(30)).toBe("starter");
    expect(recommend(31)).toBe("pro");
    expect(recommend(100)).toBe("pro");
    expect(recommend(101)).toBe("entreprise");
  });
});

describe("pricing page", () => {
  it("shows the validated offers and nothing internal", () => {
    const { container } = render(<Pricing />);
    const main = within(container.querySelector("main") as HTMLElement);
    expect(main.getAllByText(/99\s*€/).length).toBeGreaterThan(0);
    expect(main.getAllByText(/249\s*€/).length).toBeGreaterThan(0);
    expect(main.getByText("Gratuit")).toBeInTheDocument();
    expect(main.getByText("Sur devis")).toBeInTheDocument();
    expect(main.getAllByText(/900 tokens/).length).toBeGreaterThan(0);
    expect(main.getAllByText(/3 000 tokens/).length).toBeGreaterThan(0);
    for (const gone of [/699/, /Scale/, /marge/i, /break-even/i])
      expect(main.queryAllByText(gone)).toHaveLength(0);
    expect(
      container.querySelectorAll("main .surface, main .chip"),
    ).toHaveLength(0);
  });

  it("explains the token rule", () => {
    const { container } = render(<Pricing />);
    const rule = container.querySelector(".token-rule") as HTMLElement;
    expect(rule).toHaveTextContent(/IP.*1/);
    expect(rule).toHaveTextContent(/API.*3/);
    expect(rule).toHaveTextContent(/Application web.*5/);
    expect(screen.getAllByText(/reportés/).length).toBeGreaterThan(0);
  });

  it("estimates the plan from the perimeter", () => {
    render(<Pricing />);
    const result = screen.getByRole("status");
    expect(result).toHaveTextContent(/30 tokens par test/);
    expect(result).toHaveTextContent(/900 tokens par mois/);
    expect(result).toHaveTextContent("Starter");
    const api = screen.getByRole("spinbutton", { name: "API" });
    fireEvent.change(api, { target: { value: "30" } });
    expect(screen.getByRole("status")).toHaveTextContent("Entreprise");
    fireEvent.change(api, { target: { value: "-5" } });
    expect(api).toHaveValue(0);
    for (const name of ["Adresses IP", "API", "Applications web"])
      fireEvent.change(screen.getByRole("spinbutton", { name }), {
        target: { value: "0" },
      });
    expect(screen.getByRole("status")).toHaveTextContent(
      /Indiquez votre périmètre/,
    );
  });

  it("adjusts the perimeter with the − and + buttons", () => {
    render(<Pricing />);
    const api = screen.getByRole("spinbutton", { name: "API" });
    fireEvent.click(screen.getByRole("button", { name: "Ajouter : API" }));
    expect(api).toHaveValue(6);
    expect(screen.getByRole("status")).toHaveTextContent(/33 tokens par test/);
    expect(screen.getByRole("status")).toHaveTextContent("Pro");
    expect(screen.getByRole("status")).toHaveTextContent(/249 €/);
    fireEvent.click(screen.getByRole("button", { name: "Retirer : API" }));
    expect(api).toHaveValue(5);
    fireEvent.change(api, { target: { value: "0" } });
    expect(
      screen.getByRole("button", { name: "Retirer : API" }),
    ).toBeDisabled();
  });

  it("puts the free pilot first and last", () => {
    const { container } = render(<Pricing />);
    const hero = within(
      container.querySelector(".pricing-hero") as HTMLElement,
    );
    expect(
      hero.getByRole("link", { name: /Démarrer un pilote/ }),
    ).toHaveAttribute("href", "/fr/candidature/pilot");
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
    expect(main.getByText("Free")).toBeInTheDocument();
    expect(main.getByText("On quote")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(/30 tokens per test/);
    expect(main.queryAllByText(/Sur devis|Gratuit|reportés/)).toHaveLength(0);
  });
});
