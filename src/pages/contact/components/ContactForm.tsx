import { useState, type SyntheticEvent } from 'react';
import { getAttribution, formatAttribution } from '@/lib/attribution.ts';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

interface ContactFormProps {
  formId?: string;
}

export default function ContactForm({ formId = 'truparcel-contact' }: ContactFormProps) {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [charCount, setCharCount] = useState(0);

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'submitting') return;
    setStatus('submitting');
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload: Record<string, string> = Object.fromEntries(formData.entries()) as Record<string, string>;
    const referral = formatAttribution(getAttribution());
    if (referral) payload.referral = referral;
    // Lets PigeonAI (Website → Contact submissions) show which form/page the lead came from.
    payload.form_id = formId;
    payload.page_path = window.location.pathname;
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setStatus('success');
        form.reset();
        setCharCount(0);
        // GA4 + Google Ads conversion event
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: 'generate_lead' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center py-16 px-8 rounded-lg border border-gray-100 bg-[#F3F4F5]">
        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-green-50 border border-green-100">
          <i className="ri-check-double-line text-green-500 text-2xl" />
        </div>
        <h3
          className="mt-6 text-2xl font-bold text-[#2E4F5F]"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Message Received!
        </h3>
        <p className="mt-3 text-sm text-gray-500 max-w-sm leading-relaxed">
          Thank you for reaching out. One of our logistics experts will contact you within one business day to discuss your savings opportunity.
        </p>
      </div>
    );
  }

  return (
    <form
      id={formId}
      onSubmit={handleSubmit}
      className="rounded-lg border border-gray-100 bg-[#F3F4F5] p-8 lg:p-10"
    >
      <h3
        className="text-lg font-bold text-[#2E4F5F] mb-7"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        Get your shipping savings review
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            First Name <span className="text-red-400">*</span>
          </label>
          <input
            name="first_name"
            type="text"
            required
            placeholder="Jane"
            className="w-full px-4 py-3 rounded-md border border-gray-200 bg-white text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#0F9ED9] transition-colors duration-200"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            Last Name <span className="text-red-400">*</span>
          </label>
          <input
            name="last_name"
            type="text"
            required
            placeholder="Smith"
            className="w-full px-4 py-3 rounded-md border border-gray-200 bg-white text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#0F9ED9] transition-colors duration-200"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            Email <span className="text-red-400">*</span>
          </label>
          <input
            name="email"
            type="email"
            required
            placeholder="you@company.com"
            className="w-full px-4 py-3 rounded-md border border-gray-200 bg-white text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#0F9ED9] transition-colors duration-200"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            Phone Number
          </label>
          <input
            name="phone"
            type="tel"
            placeholder="+1 (000) 000-0000"
            className="w-full px-4 py-3 rounded-md border border-gray-200 bg-white text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#0F9ED9] transition-colors duration-200"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            Company Name <span className="text-red-400">*</span>
          </label>
          <input
            name="company"
            type="text"
            required
            placeholder="Your company"
            className="w-full px-4 py-3 rounded-md border border-gray-200 bg-white text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#0F9ED9] transition-colors duration-200"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            Annual Shipping Spend
          </label>
          <select
            name="annual_spend"
            className="w-full px-4 py-3 rounded-md border border-gray-200 bg-white text-sm text-gray-700 focus:outline-none focus:border-[#0F9ED9] transition-colors duration-200 cursor-pointer"
          >
            <option value="">Select a range...</option>
            <option value="500k_1m">$500K – $1M</option>
            <option value="1m_5m">$1M – $5M</option>
            <option value="5m_20m">$5M – $20M</option>
            <option value="20m_plus">$20M+</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            Message
          </label>
          <textarea
            name="message"
            rows={4}
            maxLength={500}
            placeholder="Anything you&apos;d like us to know before we connect..."
            onChange={(e) => setCharCount(e.target.value.length)}
            className="w-full px-4 py-3 rounded-md border border-gray-200 bg-white text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#0F9ED9] transition-colors duration-200 resize-none"
          />
          <div className="mt-1 text-right text-xs text-gray-400">{charCount}/500</div>
        </div>
      </div>

      {status === 'error' && (
        <p className="mt-4 text-sm text-red-500">
          Something went wrong. Please try again or email us directly.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="mt-6 w-full py-3.5 rounded-md bg-[#0F9ED9] text-white font-semibold text-sm tracking-wide hover:bg-[#0B85B8] disabled:opacity-60 transition-all duration-200 cursor-pointer whitespace-nowrap flex items-center justify-center gap-2"
      >
        {status === 'submitting' ? (
          <>
            <i className="ri-loader-4-line animate-spin text-base" />
            Submitting...
          </>
        ) : (
          'Get Your Shipping Savings Review'
        )}
      </button>
      <p className="mt-4 text-center text-xs text-gray-400">
        No commitment required. We&apos;ll respond within one business day.
      </p>
    </form>
  );
}
