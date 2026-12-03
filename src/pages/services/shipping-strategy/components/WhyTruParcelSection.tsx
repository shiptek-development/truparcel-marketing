import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const DIFFERENTIATORS = [
  {
    number: '01',
    icon: 'ri-pie-chart-2-line',
    title: 'We analyze the whole picture — not individual variables in isolation',
    body: 'Carrier mix, dimensional weight, zones, service levels, and delivery area exposure interact with each other. Optimizing one without understanding the others can create unintended trade-offs — a carrier switch that reduces base rates but increases delivery area surcharge exposure, for example. We look at all of them together so the recommendations reflect actual outcomes, not isolated improvements.',
    link: null,
    linkText: null,
  },
  {
    number: '02',
    icon: 'ri-global-line',
    title: 'We work across all major carriers',
    body: 'Our shipping strategy analysis covers UPS, FedEx, USPS, DHL, and regional carriers — so recommendations reflect the full range of options available to your business, not just the carriers you\'re currently using. Carrier-agnostic analysis is the only kind that actually tells you whether your current mix is the right one.',
    link: null,
    linkText: null,
  },
  {
    number: '03',
    icon: 'ri-tools-line',
    title: 'Recommendations lead to action',
    body: 'A shipping strategy analysis that sits in a report is not a strategy. We work with your team to implement changes, track their impact, and adjust as your shipping profile evolves. The value is in the outcome, not the deliverable — and our performance-based fees mean our incentives are aligned entirely with yours.',
    link: '/services/refund-auditing',
    linkText: 'How we track ongoing performance',
  },
  {
    number: '04',
    icon: 'ri-phone-line',
    title: 'Direct access to the owners throughout',
    body: 'Every TruParcel client has a direct line to the people who built this company. When your shipping profile changes — new products, new markets, new fulfillment locations — you have someone to call who knows your business and can tell you what it means for your cost structure immediately, not after a handoff chain.',
    link: null,
    linkText: null,
  },
];

function DifferentiatorCard({ item, index }: { item: typeof DIFFERENTIATORS[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.1, ease: 'easeOut' }}
      className="flex gap-6 p-8 rounded-xl border border-gray-100 bg-white hover:border-[#0F9ED9]/30 transition-colors duration-200 cursor-default"
    >
      <div className="flex-shrink-0">
        <span
          className="text-4xl font-bold text-[#0F9ED9]/20 leading-none select-none"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {item.number}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#0F9ED9]/10 flex-shrink-0">
            <span className="w-4 h-4 flex items-center justify-center text-[#0F9ED9]">
              <i className={`${item.icon} text-base`} />
            </span>
          </div>
          <h3
            className="text-base font-semibold text-gray-900 leading-snug"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {item.title}
          </h3>
        </div>
        <p className="text-sm text-gray-500 leading-relaxed">{item.body}</p>
        {item.link && (
          <a
            href={item.link}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F9ED9] hover:text-[#0B85B8] transition-colors duration-150 cursor-pointer whitespace-nowrap"
          >
            {item.linkText}
            <span className="w-4 h-4 flex items-center justify-center">
              <i className="ri-arrow-right-line text-xs" />
            </span>
          </a>
        )}
      </div>
    </motion.div>
  );
}

export default function WhyTruParcelSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section className="py-28" style={{ background: '#f7f9fb' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-16 lg:gap-24 items-start">
          {/* Left sticky header */}
          <motion.div
            ref={headerRef}
            initial={{ opacity: 0, y: 32 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:sticky lg:top-28"
          >
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
              Why TruParcel
            </p>
            <h2
              className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight tracking-tight"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Shipping strategy
              <br />is only useful if it's
              <br />built around
              <br />
              <span className="text-[#0F9ED9]">how you actually ship.</span>
            </h2>
            <div className="mt-3 w-12 h-1 rounded-full bg-[#0F9ED9]" />
            <p className="mt-8 text-sm text-gray-500 leading-relaxed max-w-xs">
              A generic cost reduction playbook isn't a strategy. Here is what makes the TruParcel approach different.
            </p>
            <div className="mt-12 rounded-xl overflow-hidden" style={{ height: 260 }}>
              <img
                src="/assets/images/why-truparcel-shipping-strategy-001-47.webp"
                alt="TruParcel working directly with client on shipping profile analysis and cost optimization"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </motion.div>

          {/* Right differentiator cards */}
          <div className="flex flex-col gap-5">
            {DIFFERENTIATORS.map((item, i) => (
              <DifferentiatorCard key={item.number} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
