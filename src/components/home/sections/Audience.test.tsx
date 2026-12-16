import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "../../../i18n/Language";
import { Audience } from "./Audience";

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
});

describe("Audience", () => {
  it("tracks a per-persona event when a segment is clicked", () => {
    render(
      <LanguageProvider locale="fr">
        <Audience />
      </LanguageProvider>,
    );

    fireEvent.click(
      screen.getByRole("link", { name: /Sécuriser mes clusters/ }),
    );
    expect(trackAttributionEvent).toHaveBeenCalledExactlyOnceWith(
      "audience_click_kubernetes",
      "/fr/kubernetes",
    );

    fireEvent.click(
      screen.getByRole("link", { name: /Sécuriser mon parc client/ }),
    );
    expect(trackAttributionEvent).toHaveBeenCalledWith(
      "audience_click_devops_infogerance",
      "/fr/devops-infogerance",
    );
  });
});
