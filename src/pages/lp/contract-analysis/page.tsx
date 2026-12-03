import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ContactForm from '../../contact/components/ContactForm';
import { brand } from '@/config/brand.ts';

const PHONE = brand.phone;
const PHONE_HREF = `tel:${brand.phone.replace(/\D/g, '')}`;

const STATS = [
  { value: '40%', label: 'Max savings identified', sub: 'across all optimization levers' },
  { value: '4+', label: 'Contract levers reviewed', sub: 'rates, DIM, fuel, accessorials' },
  { value: '1 day', label: 'To initial findings', sub: 'typical turnaround' },
];

const STEPS = [
  {
    num: '01',
    headline: 'We decode every clause in your carrier contract',
    body: "Carrier contracts are written to be confusing. We translate them — base rates, dimensional weight multipliers, fuel surcharge tables, accessorial schedules, and minimum charge structures — into a plain picture of what you're actually paying.",
  },
  {
    num: '02',
    headline: "We find where the contract doesn't work in your favor",
    body: "We benchmark each component against current market rates and flag every clause that's costing you more than it should: inflated DIM factors, unfavorable fuel surcharge bases, hidden minimum charges, and incentive tiers you'll never hit.",
  },
  {
    num: '03',
    headline: 'We tell you exactly what to renegotiate — and we do it for you.',
    body: "You get a clear prioritized list of contract changes and the market data to back them up. Then we negotiate on your behalf. Our fee is a share of the savings — so we only get paid when you do.",
  },
];

const TESTIMONIAL = {
  quote:
    "We negotiated our contract by ourselves before finding TruParcel. When we had them take a look, they found an additional $100K in savings.",
  name: 'Chief Financial Officer',
  company: 'Electronics Distributor',
  initials: 'ED',
};

