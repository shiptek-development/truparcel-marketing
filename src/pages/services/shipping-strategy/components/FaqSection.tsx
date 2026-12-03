import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const FAQS = [
  {
    id: 'ss-faq-1',
    question: 'What is a parcel shipping strategy?',
    answer:
      'A parcel shipping strategy is the set of decisions a company makes about how it ships — carrier selection, service level choices, packaging dimensions, fulfillment location, and zone distribution — that collectively determine what it costs to move a package from origin to destination. It\'s distinct from contract negotiation, which addresses the rate applied to each shipment. Shipping strategy addresses the variables that determine what rate tier applies, which carrier charges that rate, and how many surcharges get added on top. Companies with a deliberate shipping strategy consistently outperform companies that default to the same carrier, service level, and packaging across their full volume.',
  },
  {
    id: 'ss-faq-2',
    question: 'How can I reduce my UPS or FedEx shipping costs?',
    answer:
      'Most companies start with contract rates — and that\'s worth doing. But the more complete answer involves analyzing how you ship, not just what rate you\'re paying. Carrier mix tells you whether UPS or FedEx is the right choice for each shipment type based on weight, zone, and service level. Packaging analysis tells you whether your dimensions are triggering dimensional weight charges that exceed actual weight. Zone distribution tells you whether fulfillment location or carrier selection changes could lower your average zone. Service level analysis tells you whether expedited services are being used where ground would meet your delivery commitments. A complete shipping profile analysis typically identifies more savings from these variables than from a rate renegotiation alone — and those savings don\'t require a new contract.',
  },
  {
    id: 'ss-faq-3',
    question: 'What is dimensional weight pricing and how does it affect my shipping costs?',
    answer:
      'Dimensional weight pricing is a billing method used by UPS, FedEx, USPS, and DHL in which carriers charge based on the greater of actual weight or dimensional weight. Dimensional weight is calculated by multiplying the length, width, and height of a package in inches, then dividing by a carrier-specific divisor (typically 139 for UPS and FedEx). If the result exceeds the actual weight of the package, you\'re billed at the dimensional weight rate. For companies shipping products in packaging that isn\'t tightly fitted to product dimensions — oversized boxes, heavy fill material, bundled items in large cartons — dim weight charges can significantly inflate cost per shipment. At scale, the gap between actual weight billing and dimensional weight billing represents a meaningful and often addressable cost. Rightsizing packaging to bring dimensional weight closer to actual weight is one of the highest-return optimization levers available to most shippers.',
  },
  {
    id: 'ss-faq-4',
    question: 'What is zone skipping in shipping?',
    answer:
      'Zone skipping is a shipping strategy in which a company consolidates individual shipments destined for the same geographic region, transports that consolidated volume to a distribution or sortation facility closer to the final delivery destinations, and then injects those packages into the carrier network at a lower zone. Instead of each package traveling the full distance from origin to destination through the carrier\'s network — and being charged at a high zone rate — the consolidated shipment covers most of that distance as freight, then enters the carrier network at a point much closer to the customer. The result is that individual packages are charged at a lower zone rate, reducing cost per shipment on the affected volume. Zone skipping makes the most sense for companies shipping high volumes to predictable geographic concentrations — e-commerce businesses with significant customer density in specific regions are the most common use case.',
  },
  {
    id: 'ss-faq-5',
    question: 'How do I know if my carrier mix is optimized?',
    answer:
      'In most cases, you don\'t — and that\'s the honest answer. Carrier mix optimization requires modeling your actual shipment data against each carrier\'s rate structure, zone maps, surcharge schedules, and service performance across the shipment types in your specific profile. Most companies don\'t have visibility into this level of detail because it requires pulling data from multiple carrier invoices, normalizing it, and running it against the rate cards of carriers you may not even currently use. What you can see on your own is total spend by carrier, but not whether that distribution is optimal. A shipping profile analysis is the only way to determine whether your current carrier mix reflects the best balance of cost, performance, and leverage — or whether it reflects the path of least resistance when you first set up your shipping operation.',
  },
  {
    id: 'ss-faq-6',
    question: 'How much can shipping strategy optimization save?',
    answer:
      'TruParcel clients typically achieve savings of 20–30% on average, with some engagements reaching up to 40%. The range depends on how much inefficiency exists in the current shipping profile — companies that have never done a deliberate strategy analysis, that are shipping significant volume on packaging that isn\'t dimensionally optimized, or that are using a single carrier broadly across shipment types where another would perform better tend to see the largest improvements. The savings from shipping strategy are additive to contract negotiation savings — a better contract and a better-structured shipping profile together produce more than either does alone. The most accurate estimate for your business comes from running through our savings calculator, which takes about two minutes.',
  },
  {
    id: 'ss-faq-7',
    question: 'How does TruParcel charge for shipping strategy analysis?',
    answer:
      'TruParcel\'s fees are 100% performance-based — a percentage of the documented savings generated through the engagement. There is no upfront cost, no retainer, and no fee if we don\'t deliver measurable improvement. Every engagement is covered by a mutual NDA before any data is shared. The performance-based structure means our incentives are aligned entirely with yours: we earn when you save, and we only take on engagements where we\'re confident we can deliver meaningful results. This applies to shipping strategy analysis, contract negotiation, and refund auditing — and to the combination of all three, which is how most of our clients engage with us.',
  },
  {
    id: 'ss-faq-8',
    question: 'How does shipping strategy relate to contract negotiation?',
    answer:
      'Shipping strategy and contract negotiation address different parts of the same problem, and they compound when done together. Shipping strategy changes how you ship — carrier selection, packaging, service levels, zone optimization — and generates savings that don\'t require a new contract. Contract negotiation changes what rate is applied to each shipment and can be executed independently. But the connection goes further: the shipping profile analysis that powers a strategy engagement is also the foundation of a stronger contract negotiation. Carriers set contract terms based on volume, zone distribution, service level mix, and shipment profile. A company that walks into a renewal with a complete, documented picture of its own shipping data negotiates from a position of knowledge that most companies don\'t have. The strategy analysis doesn\'t just find immediate savings — it builds the intelligence that makes the next contract conversation fundamentally more effective.',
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
              Something not answered here? Schedule a consultation — we'll give you a straight answer about where your shipping profile is leaving money on the table.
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
