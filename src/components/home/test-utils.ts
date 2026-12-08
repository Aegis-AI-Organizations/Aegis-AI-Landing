import { act, cleanup } from "@testing-library/react";
import { afterEach, beforeEach, vi } from "vitest";

/*
 * Shared setup for the landing component tests.
 *
 * `vi.mock` is hoisted per test file, so each file keeps a four-line stanza
 * that delegates to the factories below:
 *
 *   vi.mock("gsap", async () => (await import("./test-utils")).gsapModule());
 *   vi.mock("gsap/ScrollTrigger", async () => (await import("./test-utils")).scrollTriggerModule());
 *   vi.mock("next/navigation", async () => (await import("./test-utils")).navigationModule());
 *   vi.mock("lenis", async () => (await import("./test-utils")).lenisModule());
 */

export type TriggerConfig = {
  trigger?: Element;
  onUpdate?: (self: { progress: number }) => void;
};

/** Configs passed to ScrollTrigger.create, reset before each test. */
export const triggers: TriggerConfig[] = [];
/** Config ScrollTrigger enregistrée pour l'élément déclencheur qui correspond à `sel`. */
export const triggerFor = (sel: string) =>
  triggers.find((c) => c.trigger instanceof Element && c.trigger.matches(sel))!;
export const lenisScroll = vi.fn();
export const route = { pathname: "/fr" };

export const gsapModule = () => ({
  default: {
    registerPlugin: vi.fn(),
    fromTo: vi.fn(() => ({ kill: vi.fn(), scrollTrigger: { kill: vi.fn() } })),
    ticker: { add: vi.fn(), remove: vi.fn(), lagSmoothing: vi.fn() },
  },
});

export const scrollTriggerModule = () => ({
  ScrollTrigger: {
    update: vi.fn(),
    create: vi.fn((config: TriggerConfig) => {
      triggers.push(config);
      return { kill: vi.fn(), start: 1000, end: 6000, progress: 0 };
    }),
  },
});

export const navigationModule = () => ({ usePathname: () => route.pathname });

export const lenisModule = () => ({
  default: class {
    on = vi.fn();
    raf = vi.fn();
    destroy = vi.fn();
    scrollTo = lenisScroll;
  },
});

/** Avance le temps par petits pas pour laisser React planifier les minuteries suivantes. */
export const advance = (ms: number) => {
  for (let t = 0; t < ms; t += 100) act(() => vi.advanceTimersByTime(100));
};

/** Registers the per-test environment (fake timers, canvas, matchMedia, route). */
export function setupLandingTestEnv() {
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
}
