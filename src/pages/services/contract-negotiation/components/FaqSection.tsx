import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const FAQS = [
  {
    id: 'rn-faq-1',
    question: 'What is parcel contract negotiation?',
    answer:
      'Parcel contract negotiation is the process of securing improved rates, surcharge structures, service guarantee terms, and accessorial fee schedules from carriers like UPS, FedEx, USPS, and DHL. A negotiated contract replaces published tariff rates with terms specific to your business — your volume, your service levels, your carrier mix. The difference between a well-negotiated contract and a poorly structured one can represent 20–40% of your annual parcel spend. It\'s not a one-time discount conversation. It\'s a clause-by-clause process that requires market benchmarks, shipping profile analysis, and carrier-specific expertise.',
  },
  {
    id: 'rn-faq-2',
    question: 'Should I hire a third party for carrier contract negotiation?',
    answer:
      'For most companies spending $500K or more annually on parcel shipping, the answer is yes — and the reason comes down to benchmarks and expertise. Carriers negotiate contracts every day. Their teams know what terms are standard, what concessions are available, and where they\'re willing to move. Most in-house teams do this once every few years, without market data on what comparable companies are actually paying. A third-party negotiation partner levels that asymmetry — bringing real benchmark data, carrier-specific knowledge, and a documented picture of your shipping profile into a conversation where preparation is everything.',
  },
  {
    id: 'rn-faq-3',
    question: 'How do I get better UPS or FedEx rates?',
    answer:
      'Three things move the conversation: a complete shipping profile, market benchmarks, and carrier-specific negotiation expertise. Your shipping profile tells you what contract structure will perform best for your business — and gives you a documented basis for what you\'re asking. Market benchmarks tell you what companies at your spend level and shipping profile are actually paying — replacing the published tariff as your reference point. And carrier expertise tells you where UPS or FedEx have genuine flexibility, what concessions are realistic, and how to sequence the conversation for the best outcome. Without all three, you\'re negotiating in the dark.',
  },
  {
    id: 'rn-faq-4',
    question: 'How much can I save by renegotiating my carrier contract?',
    answer:
      'TruParcel clients typically save 20–30% on average, with some engagements reaching up to 40%. The actual savings depend on several factors: how far your current contract is from market rates, your shipping profile and volume level, how your carrier mix is structured, and how long since your last negotiation. Companies that have never formally negotiated — or that have been on the same contract for several years — tend to see the largest improvements. The best way to get an estimate specific to your business is to run through our savings calculator, which takes about two minutes.',
  },
  {
    id: 'rn-faq-5',
    question: 'Can TruParcel negotiate with multiple carriers at the same time?',
    answer:
      'Yes — and this is one of the most effective approaches available. Negotiating with multiple carriers simultaneously introduces competitive tension into each conversation. When UPS knows FedEx is at the table, and FedEx knows the same about UPS, both carriers move further than they would in a bilateral discussion. TruParcel negotiates across UPS, FedEx, USPS, DHL, and regional carriers and understands how to use volume distribution and carrier mix strategy as negotiating assets. The goal isn\'t necessarily to change carriers — it\'s to use the possibility of change as leverage.',
  },
  {
    id: 'rn-faq-6',
    question: 'How does TruParcel charge for negotiation services?',
    answer:
      'TruParcel\'s fees are 100% performance-based — a percentage of the savings secured through the negotiation. There is no upfront cost, no retainer, and no fee if we don\'t improve your terms. Every engagement begins with a mutual NDA before any data is shared, and our incentives are entirely aligned with the outcome: we earn when you save. The performance-based structure means we only take on engagements where we\'re confident we can deliver meaningful improvement.',
  },
  {
    id: 'rn-faq-7',
    question: 'What if we already have a logistics team — do we still need TruParcel?',
    answer:
      'Yes — and this is one of the most common situations we work in. For companies with a logistics team, we work alongside them, not around them. What we bring that an in-house team rarely has: real market benchmark data from comparable contracts, carrier-specific knowledge built across hundreds of negotiations, and a fully documented shipping profile that gives your team a documented basis for every ask. We make your logistics team more effective at the carrier table — they lead the relationship, we provide the data and expertise that makes the conversation harder for the carrier to deflect.',
  },
  {
    id: 'rn-faq-8',
    question: 'How long does a carrier contract negotiation take?',
    answer:
      'It depends on the complexity of your shipping profile and the number of carriers involved. The preparation phase — shipping profile analysis, contract review, benchmark research, and strategy development — typically takes two to four weeks. The carrier negotiation itself can range from a few weeks to a few months depending on how many carriers are involved, whether you\'re negotiating new contracts or renewals, and how quickly carriers respond. We\'ll give you a realistic timeline estimate at the start of the engagement — not a number designed to get you to sign. Renewal timelines add urgency, and we factor that into how we sequence the process.',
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
            <p className="pb-6 pr-14 text-sm text-gray-500 leading-relaxed">{faq.answer}</p>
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
              Something not answered here? Schedule a consultation — we'll give you a straight answer, no pitch attached.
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
