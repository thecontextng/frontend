// Google Analytics 4, loaded only after the visitor accepts analytics cookies.
// Active in production builds only, so local development visits aren't counted.
// NEXT_PUBLIC_GA_ID overrides the ID; set it to an empty string to turn analytics off.
// Without an ID nothing is loaded and the consent banner is not shown.

const DEFAULT_GA_ID = "G-KGVTQMCVWN";

export const GA_ID =
  process.env.NEXT_PUBLIC_GA_ID ??
  (process.env.NODE_ENV === "production" ? DEFAULT_GA_ID : "");

export type Consent = "granted" | "denied";

const CONSENT_KEY = "analytics_consent";
const CONSENT_EVENT = "analytics-consent-change";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function readConsent(): Consent | null {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function subscribeConsent(callback: () => void) {
  window.addEventListener(CONSENT_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CONSENT_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function setConsent(consent: Consent | null) {
  const wasGranted = readConsent() === "granted";
  try {
    if (consent) window.localStorage.setItem(CONSENT_KEY, consent);
    else window.localStorage.removeItem(CONSENT_KEY);
  } catch {
    // Storage unavailable: the choice only lasts for this page view.
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));

  if (wasGranted && consent !== "granted") {
    // Withdrawn: stop GA, remove its cookies, and reload so the script is gone.
    window.gtag?.("consent", "update", { analytics_storage: "denied" });
    deleteGaCookies();
    window.location.reload();
  }
}

function deleteGaCookies() {
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (name !== "_ga" && !name.startsWith("_ga_")) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
}

export function analyticsEnabled() {
  return Boolean(GA_ID) && typeof window !== "undefined" && readConsent() === "granted";
}

let initialised = false;

/** Sets up gtag and loads the GA script once, if consent has been given. */
export function ensureAnalytics() {
  if (initialised || !analyticsEnabled()) return initialised;
  initialised = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js expects the arguments object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(script);
  return true;
}

/** Sends a GA4 event; does nothing without consent or a measurement ID. */
export function trackEvent(name: string, params: Record<string, string | number> = {}) {
  if (!ensureAnalytics()) return;
  window.gtag!("event", name, params);
}
