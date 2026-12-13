/**
 * Component tests for ContactForm — the lead-capture form shared by the
 * homepage ContactSection and the /contact page.
 *
 * Why these are worth maintaining:
 *   - The form posts JSON to /api/contact, and the worker hands those exact
 *     field names to a Postmark template. Renaming a field name client-side
 *     without updating the worker silently breaks the email (merge tags go
 *     blank). These tests pin the wire contract.
 *   - The success / error UI is gated by fetch status. Easy to regress when
 *     refactoring the success panel.
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ContactForm from './ContactForm';
import { _resetAttribution } from '../../../lib/attribution';

const originalReferrer = Object.getOwnPropertyDescriptor(Document.prototype, 'referrer');

function setReferrer(value: string) {
  Object.defineProperty(document, 'referrer', { configurable: true, get: () => value });
}

function setLocation(href: string) {
  window.history.replaceState({}, '', href);
}

function stubFetch(response: { ok?: boolean; status?: number } = { ok: true, status: 200 }) {
  const calls: Array<{ url: string; body: Record<string, unknown> }> = [];
  const fn = vi.fn(async (url: string, init: { body?: unknown }) => {
    calls.push({
      url,
      body: init?.body ? JSON.parse(init.body as string) : {},
    });
    return {
      ok: response.ok ?? true,
      status: response.status ?? 200,
    } as Response;
  });
  vi.stubGlobal('fetch', fn);
  return { calls };
}

function fillRequiredFields() {
  fireEvent.change(screen.getByPlaceholderText('Jane'), { target: { value: 'Jane' } });
  fireEvent.change(screen.getByPlaceholderText('Smith'), { target: { value: 'Smith' } });
  fireEvent.change(screen.getByPlaceholderText('you@company.com'), { target: { value: 'jane@acme.com' } });
  fireEvent.change(screen.getByPlaceholderText('Your company'), { target: { value: 'Acme' } });
}

beforeEach(() => {
  stubFetch();
  sessionStorage.clear();
  _resetAttribution();
  setReferrer('');
  setLocation('/contact');
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  if (originalReferrer) {
    Object.defineProperty(Document.prototype, 'referrer', originalReferrer);
  }
});

describe('<ContactForm />', () => {
  it('renders the required fields', () => {
    render(<ContactForm />);
    expect(screen.getByPlaceholderText('Jane')).toBeRequired();
    expect(screen.getByPlaceholderText('Smith')).toBeRequired();
    expect(screen.getByPlaceholderText('you@company.com')).toBeRequired();
    expect(screen.getByPlaceholderText('Your company')).toBeRequired();
  });

  it('posts JSON to /api/contact using the field names the worker expects', async () => {
    const { calls } = stubFetch();
    render(<ContactForm />);

    fillRequiredFields();
    fireEvent.change(screen.getByPlaceholderText('+1 (000) 000-0000'), { target: { value: '555' } });
    fireEvent.change(screen.getByRole('combobox'), { target: { value: '1m_5m' } });
    fireEvent.click(screen.getByRole('button', { name: /get your shipping savings review/i }));

    await waitFor(() => expect(calls).toHaveLength(1));
    expect(calls[0].url).toBe('/api/contact');
    expect(calls[0].body).toMatchObject({
      first_name: 'Jane',
      last_name: 'Smith',
      email: 'jane@acme.com',
      company: 'Acme',
      phone: '555',
      annual_spend: '1m_5m',
    });
  });

  it('shows the success panel after a successful submission', async () => {
    render(<ContactForm />);
    fillRequiredFields();
    fireEvent.click(screen.getByRole('button', { name: /get your shipping savings review/i }));

    await screen.findByText(/Message Received/i);
    // Form is replaced by the success panel — no submit button visible.
    expect(screen.queryByRole('button', { name: /get your shipping savings review/i })).not.toBeInTheDocument();
  });

  it('shows an inline error message when the server rejects the submission', async () => {
    stubFetch({ ok: false, status: 500 });
    render(<ContactForm />);
    fillRequiredFields();
    fireEvent.click(screen.getByRole('button', { name: /get your shipping savings review/i }));

    await screen.findByText(/Something went wrong/i);
    // Form is still visible — the user can retry without losing their input.
    expect(screen.getByPlaceholderText('you@company.com')).toHaveValue('jane@acme.com');
  });

  it('shows the inline error when fetch throws (network failure)', async () => {
    // Distinct from the !ok branch above — this hits the catch block when
    // the request never completes (offline, DNS, CORS preflight failure).
    vi.stubGlobal('fetch', vi.fn(async () => { throw new Error('network down'); }));
    render(<ContactForm />);
    fillRequiredFields();
    fireEvent.click(screen.getByRole('button', { name: /get your shipping savings review/i }));

    await screen.findByText(/Something went wrong/i);
    expect(screen.getByPlaceholderText('you@company.com')).toHaveValue('jane@acme.com');
  });

  it('updates the message character counter as the user types', () => {
    render(<ContactForm />);
    const textarea = screen.getByPlaceholderText(/Anything you/i);

    expect(screen.getByText('0/500')).toBeInTheDocument();
    fireEvent.change(textarea, { target: { value: 'Hello world' } });
    expect(screen.getByText('11/500')).toBeInTheDocument();
  });

  it('includes a referral string derived from the session attribution snapshot', async () => {
    setReferrer('https://www.google.com/');
    setLocation('/?utm_source=google&utm_medium=cpc&utm_campaign=brand');

    const { calls } = stubFetch();
    render(<ContactForm />);
    fillRequiredFields();
    fireEvent.click(screen.getByRole('button', { name: /get your shipping savings review/i }));

    await waitFor(() => expect(calls).toHaveLength(1));
    const referral = calls[0].body.referral as string;
    expect(referral).toContain('Source: google / cpc');
    expect(referral).toContain('Campaign: brand');
    expect(referral).toContain('Referrer: https://www.google.com/');
    expect(referral).toContain('Landing page: /?utm_source=google&utm_medium=cpc&utm_campaign=brand');
  });

});
