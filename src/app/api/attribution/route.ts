import config from "@payload-config";
import { getPayload } from "payload";
import { NextRequest, NextResponse } from "next/server";
import {
  UTM_KEYS,
  sanitizeAttributionValue,
  type AttributionEventType,
} from "@/lib/attribution";

const EVENT_TYPES = new Set<AttributionEventType>([
  "attributed_page_view",
  "pilot_cta_click",
]);

function cleanPath(value: unknown) {
  if (typeof value !== "string") return undefined;
  const path = value.replace(/[\u0000-\u001f\u007f]/g, "").slice(0, 500);
  return path.startsWith("/") ? path : undefined;
}

export async function POST(request: NextRequest) {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "same-site") {
    return NextResponse.json(
      { error: "cross-site request rejected" },
      { status: 403 },
    );
  }

  let input: Record<string, unknown>;
  try {
    input = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "invalid JSON" }, { status: 400 });
  }

  const eventType = input.eventType;
  const path = cleanPath(input.path);
  if (
    typeof eventType !== "string" ||
    !EVENT_TYPES.has(eventType as AttributionEventType) ||
    !path
  ) {
    return NextResponse.json({ error: "invalid event" }, { status: 400 });
  }

  const attribution = Object.fromEntries(
    UTM_KEYS.flatMap((key) => {
      const value =
        typeof input[key] === "string"
          ? sanitizeAttributionValue(input[key] as string)
          : undefined;
      return value ? [[key, value]] : [];
    }),
  );
  if (!Object.keys(attribution).length) {
    return NextResponse.json({ error: "missing attribution" }, { status: 400 });
  }

  const payload = await getPayload({ config });
  await payload.create({
    collection: "attribution-events",
    overrideAccess: true,
    data: {
      eventType: eventType as AttributionEventType,
      path,
      locale:
        input.locale === "fr" || input.locale === "en"
          ? input.locale
          : undefined,
      target:
        typeof input.target === "string"
          ? sanitizeAttributionValue(input.target)
          : undefined,
      referrerHost:
        typeof input.referrerHost === "string"
          ? sanitizeAttributionValue(input.referrerHost)
          : undefined,
      ...attribution,
    },
  });

  return new NextResponse(null, { status: 204 });
}
