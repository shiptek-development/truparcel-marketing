import type { Env } from '../types';

/**
 * Server-to-server forwarding of website records (404 hits, contact submissions, calculator
 * contact details) into PigeonAI's website-intake module, where they're viewable in the
 * PigeonAI UI under "Website".
 *
 * Never throws: storage is best-effort and must never break the visitor's request or the
 * team's email. Callers get `{ stored, error }` so they can decide what to report.
 */

export const DEFAULT_PIGEONAI_API_BASE = 'https://api.pigeonai.net';

/**
 * Site id stamped on every record this Worker sends, so PigeonAI can tell TruParcel apart from
 * ShipRx (both post to the same intake; see website-intake README → Sites).
 */
export const PIGEONAI_SITE = 'truparcel';

/** `skipped` = intake isn't configured (no secret) — deliberate, not worth a warning. */
export type ForwardResult = { stored: true } | { stored: false; skipped?: boolean; error: string };

export async function forwardToPigeonAI(
  env: Env,
  path: string,
  body: unknown,
  method: 'POST' | 'PUT' = 'POST',
): Promise<ForwardResult> {
  const secret = env.PIGEONAI_INTAKE_SECRET?.trim();
  if (!secret) return { stored: false, skipped: true, error: 'PIGEONAI_INTAKE_SECRET not configured' };

  const base = (env.PIGEONAI_API_BASE?.trim() || DEFAULT_PIGEONAI_API_BASE).replace(/\/+$/, '');
  try {
    const res = await fetch(`${base}/api/public/website-intake${path}`, {
      method,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-Intake-Secret': secret,
      },
      body: JSON.stringify({ ...(body as Record<string, unknown>), site: PIGEONAI_SITE }),
    });
    if (!res.ok) {
      const text = await res.text().catch(() => '');
      return { stored: false, error: `PigeonAI ${res.status}: ${text.slice(0, 300)}` };
    }
    return { stored: true };
  } catch (err) {
    return { stored: false, error: `PigeonAI request failed: ${err}` };
  }
}

/** Cloudflare's two-letter visitor country, when present. */
export function countryOf(request: Request): string | undefined {
  const c = request.headers.get('cf-ipcountry');
  return c && c !== 'XX' ? c : undefined;
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isUuid(value: unknown): value is string {
  return typeof value === 'string' && UUID_RE.test(value);
}
