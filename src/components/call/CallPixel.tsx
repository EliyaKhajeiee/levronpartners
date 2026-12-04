"use client";

import Script from "next/script";
import { useEffect } from "react";
import { META_PIXEL_ID, trackMeta, trackMetaCustom } from "@/lib/metaPixel";

/**
 * Loads the Meta Pixel (PageView), fires ViewContent once, and reports
 * every click on a link to #book as CallCTAClick with where on the page it
 * was (`data-cta-where` on a parent, else the section id).
 */
export function CallPixel({ funnel, headline }: { funnel: string; headline: string }) {
  useEffect(() => {
    // With a pixel ID, ViewContent goes out from the base code below (fbq
    // may not exist yet when this effect runs). Without one, log it in dev.
    if (!META_PIXEL_ID) trackMeta("ViewContent", { content_category: "business-automation-opportunity-call", content_ids: [funnel], headline });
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

  if (!META_PIXEL_ID) return null;
  return (
    <Script id="meta-pixel" strategy="afterInteractive">
      {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');fbq('track', 'PageView');
fbq('track', 'ViewContent', ${JSON.stringify({ content_category: "business-automation-opportunity-call", content_ids: [funnel], headline })});`}
    </Script>
  );
}
