import type { Metadata } from "next";
import { StaticPage } from "@/components/static-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How thecontext collects, uses, and protects your information.",
};

export default function PrivacyPage() {
  return (
    <StaticPage title="Privacy Policy" description="Last updated: December 2026">
      <p>
        This Privacy Policy explains how thecontext, published by Context Media Nigeria (&ldquo;
        thecontext,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;), collects, uses, and protects
        information when you use this website. We are based at Queen Palm Street, Karu Federal
        Housing, Abuja, Nigeria, and this policy is written to meet the requirements of the
        Nigeria Data Protection Act, 2023 (&ldquo;NDPA&rdquo;).
      </p>

      <h2>Information we collect</h2>
      <p>We keep the data we collect to what we actually need to run the site:</p>
      <ul>
        <li>
          <strong>Newsletter sign-up:</strong> if you subscribe, we store your email address and
          the date you subscribed, so we can send you updates when we publish new stories.
        </li>
        <li>
          <strong>Contact by email:</strong> if you email us directly, we see whatever you send
          us (your address, name if given, and message content) in our inbox, to respond to you.
        </li>
        <li>
          <strong>Admin accounts:</strong> our editorial staff have login accounts (email, name,
          and a securely hashed password) used only to manage the site&apos;s content.
        </li>
        <li>
          <strong>Basic server logs:</strong> like most websites, our hosting infrastructure
          automatically logs IP address, browser type, and pages requested, for security and
          reliability purposes.
        </li>
        <li>
          <strong>Readership analytics (only with your consent):</strong> if you accept analytics
          cookies, we use Google Analytics 4 to measure how our stories are read — which pages
          you view, how long you stay, how far you scroll, the site that referred you, your
          approximate location (city or country), and your device and browser type. Google
          Analytics does not log or store your full IP address. We have turned off Google
          Signals and advertising features, and we do not use this data to identify you.
        </li>
      </ul>
      <p>
        We do not run advertising trackers on this site, and we do not sell or rent your
        personal information to anyone.
      </p>

      <h2>How we use your information</h2>
      <p>
        We use the information above to operate the site, send newsletter updates you&apos;ve
        opted into, respond to messages you send us, keep the site secure and reliable, and
        (with your consent) understand which stories people read so we can improve our
        journalism.
      </p>

      <h2>Cookies and local storage</h2>
      <p>
        thecontext does not use cookies for advertising. If you accept analytics cookies, Google
        Analytics sets cookies to count visits and tell new readers from returning ones; if you
        decline, no analytics cookies are set and Google Analytics is not loaded. We also use
        your browser&apos;s local storage (not cookies) to remember your light/dark theme
        preference, your cookie choice, and to keep admin staff signed in — this data stays on
        your device. You can change your choice at any time on our{" "}
        <a href="/cookies">Cookie Policy</a> page.
      </p>
      <p>
        Some articles embed videos from YouTube. When a YouTube player is loaded or played,
        Google/YouTube may set cookies on your device under their own privacy policy, outside our
        control. See our <a href="/cookies">Cookie Policy</a> for details.
      </p>

      <h2>Sharing of information</h2>
      <p>
        We do not sell your personal information. We may share information with service
        providers who help us operate the Service (for example, our hosting and database
        providers, and Google, which provides Google Analytics if you consent to it), or when
        required by law. Google may process analytics data outside Nigeria under its own data
        protection safeguards; see{" "}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
          Google&apos;s Privacy Policy
        </a>
        .
      </p>

      <h2>Your rights</h2>
      <p>
        Under the NDPA, you have the right to know what personal data we hold about you, to
        request a copy of it, to have it corrected, to have it deleted, and to withdraw consent
        (for example, unsubscribing from our newsletter, or turning off analytics cookies on our
        Cookie Policy page, at any time). To exercise any of these
        rights, contact us through our <a href="/contact">Contact</a> page. If you believe we
        have not handled your data properly, you may also lodge a complaint with the Nigeria
        Data Protection Commission (NDPC).
      </p>

      <h2>Data retention</h2>
      <p>
        We retain personal information only as long as necessary for the purposes described in
        this policy — for example, a newsletter subscription until you unsubscribe — unless a
        longer retention period is required by law.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Material changes will be reflected
        by updating the date at the top of this page.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy, or requests about your data, can be sent through our{" "}
        <a href="/contact">Contact</a> page or to{" "}
        <a href="mailto:thecontextng@gmail.com">thecontextng@gmail.com</a>.
      </p>
    </StaticPage>
  );
}
