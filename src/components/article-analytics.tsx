"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

const READ_SCROLL_RATIO = 0.75;
const READ_SECONDS = 30;

/**
 * Sends `article_view` when an article opens, and `article_read` once the
 * reader scrolls 75% of the way through it or stays for 30 seconds.
 * Both are no-ops unless the visitor accepted analytics cookies.
 */
export function ArticleAnalytics({
  slug,
  category,
  author,
  publishedAt,
}: {
  slug: string;
  category: string;
  author: string;
  publishedAt: string;
}) {
  useEffect(() => {
    const params = {
      article_slug: slug,
      article_category: category,
      article_author: author,
      article_published: publishedAt.slice(0, 10),
    };
    trackEvent("article_view", params);

    let sent = false;
    const sendRead = (trigger: string) => {
      if (sent) return;
      sent = true;
      trackEvent("article_read", { ...params, read_trigger: trigger });
      cleanup();
    };

    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0 || window.scrollY / scrollable >= READ_SCROLL_RATIO) sendRead("scroll");
    };
    const timer = window.setTimeout(() => sendRead("time"), READ_SECONDS * 1000);
    window.addEventListener("scroll", onScroll, { passive: true });

    function cleanup() {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    }
    return cleanup;
  }, [slug, category, author, publishedAt]);

  return null;
}
