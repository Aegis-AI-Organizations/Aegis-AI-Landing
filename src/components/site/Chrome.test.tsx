import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ATTRIBUTION_STORAGE_KEY } from "@/lib/attribution";
import { PilotButton, signupEventType, signupHref } from "./Chrome";

vi.mock("./motion", () => ({
  useMagnetic: () => ({ current: null }),
}));

const { trackAttributionEvent } = vi.hoisted(() => ({
  trackAttributionEvent: vi.fn(),
}));
vi.mock("@/lib/attribution", async (original) => ({
  ...(await original<Record<string, unknown>>()),
  trackAttributionEvent,
}));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  delete process.env.NEXT_PUBLIC_SIGNUP_URL;
  sessionStorage.clear();
});

describe("signupHref / signupEventType", () => {
  it("falls back to the pilot application form when NEXT_PUBLIC_SIGNUP_URL is unset", () => {
    delete process.env.NEXT_PUBLIC_SIGNUP_URL;
    expect(signupHref("fr")).toBe("/fr/candidature/pilot");
    expect(signupEventType("fr", "kubernetes")).toBe(
      "pilot_cta_click_kubernetes",
    );
    expect(signupEventType("fr", "devops_infogerance")).toBe(
      "pilot_cta_click_devops_infogerance",
    );
  });

  it("points to the real signup app once NEXT_PUBLIC_SIGNUP_URL is set", () => {
    process.env.NEXT_PUBLIC_SIGNUP_URL = "https://app.aegis-ai.fr/signup";
    expect(signupHref("fr")).toBe("https://app.aegis-ai.fr/signup");
    expect(signupEventType("fr", "kubernetes")).toBe(
      "signup_cta_click_kubernetes",
    );
    expect(signupEventType("fr", "devops_infogerance")).toBe(
      "signup_cta_click_devops_infogerance",
    );
  });
});

describe("PilotButton", () => {
  it("carries the session UTM attribution onto an absolute destination URL", () => {
    sessionStorage.setItem(
      ATTRIBUTION_STORAGE_KEY,
      JSON.stringify({ utm_source: "linkedin", utm_campaign: "beta" }),
    );
    render(<PilotButton label="Go" href="https://app.aegis-ai.fr/signup" />);
    expect(screen.getByRole("link", { name: /Go/ })).toHaveAttribute(
      "href",
      "https://app.aegis-ai.fr/signup?utm_source=linkedin&utm_campaign=beta",
    );
  });

  it("does not append attribution to a relative fallback URL", () => {
    sessionStorage.setItem(
      ATTRIBUTION_STORAGE_KEY,
      JSON.stringify({ utm_source: "linkedin" }),
    );
    render(<PilotButton label="Go" href="/fr/candidature/pilot" />);
    expect(screen.getByRole("link", { name: /Go/ })).toHaveAttribute(
      "href",
      "/fr/candidature/pilot",
    );
  });

  it("tracks the given event type on click, with the UTM-carrying destination as target", () => {
    sessionStorage.setItem(
      ATTRIBUTION_STORAGE_KEY,
      JSON.stringify({ utm_source: "linkedin" }),
    );
    render(
      <PilotButton
        label="Go"
        href="https://app.aegis-ai.fr/signup"
        eventType="signup_cta_click_kubernetes"
      />,
    );
    fireEvent.click(screen.getByRole("link", { name: /Go/ }));
    expect(trackAttributionEvent).toHaveBeenCalledWith(
      "signup_cta_click_kubernetes",
      "https://app.aegis-ai.fr/signup?utm_source=linkedin",
    );
  });
});
