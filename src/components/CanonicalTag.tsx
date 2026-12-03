import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const CANONICAL_BASE = "https://truparcel.com";

/**
 * Injects and updates a <link rel="canonical"> tag on every route change.
 * Always points to the TruParcel domain (placeholder until DNS moves) regardless of which host is serving the page.
 */
export function CanonicalTag() {
  const { pathname } = useLocation();

  useEffect(() => {
    let normalizedPath = pathname;
    // Strip trailing slash for all paths except the root
    if (normalizedPath.length > 1 && normalizedPath.endsWith("/")) {
      normalizedPath = normalizedPath.slice(0, -1);
    }
    // Ensure root is exactly "/" for the base URL to become "https://truparcel.com/"
    if (normalizedPath === "") {
      normalizedPath = "/";
    }

    const canonical = `${CANONICAL_BASE}${normalizedPath}`;

    // Update Canonical tag
    let canonicalTag = document.querySelector<HTMLLinkElement>("link[rel='canonical']");
    if (!canonicalTag) {
      canonicalTag = document.createElement("link");
      canonicalTag.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.setAttribute("href", canonical);

    // Update Open Graph URL tag
    let ogUrlTag = document.querySelector<HTMLMetaElement>("meta[property='og:url']");
    if (!ogUrlTag) {
      ogUrlTag = document.createElement("meta");
      ogUrlTag.setAttribute("property", "og:url");
      document.head.appendChild(ogUrlTag);
    }
    ogUrlTag.setAttribute("content", canonical);
  }, [pathname]);

  return null;
}

/**
 * Scrolls to the top of the page on every route change.
 * React Router preserves scroll position by default — this overrides that behavior.
 */
function smoothScrollTo(targetY: number, duration: number) {
  const startY = window.scrollY;
  const distance = targetY - startY;
  const startTime = performance.now();

  function step(currentTime: number) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // ease-in-out cubic
    const ease =
      progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;

    window.scrollTo(0, startY + distance * ease);

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          smoothScrollTo(top, 900);
        }
      }, 0);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}
