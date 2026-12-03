// Global type declarations for Google Tag Manager / gtag.js
// Allows window.dataLayer.push() calls throughout the app without TS errors.

interface Window {
  dataLayer: Record<string, unknown>[];
}
