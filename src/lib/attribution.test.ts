import { describe, expect, it } from "vitest";
import {
  appendAttributionToUrl,
  attributionFromSearch,
  parseStoredAttribution,
  sanitizeAttributionValue,
} from "./attribution";

describe("UTM attribution", () => {
  it("extracts the supported UTM parameters", () => {
    expect(
      attributionFromSearch(
        "?utm_source=linkedin&utm_medium=social&utm_campaign=beta-decembre&utm_content=post-01&ignored=x",
      ),
    ).toEqual({
      utm_source: "linkedin",
      utm_medium: "social",
      utm_campaign: "beta-decembre",
      utm_content: "post-01",
    });
  });

  it("propagates attribution to an external conversion URL", () => {
    expect(
      appendAttributionToUrl("https://app.aegis-ai.fr/apply?plan=pilot", {
        utm_source: "linkedin",
        utm_campaign: "beta-2026",
      }),
    ).toBe(
      "https://app.aegis-ai.fr/apply?plan=pilot&utm_source=linkedin&utm_campaign=beta-2026",
    );
  });

  it("returns null when the URL has no campaign", () => {
    expect(attributionFromSearch("?foo=bar")).toBeNull();
  });

  it("rejects invalid stored JSON and unknown fields", () => {
    expect(parseStoredAttribution("not-json")).toBeNull();
    expect(
      parseStoredAttribution('{"utm_source":"linkedin","email":"private"}'),
    ).toEqual({ utm_source: "linkedin" });
  });

  it("removes control characters and caps values", () => {
    expect(sanitizeAttributionValue("  linked\u0000in  ")).toBe("linkedin");
    expect(sanitizeAttributionValue("a".repeat(200))).toHaveLength(160);
  });
});
