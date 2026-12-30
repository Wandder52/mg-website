// Google Analytics 4. Paste the Measurement ID (looks like G-XXXXXXXXXX) here.
// While it is empty, no analytics code is loaded on the site.
export const GA_ID = "";

// Google Search Console verification code (the content="..." part of the HTML tag).
// Leave empty if the site is verified through DNS instead.
export const GOOGLE_SITE_VERIFICATION = "";

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

/** Sends a GA4 event. Does nothing when analytics is not set up. Never pass personal data here. */
export function track(event: string, params: Record<string, string | number> = {}) {
  if (typeof window === "undefined") return;
  const w = window as GtagWindow;
  if (w.gtag) w.gtag("event", event, params);
}
