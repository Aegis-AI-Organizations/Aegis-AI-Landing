import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { triggers, setupLandingTestEnv } from "./test-utils";

vi.mock("gsap", async () => (await import("./test-utils")).gsapModule());
vi.mock("gsap/ScrollTrigger", async () =>
  (await import("./test-utils")).scrollTriggerModule(),
);
vi.mock("next/navigation", async () =>
  (await import("./test-utils")).navigationModule(),
);
vi.mock("lenis", async () => (await import("./test-utils")).lenisModule());

import LandingPage from "./LandingPage";
import { apiDocsUrl, docsUrl } from "../site/Chrome";

setupLandingTestEnv();

describe("transparency", () => {
  it("opens the hood instead of showing logos", () => {
    const { container } = render(<LandingPage />);
    const section = container.querySelector("#securite") as HTMLElement;
    expect(section.textContent).toContain("Offensif sur la copie.");
    expect(section.textContent).toContain("Transparent sur tout le reste.");
    const s = within(section);
    expect(
      s.getByText(
        "Pas encore de logos à vous montrer. Alors on vous montre exactement comment ça marche.",
      ),
    ).toBeInTheDocument();
    for (const [title, text] of [
      [
        "Il lit",
        "L'agent lit la structure de vos services, en lecture seule : leurs noms, leurs versions, leurs connexions.",
      ],
      [
        "Il clone",
        "Aegis reconstruit une copie isolée, détruite après chaque session.",
      ],
      [
        "Il attaque",
        "Les agents IA attaquent uniquement la copie. Votre production ne reçoit rien.",
      ],
      ["Vous recevez", "La preuve et la correction, produites sur la copie."],
    ]) {
      expect(s.getByRole("heading", { name: title })).toBeInTheDocument();
      expect(s.getByText(text)).toBeInTheDocument();
    }
    expect(s.getAllByRole("group", { name: "Chez vous" })).toHaveLength(2);
    const aegisGroup = within(
      s.getByRole("group", { name: "Chez Aegis · France" }),
    );
    expect(
      aegisGroup.getAllByRole("heading").map((h) => h.textContent),
    ).toEqual(["Il clone", "Il attaque"]);
    const zones = within(section.querySelector(".zones") as HTMLElement);
    expect(zones.getAllByText("Chez vous")).toHaveLength(2);
    expect(zones.getAllByText("Chez Aegis · France")).toHaveLength(1);
    expect(
      Array.from(section.querySelectorAll(".zone .n")).map(
        (n) => n.textContent,
      ),
    ).toEqual(["1", "2", "3", "4"]);
    const diagram = s.getByRole("img", {
      name: /Il lit.*Il clone.*Il attaque/,
    });
    const d = within(diagram);
    // Deux variantes (paysage / portrait) sont rendues ; le CSS n'en affiche qu'une.
    for (const label of [
      "Frontière",
      "Copie isolée",
      "Votre production",
      "Agent Aegis",
      "noms · versions · connexions",
    ])
      expect(d.getAllByText(label)).toHaveLength(2);
    expect(section.querySelectorAll(".td-v")).toHaveLength(2);
    expect(section.querySelectorAll(".td-v.tall .td-tile")).toHaveLength(12);
    for (const gone of ["Votre équipe", "preuve · correction", "Agents IA"])
      expect(s.queryByText(gone)).toBeNull();
    expect(section.querySelector(".rail, .step, .k")).toBeNull();
    expect(
      triggers.find(
        (c) => c.trigger instanceof Element && c.trigger.closest("#securite"),
      ),
    ).toBeUndefined();
    expect(s.queryByText("Clone isolé")).toBeNull();
    expect(s.queryByText("Métadonnées · reconstruit")).toBeNull();
    expect(s.getByText("Ce qu'Aegis reçoit")).toBeInTheDocument();
    expect(
      s.getByText("Ce qui ne quitte jamais votre infrastructure"),
    ).toBeInTheDocument();
    expect(s.getByText("Hébergé en France")).toBeInTheDocument();
    expect(
      s.getByRole("link", { name: /Lire l'architecture/ }),
    ).toHaveAttribute("href", docsUrl("fr"));
    expect(s.getByRole("link", { name: /API publique/ })).toHaveAttribute(
      "href",
      apiDocsUrl("fr"),
    );
    expect(
      s.getByRole("link", { name: /Découvrir la technologie/ }),
    ).toHaveAttribute("href", "/fr/technologie");
    expect(screen.queryByText(/Ce qui sort de chez vous/)).toBeNull();
  });
});
