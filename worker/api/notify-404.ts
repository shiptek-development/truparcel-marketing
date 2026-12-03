import type { Env } from '../types';

interface RequestBody {
  requestedUrl: string;
  referrer: string;
  userAgent: string;
}

async function postmarkRequest(token: string, path: string, body: object): Promise<void> {
  const res = await fetch(`https://api.postmarkapp.com${path}`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Postmark-Server-Token': token,
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Postmark ${res.status}: ${text}`);
  }
}

function isBot(userAgent: string): boolean {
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

export async function handleNotify404(request: Request, env: Env): Promise<Response> {
  try {
    let body: RequestBody;
    try {
      body = await request.json();
    } catch {
      return Response.json({ error: 'Invalid JSON body' }, { status: 400 });
    }

    const { requestedUrl, referrer, userAgent } = body;

    // Filter out bots to avoid noise in 404 notifications
    if (isBot(userAgent)) {
      return Response.json({ ok: true, ignored: true });
    }

    const { POSTMARK_SERVER_TOKEN: token } = env;

    if (!token) {
      return Response.json({ error: 'Email service not configured' }, { status: 500 });
    }

    const timestamp = new Date().toISOString().replace('T', ' ').slice(0, 16) + ' UTC';

    await postmarkRequest(token, '/email/withTemplate', {
      From: 'jtello@shiprx.com',
      To: 'jtello@shiprx.com',
      TemplateAlias: 'code-your-own',
      TemplateModel: {
        requestedUrl,
        timestamp,
        referrer: referrer || 'Direct / Unknown',
        userAgent,
      },
    });

    return Response.json({ ok: true });
  } catch (err) {
    return Response.json({ error: `Unhandled error: ${err}` }, { status: 500 });
  }
}
