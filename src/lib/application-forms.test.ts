import { describe, expect, it } from "vitest";
import { validateApplicationInput } from "./application-forms";

const valid = {
  formType: "pilot",
  locale: "fr",
  firstName: " Enzo ",
  lastName: "Gaggiotti",
  workEmail: "ENZO@example.com",
  role: "CTO",
  company: "Aegis",
  companySize: "11-50",
  kubernetesUsage: "Trois clusters de production",
  responsibility: "Responsable plateforme",
  availability: "Deux créneaux la semaine prochaine",
  motivation: "Valider la sécurité avant chaque mise en production",
  acceptedContact: true,
  acceptedPrivacy: true,
  utm_source: "linkedin",
};

describe("application form validation", () => {
  it("normalizes a valid application and preserves attribution", () => {
    const result = validateApplicationInput(valid);
    expect(result.success).toBe(true);
    if (!result.success) return;
    expect(result.data.workEmail).toBe("enzo@example.com");
    expect(result.data.attribution).toEqual({ utm_source: "linkedin" });
  });

  it("rejects missing fields, invalid email and privacy refusal", () => {
    const result = validateApplicationInput({
      ...valid,
      company: "",
      workEmail: "invalid",
      acceptedContact: false,
      acceptedPrivacy: false,
    });
    expect(result).toEqual(
      expect.objectContaining({
        success: false,
        errors: expect.objectContaining({
          company: "required",
          workEmail: "invalid email",
          acceptedContact: "required",
          acceptedPrivacy: "required",
        }),
      }),
    );
  });

  it("rejects unknown form types", () => {
    expect(
      validateApplicationInput({ ...valid, formType: "newsletter" }),
    ).toEqual(expect.objectContaining({ success: false }));
  });

  it("does not require responsibility/availability on the shortened pilot form", () => {
    const result = validateApplicationInput({
      ...valid,
      responsibility: "",
      availability: "",
    });
    expect(result.success).toBe(true);
  });

  it("still requires responsibility/availability on beta and UX forms", () => {
    const result = validateApplicationInput({
      ...valid,
      formType: "beta",
      responsibility: "",
      availability: "",
    });
    expect(result).toEqual(
      expect.objectContaining({
        success: false,
        errors: expect.objectContaining({
          responsibility: "required",
          availability: "required",
        }),
      }),
    );
  });
});
