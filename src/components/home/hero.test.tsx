import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "../../i18n/Language";
import {
  advance,
  triggerFor,
  triggers,
  setupLandingTestEnv,
} from "./test-utils";

vi.mock("gsap", async () => (await import("./test-utils")).gsapModule());
vi.mock("gsap/ScrollTrigger", async () =>
  (await import("./test-utils")).scrollTriggerModule(),
);
vi.mock("next/navigation", async () =>
  (await import("./test-utils")).navigationModule(),
);
vi.mock("lenis", async () => (await import("./test-utils")).lenisModule());

import LandingPage from "./LandingPage";

setupLandingTestEnv();

describe("hero", () => {
  it("lists only the stack Aegis supports today", () => {
    const { container } = render(<LandingPage />);
    expect(
      screen.getByText("Périmètre pris en charge aujourd’hui"),
    ).toBeTruthy();
    const names = Array.from(container.querySelectorAll(".marquee .tech")).map(
      (n) => n.textContent,
    );
    for (const n of ["Kubernetes", "Docker", "PostgreSQL", "MySQL", "MariaDB"])
      expect(names.filter((x) => x === n)).toHaveLength(8);
    expect(names).toHaveLength(40);
    expect(names).not.toContain("Terraform");
  });

  it("slows the marquee on hover without stopping it", () => {
    const rates: number[] = [];
    const anim = {
      playbackRate: 1,
      updatePlaybackRate: (r: number) => {
        anim.playbackRate = r;
        rates.push(r);
      },
    };
    HTMLElement.prototype.getAnimations = (() => [anim]) as never;
    const { container } = render(<LandingPage />);
    const marquee = container.querySelector(".marquee")!;
    fireEvent.pointerEnter(marquee);
    act(() => void vi.advanceTimersByTime(250));
    expect(anim.playbackRate).toBeGreaterThan(0.2);
    expect(anim.playbackRate).toBeLessThan(1);
    act(() => void vi.advanceTimersByTime(400));
    expect(anim.playbackRate).toBeCloseTo(0.2);
    expect(Math.min(...rates)).toBeGreaterThan(0);
    fireEvent.pointerLeave(marquee);
    act(() => void vi.advanceTimersByTime(600));
    expect(anim.playbackRate).toBeCloseTo(1);
    delete (HTMLElement.prototype as { getAnimations?: unknown }).getAnimations;
  });

  it("sells the product in plain language and links to the pilot", () => {
    render(<LandingPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /La sécurité Kubernetes, testée en continu\.\s*Jamais sur votre production\./,
    );
    expect(
      screen.getAllByRole("link", { name: /Rejoindre le programme pilote/ })[0],
    ).toHaveAttribute("href", "/fr/candidature/pilot");
    expect(
      screen.getAllByRole("link", { name: "Technologie" })[0],
    ).toHaveAttribute("href", "/fr/technologie");
    expect(screen.getByRole("link", { name: "English" })).toHaveAttribute(
      "href",
      "/en",
    );
    expect(screen.queryByText(/CVSS/)).not.toBeInTheDocument();
  });

  it("presents a centered hero with one primary action", () => {
    const { container } = render(<LandingPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /La sécurité Kubernetes, testée en continu\.\s*Jamais sur votre production\./,
    );
    expect(
      screen.getByText(
        "Aegis reproduit quotidiennement vos environnements dans un espace isolé, où des agents IA détectent les failles, vérifient les corrections et génèrent des preuves exploitables.",
      ),
    ).toBeInTheDocument();
    const hero = within(container.querySelector(".hero") as HTMLElement);
    const pilots = hero.getAllByRole("link", {
      name: /Rejoindre le programme pilote/,
    });
    expect(pilots).toHaveLength(1);
    expect(pilots[0]).toHaveAttribute("href", "/fr/candidature/pilot");
    expect(
      hero.getByRole("link", { name: "Découvrir le fonctionnement" }),
    ).toHaveAttribute("href", "/fr#fonctionnement");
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

  it("keeps the prism under attack and reacts to the pointer and scroll", () => {
    const { container } = render(<LandingPage />);
    advance(2000);
    expect(container.querySelectorAll(".hero .plate.clone .tile").length).toBe(
      9,
    );
    const cta = within(
      container.querySelector(".hero") as HTMLElement,
    ).getByRole("link", { name: /Rejoindre le programme pilote/ });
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

  it("renders the English landing", () => {
    render(
      <LanguageProvider locale="en">
        <LandingPage />
      </LanguageProvider>,
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Kubernetes security, tested continuously\.\s*Never on your production\./,
    );
    expect(
      screen.getAllByRole("link", { name: "Technology" })[0],
    ).toHaveAttribute("href", "/en/technologie");
  });
});
