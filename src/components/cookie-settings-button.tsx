"use client";

import { setConsent } from "@/lib/analytics";

/** Clears the stored analytics choice so the consent banner asks again. */
export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => setConsent(null)}
      className="rounded-md border border-border px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-foreground/5"
    >
      Change cookie settings
    </button>
  );
}
