export const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

export type UtmKey = (typeof UTM_KEYS)[number];
export type Attribution = Partial<Record<UtmKey, string>>;
export const ATTRIBUTION_EVENT_TYPES = [
  "attributed_page_view",
  "pilot_cta_click",
  "pilot_cta_click_kubernetes",
  "pilot_cta_click_devops_infogerance",
  "signup_cta_click_kubernetes",
  "signup_cta_click_devops_infogerance",
  "audience_click_kubernetes",
  "audience_click_devops_infogerance",
  "faq_item_open",
  "application_form_start",
  "application_form_submit",
] as const;
export type AttributionEventType = (typeof ATTRIBUTION_EVENT_TYPES)[number];

export const ATTRIBUTION_STORAGE_KEY = "aegis:utm-attribution:v1";
const MAX_VALUE_LENGTH = 160;

export function sanitizeAttributionValue(value: string | null | undefined) {
  if (!value) return undefined;
  const sanitized = value
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .trim()
    .slice(0, MAX_VALUE_LENGTH);
  return sanitized || undefined;
}

export function attributionFromSearch(search: string): Attribution | null {
  const params = new URLSearchParams(search);
  const attribution: Attribution = {};
  for (const key of UTM_KEYS) {
    const value = sanitizeAttributionValue(params.get(key));
    if (value) attribution[key] = value;
  }
  return Object.keys(attribution).length ? attribution : null;
}

export function parseStoredAttribution(raw: string | null): Attribution | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Record<string, unknown>;
    const attribution: Attribution = {};
    for (const key of UTM_KEYS) {
      if (typeof value[key] === "string") {
        const sanitized = sanitizeAttributionValue(value[key]);
        if (sanitized) attribution[key] = sanitized;
      }
    }
    return Object.keys(attribution).length ? attribution : null;
  } catch {
    return null;
  }
}

export function getSessionAttribution(): Attribution | null {
  if (typeof window === "undefined") return null;
  return parseStoredAttribution(
    sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY),
  );
}

export function captureSessionAttribution(search = window.location.search) {
  if (typeof window === "undefined") return null;
  const current = attributionFromSearch(search);
  if (current) {
    sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(current));
    return current;
  }
  return getSessionAttribution();
}

export function attributionFieldsForSubmission() {
  return getSessionAttribution() ?? {};
}

export function appendAttributionToUrl(
  href: string,
  attribution: Attribution | null,
) {
  if (!attribution || !/^https?:\/\//i.test(href)) return href;
  try {
    const url = new URL(href);
    for (const key of UTM_KEYS) {
      const value = attribution[key];
      if (value && !url.searchParams.has(key)) url.searchParams.set(key, value);
    }
    return url.toString();
  } catch {
    return href;
  }
}

export function trackAttributionEvent(
  eventType: AttributionEventType,
  target?: string,
) {
  if (typeof window === "undefined") return;
  const attribution = captureSessionAttribution();
  if (!attribution) return;

  const payload = JSON.stringify({
    eventType,
    path: `${window.location.pathname}${window.location.search}`.slice(0, 500),
    locale: window.location.pathname.split("/")[1] || undefined,
    target: sanitizeAttributionValue(target),
    referrerHost: (() => {
      try {
        return document.referrer
          ? new URL(document.referrer).hostname
          : undefined;
      } catch {
        return undefined;
      }
    })(),
    ...attribution,
  });

  if (navigator.sendBeacon) {
    navigator.sendBeacon(
      "/api/attribution",
      new Blob([payload], { type: "application/json" }),
    );
    return;
  }
  void fetch("/api/attribution", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: payload,
    keepalive: true,
  });
}
