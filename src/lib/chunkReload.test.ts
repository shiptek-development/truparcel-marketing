/**
 * Tests for src/lib/chunkReload.ts — the stale-chunk detection + guarded
 * auto-reload used by ChunkErrorBoundary and the vite:preloadError listener
 * in main.tsx.
 *
 * Why pin this in tests:
 *   - The reload guard is the only thing standing between "recovers
 *     silently" and "reload-loops the visitor's tab forever" if a deploy is
 *     genuinely broken. Pin that it fires once, not repeatedly.
 *   - The message pattern is what routes an error to auto-reload vs. the
 *     visible fallback screen — too broad and real bugs get silently
 *     reloaded away; too narrow and visitors see an avoidable error.
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { isChunkLoadError, reloadOnceForStaleChunk } from './chunkReload';

describe('isChunkLoadError', () => {
  it('matches known chunk/module-load failure messages', () => {
    expect(
      isChunkLoadError('Failed to fetch dynamically imported module: https://truparcel.com/assets/page-abc.js')
    ).toBe(true);
    expect(isChunkLoadError('error loading dynamically imported module')).toBe(true);
    expect(isChunkLoadError('Importing a module script failed')).toBe(true);
    expect(isChunkLoadError('Unable to preload CSS for /assets/x.css')).toBe(true);
  });

  it('is case-insensitive', () => {
    expect(isChunkLoadError('FAILED TO FETCH DYNAMICALLY IMPORTED MODULE')).toBe(true);
  });

  it('does not match unrelated errors', () => {
    expect(isChunkLoadError("Cannot read properties of undefined (reading 'foo')")).toBe(false);
    expect(isChunkLoadError('Network Error')).toBe(false);
    expect(isChunkLoadError(undefined)).toBe(false);
    expect(isChunkLoadError(null)).toBe(false);
    expect(isChunkLoadError('')).toBe(false);
  });
});

describe('reloadOnceForStaleChunk', () => {
  let reloadSpy: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    sessionStorage.clear();
    reloadSpy = vi.fn();
    Object.defineProperty(window, 'location', {
      configurable: true,
      value: { ...window.location, reload: reloadSpy },
    });
  });

  it('reloads on the first call and reports it did', () => {
    const result = reloadOnceForStaleChunk();
    expect(result).toBe(true);
    expect(reloadSpy).toHaveBeenCalledTimes(1);
  });

  it('does not reload again within the retry window', () => {
    reloadOnceForStaleChunk();
    const result = reloadOnceForStaleChunk();
    expect(result).toBe(false);
    expect(reloadSpy).toHaveBeenCalledTimes(1);
  });
});
