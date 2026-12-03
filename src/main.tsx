import { StrictMode } from 'react'
import './i18n'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { getAttribution } from './lib/attribution'
import { reloadOnceForStaleChunk } from './lib/chunkReload'

// Snapshot first-touch attribution (referrer + utm_*) before the user
// navigates, so a contact-form submission later in the session reflects
// how they actually arrived, not whichever page they ended up on.
getAttribution();

// Vite's modulepreload runtime fires this when it speculatively preloads an
// upcoming route's chunk and the file 404s (stale build after a deploy).
// This is separate from ChunkErrorBoundary, which only catches failures from
// a chunk actually being rendered via React.lazy() — this covers the
// preload-ahead-of-navigation case, which happens outside React's render
// cycle and would otherwise just log a console warning and do nothing.
window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault();
  reloadOnceForStaleChunk();
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
