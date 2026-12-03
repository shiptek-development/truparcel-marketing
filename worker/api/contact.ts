import type { Env } from '../types';

interface RequestBody {
  first_name: string;
  last_name: string;
  company: string;
  email: string;
  phone?: string;
  annual_spend?: string;
  message?: string;
  referral?: string;
}

const SPEND_LABELS: Record<string, string> = {
  '500k_1m': '$500K – $1M',
  '1m_5m': '$1M – $5M',
  '5m_20m': '$5M – $20M',
  '20m_plus': '$20M+',
};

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

export async function handleContact(request: Request, env: Env): Promise<Response> {
  try {
    return await _handleContact(request, env);
  } catch (err) {
    return Response.json({ error: `Unhandled error: ${err}` }, { status: 500 });
  }
}

async function _handleContact(request: Request, env: Env): Promise<Response> {
  let body: RequestBody;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const firstName = body.first_name?.trim();
  const lastName = body.last_name?.trim();
  const company = body.company?.trim();
  const email = body.email?.trim();

  if (!firstName || !lastName || !company || !email) {
    return Response.json({ error: 'Missing required fields' }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: 'Invalid email address' }, { status: 400 });
  }

  const { POSTMARK_SERVER_TOKEN: token, POSTMARK_FROM_EMAIL: fromEmail } = env;
  if (!token || !fromEmail) {
    return Response.json({ error: 'Email service not configured' }, { status: 500 });
  }

  const internalEmails = (env.POSTMARK_INTERNAL_EMAILS ?? '')
    .split(',')
    .map((e) => e.trim())
    .filter(Boolean);

  if (internalEmails.length === 0) {
    return Response.json({ error: 'No internal recipients configured' }, { status: 500 });
  }

  const annualSpendLabel = body.annual_spend ? (SPEND_LABELS[body.annual_spend] ?? body.annual_spend) : '';
  const submittedAt = new Date().toISOString().replace('T', ' ').slice(0, 16) + ' UTC';

  // Send internal notification. We intentionally omit ReplyTo: email to
  // avoid accidental "reply all" messages to the customer during
  // internal team discussion.
  await postmarkRequest(token, '/email/withTemplate', {
    From: fromEmail,
    To: internalEmails.join(','),
    TemplateAlias: 'InternalContactForm',
    TemplateModel: {
      firstName,
      lastName,
      email,
      company,
      phone: body.phone?.trim() || '—',
      annualShippingSpend: annualSpendLabel || '—',
      message: body.message?.trim() || '—',
      referral: body.referral?.trim() || '—',
      submittedAt,
      // Which site the lead came from. Add {{siteBrand}} to the Postmark
      // InternalContactForm subject/body so the team can tell TruParcel apart.
      siteBrand: env.SITE_BRAND ?? 'TruParcel',
    },
  });

  return Response.json({ ok: true });
}
