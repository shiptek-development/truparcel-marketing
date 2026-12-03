import type { ReactNode } from 'react';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';

const PURPOSES = [
  {
    number: '01',
    icon: 'ri-flashlight-line',
    label: 'Immediate Savings',
    headline: 'Changes you can act on now — before a contract conversation starts.',
    body: 'The shipping strategy analysis identifies opportunities that don\'t require a new carrier contract to capture. Packaging rightsizing, carrier reallocation by shipment type, service level adjustments, and fulfillment strategy changes can all reduce cost immediately. These aren\'t future benefits contingent on a negotiation outcome — they\'re decisions your business can make today, and they compound from the first shipment they apply to.',
    link: null,
    linkText: null,
  },
  {
    number: '02',
    icon: 'ri-bar-chart-2-line',
    label: 'Negotiation Intelligence',
    headline: 'A complete picture of your shipping profile that fundamentally changes your contract conversation.',
    body: 'Carriers structure their contracts around volume, zone distribution, service level mix, and shipment profile. Companies that walk into a negotiation with a complete, documented picture of their own data negotiate from a position of knowledge — not assumption. They can make specific asks, challenge carrier assumptions, and build a contract around how they actually ship rather than accepting a generic rate structure. The shipping strategy analysis builds that picture. It doesn\'t just inform the negotiation — it defines what a well-structured contract should look like for your business specifically.',
    link: '/services/rate-negotiation',
    linkText: 'How this feeds contract negotiation',
  },
];

function AnimatedPanel({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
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

export default function DualPurposeSection() {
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
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-end mb-16"
        >
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
              Two Things at Once
            </p>
            <h2
              className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight tracking-tight"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Your shipping profile
              <br />analysis does more than
              <br />
              <span className="text-[#0F9ED9]">find immediate savings.</span>
            </h2>
          </div>
          <div>
            <p className="text-base text-gray-500 leading-relaxed max-w-lg">
              Most companies approach shipping cost and contract negotiation as two separate problems — addressed at different times, by different people, with different data. TruParcel treats them as one continuous process, because that's what they are.
            </p>
          </div>
        </motion.div>

        {/* Main content: image + two panels */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">
          {/* Left image */}
          <AnimatedPanel delay={0.1}>
            <div className="lg:col-span-2 h-full rounded-xl overflow-hidden min-h-[380px]">
              <img
                src="/assets/images/shipping-strategy-dual-purpose-collab-002-44.webp"
                alt="TruParcel team working alongside client — collaborative shipping strategy review session"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </AnimatedPanel>

          {/* Right: two purpose panels stacked */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            {PURPOSES.map((p, i) => (
              <AnimatedPanel key={p.number} delay={0.15 + i * 0.12}>
                <div className={`flex-1 rounded-xl p-8 border ${i === 0 ? 'bg-[#F8F9FA] border-gray-100 hover:border-[#0F9ED9]/25 hover:bg-white' : 'bg-[#2E4F5F] border-[#0F9ED9]/15'} transition-all duration-200 cursor-default`}>
                  {/* Number + tag row */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className={`w-9 h-9 flex items-center justify-center rounded-lg border ${i === 0 ? 'bg-white border-gray-100 text-[#0F9ED9]' : 'bg-[#0F9ED9]/10 border-[#0F9ED9]/25 text-[#0F9ED9]'}`}>
                      <span className="w-5 h-5 flex items-center justify-center">
                        <i className={`${p.icon} text-base`} />
                      </span>
                    </div>
                    <span className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9]">
                      {p.label}
                    </span>
                    <span
                      className={`ml-auto text-3xl font-bold leading-none select-none ${i === 0 ? 'text-gray-100' : 'text-white/10'}`}
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {p.number}
                    </span>
                  </div>

                  {/* Headline */}
                  <h3
                    className={`text-lg font-bold leading-snug tracking-tight mb-4 ${i === 0 ? 'text-gray-900' : 'text-white'}`}
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {p.headline}
                  </h3>

                  {/* Body */}
                  <p className={`text-sm leading-relaxed ${i === 0 ? 'text-gray-500' : 'text-white/60'}`}>
                    {p.body}
                  </p>

                  {p.link && (
                    <Link
                      to={p.link}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F9ED9] hover:text-[#0B85B8] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {p.linkText}
                      <span className="w-4 h-4 flex items-center justify-center">
                        <i className="ri-arrow-right-line text-xs" />
                      </span>
                    </Link>
                  )}
                </div>
              </AnimatedPanel>
            ))}
          </div>
        </div>

        {/* Bottom connector note */}
        <AnimatedPanel delay={0.35}>
          <div className="mt-10 rounded-xl border border-gray-100 bg-[#F8F9FA] p-7 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-lg bg-white border border-gray-100">
                <span className="w-5 h-5 flex items-center justify-center text-[#0F9ED9]">
                  <i className="ri-arrow-left-right-line text-base" />
                </span>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed max-w-2xl">
                <strong className="text-gray-900">Most companies do these things separately — or not at all.</strong>{' '}
                Shipping strategy is addressed reactively when costs spike. Contract negotiation happens at renewal, without the data that would make it more effective. TruParcel does both as part of the same engagement — so neither is done in isolation from the other.
              </p>
            </div>
            <Link
              to="/services/contract-analysis"
              className="flex-shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F9ED9] hover:text-[#0B85B8] transition-colors cursor-pointer whitespace-nowrap"
            >
              See how contract analysis connects
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-arrow-right-line text-xs" />
              </span>
            </Link>
          </div>
        </AnimatedPanel>
      </div>
    </section>
  );
}
