const STORAGE_KEY = "chunk-reload-attempted-at";
const RETRY_WINDOW_MS = 10_000;

// Matches the browser/Vite error messages produced when a hashed JS/CSS
// chunk 404s — almost always because a visitor's tab was already open when
// a new deploy replaced the build output, so the filename their bundle
// still references no longer exists on the server.
const CHUNK_ERROR_PATTERN =
  /failed to fetch dynamically imported module|error loading dynamically imported module|importing a module script failed|unable to preload css/i;

export function isChunkLoadError(message: string | null | undefined): boolean {
  if (!message) return false;
  return CHUNK_ERROR_PATTERN.test(message);
}

/**
 * Reload the page once to pick up the current build after a stale chunk
 * 404s. Guarded by sessionStorage so a genuinely broken deploy (chunk still
 * missing after reload) can't loop the tab forever — after one attempt
 * within the retry window, callers should fall back to a static message
 * instead of reloading again.
 *
 * Returns true if a reload was triggered, false if a recent attempt already
 * happened and the caller should show a fallback instead.
 */
export function reloadOnceForStaleChunk(): boolean {
  try {
    const lastAttempt = Number(sessionStorage.getItem(STORAGE_KEY) ?? 0);
    const now = Date.now();
    if (now - lastAttempt < RETRY_WINDOW_MS) {
      return false;
    }
    sessionStorage.setItem(STORAGE_KEY, String(now));
  } catch {
    // Private browsing / storage disabled — fall through and reload anyway.
    // Worst case is a single extra reload, not a loop, since this path only
    // runs once per failed import.
  }
  window.location.reload();
  return true;
}
