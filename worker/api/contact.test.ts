/**
 * Unit tests for worker/api/contact.ts — the contact-form intake handler.
 *
 * The handler is a pure function over (Request, Env) → Response: it validates
 * the JSON body, then POSTs a templated email to Postmark. We stub global
 * fetch so we can both block real network calls and assert the exact payload
 * we send to Postmark.
 *
 * Bugs guarded against:
 *   - Postmark template merge fields drifting out of sync with the template
 *     alias `InternalContactForm` (firstName / lastName / email / company /
 *     phone / annualShippingSpend / message / submittedAt).
 *   - Required-field validation silently letting blank submissions through.
 *   - annual_spend codes from the <select> not being translated to human
 *     labels before being shown to the team.
 *   - ReplyTo NOT being set to the submitter (to avoid accidental
 *     reply-all to the customer during internal team discussion).
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { handleContact } from './contact';
import type { Env } from '../types';

type PostmarkCall = { url: string; headers: Record<string, string>; body: Record<string, unknown> };

/** Records calls to fetch and returns 200 OK by default. */
function stubFetch(responses: Array<{ status?: number; body?: unknown }> = []) {
  const calls: PostmarkCall[] = [];
  const fn = vi.fn(async (url: string, init: RequestInit) => {
    const headers = init.headers as Record<string, string>;
    calls.push({
      url,
      headers,
      body: init?.body ? JSON.parse(init.body as string) : {},
    });
    const next = responses.shift() ?? { status: 200, body: { MessageID: 'fake' } };
    return {
      ok: (next.status ?? 200) < 400,
      status: next.status ?? 200,
      text: async () => JSON.stringify(next.body ?? {}),
      json: async () => next.body ?? {},
    } as Response;
  });
  vi.stubGlobal('fetch', fn);
  return { calls, fn };
}

const VALID_BODY = {
  first_name: 'Jane',
  last_name: 'Smith',
  email: 'jane@acme.com',
  company: 'Acme Logistics',
  phone: '+1 555 000 0000',
  annual_spend: '1m_5m',
  message: 'We ship a lot.',
  referral: 'Source: google / cpc\nLanding page: /services/refund-auditing',
};

function makeEnv(overrides: Partial<Env> = {}): Env {
  return {
    ASSETS: { fetch: () => Promise.resolve(new Response()) },
    POSTMARK_SERVER_TOKEN: 'token-123',
    POSTMARK_FROM_EMAIL: 'mike@shiprx.com',
    POSTMARK_INTERNAL_EMAILS: 'a@shiprx.com, b@shiprx.com',
    ...overrides,
  } as Env;
}

function postJson(body: unknown): Request {
  return new Request('https://truparcel.com/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

// ───────────────────────────────────────────────────────────────────────────
// Validation
// ───────────────────────────────────────────────────────────────────────────

describe('handleContact — request validation', () => {
  beforeEach(() => stubFetch());

  it('returns 400 on invalid JSON', async () => {
    const res = await handleContact(postJson('not-json-at-all'), makeEnv());
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: 'Invalid JSON body' });
  });

  it.each([
    ['first_name', { ...VALID_BODY, first_name: '' }],
    ['last_name', { ...VALID_BODY, last_name: '' }],
    ['email', { ...VALID_BODY, email: '' }],
    ['company', { ...VALID_BODY, company: '' }],
    ['first_name (whitespace only)', { ...VALID_BODY, first_name: '   ' }],
  ])('returns 400 when %s is missing', async (_label, body) => {
    const res = await handleContact(postJson(body), makeEnv());
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: 'Missing required fields' });
  });

  it('returns 400 on malformed email', async () => {
    const res = await handleContact(
      postJson({ ...VALID_BODY, email: 'not-an-email' }),
      makeEnv(),
    );
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: 'Invalid email address' });
  });
});

// ───────────────────────────────────────────────────────────────────────────
// Config errors
// ───────────────────────────────────────────────────────────────────────────