export default function ContractAnalysisLandingPage() {
  const [isFormVisible, setIsFormVisible] = useState(false);

  // Noindex — paid traffic only, not for organic
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, follow';
    document.head.appendChild(meta);
    // Track paid landing page view
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'lp_view', lp_name: 'contract-analysis' });

    // Observer to hide sticky CTA when form is in view
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFormVisible(entry.isIntersecting);
      },
      {
        threshold: 0,
        rootMargin: '-80px 0px 0px 0px' // Offset for the sticky header
      }
    );

    const formElement = document.getElementById('lp-form');
    if (formElement) {
      observer.observe(formElement);
    }

    return () => {
      document.head.removeChild(meta);
      if (formElement) {
        observer.unobserve(formElement);
      }
    };
  }, []);

  const scrollToForm = () => {
    document.getElementById('lp-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">

      {/* ── Sticky minimal header ── */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100" style={{ boxShadow: '0 1px 8px rgba(0,0,0,0.06)' }}>
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" aria-label={`${brand.name} home`}>
            <img
              src={brand.logoPathDark}
              alt={`${brand.name} logo`}
              className="h-7 w-auto"
            />
          </Link>

          {/* Right — phone + CTA */}
          <div className="flex items-center">
            <a
              href={PHONE_HREF}
              className={`flex items-center gap-2 text-sm font-medium text-[#2E4F5F] hover:text-[#0F9ED9] transition-all duration-500 ease-in-out overflow-hidden whitespace-nowrap ${
                isFormVisible 
                  ? 'opacity-100 translate-x-0 max-w-[200px]' 
                  : 'opacity-0 pointer-events-none translate-x-4 max-w-0 sm:opacity-100 sm:pointer-events-auto sm:translate-x-0 sm:max-w-[200px]'
              }`}
            >
              <i className="ri-phone-line text-[#0F9ED9]" />
              {PHONE}
            </a>
            <div
              className={`flex items-center transition-all duration-500 ease-in-out overflow-hidden ${
                isFormVisible ? 'max-w-0 opacity-0 ml-0' : 'max-w-[200px] opacity-100 ml-4'
              }`}
            >
              <button
                onClick={scrollToForm}
                className="px-5 py-2 rounded-md bg-[#0F9ED9] text-white text-sm font-semibold hover:bg-[#0B85B8] transition-all duration-300 cursor-pointer whitespace-nowrap"
              >
                Get free analysis
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">

        {/* ── Hero ── */}
        <section
          className="pt-16 pb-20 relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #1D3540 0%, #2E4F5F 60%, #26434F 100%)' }}
        >
          {/* Grid texture */}
          <div
            className="absolute inset-0 z-0 opacity-[0.04]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(255,255,255,1) 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(255,255,255,1) 40px)',
            }}
          />

          <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-5">
              Stop Letting Carriers Eat Your Profits
            </span>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Your Contract Is Probably<br className="hidden sm:block" />{' '}
              <span className="italic text-[#0F9ED9]">Costing You More Than You Think</span>
            </h1>
            <p className="text-lg text-white/65 max-w-xl mx-auto leading-relaxed mb-8">
              One client thought they'd negotiated a good deal — until we found an extra $100K
              buried in the fine print. We find every clause working against you and show you
              exactly what it's costing.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={scrollToForm}
                className="px-8 py-4 rounded-md bg-[#0F9ED9] text-white font-semibold text-base hover:bg-[#0B85B8] transition-colors cursor-pointer whitespace-nowrap inline-flex items-center gap-2"
              >
                Get a free contract review
                <i className="ri-arrow-down-line text-sm" />
              </button>
              <a
                href={PHONE_HREF}
                className="flex items-center gap-2 text-white/70 hover:text-white text-sm font-medium transition-colors"
              >
                <i className="ri-phone-line text-[#0F9ED9]" />
                Call us: {PHONE}
              </a>
            </div>
          </div>
        </section>

        {/* ── Proof stats bar ── */}
        <section className="bg-[#F3F4F5] border-b border-gray-200 py-10">
          <div className="max-w-3xl mx-auto px-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              {STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col items-center">
                  <span
                    className="text-4xl font-bold text-[#2E4F5F]"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {stat.value}
                  </span>
                  <span className="mt-1 text-sm font-semibold text-gray-700">{stat.label}</span>
                  <span className="text-xs text-gray-400">{stat.sub}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── How it works ── */}
        <section className="py-20 bg-white">
          <div className="max-w-3xl mx-auto px-6">
            <div className="text-center mb-12">
              <span className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9]">
                How it works
              </span>
              <h2
                className="mt-3 text-3xl font-bold text-[#2E4F5F] leading-tight"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Three steps. No risk.
              </h2>
            </div>

            <div className="flex flex-col gap-8">
              {STEPS.map((step, i) => (
                <div key={step.num} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#0F9ED9]/10 border border-[#0F9ED9]/20 flex items-center justify-center">
                    <span className="text-xs font-bold text-[#0F9ED9]">{step.num}</span>
                  </div>
                  <div className="flex-1 pt-1">
                    <h3 className="text-base font-semibold text-[#2E4F5F] mb-1">{step.headline}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{step.body}</p>
                    {i < STEPS.length - 1 && (
                      <div className="mt-6 border-b border-gray-100" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Case study callout ── */}
        <section className="py-12 bg-[#2E4F5F]">
          <div className="max-w-3xl mx-auto px-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <span className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9]">
                  Client result
                </span>
                <p
                  className="mt-2 text-xl font-bold text-white leading-snug"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  $100K found after a self-negotiated contract
                </p>
                <p className="mt-1.5 text-sm text-white/55 max-w-md leading-relaxed">
                  An electronics distributor had already negotiated their own carrier contract —
                  and thought they had a good deal. Our contract analysis identified an additional
                  $100K in savings they had left on the table.
                </p>
              </div>
              <Link
                to="/resources/case-studies"
                className="flex-shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-white/20 text-white text-sm font-semibold hover:border-[#0F9ED9] hover:text-[#0F9ED9] transition-colors whitespace-nowrap"
              >
                See case studies
                <i className="ri-arrow-right-line text-sm" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── Testimonial ── */}
        <section className="py-16 bg-[#F3F4F5]">
          <div className="max-w-2xl mx-auto px-6 text-center">
            <i className="ri-double-quotes-l text-[#0F9ED9] text-3xl opacity-60" />
            <blockquote className="mt-4 text-lg text-gray-700 leading-relaxed italic">
              &ldquo;{TESTIMONIAL.quote}&rdquo;
            </blockquote>
            <div className="mt-6 flex items-center justify-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#2E4F5F] flex items-center justify-center">
                <span className="text-xs font-bold text-white">{TESTIMONIAL.initials}</span>
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-[#2E4F5F]">{TESTIMONIAL.name}</p>
                <p className="text-xs text-gray-400">{TESTIMONIAL.company}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Form section ── */}
        <section id="lp-form" className="py-20 bg-white">
          <div className="max-w-2xl mx-auto px-6">
            <div className="text-center mb-10">
              <span className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9]">
                Free contract review
              </span>
              <h2
                className="mt-3 text-3xl font-bold text-[#2E4F5F] leading-tight"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                See what your contract is actually costing you
              </h2>
              <p className="mt-4 text-base text-gray-500 leading-relaxed">
                Share a few details about your shipping profile. We'll review your situation and
                identify where your contract has room to improve — no commitment required.
              </p>
              <div className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#0F9ED9]">
                <i className="ri-shield-check-line" />
                No upfront cost. You pay only when we save you money.
              </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-xl p-6 sm:p-10" style={{ boxShadow: '0 2px 24px rgba(0,0,0,0.06)' }}>
              <ContactForm formId="truparcel-lp-contract-analysis" />
            </div>

            {/* Phone number under form */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-500">
              <a href={PHONE_HREF} className="flex items-center gap-2 hover:text-[#0F9ED9] transition-colors font-medium">
                <i className="ri-phone-line text-[#0F9ED9]" />
                Prefer to call? {PHONE}
              </a>
              <span className="hidden sm:block text-gray-300">|</span>
              <span>M–F, 8am–6pm CT</span>
            </div>
          </div>
        </section>

      </main>

      {/* ── Minimal footer ── */}
      <footer className="bg-[#2E4F5F] py-6">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <span>© {new Date().getFullYear()} {brand.name}. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="hover:text-white/70 transition-colors">
              Privacy Policy
            </Link>
            <a href={PHONE_HREF} className="hover:text-white/70 transition-colors">
              {PHONE}
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}
