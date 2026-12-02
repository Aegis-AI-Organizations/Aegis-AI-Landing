import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "../../i18n/Language";

type TriggerConfig = {
  trigger?: Element;
  onUpdate?: (self: { progress: number }) => void;
};
const triggers = vi.hoisted(() => [] as TriggerConfig[]);
/** Config ScrollTrigger enregistrée pour l'élément déclencheur qui correspond à `sel`. */
const triggerFor = (sel: string) =>
  triggers.find((c) => c.trigger instanceof Element && c.trigger.matches(sel))!;
const lenisScroll = vi.hoisted(() => vi.fn());
const route = vi.hoisted(() => ({ pathname: "/fr" }));

vi.mock("gsap", () => ({
  default: {
    registerPlugin: vi.fn(),
    fromTo: vi.fn(() => ({ kill: vi.fn(), scrollTrigger: { kill: vi.fn() } })),
    ticker: { add: vi.fn(), remove: vi.fn(), lagSmoothing: vi.fn() },
  },
}));
vi.mock("gsap/ScrollTrigger", () => ({
  ScrollTrigger: {
    update: vi.fn(),
    create: vi.fn((config: TriggerConfig) => {
      triggers.push(config);
      return { kill: vi.fn(), start: 1000, end: 6000, progress: 0 };
    }),
  },
}));
vi.mock("next/navigation", () => ({ usePathname: () => route.pathname }));
vi.mock("lenis", () => ({
  default: class {
    on = vi.fn();
    raf = vi.fn();
    destroy = vi.fn();
    scrollTo = lenisScroll;
  },
}));

import gsap from "gsap";
import LandingPage from "./LandingPage";
import PlatformPage from "../platform/PlatformPage";
import { ConsoleDemo, CONSOLE_VIEWS } from "./ConsoleDemo";
import { apiDocsUrl, contactHref, docsUrl } from "../site/Chrome";

/** Avance le temps par petits pas pour laisser React planifier les minuteries suivantes. */
const advance = (ms: number) => {
  for (let t = 0; t < ms; t += 100) act(() => vi.advanceTimersByTime(100));
};

