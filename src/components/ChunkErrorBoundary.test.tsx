/**
 * Tests for ChunkErrorBoundary.
 *
 * Why pin this in tests:
 *   - This boundary is what stands between a stale-chunk 404 (routine,
 *     happens on every deploy) and a visitor seeing a blank white page.
 *     Pin that the recognized case reloads automatically.
 *   - Pin that an *unrecognized* error does NOT auto-reload — that path
 *     exists so a real bug shows a visible fallback instead of silently
 *     reload-looping and hiding the error from whoever needs to see it.
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ChunkErrorBoundary } from './ChunkErrorBoundary';

function Bomb({ message }: { message: string }): never {
  throw new Error(message);
}

describe('ChunkErrorBoundary', () => {
  let reloadSpy: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    sessionStorage.clear();
    reloadSpy = vi.fn();
    Object.defineProperty(window, 'location', {
      configurable: true,
      value: { ...window.location, reload: reloadSpy },
    });
    // React logs caught errors to console.error; silence the expected noise.
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  it('reloads once when a lazy route chunk fails to load', () => {
    render(
      <ChunkErrorBoundary>
        <Bomb message="Failed to fetch dynamically imported module: /assets/page-abc.js" />
      </ChunkErrorBoundary>
    );

    expect(reloadSpy).toHaveBeenCalledTimes(1);
  });

  it('shows a static fallback with a manual reload button for other errors', () => {
    render(
      <ChunkErrorBoundary>
        <Bomb message="Cannot read properties of undefined (reading 'foo')" />
      </ChunkErrorBoundary>
    );

    expect(reloadSpy).not.toHaveBeenCalled();
    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /reload page/i })).toBeInTheDocument();
  });

  it('renders children normally when nothing throws', () => {
    render(
      <ChunkErrorBoundary>
        <div>All good</div>
      </ChunkErrorBoundary>
    );

    expect(screen.getByText('All good')).toBeInTheDocument();
  });
});
