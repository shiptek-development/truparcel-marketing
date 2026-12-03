/**
 * Unit tests for worker/api/notify-404.ts.
 *
 * Bugs guarded against:
 *   - Per-hit 404 emails coming back (they were replaced by PigeonAI's weekly digest).
 *   - Bot 404s not being stored (the weekly digest and PigeonAI's 404 view include them).
 */
import { describe, it, expect, afterEach, vi } from 'vitest';
import { handleNotify404 } from './notify-404';
import type { Env, ExecutionContext } from '../types';

type Call = { url: string; body: Record<string, unknown> };

function stubFetch() {
  const calls: Call[] = [];
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string, init: RequestInit) => {
      calls.push({ url, body: init?.body ? JSON.parse(init.body as string) : {} });
      const status = 201;
      return { ok: status < 400, status, text: async () => '{}', json: async () => ({}) } as Response;
    }),
  );
  return calls;
}

const env = (overrides: Partial<Env> = {}) =>
  ({
    ASSETS: { fetch: () => Promise.resolve(new Response()) },
    POSTMARK_SERVER_TOKEN: 'token-123',
    PIGEONAI_INTAKE_SECRET: 'sek',
    ...overrides,
  }) as Env;

const post = (userAgent: string) =>
  new Request('https://truparcel.com/api/notify-404', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'cf-ipcountry': 'US' },
    body: JSON.stringify({ requestedUrl: 'https://truparcel.com/old-page', referrer: '', userAgent }),
  });

const HUMAN = 'Mozilla/5.0 (Macintosh) AppleWebKit/537.36 Chrome/131.0 Safari/537.36';

afterEach(() => vi.unstubAllGlobals());

describe('handleNotify404', () => {
  it('stores a human 404 without sending any email', async () => {
    const calls = stubFetch();
    const res = await handleNotify404(post(HUMAN), env());
    expect(res.status).toBe(200);
    expect(calls).toHaveLength(1);
    expect(calls.filter((c) => c.url.includes('postmarkapp'))).toHaveLength(0);
    const stored = calls.find((c) => c.url.endsWith('/api/public/website-intake/404s'));
    expect(stored?.body).toMatchObject({
      requestedUrl: 'https://truparcel.com/old-page',
      bot: false,
      emailed: false,
      country: 'US',
    });
  });

  it('stores a bot 404 flagged as bot', async () => {
    const calls = stubFetch();
    const res = await handleNotify404(post('Mozilla/5.0 (compatible; Googlebot/2.1)'), env());
    expect(res.status).toBe(200);
    expect(calls.filter((c) => c.url.includes('postmarkapp'))).toHaveLength(0);
    const stored = calls.find((c) => c.url.includes('website-intake/404s'));
    expect(stored?.body).toMatchObject({ bot: true, emailed: false });
  });

  it('works without a Postmark token', async () => {
    const calls = stubFetch();
    const res = await handleNotify404(post(HUMAN), env({ POSTMARK_SERVER_TOKEN: '' }));
    expect(res.status).toBe(200);
    expect(calls.find((c) => c.url.includes('website-intake/404s'))).toBeDefined();
  });

  it('rejects an invalid body', async () => {
    stubFetch();
    const bad = new Request('https://truparcel.com/api/notify-404', { method: 'POST', body: 'not json' });
    const res = await handleNotify404(bad, env());
    expect(res.status).toBe(400);
  });

  it('hands storage to ctx.waitUntil when a context is given', async () => {
    stubFetch();
    const waitUntil = vi.fn();
    const ctx = { waitUntil, passThroughOnException: () => {} } as ExecutionContext;
    await handleNotify404(post(HUMAN), env(), ctx);
    expect(waitUntil).toHaveBeenCalledTimes(1);
    await waitUntil.mock.calls[0][0];
  });
});
