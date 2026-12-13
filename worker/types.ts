// Cloudflare Workers Types
export interface Fetcher {
  fetch: (request: Request, init?: RequestInit) => Promise<Response>;
}

export interface ExecutionContext {
  waitUntil(promise: Promise<any>): void;
  passThroughOnException(): void;
}

export interface ExportedHandler<Env = any> {
  fetch?: (request: Request, env: Env, ctx: ExecutionContext) => Promise<Response> | Response;
}

export interface Env {
  ASSETS: Fetcher;
  POSTMARK_SERVER_TOKEN: string;
  POSTMARK_FROM_EMAIL: string;
  POSTMARK_INTERNAL_EMAILS: string;
  /** Site label passed to email templates (and PigeonAI) to tell brands apart. */
  SITE_BRAND?: string;
  /** Sole recipient for submissions whose company is "Internal Test" (see contact.ts). */
  TEST_LEAD_RECIPIENT?: string;
  /** PigeonAI API origin for website intake (404s, contact forms). Defaults to https://api.pigeonai.net. */
  PIGEONAI_API_BASE?: string;
  /**
   * Shared secret sent as X-Intake-Secret to PigeonAI's website-intake endpoints. Must match
   * PigeonAI's `website.intake.secret` (same value the ShipRx Worker uses). Optional — when unset,
   * nothing is stored in PigeonAI (emails still go out). Set with `wrangler secret put PIGEONAI_INTAKE_SECRET`.
   */
  PIGEONAI_INTAKE_SECRET?: string;
}

// Minimal HTMLRewriter typing — the runtime API is globally available on
// Cloudflare Workers; this only declares the slice we use. Declared globally
// so callers can `new HTMLRewriter()` without a runtime import (a named
// import from this file would be type-only and fail esbuild bundling).
declare global {
  type RewriterContent = string;
  interface RewriterContentOptions { html?: boolean }

  interface RewriterElement {
    getAttribute(name: string): string | null;
    setAttribute(name: string, value: string): RewriterElement;
    setInnerContent(content: RewriterContent, options?: RewriterContentOptions): RewriterElement;
    before(content: RewriterContent, options?: RewriterContentOptions): RewriterElement;
    after(content: RewriterContent, options?: RewriterContentOptions): RewriterElement;
    prepend(content: RewriterContent, options?: RewriterContentOptions): RewriterElement;
    append(content: RewriterContent, options?: RewriterContentOptions): RewriterElement;
  }

  interface RewriterHandlers {
    element?: (element: RewriterElement) => void;
  }

  class HTMLRewriter {
    constructor();
    on(selector: string, handlers: RewriterHandlers): HTMLRewriter;
    transform(response: Response): Response;
  }
}

export {};
