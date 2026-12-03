import type { ReactNode } from 'react';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';

const ITEMS = [
  {
    number: '01',
    icon: 'ri-exchange-line',
    label: 'Carrier Mix',
    body: 'Which carriers you\'re using for which shipment types — and whether that distribution reflects the best balance of cost, performance, and leverage. Volume distribution across carriers affects surcharge exposure, minimum commitments, and how much leverage you bring to the next contract conversation.',
  },
  {
    number: '02',
    icon: 'ri-timer-flash-line',
    label: 'Service Level Usage',
    body: 'Whether the service levels you\'re using match your actual delivery requirements — and where faster, more expensive options are being used where ground would perform equally well. Service level mismatch is one of the most common and correctable sources of unnecessary spend.',
  },
  {
    number: '03',
    icon: 'ri-box-3-line',
    label: 'Dimensional Weight',
    body: 'How your packaging dimensions compare to your actual product dimensions, and where dim weight charges are inflating your cost per shipment. Packaging optimization against dim weight thresholds is one of the highest-return strategy levers available — and one of the most commonly overlooked.',
  },
  {
    number: '04',
    icon: 'ri-map-2-line',
    label: 'Zone Distribution',
    body: 'Where your packages are going relative to where they\'re shipping from — and whether fulfillment location or carrier selection changes could reduce your average zone. Zone is a primary cost driver. Reducing average zone by even one level produces meaningful savings at volume.',
  },
  {
    number: '05',
    icon: 'ri-flight-takeoff-line',
    label: 'Zone Skipping',
    body: 'Whether consolidating shipments and injecting them closer to their destination could reduce transit zones and cost without affecting delivery performance. Zone skipping strategy is particularly valuable for e-commerce companies shipping high volumes to predictable geographic concentrations.',
  },
  {
    number: '06',
    icon: 'ri-map-pin-2-line',
    label: 'Delivery Area Surcharges',
    body: 'Whether extended delivery area fees are being applied across a significant portion of your volume — and whether carrier or fulfillment changes could reduce that exposure. Delivery area surcharges compound silently and are rarely modeled against total surcharge cost before a strategy analysis surfaces them.',
  },
];

function AnimatedCard({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function WhatWeAnalyzeSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section className="bg-white py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 32 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
            What We Analyze
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight tracking-tight"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Every variable that affects
            <br className="hidden sm:block" />what you pay —{' '}
            <span className="text-[#0F9ED9]">examined together.</span>
          </h2>
          <p className="mt-6 text-base lg:text-lg text-gray-500 leading-relaxed">
            Our shipping strategy analysis looks at your full shipping profile across all carriers.
            Here is what that covers.
          </p>
        </motion.div>

        {/* 3-col card grid */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-5">
          {ITEMS.map((item, i) => (
            <AnimatedCard key={item.number} delay={0.08 + i * 0.08}>
              <div className="group h-full flex flex-col p-7 rounded-xl bg-[#F8F9FA] border border-gray-100 hover:border-[#0F9ED9]/30 hover:bg-white transition-all duration-200 cursor-default">
                {/* Top row */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-white border border-gray-100 group-hover:border-[#0F9ED9]/20 transition-colors duration-200">
                    <span className="w-5 h-5 flex items-center justify-center text-[#0F9ED9]">
                      <i className={`${item.icon} text-lg`} />
                    </span>
                  </div>
                  <span
                    className="text-3xl font-bold text-gray-100 group-hover:text-[#0F9ED9]/15 transition-colors duration-200 leading-none"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {item.number}
                  </span>
                </div>

                {/* Content */}
                <h3
                  className="text-sm font-semibold text-gray-900 mb-3 leading-snug"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {item.label}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed flex-1">{item.body}</p>
              </div>
            </AnimatedCard>
          ))}
        </div>

        {/* Bottom context note */}
        <AnimatedCard delay={0.35}>
          <div className="mt-12 flex flex-col lg:flex-row items-start lg:items-center gap-6 rounded-xl border border-gray-100 bg-[#F8F9FA] p-8">
            <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-lg bg-white border border-gray-100">
              <span className="w-5 h-5 flex items-center justify-center text-[#0F9ED9]">
                <i className="ri-links-line text-lg" />
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed flex-1">
              <strong className="text-gray-900">These variables don't work in isolation.</strong> A packaging change affects dim weight. A fulfillment location shift changes zone distribution. A carrier mix adjustment affects surcharge exposure. The value of a shipping strategy analysis is that it examines all of them together — so the recommendations reflect the real tradeoffs.
            </p>
            <Link
              to="/services/contract-analysis"
              className="flex-shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F9ED9] hover:text-[#0B85B8] transition-colors cursor-pointer whitespace-nowrap"
            >
              How this feeds contract analysis
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-arrow-right-line text-xs" />
              </span>
            </Link>
          </div>
        </AnimatedCard>
      </div>
    </section>
  );
}
