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
    expect(main.getAllByText(/pilote gratuit/).length).toBeGreaterThan(0);
    expect(main.getByText("Sur devis")).toBeInTheDocument();
    expect(main.getAllByText(/900 tokens/).length).toBeGreaterThan(0);
    expect(main.getAllByText(/3 000 tokens/).length).toBeGreaterThan(0);
    for (const gone of [/699/, /Scale/, /marge/i, /break-even/i])
      expect(main.queryAllByText(gone)).toHaveLength(0);
    expect(
      container.querySelectorAll("main .surface, main .chip"),
    ).toHaveLength(0);
  });

  it("explains the token rule right under the offers", () => {
    const { container } = render(<Pricing />);
    const rule = container.querySelector(".token-rule") as HTMLElement;
    expect(rule).toHaveTextContent(/IP.*1/);
    expect(rule).toHaveTextContent(/API.*3/);
    expect(rule).toHaveTextContent(/Application web.*5/);
    expect(rule).toHaveTextContent(/reportés/);
    const offers = container.querySelector("#offres") as HTMLElement;
    expect(offers.contains(rule)).toBe(true);
  });

  it("lights up the plan that fits the perimeter", () => {
    const { container } = render(<Pricing />);
    const fit = () =>
      container.querySelector(".plan.fit .label")?.textContent ?? "";
    expect(screen.getByRole("status")).toHaveTextContent(/30 tokens par test/);
    expect(fit()).toBe("Starter");
    const api = screen.getByRole("spinbutton", { name: "API" });
    fireEvent.click(screen.getByRole("button", { name: "Ajouter : API" }));
    expect(api).toHaveValue(6);
    expect(screen.getByRole("status")).toHaveTextContent(/33 tokens par test/);
    expect(fit()).toBe("Pro");
    fireEvent.change(api, { target: { value: "30" } });
    expect(fit()).toBe("Entreprise");
    fireEvent.change(api, { target: { value: "-5" } });
    expect(api).toHaveValue(0);
    fireEvent.click(screen.getByRole("button", { name: "Retirer : API" }));
    expect(api).toHaveValue(0);
    for (const name of ["Adresses IP", "Applications web"])
      fireEvent.change(screen.getByRole("spinbutton", { name }), {
        target: { value: "0" },
      });
    expect(screen.getByRole("status")).toHaveTextContent(
      /Indiquez votre périmètre/,
    );
    expect(container.querySelector(".plan.fit")).toBeNull();
  });

  it("shows the pilot first, then three paid plans with the same kind of action", () => {
    const { container } = render(<Pricing />);
    const banner = within(
      container.querySelector(".pilot-banner") as HTMLElement,
    );
    expect(banner.getByText(/pilote gratuit de 90 jours/)).toBeInTheDocument();
    expect(
      banner.getByRole("link", { name: /Démarrer un pilote/ }),
    ).toHaveAttribute("href", "/fr/candidature/pilot");
    const cols = container.querySelectorAll(".plan-grid .plan");
    expect([...cols].map((c) => c.getAttribute("data-plan"))).toEqual([
      "starter",
      "pro",
      "entreprise",
    ]);
    const plan = (id: string) =>
      within(
        container.querySelector(`.plan[data-plan="${id}"]`) as HTMLElement,
      );
    expect(
      plan("starter").getByRole("link", { name: /Commencer par le pilote/ }),
    ).toHaveAttribute("href", "/fr/candidature/pilot");
    expect(
      plan("entreprise").getByRole("link", { name: /Nous contacter/ }),
    ).toHaveAttribute("href", expect.stringContaining("mailto:"));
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
    expect(main.getAllByText(/free 90-day pilot/i).length).toBeGreaterThan(0);
    expect(main.getByText("On quote")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(/30 tokens per test/);
    expect(main.queryAllByText(/Sur devis|gratuit|reportés/)).toHaveLength(0);
  });
});
