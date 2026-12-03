import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const FAQS = [
  {
    id: 'ca-faq-1',
    question: 'What is carrier contract analysis?',
    answer:
      'Carrier contract analysis is a systematic, clause-by-clause review of your UPS, FedEx, USPS, DHL, or regional carrier contracts — benchmarking your rates, surcharges, accessorial fees, and service guarantee terms against current market standards. The goal is to identify where your contract underperforms, where leverage exists before renewal, and where you\'re paying more than companies at comparable shipping volumes. It\'s different from a refund audit, which reviews invoices for billing errors. Contract analysis examines the terms that govern what you\'re billed in the first place.',
  },
  {
    id: 'ca-faq-2',
    question: 'How do I know if my UPS or FedEx contract is competitive?',
    answer:
      'The honest answer: you can\'t know without market data. Most companies benchmark against the carrier\'s published tariff, which tells you how much you\'re saving versus list price — not whether those savings are competitive for a company at your volume and shipping profile. A UPS or FedEx contract that looks strong against the published rate schedule can still be significantly behind market if the discount tiers, surcharge structures, and accessorial terms weren\'t negotiated with real benchmarks in hand. That\'s precisely what carrier contract analysis is designed to determine.',
  },
  {
    id: 'ca-faq-3',
    question: 'What is typically negotiable in a carrier contract?',
    answer:
      'More than most companies realize. Base rate discounts and tier thresholds are the most visible, but surcharge structures — fuel surcharges, residential fees, extended area surcharges — are often negotiable and compound significantly across high volume. Minimum volume commitments, service guarantee terms, accessorial fee schedules, and renewal notice windows are all negotiable with the right data and positioning. The goal of contract analysis is to identify which of these apply to your profile and where the largest opportunities sit before you go back to the carrier.',
  },
  {
    id: 'ca-faq-4',
    question: 'How often should I review my carrier contract?',
    answer:
      'At minimum, before every renewal — and ideally on an annual basis even between renewals. Carrier pricing evolves, market benchmarks shift, and your own shipping profile changes in ways that affect what terms you can command. A contract that was competitive three years ago may no longer reflect your volume or the current market. The cost of reviewing it is nothing compared to the cost of signing a renewal without knowing where you stand.',
  },
  {
    id: 'ca-faq-5',
    question: 'We negotiated our own contract — do we still need an analysis?',
    answer:
      'Yes — and this is one of the most common situations we work in. Companies that negotiate in-house often achieve real savings over published tariffs. What they typically lack is market benchmark data — what are companies at comparable volume profiles actually paying for similar service levels? Without that reference point, there\'s no way to know how far the conversation could have gone. One of our clients negotiated their own FedEx contract before working with us. Our analysis found an additional $100,000 in annual savings they hadn\'t captured.',
  },
  {
    id: 'ca-faq-6',
    question: 'How does TruParcel charge for contract analysis?',
    answer:
      'TruParcel\'s fees are 100% performance-based — tied to the savings we identify and help you secure. There\'s no upfront cost, no retainer, and no charge if the analysis doesn\'t produce results. Every engagement begins under a mutual NDA, so your contract data and shipping details are protected before anything is shared.',
  },
  {
    id: 'ca-faq-7',
    question: 'Can you analyze contracts for multiple carriers at once?',
    answer:
      'Yes. We analyze UPS, FedEx, USPS, DHL, and regional carriers — and we do it simultaneously, across all your contracts. Cross-carrier analysis is often where the most significant insights come from: understanding how your volume distribution across carriers is affecting your leverage with each one, and whether your carrier mix is optimized for your shipping profile. That\'s a question no single-carrier review can answer.',
  },
  {
    id: 'ca-faq-8',
    question: 'What happens after the contract analysis is complete?',
    answer:
      'The analysis is the beginning, not the end. The findings feed directly into rate negotiation — we use the benchmarks and identified gaps to prepare your carrier negotiation strategy and support the conversation. From there, our refund auditing service monitors ongoing invoice accuracy against the terms you\'ve secured. The goal is a continuous cycle: understand what you have, improve the terms, then hold carriers accountable to them.',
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
              to="/#process"
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#0F9ED9]/30 text-sm font-semibold text-[#0F9ED9] hover:bg-[#0F9ED9]/5 transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-list-check-2 text-sm" />
              </span>
              How our process works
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
