import config from "@payload-config";
import { getPayload } from "payload";
import { NextRequest, NextResponse } from "next/server";
import {
  APPLICATION_COLLECTIONS,
  validateApplicationInput,
} from "@/lib/application-forms";

export async function POST(request: NextRequest) {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "same-site") {
    return NextResponse.json(
      { error: "cross-site request rejected" },
      { status: 403 },
    );
  }

  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid JSON" }, { status: 400 });
  }

  const result = validateApplicationInput(input);
  if (!result.success) {
    return NextResponse.json(
      { error: "invalid application", fields: result.errors },
      { status: 400 },
    );
  }
  if (result.data.website) return new NextResponse(null, { status: 204 });

  const { formType, attribution, website: _website, ...data } = result.data;
  void _website;
  const payload = await getPayload({ config });
  await payload.create({
    collection: APPLICATION_COLLECTIONS[formType],
    overrideAccess: true,
    data: { status: "new", ...data, ...attribution },
  });

  return NextResponse.json({ ok: true }, { status: 201 });
}
