/**
 * Tests for src/lib/attribution.ts — first-touch attribution capture.
 *
 * Why pin this in tests:
 *   - The whole point of session-scoped capture is that the *first* call
 *     wins. A regression where every call re-captures would silently
 *     overwrite real attribution with internal-navigation data.
 *   - The formatted string is what lands in the internal team's inbox.
 *     Field ordering and the "Direct visit" fallback are user-facing for
 *     them; pin the shape.
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { getAttribution, formatAttribution, _resetAttribution } from './attribution';

const originalReferrer = Object.getOwnPropertyDescriptor(Document.prototype, 'referrer');

function setReferrer(value: string) {
  Object.defineProperty(document, 'referrer', { configurable: true, get: () => value });
}

function setLocation(href: string) {
  window.history.replaceState({}, '', href);
}

beforeEach(() => {
  sessionStorage.clear();
  _resetAttribution();
  setReferrer('');
  setLocation('/');
});

afterEach(() => {
  if (originalReferrer) {
    Object.defineProperty(Document.prototype, 'referrer', originalReferrer);
  }
});

describe('getAttribution()', () => {
  it('captures referrer, landing path, and utm_* params on first call', () => {
    setReferrer('https://www.google.com/');
    setLocation('/services/refund-auditing?utm_source=google&utm_medium=cpc&utm_campaign=brand');

    const attr = getAttribution();

    expect(attr).not.toBeNull();
    expect(attr!.referrer).toBe('https://www.google.com/');
    expect(attr!.landingUrl).toBe('/services/refund-auditing?utm_source=google&utm_medium=cpc&utm_campaign=brand');
    expect(attr!.utm).toEqual({
      utm_source: 'google',
      utm_medium: 'cpc',
      utm_campaign: 'brand',
    });
  });

  it('returns the same snapshot on subsequent calls even after navigation', () => {
    setReferrer('https://www.google.com/');
    setLocation('/services/refund-auditing?utm_source=google');
    const first = getAttribution();

    // Simulate user clicking around the site — referrer + URL change but
    // attribution must stay pinned to the original landing.
    setReferrer('');
    setLocation('/contact');
    const second = getAttribution();

    expect(second).toEqual(first);
    expect(second!.landingUrl).toBe('/services/refund-auditing?utm_source=google');
  });

  it('records empty referrer and empty utm map for a direct visit', () => {
    setReferrer('');
    setLocation('/');
    const attr = getAttribution();
    expect(attr!.referrer).toBe('');
    expect(attr!.utm).toEqual({});
  });

  it('ignores utm_* values that are present but empty', () => {
    setLocation('/?utm_source=&utm_medium=email');
    const attr = getAttribution();
    expect(attr!.utm).toEqual({ utm_medium: 'email' });
  });
});

describe('formatAttribution()', () => {
  it('returns "Direct visit" when there is no referrer and no UTM tags', () => {
    const result = formatAttribution({
      referrer: '',
      landingUrl: '/',
      utm: {},
      capturedAt: '2026-05-21T15:00:00Z',
    });
    expect(result).toBe('Direct visit (no referrer, no UTM tags)\nLanding page: /');
  });

  it('combines utm_source + utm_medium on a single "Source:" line', () => {
    const result = formatAttribution({
      referrer: '',
      landingUrl: '/contact',
      utm: { utm_source: 'google', utm_medium: 'cpc' },
      capturedAt: '2026-05-21T15:00:00Z',
    });
    expect(result).toContain('Source: google / cpc');
  });

  it('includes referrer when present', () => {
    const result = formatAttribution({
      referrer: 'https://news.example.com/article',
      landingUrl: '/blog/some-post',
      utm: {},
      capturedAt: '2026-05-21T15:00:00Z',
    });
    expect(result).toContain('Referrer: https://news.example.com/article');
    expect(result).not.toContain('Direct visit');
  });

  it('renders campaign / content / term lines only when set', () => {
    const result = formatAttribution({
      referrer: 'https://www.google.com/',
      landingUrl: '/services/refund-auditing',
      utm: {
        utm_source: 'google',
        utm_campaign: 'q2-launch',
        utm_content: 'ad-variant-a',
      },
      capturedAt: '2026-05-21T15:00:00Z',
    });
    expect(result).toContain('Campaign: q2-launch');
    expect(result).toContain('Content: ad-variant-a');
    expect(result).not.toContain('Term:');
  });

  it('returns an empty string when given null', () => {
    expect(formatAttribution(null)).toBe('');
  });
});
