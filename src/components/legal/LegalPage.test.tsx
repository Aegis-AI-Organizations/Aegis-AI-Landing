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

import { LegalPage } from "./LegalPage";
import { LEGAL_INFO } from "./legalContent";

setupLandingTestEnv();

describe("legal pages", () => {
  it("lists publisher, director and host, flagging missing facts", () => {
    const { container } = render(<LegalPage kind="notice" />);
    const main = within(container.querySelector("main") as HTMLElement);
    expect(
      main.getByRole("heading", { level: 1, name: /Mentions légales/ }),
    ).toBeInTheDocument();
    for (const title of [
      "Éditeur",
      "Directeur de la publication",
      "Hébergement",
    ])
      expect(main.getByRole("heading", { name: title })).toBeInTheDocument();
    const missing = Object.values(LEGAL_INFO).filter((v) => v === null).length;
    if (missing)
      expect(container.querySelectorAll(".legal-todo").length).toBeGreaterThan(
        0,
      );
    expect(main.getAllByText(/contact@aegis-ai\.fr/).length).toBeGreaterThan(0);
    expect(main.getAllByText(/Enzo Gaggiotti/).length).toBeGreaterThan(0);
    expect(main.getByText(/Charles Appleton, 69007 Lyon/)).toBeInTheDocument();
  });

  it("describes the form data, browser storage and rights", () => {
    const { container } = render(<LegalPage kind="privacy" />);
    const main = within(container.querySelector("main") as HTMLElement);
    expect(
      main.getByText(/adresse e-mail professionnelle/),
    ).toBeInTheDocument();
    expect(
      main.getByText(/Le stockage de session est un traceur/),
    ).toBeInTheDocument();
    expect(main.getByText(/saisir la CNIL/)).toBeInTheDocument();
  });

  it("links both pages from the footer and translates them", () => {
    render(
      <LanguageProvider locale="en">
        <LegalPage kind="privacy" />
      </LanguageProvider>,
    );
    expect(
      screen.getByRole("heading", { level: 1, name: /Your data/ }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Legal notice" })).toHaveAttribute(
      "href",
      "/en/mentions-legales",
    );
    expect(screen.getByRole("link", { name: "Privacy" })).toHaveAttribute(
      "href",
      "/en/confidentialite",
    );
  });
});
