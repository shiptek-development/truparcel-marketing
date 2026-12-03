import type { ReactNode } from 'react';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const SCENARIOS = [
  {
    seq: 'A',
    icon: 'ri-rocket-line',
    tag: 'Scaling E-Commerce',
    headline: 'Your shipping costs are growing faster than your revenue. That\'s a strategy problem, not a volume problem.',
    body: 'As e-commerce companies scale, inefficiencies that were negligible at lower volumes become significant line items. A packaging decision that costs $0.50 per shipment in unnecessary dimensional weight charges costs $600,000 a year at one million shipments. Service levels that made sense at lower volumes may no longer reflect your actual delivery requirements. Carrier mix that worked for your previous volume may not be structured for your current profile. We analyze where growth is compounding cost — and where changes in how you ship can restore the margin that scale is eroding.',
    accent: false,
    metric: { value: '$600K', label: 'annual cost of a $0.50/shipment inefficiency at 1M shipments' },
  },
  {
    seq: 'B',
    icon: 'ri-box-3-line',
    tag: 'Inefficient Carrier Mix or Packaging',
    headline: 'You\'re paying for how you ship, not just what you negotiated.',
    body: 'Many companies focus exclusively on contract rates when looking for shipping savings — and miss the structural decisions that are inflating their cost per shipment before the rate is even applied. Carrier selection by shipment type, packaging dimensions relative to product size, service level choices, and zone distribution are all variables that affect what you pay. Without visibility into your full shipping profile, it\'s impossible to know how much of your spend is driven by avoidable decisions rather than carrier pricing.',
    accent: true,
    metric: { value: 'Before the rate', label: 'is where structural decisions inflate your cost per shipment' },
  },
];

function AnimatedCard({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function TwoAudiencesSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section className="bg-[#F8F9FA] py-28">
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
            Does This Sound Familiar?
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight tracking-tight"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Shipping costs rise for different
            <br className="hidden sm:block" />reasons.{' '}
            <span className="text-[#0F9ED9]">The analysis is the same.</span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {SCENARIOS.map((s, i) => (
            <AnimatedCard key={s.seq} delay={0.1 + i * 0.1}>
              <div
                className={`h-full flex flex-col rounded-xl p-9 border transition-all duration-200 cursor-default ${
                  s.accent
                    ? 'bg-[#2E4F5F] border-[#0F9ED9]/20'
                    : 'bg-white border-gray-100 hover:border-[#0F9ED9]/25'
                }`}
              >
                {/* Tag row */}
                <div className="flex items-center gap-3 mb-7">
                  <div
                    className={`w-9 h-9 flex items-center justify-center rounded-lg border ${
                      s.accent
                        ? 'bg-[#0F9ED9]/10 border-[#0F9ED9]/25 text-[#0F9ED9]'
                        : 'bg-[#F8F9FA] border-gray-100 text-[#0F9ED9]'
                    }`}
                  >
                    <span className="w-5 h-5 flex items-center justify-center">
                      <i className={`${s.icon} text-base`} />
                    </span>
                  </div>
                  <span
                    className={`text-xs font-semibold tracking-widest uppercase ${
                      s.accent ? 'text-[#0F9ED9]' : 'text-[#0F9ED9]'
                    }`}
                  >
                    {s.tag}
                  </span>
                </div>

                {/* Headline */}
                <h3
                  className={`text-xl font-bold leading-snug tracking-tight mb-5 ${
                    s.accent ? 'text-white' : 'text-gray-900'
                  }`}
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {s.headline}
                </h3>

                {/* Body */}
                <p
                  className={`text-sm leading-relaxed flex-1 ${
                    s.accent ? 'text-white/65' : 'text-gray-500'
                  }`}
                >
                  {s.body}
                </p>

                {/* Metric callout */}
                <div
                  className={`mt-8 pt-6 border-t flex items-center gap-4 ${
                    s.accent ? 'border-white/10' : 'border-gray-100'
                  }`}
                >
                  <span
                    className="text-2xl font-bold text-[#0F9ED9] leading-none whitespace-nowrap"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {s.metric.value}
                  </span>
                  <span
                    className={`text-xs leading-snug ${
                      s.accent ? 'text-white/45' : 'text-gray-400'
                    }`}
                  >
                    {s.metric.label}
                  </span>
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>

        {/* Bridge note */}
        <AnimatedCard delay={0.3}>
          <div className="mt-8 rounded-xl border border-gray-100 bg-white p-7 flex items-start gap-5">
            <div className="flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-lg bg-[#F8F9FA] border border-gray-100">
              <span className="w-5 h-5 flex items-center justify-center text-[#0F9ED9]">
                <i className="ri-compass-discover-line text-base" />
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              <strong className="text-gray-900">Both scenarios start in the same place:</strong>{' '}
              a complete analysis of how your business actually ships — carrier mix, packaging, service levels, zones, and surcharge exposure. What we find in that analysis determines where the savings are and what the right levers are for your specific profile.
            </p>
          </div>
        </AnimatedCard>
      </div>
    </section>
  );
}
