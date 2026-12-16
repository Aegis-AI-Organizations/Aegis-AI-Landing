import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "../../../i18n/Language";
import { Faq } from "./Faq";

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

describe("Faq", () => {
  it("tracks an event when a question is opened, not when it is closed", () => {
    render(
      <LanguageProvider locale="fr">
        <Faq />
      </LanguageProvider>,
    );
    const second = screen.getByRole("button", {
      name: /Quelles données sortent de chez moi ?/,
    });

    fireEvent.click(second);
    expect(trackAttributionEvent).toHaveBeenCalledExactlyOnceWith(
      "faq_item_open",
      "Quelles données sortent de chez moi ?",
    );

    fireEvent.click(second);
    expect(trackAttributionEvent).toHaveBeenCalledOnce();
  });
});
