/**
 * 2026-12-04: Meta Pixel for the whole Partners site. The base code
 * (init + PageView on every page and route change) is in
 * components/MetaPixel.tsx, mounted in the root layout. Needs
 * NEXT_PUBLIC_META_PIXEL_ID in this project's Vercel env; without it
 * every call here is a no-op (logged in dev). Use the same pixel ID as
 * levronlabs.com if the ads run from the same ad account.
 */
type Fbq = (...args: unknown[]) => void;
declare global {
  interface Window {
    fbq?: Fbq;
  }
}

export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";

function send(kind: "track" | "trackCustom", name: string, props?: Record<string, unknown>, tries = 0) {
  try {
    if (typeof window === "undefined") return;
    if (META_PIXEL_ID && window.fbq) {
      window.fbq(kind, name, props);
      return;
    }
    // The base code loads afterInteractive, so an event fired on mount can
    // beat it. Wait for fbq for up to ~5s rather than dropping the event.
    if (META_PIXEL_ID && tries < 25) {
      window.setTimeout(() => send(kind, name, props, tries + 1), 200);
      return;
    }
    if (process.env.NODE_ENV === "development") {
      console.debug(`[meta-pixel ${kind}] ${name}`, props ?? {});
    }
  } catch {
    // Analytics must never break the page.
  }
}

/** Standard events (ViewContent, Schedule, Lead...). */
export const trackMeta = (name: string, props?: Record<string, unknown>) => send("track", name, props);
/** Custom events (VSL25/50/75, CallCTAClick). */
export const trackMetaCustom = (name: string, props?: Record<string, unknown>) => send("trackCustom", name, props);

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"] as const;
const UTM_STORE = "levron-utm";

/** utm_* and fbclid off the landing URL, kept for the visit, as one line. */
export function readUtm(): string {
  if (typeof window === "undefined") return "";
  try {
    const params = new URLSearchParams(window.location.search);
    const found = UTM_KEYS.filter((k) => params.get(k)).map((k) => `${k}=${params.get(k)!.slice(0, 120)}`);
    if (found.length) {
      const line = found.join(" · ");
      window.sessionStorage.setItem(UTM_STORE, line);
      return line;
    }
    return window.sessionStorage.getItem(UTM_STORE) ?? "";
  } catch {
    return "";
  }
}
