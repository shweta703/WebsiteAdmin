import { applyContent, ensureLiveImpactNav, getDefaultContent } from "@/lib/contentRegistry";

/** Written by the admin panel (public/api/content.php). Missing until the first save. */
export const LIVE_CONTENT_URL = "/data/content.json";

let pending: Promise<boolean> | null = null;

/** Fetch content saved in the admin panel and apply it. Resolves true when the page must re-render. */
export function loadLiveContent(): Promise<boolean> {
  if (!pending) {
    getDefaultContent();
    pending = fetch(`${LIVE_CONTENT_URL}?v=${Date.now()}`, { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((saved) => {
        const changed = saved ? applyContent(saved) : false;
        ensureLiveImpactNav();
        return changed;
      })
      .catch(() => {
        ensureLiveImpactNav();
        return false;
      });
  }
  return pending;
}