describe('handleContact — environment config', () => {
  beforeEach(() => stubFetch());

  it('returns 500 when POSTMARK_SERVER_TOKEN is missing', async () => {
    const res = await handleContact(
      postJson(VALID_BODY),
      makeEnv({ POSTMARK_SERVER_TOKEN: '' }),
    );
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ error: 'Email service not configured' });
  });

  it('returns 500 when POSTMARK_FROM_EMAIL is missing', async () => {
    const res = await handleContact(
      postJson(VALID_BODY),
      makeEnv({ POSTMARK_FROM_EMAIL: '' }),
    );
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ error: 'Email service not configured' });
  });

  it('returns 500 when no internal recipients are configured', async () => {
    const res = await handleContact(
      postJson(VALID_BODY),
      makeEnv({ POSTMARK_INTERNAL_EMAILS: '  ,  ,' }),
    );
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ error: 'No internal recipients configured' });
  });
});

// ───────────────────────────────────────────────────────────────────────────
// Happy path — Postmark request shape
// ───────────────────────────────────────────────────────────────────────────

describe('handleContact — Postmark request shape', () => {
  it('posts to the templated-email endpoint with the right headers', async () => {
    const { calls } = stubFetch();
    const res = await handleContact(postJson(VALID_BODY), makeEnv());

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(calls).toHaveLength(1);
    expect(calls[0].url).toBe('https://api.postmarkapp.com/email/withTemplate');
    expect(calls[0].headers['X-Postmark-Server-Token']).toBe('token-123');
    expect(calls[0].headers['Content-Type']).toBe('application/json');
  });

  it('sets From and To (joined internal emails)', async () => {
    const { calls } = stubFetch();
    await handleContact(postJson(VALID_BODY), makeEnv());

    expect(calls[0].body).toMatchObject({
      From: 'mike@shiprx.com',
      To: 'a@shiprx.com,b@shiprx.com',
      TemplateAlias: 'InternalContactForm',
    });
    expect(calls[0].body.ReplyTo).toBeUndefined();
  });

  it('emails only TEST_LEAD_RECIPIENT when the company is "Internal Test"', async () => {
    const { calls } = stubFetch();
    await handleContact(
      postJson({ ...VALID_BODY, company: '  internal   TEST ' }),
      makeEnv({ TEST_LEAD_RECIPIENT: 'josue@shiprx.com' }),
    );
    expect(calls[0].body).toMatchObject({ To: 'josue@shiprx.com' });
  });

  it('emails the whole team for any other company', async () => {
    const { calls } = stubFetch();
    await handleContact(postJson({ ...VALID_BODY, company: 'Internal Testing Co' }), makeEnv({ TEST_LEAD_RECIPIENT: 'josue@shiprx.com' }));
    expect(calls[0].body).toMatchObject({ To: 'a@shiprx.com,b@shiprx.com' });
  });

  it('never emails James, even if he is in POSTMARK_INTERNAL_EMAILS', async () => {
    const { calls } = stubFetch();
    await handleContact(
      postJson(VALID_BODY),
      makeEnv({ POSTMARK_INTERNAL_EMAILS: 'a@shiprx.com, James@ShipRx.com, jim@shiprx.com, b@shiprx.com' }),
    );
    expect(calls[0].body).toMatchObject({ To: 'a@shiprx.com,b@shiprx.com' });
  });

  it('sends the template model the InternalContactForm template expects', async () => {
    const { calls } = stubFetch();
    await handleContact(postJson(VALID_BODY), makeEnv());

    const model = calls[0].body.TemplateModel as Record<string, unknown>;
    expect(model).toEqual({
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane@acme.com',
      company: 'Acme Logistics',
      phone: '+1 555 000 0000',
      annualShippingSpend: '$1M – $5M',
      message: 'We ship a lot.',
      referral: 'Source: google / cpc\nLanding page: /services/refund-auditing',
      siteBrand: 'TruParcel',
      submittedAt: expect.stringMatching(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2} UTC$/),
    });
  });

  it('translates each annual_spend code to its label', async () => {
    const cases: Array<[string, string]> = [
      ['500k_1m', '$500K – $1M'],
      ['1m_5m', '$1M – $5M'],
      ['5m_20m', '$5M – $20M'],
      ['20m_plus', '$20M+'],
    ];
    for (const [code, label] of cases) {
      const { calls } = stubFetch();
      await handleContact(postJson({ ...VALID_BODY, annual_spend: code }), makeEnv());
      const model = calls[0].body.TemplateModel as Record<string, unknown>;
      expect(model.annualShippingSpend).toBe(label);
      vi.unstubAllGlobals();
    }
  });

  it('renders em-dashes for empty optional fields', async () => {
    const { calls } = stubFetch();
    await handleContact(
      postJson({
        first_name: 'Jane',
        last_name: 'Smith',
        email: 'jane@acme.com',
        company: 'Acme Logistics',
      }),
      makeEnv(),
    );

    const model = calls[0].body.TemplateModel as Record<string, unknown>;
    expect(model.phone).toBe('—');
    expect(model.annualShippingSpend).toBe('—');
    expect(model.message).toBe('—');
    expect(model.referral).toBe('—');
  });

  it('trims whitespace from required and optional fields', async () => {
    const { calls } = stubFetch();
    await handleContact(
      postJson({
        first_name: '  Jane  ',
        last_name: '  Smith  ',
        email: '  jane@acme.com  ',
        company: '  Acme  ',
        phone: '  555  ',
        message: '  hello  ',
      }),
      makeEnv(),
    );

    const model = calls[0].body.TemplateModel as Record<string, unknown>;
    expect(model.firstName).toBe('Jane');
    expect(model.lastName).toBe('Smith');
    expect(model.email).toBe('jane@acme.com');
    expect(model.company).toBe('Acme');
    expect(model.phone).toBe('555');
    expect(model.message).toBe('hello');
  });
});

