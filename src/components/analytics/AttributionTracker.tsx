"use client";

import { useEffect } from "react";
import {
  captureSessionAttribution,
  trackAttributionEvent,
} from "@/lib/attribution";

export function AttributionTracker() {
  useEffect(() => {
    const attribution = captureSessionAttribution();
    if (!attribution) return;

    const pageKey = `aegis:utm-page-view:${
      window.location.pathname
    }:${JSON.stringify(attribution)}`;
    if (sessionStorage.getItem(pageKey)) return;
    sessionStorage.setItem(pageKey, "1");
    trackAttributionEvent("attributed_page_view");
  }, []);

  return null;
}
