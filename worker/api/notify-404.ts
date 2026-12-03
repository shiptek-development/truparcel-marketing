import type { Env, ExecutionContext } from '../types';
import { countryOf, forwardToPigeonAI } from './pigeonai';

interface RequestBody {
  requestedUrl: string;
  referrer: string;
  userAgent: string;
}

export function isBot(userAgent: string): boolean {
  if (!userAgent) return false;
  const lowerUA = userAgent.toLowerCase();

  // Explicitly requested filters
  if (lowerUA.includes('spider-feedback')) return true;
  if (userAgent.includes('Chrome/133.0.0.0')) return true;

  // General bot and crawler patterns
  const botPatterns = [
    'bot',
    'spider',
    'crawl',
    'slurp',
    'headless',
    'lighthouse',
    'mediapartners-google',
    'adsbot-google',
    'bingpreview',
    'ahrefsbot',
    'semrushbot',
    'dotbot',
    'mj12bot',
    'petalbot',
    'blexbot',
    'ia_archiver',
  ];

  return botPatterns.some((pattern) => lowerUA.includes(pattern));
}

/**
 * Records a 404 page view in PigeonAI's website-intake module — every hit, bots included
 * (flagged `bot`). No email is sent per hit any more: PigeonAI emails a weekly digest of all
 * 404s instead (Fridays, see the website-intake module README). Storage runs via
 * `ctx.waitUntil` when a context is available so it never slows the response.
 */
export async function handleNotify404(request: Request, env: Env, ctx?: ExecutionContext): Promise<Response> {
  try {
    let body: RequestBody;
    try {
      body = await request.json();
    } catch {
      return Response.json({ error: 'Invalid JSON body' }, { status: 400 });
    }

    const { requestedUrl, referrer, userAgent } = body;
    const bot = isBot(userAgent);

    const pending = forwardToPigeonAI(env, '/404s', {
      requestedUrl,
      referrer: referrer || undefined,
      userAgent,
      bot,
      country: countryOf(request),
      emailed: false,
    });
    // With a context, storage finishes after the response (waitUntil); without one (tests), inline.
    if (ctx) ctx.waitUntil(pending);
    else await pending;

    return Response.json(bot ? { ok: true, bot: true } : { ok: true });
  } catch (err) {
    return Response.json({ error: `Unhandled error: ${err}` }, { status: 500 });
  }
}
