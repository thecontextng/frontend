"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import {
  GA_ID,
  ensureAnalytics,
  readConsent,
  setConsent,
  subscribeConsent,
  type Consent,
} from "@/lib/analytics";

const serverConsent = (): Consent | null => "denied";

/**
 * Asks for consent to Google Analytics and loads it once accepted.
 * Without a measurement ID configured, nothing is shown or loaded.
 */
export function CookieNotice() {
  const consent = useSyncExternalStore(subscribeConsent, readConsent, serverConsent);
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  useEffect(() => {
    if (consent === "granted" && !isAdmin) ensureAnalytics();
  }, [consent, isAdmin]);

  if (!GA_ID || consent !== null || isAdmin) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card px-6 py-4 text-sm text-foreground"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted">
          With your permission, we use Google Analytics cookies to count how many people read
          our stories. We don&apos;t use advertising cookies. See our{" "}
          <a href="/cookies" className="text-accent hover:underline">
            Cookie Policy
          </a>
          .
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => setConsent("denied")}
            className="rounded-md border border-border px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-foreground/5"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => setConsent("granted")}
            className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
