import { useState, type SyntheticEvent, type ChangeEvent, useRef } from 'react';
import { getAttribution, formatAttribution } from '@/lib/attribution.ts';
import { brand } from '@/config/brand';

const API_BASE = import.meta.env.VITE_API_BASE ?? 'https://api.pigeonai.net';
export const CAREERS_ENDPOINT = `${API_BASE}/api/public/careers/applications`;

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

interface CareersFormProps {
  formId?: string;
}

export default function CareersForm({ formId = 'truparcel-careers-talent' }: CareersFormProps) {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Keep in sync with MAX_RESUME_BYTES in PigeonAI's career-manager module.
      if (file.size > 5 * 1024 * 1024) {
        alert('File is too large. Max size is 5MB.');
        e.target.value = '';
        setFileName(null);
        return;
      }
      setFileName(file.name);
    } else {
      setFileName(null);
    }
  };

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'submitting') return;
    setStatus('submitting');
    
    const form = e.currentTarget;
    // Sent as multipart/form-data (it carries the resume file) straight to PigeonAI,
    // same as the savings calculator. Stored and shown in PigeonAI's Career Manager.
    // Field names must match PublicCareerApplicationController.
    const formData = new FormData(form);

    const referral = formatAttribution(getAttribution());
    if (referral) formData.set('referral', referral);
    // Tells PigeonAI's Career Manager the applicant came from the TruParcel site.
    formData.set('site', 'truparcel');

    try {
      const res = await fetch(CAREERS_ENDPOINT, {
        method: 'POST',
        body: formData,
      });

      if (res.ok) {
        setStatus('success');
        form.reset();
        setFileName(null);
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: 'talent_profile_submitted' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center py-16 px-8 rounded-2xl border border-gray-100 bg-[#F3F4F5]">
        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-green-50 border border-green-100">
          <i className="ri-checkbox-circle-fill text-green-500 text-3xl" />
        </div>
        <h3
          className="mt-6 text-2xl font-bold text-[#2E4F5F]"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Submission Received
        </h3>
        <p className="mt-3 text-sm text-gray-500 max-w-sm leading-relaxed">
          Thank you for reaching out! Your information has been submitted to our talent database. If a matching role opens up, our team will reach out directly.
        </p>
        <button 
          onClick={() => setStatus('idle')}
          className="mt-8 text-[#0F9ED9] font-semibold text-sm hover:underline"
        >
          Submit another profile
        </button>
      </div>
    );
  }

  return (
    <form
      id={formId}
      onSubmit={handleSubmit}
      className="relative rounded-2xl border border-gray-100 bg-[#F3F4F5] p-6 md:p-10"
    >
      {/* Honeypot: invisible to people, tempting to bots. PigeonAI drops any
          submission where it's filled in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* First Name */}
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2" htmlFor="first_name">
            First Name <span className="text-[#0F9ED9]">*</span>
          </label>
          <input
            id="first_name"
            name="first_name"
            type="text"
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-sm text-[#1D3540] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0F9ED9]/20 focus:border-[#0F9ED9] transition-all"
          />
        </div>

        {/* Last Name */}
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2" htmlFor="last_name">
            Last Name <span className="text-[#0F9ED9]">*</span>
          </label>
          <input
            id="last_name"
            name="last_name"
            type="text"
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-sm text-[#1D3540] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0F9ED9]/20 focus:border-[#0F9ED9] transition-all"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2" htmlFor="email">
            Email Address <span className="text-[#0F9ED9]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-sm text-[#1D3540] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0F9ED9]/20 focus:border-[#0F9ED9] transition-all"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2" htmlFor="phone">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-sm text-[#1D3540] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0F9ED9]/20 focus:border-[#0F9ED9] transition-all"
          />
        </div>

        {/* LinkedIn */}
        <div className="sm:col-span-2">
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2" htmlFor="linkedin">
            LinkedIn Profile URL <span className="text-[#0F9ED9]">*</span>
          </label>
          <input
            id="linkedin"
            name="linkedin"
            type="url"
            required
            placeholder="https://linkedin.com/in/username"
            className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-sm text-[#1D3540] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0F9ED9]/20 focus:border-[#0F9ED9] transition-all"
          />
        </div>

        {/* Department */}
        <div className="sm:col-span-2">
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2" htmlFor="department">
            Department / Area of Interest <span className="text-[#0F9ED9]">*</span>
          </label>
          <select
            id="department"
            name="department"
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-sm text-[#1D3540] focus:outline-none focus:ring-2 focus:ring-[#0F9ED9]/20 focus:border-[#0F9ED9] transition-all cursor-pointer appearance-none"
            style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%236B7280\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'%3E%3C/path%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1.5em 1.5em' }}
          >
            <option value="">Select a department...</option>
            <option value="Data & Software Engineering">Data & Software Engineering</option>
            <option value="Parcel Analytics & Logistics">Parcel Analytics & Logistics</option>
            <option value="Client Success & Operations">Client Success & Operations</option>
            <option value="Sales & Business Development">Sales & Business Development</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Resume Upload */}
        <div className="sm:col-span-2">
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">
            Resume / CV Upload <span className="text-[#0F9ED9]">*</span>
          </label>
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="group relative flex flex-col items-center justify-center w-full py-8 border-2 border-dashed border-gray-200 rounded-lg bg-white hover:border-[#0F9ED9] transition-all cursor-pointer"
          >
            <input
              ref={fileInputRef}
              type="file"
              name="resume"
              required
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              className="hidden"
            />
            <div className="flex flex-col items-center">
              <i className={`ri-upload-cloud-2-line text-2xl mb-2 ${fileName ? 'text-[#0F9ED9]' : 'text-gray-400 group-hover:text-[#0F9ED9]'}`} />
              <p className="text-sm font-semibold text-gray-600">
                {fileName ? fileName : 'Click to upload or drag and drop'}
              </p>
              <p className="text-xs text-gray-400 mt-1">PDF, DOC, DOCX up to 5MB</p>
            </div>
          </div>
        </div>

        {/* Experience Textarea */}
        <div className="sm:col-span-2">
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2" htmlFor="experience">
            Tell us briefly about your experience and what you&apos;d bring to TruParcel
          </label>
          <textarea
            id="experience"
            name="experience"
            rows={4}
            className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-sm text-[#1D3540] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0F9ED9]/20 focus:border-[#0F9ED9] transition-all resize-none"
          />
        </div>
      </div>

      {status === 'error' && (
        <p className="mt-6 text-sm text-red-500 flex items-center gap-2">
          <i className="ri-error-warning-line" />
          Something went wrong. Please try again or email us at {brand.careersEmail}.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="mt-8 w-full py-4 rounded-md bg-[#0F9ED9] text-white font-bold text-sm tracking-widest uppercase hover:bg-[#0B85B8] disabled:opacity-60 transition-all duration-200 flex items-center justify-center gap-2"
      >
        {status === 'submitting' ? (
          <>
            <i className="ri-loader-4-line animate-spin text-base" />
            Submitting Profile...
          </>
        ) : (
          'Submit Profile to Talent Network'
        )}
      </button>
    </form>
  );
}
