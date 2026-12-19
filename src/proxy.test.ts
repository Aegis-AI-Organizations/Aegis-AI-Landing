import { expect, it } from "vitest";
import { NextRequest } from "next/server";
import { proxy } from "./proxy";
it("redirects the root to French on the same origin", () => {
  const response = proxy(new NextRequest("https://example.com/"));
  expect(response.status).toBe(307);
  expect(response.headers.get("location")).toBe("https://example.com/fr");
});
it("redirects the bare /kubernetes route to its French locale", () => {
  const response = proxy(new NextRequest("https://example.com/kubernetes"));
  expect(response.status).toBe(307);
  expect(response.headers.get("location")).toBe(
    "https://example.com/fr/kubernetes",
  );
});
it("redirects the bare /devops-infogerance route to its French locale", () => {
  const response = proxy(
    new NextRequest("https://example.com/devops-infogerance"),
  );
  expect(response.status).toBe(307);
  expect(response.headers.get("location")).toBe(
    "https://example.com/fr/devops-infogerance",
  );
});
