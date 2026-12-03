/**
 * Component tests for CareersForm — the talent-network form on /careers.
 *
 * The form posts multipart/form-data straight to PigeonAI's public
 * career-manager endpoint, and the backend binds these exact field names
 * (PublicCareerApplicationController). Renaming a field here without updating
 * the backend silently drops that data, so these tests pin the wire contract.
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import CareersForm, { CAREERS_ENDPOINT } from './CareersForm';
import { _resetAttribution } from '../../../lib/attribution';

function stubFetch(response: { ok?: boolean; status?: number } = { ok: true, status: 201 }) {
  const calls: Array<{ url: string; body: FormData }> = [];
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string, init: { body?: unknown }) => {
      calls.push({ url, body: init.body as FormData });
      return { ok: response.ok ?? true, status: response.status ?? 201 } as Response;
    }),
  );
  return { calls };
}

function fillForm(container: HTMLElement) {
  fireEvent.change(screen.getByLabelText(/First Name/), { target: { value: 'Jane' } });
  fireEvent.change(screen.getByLabelText(/Last Name/), { target: { value: 'Smith' } });
  fireEvent.change(screen.getByLabelText(/Email Address/), { target: { value: 'jane@example.com' } });
  fireEvent.change(screen.getByLabelText(/LinkedIn Profile URL/), {
    target: { value: 'https://linkedin.com/in/jane' },
  });
  fireEvent.change(screen.getByLabelText(/Department/), { target: { value: 'Other' } });
  const file = new File(['%PDF-1.4'], 'cv.pdf', { type: 'application/pdf' });
  const input = container.querySelector('input[name="resume"]') as HTMLInputElement;
  fireEvent.change(input, { target: { files: [file] } });
  expect(screen.getByText('cv.pdf')).toBeInTheDocument(); // file name shown in the drop zone
}

beforeEach(() => {
  sessionStorage.clear();
  _resetAttribution();
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('<CareersForm />', () => {
  it('posts multipart form data to the PigeonAI career endpoint', async () => {
    const { calls } = stubFetch();
    const { container } = render(<CareersForm />);
    fillForm(container);
    fireEvent.submit(container.querySelector('form')!);

    await waitFor(() => expect(calls).toHaveLength(1));
    expect(calls[0].url).toBe(CAREERS_ENDPOINT);
    expect(CAREERS_ENDPOINT).toMatch(/\/api\/public\/careers\/applications$/);

    const body = calls[0].body;
    expect(body).toBeInstanceOf(FormData);
    expect(body.get('first_name')).toBe('Jane');
    expect(body.get('last_name')).toBe('Smith');
    expect(body.get('email')).toBe('jane@example.com');
    expect(body.get('linkedin')).toBe('https://linkedin.com/in/jane');
    expect(body.get('department')).toBe('Other');
    // jsdom can't attach a real file to <input type="file"> without user-event,
    // so just pin that the resume part is sent under the name the API expects.
    expect(body.has('resume')).toBe(true);
    // Honeypot is present but empty for real users.
    expect(body.get('website')).toBe('');

    await waitFor(() => expect(screen.getByText('Submission Received')).toBeInTheDocument());
  });

  it('shows an error when the API rejects the submission', async () => {
    stubFetch({ ok: false, status: 400 });
    const { container } = render(<CareersForm />);
    fillForm(container);
    fireEvent.submit(container.querySelector('form')!);

    await waitFor(() => expect(screen.getByText(/Something went wrong/)).toBeInTheDocument());
  });
});