// ───────────────────────────────────────────────────────────────────────────
// Failure modes
// ───────────────────────────────────────────────────────────────────────────

describe('handleContact — error handling', () => {
  it('returns 500 when Postmark returns a non-2xx', async () => {
    stubFetch([{ status: 422, body: { ErrorCode: 1234, Message: 'oh no' } }]);
    const res = await handleContact(postJson(VALID_BODY), makeEnv());
    expect(res.status).toBe(500);
    const json = (await res.json()) as { error: string };
    expect(json.error).toMatch(/Postmark 422/);
  });
});

// ───────────────────────────────────────────────────────────────────────────
// PigeonAI storage (Website → Contact submissions)
// ───────────────────────────────────────────────────────────────────────────

describe('handleContact — PigeonAI storage', () => {
  const withSecret = () => makeEnv({ PIGEONAI_INTAKE_SECRET: 'sek' });
  const isIntake = (c: PostmarkCall) => c.url.includes('/api/public/website-intake/contact-submissions');

  it('stores the submission with form id, page and email status', async () => {
    const { calls } = stubFetch();
    const res = await handleContact(
      postJson({ ...VALID_BODY, form_id: 'truparcel-lp-parcel-audit', page_path: '/lp/parcel-audit' }),
      withSecret(),
    );
    expect(res.status).toBe(200);
    const stored = calls.find(isIntake);
    expect(stored?.headers['X-Intake-Secret']).toBe('sek');
    expect(stored?.body).toMatchObject({
      formId: 'truparcel-lp-parcel-audit',
      pagePath: '/lp/parcel-audit',
      firstName: 'Jane',
      email: 'jane@acme.com',
      annualSpend: '1m_5m',
      annualSpendLabel: '$1M – $5M',
      emailSent: true,
    });
  });

  it('returns 200 when Postmark fails but the lead was stored', async () => {
    const { calls } = stubFetch([{ status: 422, body: { Message: 'oh no' } }, { status: 201, body: {} }]);
    const res = await handleContact(postJson(VALID_BODY), withSecret());
    expect(res.status).toBe(200);
    expect(calls.find(isIntake)?.body).toMatchObject({ emailSent: false, emailError: expect.stringMatching(/Postmark 422/) });
  });

  it('returns 500 only when both the email and the store fail', async () => {
    stubFetch([{ status: 422, body: {} }, { status: 503, body: {} }]);
    const res = await handleContact(postJson(VALID_BODY), withSecret());
    expect(res.status).toBe(500);
  });
});
