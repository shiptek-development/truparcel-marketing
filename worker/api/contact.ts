import type { Env } from '../types';
import { countryOf, forwardToPigeonAI } from './pigeonai';

interface RequestBody {
  first_name: string;
  last_name: string;
  company: string;
  email: string;
  phone?: string;
  annual_spend?: string;
  message?: string;
  referral?: string;
  /** DOM id of the form instance, e.g. `truparcel-lp-parcel-audit`. */
  form_id?: string;
  /** Site path the form was submitted from. */
  page_path?: string;
}

/**
 * Never send TruParcel notifications to these addresses, whatever POSTMARK_INTERNAL_EMAILS says
 * (team decision, 2026-12). Compared lowercased.
 */
export const EXCLUDED_RECIPIENTS: readonly string[] = ['james@shiprx.com', 'jim@shiprx.com'];

/**
 * Company value that marks a submission as an internal test. Matched case-insensitively,
 * ignoring extra spaces. Test leads email only TEST_LEAD_RECIPIENT (not the whole team) and are
 * still stored in PigeonAI like any other lead.
 */
export const INTERNAL_TEST_COMPANY = 'internal test';

export function isInternalTest(company: string): boolean {
  return company.trim().replace(/\s+/g, ' ').toLowerCase() === INTERNAL_TEST_COMPANY;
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

  const annualSpendLabel = body.annual_spend ? (SPEND_LABELS[body.annual_spend] ?? body.annual_spend) : '';
  const emailError = await sendInternalEmail(env, isInternalTest(company), {
    firstName,
    lastName,
    email,
    company,
    phone: body.phone?.trim() || '—',
    annualShippingSpend: annualSpendLabel || '—',
    message: body.message?.trim() || '—',
    referral: body.referral?.trim() || '—',
    // Which site the lead came from. Add {{siteBrand}} to the Postmark
    // InternalContactForm subject/body so the team can tell TruParcel apart.
    siteBrand: env.SITE_BRAND ?? 'TruParcel',
  });

  // Store every submission in PigeonAI (Website → Contact submissions), whether or not the
  // email went out, so a Postmark outage never loses a lead.
  const stored = await forwardToPigeonAI(env, '/contact-submissions', {
    formId: body.form_id?.trim() || undefined,
    pagePath: body.page_path?.trim() || undefined,
    firstName,
    lastName,
    email,
    company,
    phone: body.phone?.trim() || undefined,
    annualSpend: body.annual_spend || undefined,
    annualSpendLabel: annualSpendLabel || undefined,
    message: body.message?.trim() || undefined,
    referral: body.referral?.trim() || undefined,
    country: countryOf(request),
    userAgent: request.headers.get('user-agent') ?? undefined,
    emailSent: emailError === null,
    emailError: emailError ?? undefined,
  });

  // Only fail the visitor when the lead went nowhere at all.
  if (emailError !== null && !stored.stored) {
    return Response.json({ error: emailError }, { status: 500 });
  }
  return Response.json({ ok: true });
}

/** Sends the team notification. Returns null on success, or the error message. */
async function sendInternalEmail(env: Env, internalTest: boolean, model: Record<string, string>): Promise<string | null> {
  const { POSTMARK_SERVER_TOKEN: token, POSTMARK_FROM_EMAIL: fromEmail } = env;
  if (!token || !fromEmail) return 'Email service not configured';

  const recipients = internalTest ? env.TEST_LEAD_RECIPIENT : env.POSTMARK_INTERNAL_EMAILS;
  const internalEmails = (recipients ?? '')
    .split(',')
    .map((e) => e.trim())
    .filter(Boolean)
    .filter((e) => !EXCLUDED_RECIPIENTS.includes(e.toLowerCase()));
  if (internalEmails.length === 0) return 'No internal recipients configured';

  const submittedAt = new Date().toISOString().replace('T', ' ').slice(0, 16) + ' UTC';

  try {
    // Send internal notification. We intentionally omit ReplyTo: email to
    // avoid accidental "reply all" messages to the customer during
    // internal team discussion.
    await postmarkRequest(token, '/email/withTemplate', {
      From: fromEmail,
      To: internalEmails.join(','),
      TemplateAlias: 'InternalContactForm',
      TemplateModel: { ...model, submittedAt },
    });
    return null;
  } catch (err) {
    return err instanceof Error ? err.message : String(err);
  }
}
