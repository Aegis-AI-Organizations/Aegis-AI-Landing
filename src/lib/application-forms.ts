import {
  UTM_KEYS,
  sanitizeAttributionValue,
  type Attribution,
} from "./attribution";

export const APPLICATION_TYPES = ["beta", "ux", "pilot"] as const;
export type ApplicationType = (typeof APPLICATION_TYPES)[number];

export const APPLICATION_COLLECTIONS = {
  beta: "beta-interests",
  ux: "ux-participants",
  pilot: "pilot-applications",
} as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX = {
  short: 120,
  medium: 500,
  long: 2000,
} as const;

export type ApplicationInput = {
  formType: ApplicationType;
  locale: "fr" | "en";
  firstName: string;
  lastName: string;
  workEmail: string;
  role: string;
  company: string;
  companySize: string;
  kubernetesUsage: string;
  responsibility: string;
  availability: string;
  motivation: string;
  acceptedContact: true;
  acceptedPrivacy: true;
  website?: string;
  attribution?: Attribution;
};

export type ValidationResult =
  | { success: true; data: ApplicationInput }
  | { success: false; errors: Record<string, string> };

function clean(value: unknown, max: number = MAX.short) {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export function validateApplicationInput(input: unknown): ValidationResult {
  if (!input || typeof input !== "object") {
    return { success: false, errors: { form: "invalid payload" } };
  }
  const raw = input as Record<string, unknown>;
  const errors: Record<string, string> = {};
  const formType = APPLICATION_TYPES.includes(raw.formType as ApplicationType)
    ? (raw.formType as ApplicationType)
    : undefined;
  if (!formType) errors.formType = "invalid form";

  const firstName = clean(raw.firstName);
  const lastName = clean(raw.lastName);
  const workEmail = clean(raw.workEmail).toLowerCase();
  const role = clean(raw.role);
  const company = clean(raw.company);
  const companySize = clean(raw.companySize);
  const kubernetesUsage = clean(raw.kubernetesUsage, MAX.medium);
  const responsibility = clean(raw.responsibility, MAX.medium);
  const availability = clean(raw.availability, MAX.medium);
  const motivation = clean(raw.motivation, MAX.long);
  const locale = raw.locale === "en" ? "en" : "fr";

  for (const [key, value] of Object.entries({
    firstName,
    lastName,
    workEmail,
    role,
    company,
    companySize,
    kubernetesUsage,
    motivation,
  })) {
    if (!value) errors[key] = "required";
  }
  // Le formulaire pilote est raccourci et n'affiche pas ces deux champs.
  if (formType !== "pilot") {
    if (!responsibility) errors.responsibility = "required";
    if (!availability) errors.availability = "required";
  }
  if (workEmail && !EMAIL.test(workEmail)) errors.workEmail = "invalid email";
  if (raw.acceptedContact !== true) errors.acceptedContact = "required";
  if (raw.acceptedPrivacy !== true) errors.acceptedPrivacy = "required";

  const attribution: Attribution = {};
  for (const key of UTM_KEYS) {
    const value = sanitizeAttributionValue(raw[key] as string | undefined);
    if (value) attribution[key] = value;
  }

  if (Object.keys(errors).length || !formType) {
    return { success: false, errors };
  }
  return {
    success: true,
    data: {
      formType,
      locale,
      firstName,
      lastName,
      workEmail,
      role,
      company,
      companySize,
      kubernetesUsage,
      responsibility,
      availability,
      motivation,
      acceptedContact: true,
      acceptedPrivacy: true,
      website: clean(raw.website),
      attribution,
    },
  };
}
