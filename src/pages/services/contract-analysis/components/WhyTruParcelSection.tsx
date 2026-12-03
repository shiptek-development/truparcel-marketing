import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const DIFFERENTIATORS = [
  {
    number: '01',
    icon: 'ri-database-2-line',
    title: 'We benchmark against real contracts — not published tariffs',
    body: 'Our analysis compares your rates and terms against actual market data from companies at comparable spend levels and shipping profiles. Published tariffs are a starting point, not a benchmark — and most in-house analyses never get past them.',
    link: null,
    linkText: null,
  },
  {
    number: '02',
    icon: 'ri-team-line',
    title: 'Your logistics team stays in control',
    body: 'For companies with a logistics team, we work alongside them — not around them. Our analysis gives them the data and context to walk into a carrier conversation with leverage they\'ve never had before. We make your team more effective at the carrier table, not redundant.',
    link: null,
    linkText: null,
  },
  {
    number: '03',
    icon: 'ri-arrow-right-circle-line',
    title: 'Analysis leads directly into negotiation',
    body: 'Contract analysis isn\'t a standalone service — it\'s the foundation for everything that follows. The insights from your analysis feed directly into your rate negotiation and shipping strategy, so nothing sits on a shelf.',
    link: '/services/rate-negotiation',
    linkText: 'Learn about rate negotiation',
  },
  {
    number: '04',
    icon: 'ri-radar-line',
    title: 'We stay after the contract is signed',
    body: 'Our engagement doesn\'t end at the negotiating table. We monitor your invoices through our refund auditing service, file refund claims, and track carrier performance against the terms we helped you secure — so the contract you negotiated actually performs.',
    link: '/services/refund-auditing',
    linkText: 'Learn about refund auditing',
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
              Contract analysis is
              <br />
              only valuable if it
              <br />
              <span className="text-[#0F9ED9]">leads somewhere.</span>
            </h2>
            <div className="mt-3 w-12 h-1 rounded-full bg-[#0F9ED9]" />
            <p className="mt-8 text-sm text-gray-500 leading-relaxed max-w-xs">
              A lot of companies can tell you what's in your contract. We tell you what to do about it — and then we do it with you.
            </p>

            {/* Side image */}
            <div className="mt-12 rounded-xl overflow-hidden" style={{ height: 260 }}>
              <img
                src="/assets/images/contract-analysis-why-us.webp"
                alt="TruParcel team reviewing carrier contract terms with client"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </motion.div>

          {/* Right — differentiator cards */}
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
