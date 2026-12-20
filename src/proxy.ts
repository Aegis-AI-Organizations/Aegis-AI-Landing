import { NextResponse, type NextRequest } from "next/server";

const LOCALE_PREFIXED_ROUTES: Record<string, string> = {
  "/": "/fr",
  "/kubernetes": "/fr/kubernetes",
  "/devops-infogerance": "/fr/devops-infogerance",
};

export function proxy(request: NextRequest) {
  const destination = LOCALE_PREFIXED_ROUTES[request.nextUrl.pathname];
  return NextResponse.redirect(new URL(destination, request.url));
}
export const config = {
  matcher: ["/", "/kubernetes", "/devops-infogerance"],
};
