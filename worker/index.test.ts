/**
 * Host handling in the Worker entry point: www.truparcel.com must 301 to the apex,
 * keeping path and query, so there is a single canonical host.
 */
import { describe, it, expect, vi } from 'vitest';
import worker from './index';
import type { Env, ExecutionContext } from './types';

const ctx = { waitUntil: vi.fn(), passThroughOnException: vi.fn() } as unknown as ExecutionContext;

function envWithAssets(): Env {
  return {
    ASSETS: { fetch: vi.fn(async () => new Response('asset', { headers: { 'content-type': 'image/png' } })) },
  } as unknown as Env;
}

describe('worker host handling', () => {
  it('301s www to the apex, keeping path and query', async () => {
    const env = envWithAssets();
    const res = await worker.fetch(new Request('https://www.truparcel.com/about?utm_source=x'), env, ctx);
    expect(res.status).toBe(301);
    expect(res.headers.get('location')).toBe('https://truparcel.com/about?utm_source=x');
    expect(res.headers.get('x-robots-tag')).toContain('noindex');
    expect(env.ASSETS.fetch).not.toHaveBeenCalled();
  });

  it('serves the apex normally', async () => {
    const env = envWithAssets();
    const res = await worker.fetch(new Request('https://truparcel.com/logo.png'), env, ctx);
    expect(res.status).toBe(200);
    expect(env.ASSETS.fetch).toHaveBeenCalledOnce();
  });
});
