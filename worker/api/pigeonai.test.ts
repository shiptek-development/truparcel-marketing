/**
 * Unit tests for worker/api/pigeonai.ts — forwarding website records to PigeonAI's
 * website-intake module.
 *
 * Bugs guarded against:
 *   - Sending records without the shared secret (PigeonAI would 401 every one).
 *   - A PigeonAI outage throwing and breaking the visitor's request / the team email.
 *   - Double slashes when PIGEONAI_API_BASE has a trailing slash.
 */
import { describe, it, expect, afterEach, vi } from 'vitest';
import { forwardToPigeonAI, countryOf, isUuid, DEFAULT_PIGEONAI_API_BASE } from './pigeonai';
import type { Env } from '../types';

const env = (overrides: Partial<Env> = {}) =>
  ({ ASSETS: { fetch: () => Promise.resolve(new Response()) }, PIGEONAI_INTAKE_SECRET: 'sek', ...overrides }) as Env;

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('forwardToPigeonAI', () => {
  it('posts JSON with the secret header to the default API base', async () => {
    const fetchFn = vi.fn(async () => ({ ok: true, status: 201, text: async () => '' }) as Response);
    vi.stubGlobal('fetch', fetchFn);

    const res = await forwardToPigeonAI(env(), '/404s', { requestedUrl: 'https://truparcel.com/x' });

    expect(res).toEqual({ stored: true });
    const [url, init] = fetchFn.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe(`${DEFAULT_PIGEONAI_API_BASE}/api/public/website-intake/404s`);
    expect(init.method).toBe('POST');
    expect((init.headers as Record<string, string>)['X-Intake-Secret']).toBe('sek');
    // Every record is stamped with this site so PigeonAI can tell TruParcel from ShipRx.
    expect(JSON.parse(init.body as string)).toEqual({ requestedUrl: 'https://truparcel.com/x', site: 'truparcel' });
  });

  it('honours PIGEONAI_API_BASE without doubling slashes', async () => {
    const fetchFn = vi.fn(async () => ({ ok: true, status: 201, text: async () => '' }) as Response);
    vi.stubGlobal('fetch', fetchFn);
    await forwardToPigeonAI(env({ PIGEONAI_API_BASE: 'http://localhost:8080/' }), '/contact-submissions', {});
    expect((fetchFn.mock.calls[0] as unknown as [string])[0]).toBe('http://localhost:8080/api/public/website-intake/contact-submissions');
  });

  it('skips the call entirely when no secret is configured', async () => {
    const fetchFn = vi.fn();
    vi.stubGlobal('fetch', fetchFn);
    const res = await forwardToPigeonAI(env({ PIGEONAI_INTAKE_SECRET: '' }), '/404s', {});
    expect(res).toMatchObject({ stored: false, skipped: true });
    expect(fetchFn).not.toHaveBeenCalled();
  });

  it('reports (never throws) on non-2xx and network errors', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false, status: 503, text: async () => 'down' }) as Response));
    expect(await forwardToPigeonAI(env(), '/404s', {})).toEqual({ stored: false, error: 'PigeonAI 503: down' });

    vi.stubGlobal('fetch', vi.fn(async () => { throw new Error('boom'); }));
    const res = await forwardToPigeonAI(env(), '/404s', {});
    expect(res.stored).toBe(false);
  });
});

describe('helpers', () => {
  it('countryOf reads CF-IPCountry and ignores XX', () => {
    expect(countryOf(new Request('https://x', { headers: { 'cf-ipcountry': 'SG' } }))).toBe('SG');
    expect(countryOf(new Request('https://x', { headers: { 'cf-ipcountry': 'XX' } }))).toBeUndefined();
    expect(countryOf(new Request('https://x'))).toBeUndefined();
  });

  it('isUuid accepts v4 ids only in canonical form', () => {
    expect(isUuid('3f2b8c1e-9a4d-4c6e-8b7a-1d2e3f4a5b6c')).toBe(true);
    expect(isUuid('not-a-uuid')).toBe(false);
    expect(isUuid(undefined)).toBe(false);
  });
});
