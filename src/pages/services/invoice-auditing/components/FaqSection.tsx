import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const FAQS = [
  {
    id: 'faq-1',
    question: 'What is a parcel audit service?',
    answer:
      'A parcel audit service systematically reviews carrier invoices on your behalf to identify billing errors, service failures, and overcharges — then files refund claims with the carrier to recover what you\'re owed. Carriers process millions of shipments daily; errors are routine and most go unclaimed because they\'re buried in invoice detail that no one reviews. A parcel audit service closes that gap.',
  },
  {
    id: 'faq-2',
    question: 'What is small parcel auditing software?',
    answer:
      '"Small parcel" is a logistics industry term for individual packages shipped through carriers like UPS, FedEx, USPS, and DHL — it has nothing to do with company size or the dimensions of the packages themselves. Small parcel auditing software automates the review of these carrier invoices, checking every charge against your contracted rates and filing refund claims automatically when errors are found.',
  },
  {
    id: 'faq-3',
    question: 'How much does a parcel audit cost?',
    answer:
      'TruParcel operates on a 100% performance-based fee structure. We earn a percentage of the refunds we recover for you — there is no upfront cost, no retainer, and no minimum commitment. If we don\'t recover anything, you don\'t pay anything. Our incentives are entirely aligned with yours.',
  },
  {
    id: 'faq-4',
    question: 'How long does it take to see results?',
    answer:
      'Most clients receive their first analysis within 48 hours of connecting their carrier accounts. The integration is straightforward — it takes minutes to set up, requires no changes to how you ship, and doesn\'t require IT involvement for most configurations. Refund claims begin filing automatically from there.',
  },
  {
    id: 'faq-5',
    question: 'We already use a parcel audit company — why would we switch?',
    answer:
      'That\'s a fair question and one we hear often. Many of our clients came from other audit companies. The most common reasons for switching: the previous provider was only reviewing a sample of invoices, recovery was declining without explanation, or they wanted a more consultative relationship beyond just refund processing. We\'re not going to pressure you — but we\'re happy to do a side-by-side comparison. One call is usually enough to tell you whether it\'s worth exploring.',
  },
  {
    id: 'faq-6',
    question: 'Which carriers do you work with?',
    answer:
      'TruParcel integrates with UPS, FedEx, USPS, DHL, and regional carriers. If your shipping profile spans multiple carriers — which is common at higher volumes — our software consolidates all of them into a single audit workflow. You don\'t need separate processes for each carrier.',
  },
  {
    id: 'faq-7',
    question: 'Is our shipping data kept confidential?',
    answer:
      'Yes. Every client engagement at TruParcel begins with a mutual NDA before any data is shared or reviewed. Your carrier account details, invoice data, and contract terms are never shared outside of the audit process. Data security and confidentiality are foundational to how we operate — not an afterthought.',
  },
  {
    id: 'faq-8',
    question: 'What size companies do you work with?',
    answer:
      'TruParcel is designed for companies spending $500,000 or more annually on parcel shipping. At that threshold, billing errors become a predictable, ongoing source of recoverable revenue rather than a rare event. Volume is the qualifying factor — not company headcount, industry, or package dimensions. An e-commerce company shipping 10,000 parcels per month may spend more than a much larger corporation with lower shipping frequency.',
  },
];

function FaqItem({ faq, index }: { faq: typeof FAQS[0]; index: number }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.07, ease: 'easeOut' }}
      className="border-b border-gray-100 last:border-b-0"
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-start justify-between gap-6 py-6 text-left cursor-pointer group"
        data-gtm-faq="true"
        aria-expanded={open}
        aria-controls={faq.id}
      >
        <span
          className="text-base font-semibold text-gray-900 group-hover:text-[#0F9ED9] transition-colors duration-150 leading-snug"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {faq.question}
        </span>
        <span
          className={`w-7 h-7 flex items-center justify-center rounded-full border flex-shrink-0 mt-0.5 transition-all duration-300 ${
            open
              ? 'border-[#0F9ED9] bg-[#0F9ED9] text-white'
              : 'border-gray-200 bg-white text-gray-400 group-hover:border-[#0F9ED9] group-hover:text-[#0F9ED9]'
          }`}
        >
          <i className={`${open ? 'ri-subtract-line' : 'ri-add-line'} text-sm`} />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={faq.id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="pb-6 pr-14 text-sm text-gray-500 leading-relaxed">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FaqSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section className="py-28" style={{ background: '#f7f9fb' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-16 lg:gap-24 items-start">

          {/* Left — sticky header */}
          <motion.div
            ref={headerRef}
            initial={{ opacity: 0, y: 32 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:sticky lg:top-28"
          >
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
              Common Questions
            </p>
            <h2
              className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight tracking-tight"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Questions
              <br />
              <span className="text-[#0F9ED9]">we hear often.</span>
            </h2>
            <div className="mt-3 w-12 h-1 rounded-full bg-[#0F9ED9]" />
            <p className="mt-8 text-sm text-gray-500 leading-relaxed max-w-xs">
              Something not covered here? Schedule a consultation and ask us directly — we'll give you a straight answer.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#0F9ED9]/30 text-sm font-semibold text-[#0F9ED9] hover:bg-[#0F9ED9]/5 transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-calendar-line text-sm" />
              </span>
              Schedule a consultation
            </Link>
          </motion.div>

          {/* Right — accordion */}
          <div className="bg-white rounded-xl border border-gray-100 px-8 py-2">
            {FAQS.map((faq, i) => (
              <FaqItem key={faq.id} faq={faq} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
