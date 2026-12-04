"use client";

import { useEffect } from "react";
import { trackMeta, trackMetaCustom } from "@/lib/metaPixel";

/**
 * Construction call page events (the base pixel and PageView come from
 * components/MetaPixel.tsx in the root layout): ViewContent once, and
 * every click on a link to #book as CallCTAClick with where on the page
 * it was (`data-cta-where` on a parent, else the section id).
 */
export function CallPixel({ funnel, headline }: { funnel: string; headline: string }) {
  useEffect(() => {
    trackMeta("ViewContent", { content_category: "business-automation-opportunity-call", content_ids: [funnel], headline });
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href="#book"]');
      if (!link) return;
      const where =
        link.closest("[data-cta-where]")?.getAttribute("data-cta-where") ?? link.closest("section[id]")?.id ?? "page";
      trackMetaCustom("CallCTAClick", { content_ids: [funnel], where, headline });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [funnel, headline]);
  return null;
}
