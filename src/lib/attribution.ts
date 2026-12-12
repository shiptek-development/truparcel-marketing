/**
 * First-touch attribution capture for the contact form.
 *
 * On first call (per browser session), this snapshots the referrer, the
 * landing URL on the TruParcel site, and any utm_* parameters present on that
 * URL, then stores them in sessionStorage. Subsequent calls return the
 * same snapshot regardless of where the user has navigated since — so the
 * referral string that ships with a contact-form submission reflects how
 * they actually arrived, not whichever internal page they happened to
 * submit from.
 *
 * Session-scoped on purpose: a returning visitor in a fresh browser
 * session is a fresh attribution event, not stale data from last week.
 */

const STORAGE_KEY = 'truparcel_attribution';

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;
type UtmKey = (typeof UTM_KEYS)[number];

export interface Attribution {
  /** document.referrer at first page load. Empty string for direct visits. */
  referrer: string;
  /** Path + search the user landed on (e.g. "/services/refund-auditing?utm_source=google"). */
  landingUrl: string;
  /** Captured utm_* params, keyed by lowercased name. Empty object if none were present. */
  utm: Partial<Record<UtmKey, string>>;
  /** ISO timestamp the attribution was captured. */
  capturedAt: string;
}

function readStored(): Attribution | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Attribution;
    // Minimal shape check to defend against malformed payloads from another tab.
    if (typeof parsed.referrer !== 'string' || typeof parsed.landingUrl !== 'string') return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeStored(value: Attribution): void {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    // sessionStorage can be unavailable in private modes or quota-bound.
    // Attribution is nice-to-have, not load-bearing — swallow and move on.
  }
}

function captureFresh(): Attribution {
  const url = new URL(window.location.href);
  const utm: Partial<Record<UtmKey, string>> = {};
  for (const key of UTM_KEYS) {
    const value = url.searchParams.get(key);
    if (value) utm[key] = value;
  }
  return {
    referrer: document.referrer,
    landingUrl: url.pathname + url.search,
    utm,
    capturedAt: new Date().toISOString(),
  };
}

/**
 * Returns the session's first-touch attribution, capturing it on first call.
 * Safe to call in non-browser contexts — returns null when window is undefined.
 */
export function getAttribution(): Attribution | null {
  if (typeof window === 'undefined') return null;
  const existing = readStored();
  if (existing) return existing;
  const fresh = captureFresh();
  writeStored(fresh);
  return fresh;
}

/**
 * Formats an attribution into a human-readable multi-line string suitable
 * for an internal notification email. Returns an empty string if no
 * meaningful attribution data is present.
 */
export function formatAttribution(attr: Attribution | null): string {
  if (!attr) return '';

  const lines: string[] = [];
  const utmSource = attr.utm.utm_source;
  const utmMedium = attr.utm.utm_medium;

  if (utmSource || utmMedium) {
    const sourcePart = [utmSource, utmMedium].filter(Boolean).join(' / ');
    lines.push(`Source: ${sourcePart}`);
  }
  if (attr.utm.utm_campaign) lines.push(`Campaign: ${attr.utm.utm_campaign}`);
  if (attr.utm.utm_content) lines.push(`Content: ${attr.utm.utm_content}`);
  if (attr.utm.utm_term) lines.push(`Term: ${attr.utm.utm_term}`);

  if (attr.referrer) {
    lines.push(`Referrer: ${attr.referrer}`);
  } else if (lines.length === 0) {
    lines.push('Direct visit (no referrer, no UTM tags)');
  }

  if (attr.landingUrl) lines.push(`Landing page: ${attr.landingUrl}`);

  return lines.join('\n');
}

/** Test-only: forget the cached attribution so the next call captures fresh. */
export function _resetAttribution(): void {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
