import type { Metadata } from "next";
import { CookieSettingsButton } from "@/components/cookie-settings-button";
import { StaticPage } from "@/components/static-page";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How thecontext uses cookies and local storage.",
};

export default function CookiesPage() {
  return (
    <StaticPage title="Cookie Policy" description="Last updated: December 2026">
      <p>
        This page explains how thecontext uses cookies and similar technologies. It should be
        read together with our <a href="/privacy">Privacy Policy</a>.
      </p>

      <h2>Analytics cookies (only with your consent)</h2>
      <p>
        When you first visit, we ask whether you accept analytics cookies. If you accept, we load{" "}
        <strong>Google Analytics 4</strong>, which sets the following first-party cookies so we
        can count how many people read each story and tell new readers from returning ones:
      </p>
      <ul>
        <li>
          <code>_ga</code> — distinguishes one browser from another. Expires after 2 years.
        </li>
        <li>
          <code>_ga_&lt;ID&gt;</code> — keeps track of your current visit. Expires after 2 years.
        </li>
      </ul>
      <p>
        If you decline, Google Analytics is not loaded and these cookies are not set. We do not
        use advertising cookies, and we have turned off Google&apos;s advertising features and
        Google Signals.
      </p>
      <p>
        You can change your choice at any time. Choosing again below removes the analytics
        cookies and shows the consent banner again:
      </p>
      <p>
        <CookieSettingsButton />
      </p>

      <h2>Local storage</h2>
      <p>
        We also use your browser&apos;s <strong>local storage</strong> — a similar but separate
        mechanism — to:
      </p>
      <ul>
        <li>Remember whether you prefer light or dark mode.</li>
        <li>Remember your analytics cookie choice, so we don&apos;t ask on every visit.</li>
        <li>Keep editorial staff signed in to the admin panel.</li>
      </ul>
      <p>
        This data stays on your device, is never transmitted to us or any third party, and
        contains no tracking information. Because it is strictly necessary for the site to
        function as you&apos;d expect, it does not require consent.
      </p>

      <h2>Third-party cookies from embedded video</h2>
      <p>
        Some articles include embedded YouTube videos. We use YouTube&apos;s privacy-enhanced
        embed mode, which limits cookie use until you actually interact with the player. If you
        play an embedded video, Google/YouTube may set their own cookies on your device under{" "}
        <a
          href="https://policies.google.com/privacy"
          target="_blank"
          rel="noreferrer"
        >
          Google&apos;s Privacy Policy
        </a>
        , outside our control.
      </p>

      <h2>Controlling cookies</h2>
      <p>
        You can clear or block cookies and local storage at any time through your browser
        settings. Blocking local storage may reset your theme preference and cookie choice or
        sign you out of the admin panel; it will not affect your ability to read articles.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy can be sent through our <a href="/contact">Contact</a> page.
      </p>
    </StaticPage>
  );
}
