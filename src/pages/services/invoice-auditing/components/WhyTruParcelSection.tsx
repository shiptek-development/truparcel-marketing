import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const DIFFERENTIATORS = [
  {
    number: '01',
    icon: 'ri-checkbox-multiple-line',
    title: '100% of invoices reviewed — not a sample',
    body: 'Most parcel audit companies work from a sample. We don\'t. Every invoice, every line, every shipment is reviewed automatically. Errors in the long tail add up at high volume — and that\'s exactly where sample-based audits stop looking.',
    link: null,
    linkText: null,
  },
  {
    number: '02',
    icon: 'ri-line-chart-line',
    title: 'We go beyond the audit',
    body: 'Refund recovery is step one. The audit data we collect also informs contract analysis and your broader shipping strategy — so clients are better positioned at every renewal. Most audit-only services stop where the real value begins.',
    link: '/services/contract-negotiation',
    linkText: 'Learn about contract analysis',
  },
  {
    number: '03',
    icon: 'ri-user-star-line',
    title: 'Direct owner access — not a support queue',
    body: 'Every client at TruParcel has direct access to the owners. Not a rep, not a ticket system — the people who built this business. When something needs attention, you reach the people personally invested in getting it right.',
    link: null,
    linkText: null,
  },
  {
    number: '04',
    icon: 'ri-percent-line',
    title: 'Performance-based fees — percentage of what\'s recovered',
    body: 'We earn a percentage of the refunds we recover for you. No recovery, no fee. There\'s no upfront cost, no retainer, no minimum commitment. Our incentives are entirely aligned with yours.',
    link: null,
    linkText: null,
  },
  {
    number: '05',
    icon: 'ri-building-2-line',
    title: 'We meet in person',
    body: 'With 3 office locations, we\'re happy to meet face to face — especially for clients who prefer to discuss sensitive shipping data and carrier contracts in person. Not many audit companies offer that.',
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
      className="flex gap-6 p-8 rounded-xl border border-gray-100 bg-white hover:border-[#0F9ED9]/30 transition-colors duration-200"
    >
      {/* Number */}
      <div className="flex-shrink-0">
        <span
          className="text-4xl font-bold text-[#0F9ED9]/20 leading-none select-none"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {item.number}
        </span>
      </div>

      {/* Content */}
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

          {/* Left — sticky header */}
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
              Not all parcel audit
              <br />
              companies look at
              <br />
              <span className="text-[#0F9ED9]">the same things.</span>
            </h2>
            <div className="mt-3 w-12 h-1 rounded-full bg-[#0F9ED9]" />
            <p className="mt-8 text-sm text-gray-500 leading-relaxed max-w-xs">
              There are a number of parcel audit companies in the market.
              Here is what makes TruParcel different.
            </p>

            {/* Side image */}
            <div className="mt-12 rounded-xl overflow-hidden" style={{ height: 260 }}>
              <img
                src="/assets/images/refund-auditing-why-us.webp"
                alt="TruParcel owners meeting with client in person"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </motion.div>

          {/* Right — cards */}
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