beforeEach(() => {
  triggers.length = 0;
  route.pathname = "/fr";
  window.history.replaceState(null, "", "/fr");
  // Contexte 2D factice : chaque méthode est un no-op, chaque propriété est mémorisée.
  const ctx = new Proxy({} as Record<string | symbol, unknown>, {
    get: (target, key) => (key in target ? target[key] : () => undefined),
    set: (target, key, value) => ((target[key] = value), true),
  });
  HTMLCanvasElement.prototype.getContext = (() => ctx) as never;
  HTMLCanvasElement.prototype.getBoundingClientRect = () =>
    ({ width: 400, height: 300 }) as DOMRect;
  Element.prototype.animate = function () {
    const animation = { onfinish: null as null | (() => void) };
    window.setTimeout(() => animation.onfinish?.(), 900);
    return animation as unknown as Animation;
  };
  window.matchMedia = ((query: string) => ({
    matches: query.includes("pointer: fine") || query.includes("min-width"),
  })) as never;
  vi.useFakeTimers({
    toFake: [
      "setTimeout",
      "clearTimeout",
      "setInterval",
      "clearInterval",
      "requestAnimationFrame",
      "cancelAnimationFrame",
      "performance",
      "Date",
    ],
  });
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("landing", () => {
  it("sells the product in plain language and links to the pilot", () => {
    render(<LandingPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Attaquez le clone\.\s*Jamais la production\./,
    );
    expect(
      screen.getAllByRole("link", { name: /Démarrer un pilote/ })[0],
    ).toHaveAttribute("href", "/fr/candidature/pilot");
    expect(
      screen.getAllByRole("link", { name: "Plateforme" })[0],
    ).toHaveAttribute("href", "/fr/plateforme");
    expect(screen.getByRole("link", { name: "English" })).toHaveAttribute(
      "href",
      "/en",
    );
    expect(screen.queryByText(/CVSS/)).not.toBeInTheDocument();
  });

  it("presents a centered hero with one primary action", () => {
    const { container } = render(<LandingPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Attaquez le clone\.\s*Jamais la production\./,
    );
    expect(
      screen.getByText(
        "Des agents IA testent en continu une copie isolée de votre infrastructure, et vous livrent la correction.",
      ),
    ).toBeInTheDocument();
    const hero = within(container.querySelector(".hero") as HTMLElement);
    const pilots = hero.getAllByRole("link", { name: /Démarrer un pilote/ });
    expect(pilots).toHaveLength(1);
    expect(pilots[0]).toHaveAttribute("href", "/fr/candidature/pilot");
    expect(hero.getByRole("link", { name: "Voir la console" })).toHaveAttribute(
      "href",
      "/fr#console",
    );
    expect(container.querySelector(".hero .anno")).toBeNull();
    expect(container.querySelector(".hero-kpis")).toBeNull();
  });

  it("animates the hero prism through search, finding and fix", () => {
    const { container } = render(<LandingPage />);
    advance(3300);
    expect(
      container.querySelector(".hero .plate.clone .tile.crit"),
    ).toBeInTheDocument();
    advance(2500);
    expect(
      container.querySelector(".hero .plate.clone .tile.fixed"),
    ).toBeInTheDocument();
  });

  it("starts splitting the prism as the hero scrolls away", () => {
    const { container } = render(<LandingPage />);
    act(() => triggerFor(".hero").onUpdate?.({ progress: 1 }));
    const scene = container.querySelector(".hero .scene") as HTMLElement;
    expect(scene.style.getPropertyValue("--lift")).toBe("240px");
  });

  it("keeps the hero still on small screens and with reduced motion", () => {
    const heroTrigger = () =>
      triggers.find(
        (c) => c.trigger instanceof Element && c.trigger.matches(".hero"),
      );
    window.matchMedia = ((query: string) => ({
      matches: query.includes("pointer: fine"),
    })) as never;
    render(<LandingPage />);
    expect(heroTrigger()).toBeUndefined();
    cleanup();
    triggers.length = 0;
    window.matchMedia = ((query: string) => ({
      matches:
        query.includes("min-width") ||
        query.includes("prefers-reduced-motion: reduce"),
    })) as never;
    render(<LandingPage />);
    expect(heroTrigger()).toBeUndefined();
  });

  it("targets the story content with the fonctionnement anchor", () => {
    const { container } = render(<LandingPage />);
    const anchor = container.querySelector("#fonctionnement");
    const story = container.querySelector(".story");
    expect(anchor).not.toBeNull();
    expect(anchor).toHaveClass("story-anchor");
    expect(story?.contains(anchor)).toBe(true);
    expect(story).not.toHaveAttribute("id");
    expect(
      screen.getAllByText("Fonctionnement")[0].closest("a"),
    ).toHaveAttribute("href", "/fr#fonctionnement");
  });

  it("tells the story step by step as the page scrolls", () => {
    const { container } = render(<LandingPage />);
    const story = triggerFor(".story");
    expect(container.querySelectorAll(".story .cap")).toHaveLength(3);
    act(() => story.onUpdate?.({ progress: 0.4 }));
    expect(container.querySelector(".story .cap.on")).toHaveTextContent(
      "Des agents IA l'attaquent, jour et nuit.",
    );
    act(() => story.onUpdate?.({ progress: 0.75 }));
    expect(container.querySelector(".story .cap.on")).toHaveTextContent(
      "Vous recevez la faille et sa correction, déjà testée.",
    );
    expect(container.querySelector(".story .callout.on")).not.toBeNull();
    expect(container.querySelector(".story .tile.crit")).not.toBeNull();
    act(() => story.onUpdate?.({ progress: 0.95 }));
    expect(container.querySelector(".story .prcard.on")).not.toBeNull();
    expect(container.querySelector(".story .tile.fixed")).not.toBeNull();
    expect(container.querySelector(".story .callout.on")).toBeNull();
  });

  it("switches the console view from the pills and shows its caption", () => {
    const { container } = render(<LandingPage />);
    const tabs = screen.getByRole("tablist", { name: "Choisir une vue" });
    const findings = within(tabs).getByRole("tab", {
      name: "Les failles trouvées",
    });
    fireEvent.click(findings);
    expect(findings).toHaveAttribute("aria-selected", "true");
    expect(findings).toHaveAttribute("tabindex", "0");
    for (const tab of within(tabs).getAllByRole("tab"))
      if (tab !== findings) expect(tab).toHaveAttribute("tabindex", "-1");
    expect(
      screen.getByRole("heading", { name: "Failles trouvées" }),
    ).toBeInTheDocument();
    expect(container.querySelector(".tour-caption")).toHaveTextContent(
      "La preuve, puis la correction prête à appliquer.",
    );
    expect(lenisScroll).not.toHaveBeenCalled();
  });

  it("rotates views on its own until the visitor interacts", () => {
    render(<LandingPage />);
    const tabs = screen.getByRole("tablist", { name: "Choisir une vue" });
    const tab = (name: string) => within(tabs).getByRole("tab", { name });
    advance(6100);
    expect(tab("Votre infrastructure")).toHaveAttribute(
      "aria-selected",
      "true",
    );
    fireEvent.click(tab("Le rapport"));
    advance(13000);
    expect(tab("Le rapport")).toHaveAttribute("aria-selected", "true");
  });

  it.each([
    ["narrow screens", (q: string) => q.includes("pointer: fine")],
    [
      "reduced motion",
      (q: string) =>
        q.includes("min-width") || q.includes("prefers-reduced-motion: reduce"),
    ],
  ])("shows the story's end state on %s", (_name, match) => {
    window.matchMedia = ((query: string) => ({
      matches: match(query),
    })) as never;
    const { container } = render(<LandingPage />);
    advance(100);
    expect(container.querySelectorAll(".story .cap")).toHaveLength(3);
    expect(container.querySelector(".story .prcard.on")).not.toBeNull();
    expect(container.querySelector(".story .prodok.on")).not.toBeNull();
    expect(container.querySelector(".story .tile.fixed")).not.toBeNull();
    expect(container.querySelector(".story .callout.on")).toBeNull();
  });

  it("explains the isolated copy without touching production", () => {
    const { container } = render(<LandingPage />);
    expect(container.querySelector(".story")).toHaveTextContent(
      "Vos services sont reproduits sur une copie isolée, hébergée chez Aegis, sans jamais toucher votre production.",
    );
  });

  it("links each console tab to the panel it controls", () => {
    const { container } = render(<LandingPage />);
    const tabs = screen.getByRole("tablist", { name: "Choisir une vue" });
    const panel = container.querySelector(".tour-stage") as HTMLElement;
    expect(panel).toHaveAttribute("role", "tabpanel");
    for (const tab of within(tabs).getAllByRole("tab")) {
      expect(tab.id).not.toBe("");
      expect(tab).toHaveAttribute("aria-controls", panel.id);
    }
    const active = within(tabs).getByRole("tab", { selected: true });
    expect(panel).toHaveAttribute("aria-labelledby", active.id);
    fireEvent.click(within(tabs).getByRole("tab", { name: "Le rapport" }));
    expect(panel).toHaveAttribute(
      "aria-labelledby",
      within(tabs).getByRole("tab", { name: "Le rapport" }).id,
    );
  });

  it("stops rotating once the visitor hovers or focuses the console", () => {
    const { container } = render(<LandingPage />);
    const tabs = screen.getByRole("tablist", { name: "Choisir une vue" });
    fireEvent.pointerEnter(container.querySelector("#console") as Element);
    advance(13000);
    expect(
      within(tabs).getByRole("tab", { name: "Vue d'ensemble" }),
    ).toHaveAttribute("aria-selected", "true");
  });

  it("moves between pills with the arrow keys", () => {
    render(<LandingPage />);
    const tabs = screen.getByRole("tablist", { name: "Choisir une vue" });
    const tab = (name: string) => within(tabs).getByRole("tab", { name });
    act(() => tab("Vue d'ensemble").focus());
    fireEvent.keyDown(tab("Vue d'ensemble"), { key: "ArrowRight" });
    expect(tab("Votre infrastructure")).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(document.activeElement).toBe(tab("Votre infrastructure"));
    fireEvent.keyDown(tab("Votre infrastructure"), { key: "ArrowLeft" });
    fireEvent.keyDown(tab("Vue d'ensemble"), { key: "ArrowLeft" });
    expect(tab("Le rapport")).toHaveAttribute("aria-selected", "true");
    expect(document.activeElement).toBe(tab("Le rapport"));
    advance(7000);
    expect(tab("Le rapport")).toHaveAttribute("aria-selected", "true");
  });

  it("keeps the console still on small screens", () => {
    window.matchMedia = ((query: string) => ({
      matches: query.includes("pointer: fine"),
    })) as never;
    vi.mocked(gsap.fromTo).mockClear();
    const { container } = render(<LandingPage />);
    advance(13000);
    expect(screen.getByRole("tab", { name: "Vue d'ensemble" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    const dash = container.querySelector(".tour-dash");
    expect(dash).not.toBeNull();
    expect(
      vi.mocked(gsap.fromTo).mock.calls.some(([target]) => target === dash),
    ).toBe(false);
  });

  it("does not rotate or tilt the console with reduced motion", () => {
    window.matchMedia = ((query: string) => ({
      matches:
        query.includes("min-width") ||
        query.includes("prefers-reduced-motion: reduce"),
    })) as never;
    vi.mocked(gsap.fromTo).mockClear();
    const { container } = render(<LandingPage />);
    advance(13000);
    expect(screen.getByRole("tab", { name: "Vue d'ensemble" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    const dash = container.querySelector(".tour-dash");
    expect(dash).not.toBeNull();
    expect(
      vi.mocked(gsap.fromTo).mock.calls.some(([target]) => target === dash),
    ).toBe(false);
  });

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
      s.getByRole("link", { name: /Découvrir la plateforme/ }),
    ).toHaveAttribute("href", "/fr/plateforme");
    expect(screen.queryByText(/Ce qui sort de chez vous/)).toBeNull();
  });

  it.each([
    ["header", () => screen.getByRole("link", { name: "Aegis AI — accueil" })],
    [
      "footer",
      () =>
        within(document.querySelector(".foot") as HTMLElement).getByRole(
          "link",
          { name: /AEGIS AI/ },
        ),
    ],
  ])(
    "takes the %s logo back to the top of the home page without a hash",
    (_name, getLogo) => {
      window.history.replaceState(null, "", "/fr#fonctionnement");
      render(<LandingPage />);
      lenisScroll.mockClear();
      const notPrevented = fireEvent.click(getLogo());
      expect(notPrevented).toBe(false);
      expect(lenisScroll).toHaveBeenCalledWith(
        0,
        expect.objectContaining({ offset: 0 }),
      );
      expect(window.location.hash).toBe("");
    },
  );

  it("lets the logo navigate normally from another page", () => {
    route.pathname = "/fr/plateforme";
    render(<LandingPage />);
    lenisScroll.mockClear();
    const notPrevented = fireEvent.click(
      screen.getByRole("link", { name: "Aegis AI — accueil" }),
    );
    expect(notPrevented).toBe(true);
    expect(lenisScroll).not.toHaveBeenCalled();
  });

  it("opens one FAQ answer at a time", () => {
    render(<LandingPage />);
    const question = screen.getByRole("button", {
      name: /Quelles données sortent/,
    });
    fireEvent.click(question);
    expect(question).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(question);
    expect(question).toHaveAttribute("aria-expanded", "false");
  });

  it("does not claim customers it does not have", () => {
    render(<LandingPage />);
    expect(
      screen.getByText(
        "Aegis est en bêta privée. Nous ouvrons trois places de pilote gratuit, pendant 90 jours, pour façonner le produit avec les premières équipes.",
      ),
    ).toBeInTheDocument();
    expect(screen.queryByText(/Trois entreprises l’utilisent/)).toBeNull();
  });

  it("states the problem in one sentence with sourced figures", () => {
    const { container } = render(<LandingPage />);
    const statement = container.querySelector(".manifesto")!.textContent;
    expect(statement).toContain(
      "Un audit photographie votre infrastructure un jour par an.",
    );
    expect(statement).toContain("Les 364 autres, vous avancez sans filet.");
    expect(container.querySelectorAll(".facts .fact")).toHaveLength(3);
    const facts = container.querySelector(".facts") as HTMLElement;
    expect(
      within(facts).getAllByText("IBM Cost of a Data Breach, 2023"),
    ).toHaveLength(2);
    expect(within(facts).getByText("Verizon DBIR, 2024")).toBeInTheDocument();
    expect(container.querySelector(".stat")).toBeNull();
  });

  it("keeps the prism under attack and reacts to the pointer and scroll", () => {
    const { container } = render(<LandingPage />);
    advance(2000);
    expect(container.querySelectorAll(".hero .plate.clone .tile").length).toBe(
      9,
    );
    const cta = within(
      container.querySelector(".hero") as HTMLElement,
    ).getByRole("link", { name: /Démarrer un pilote/ });
    const move = (el: Element, x: number, y: number) =>
      el.dispatchEvent(
        new MouseEvent("pointermove", {
          clientX: x,
          clientY: y,
          bubbles: true,
        }),
      );
    move(cta, 10, 10);
    expect(cta.style.transform).toContain("translate");
    fireEvent.pointerLeave(cta);
    act(() => {
      window.scrollY = 400;
      window.dispatchEvent(new Event("scroll"));
    });
    advance(200);
    expect(container.querySelector(".hdr.scrolled")).toBeInTheDocument();
  });

  it("toggles the mobile menu", () => {
    render(<LandingPage />);
    fireEvent.click(screen.getByRole("button", { name: "Ouvrir le menu" }));
    expect(
      screen.getByRole("button", { name: "Fermer le menu" }),
    ).toHaveAttribute("aria-expanded", "true");
  });

  it("closes the page on one pilot call to action", () => {
    const { container } = render(<LandingPage />);
    const pilot = container.querySelector("#pilote") as HTMLElement;
    const offer = within(pilot);
    expect(offer.getByText("Programme pilote · 3 places")).toBeInTheDocument();
    expect(offer.getByText("Vos rapports restent à vous.")).toBeInTheDocument();
    expect(offer.queryByText("Comment se passe le pilote")).toBeNull();
    expect(offer.queryByText("Vous installez Aegis")).toBeNull();
    expect(pilot.querySelector(".steps, .step, .rail")).toBeNull();
    for (const item of [
      "90 jours gratuits",
      "Sans engagement",
      "Sans carte bancaire",
    ])
      expect(offer.getByText(item)).toBeInTheDocument();
    expect(
      offer.getByRole("link", { name: /Démarrer un pilote/ }),
    ).toHaveAttribute("href", "/fr/candidature/pilot");
    expect(offer.getByText(/ou écrivez-nous à/)).toBeInTheDocument();
    expect(
      offer.getByRole("link", { name: "contact@aegis-ai.fr" }),
    ).toHaveAttribute(
      "href",
      "mailto:contact@aegis-ai.fr?subject=Pilote%20Aegis%20AI",
    );
    expect(screen.queryByText("Parler à l'équipe")).toBeNull();
    expect(
      screen.queryByText(
        "Les attaquants n'attendent pas votre prochain audit.",
      ),
    ).toBeNull();
  });

  it("puts the pilot call to action after the FAQ", () => {
    const { container } = render(<LandingPage />);
    const faq = screen.getByRole("button", { name: /Quelles données sortent/ });
    const pilot = container.querySelector("#pilote") as HTMLElement;
    expect(
      faq.compareDocumentPosition(pilot) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it("lets English visitors write to the team about a pilot", () => {
    render(
      <LanguageProvider locale="en">
        <LandingPage />
      </LanguageProvider>,
    );
    expect(screen.getByText(/or write to us at/)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "contact@aegis-ai.fr" }),
    ).toHaveAttribute("href", contactHref("Aegis AI pilot"));
    for (const item of ["90 free days", "No commitment", "No credit card"])
      expect(screen.getByText(item)).toBeInTheDocument();
  });

  it("renders the English landing", () => {
    render(
      <LanguageProvider locale="en">
        <LandingPage />
      </LanguageProvider>,
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Attack the clone\.\s*Never production\./,
    );
    expect(
      screen.getAllByRole("link", { name: "Platform" })[0],
    ).toHaveAttribute("href", "/en/plateforme");
  });
});

describe("console demo", () => {
  it("plays every view with sample data", () => {
    const onNavigate = vi.fn();
    const { rerender } = render(
      <ConsoleDemo view="overview" onNavigate={onNavigate} />,
    );
    advance(5000);
    expect(screen.getByText("Activité de l'agent")).toBeInTheDocument();
    for (const view of CONSOLE_VIEWS) {
      rerender(<ConsoleDemo view={view} onNavigate={onNavigate} />);
      advance(6000);
    }
    expect(
      screen.getByText("Correction envoyée à votre équipe").parentElement,
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Rapports/ }));
    expect(onNavigate).toHaveBeenCalledWith("report");
  });

  it("walks through a finding from proof to fix", () => {
    const { container } = render(<ConsoleDemo view="findings" />);
    advance(5500);
    expect(container.querySelector(".drawer.on")).toBeInTheDocument();
    expect(container.querySelector(".toast-pr.on")).toBeInTheDocument();
    expect(screen.getAllByText("corrigée").length).toBeGreaterThan(2);
    fireEvent.click(
      screen.getByText("Base clients exposée", { selector: ".frow span" }),
    );
    expect(container.querySelector(".toast-pr.on")).not.toBeInTheDocument();
  });
});

describe("links", () => {
  it("points the API docs link at the French docs for fr and at the root for en", () => {
    expect(apiDocsUrl("fr")).toMatch(
      /\/Aegis-AI-Documentation\/fr\/docs\/Swagger-API\/aegis-ai-gateway-api\/$/,
    );
    expect(apiDocsUrl("en")).not.toContain("/fr");
    expect(apiDocsUrl("en")).toMatch(
      /\/Aegis-AI-Documentation\/docs\/Swagger-API\/aegis-ai-gateway-api\/$/,
    );
  });

  it("builds a contact mailto with an encoded subject", () => {
    expect(contactHref("Pilote Aegis AI")).toBe(
      "mailto:contact@aegis-ai.fr?subject=Pilote%20Aegis%20AI",
    );
  });
});

describe("platform page", () => {
  it("presents the technical details on their own page", () => {
    render(<PlatformPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Sous le capot d'Aegis.",
    );
    expect(
      screen.getAllByRole("link", { name: "Plateforme" })[0],
    ).toHaveAttribute("aria-current", "page");
    advance(6000);
    expect(screen.getByText("Isolation gVisor")).toBeInTheDocument();
    expect(
      screen.getByText(/aegis clone --cluster staging/),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Couper/ }),
    ).not.toBeInTheDocument();
  });
});
