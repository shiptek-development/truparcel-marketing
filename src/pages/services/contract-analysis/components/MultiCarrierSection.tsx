import type { ReactNode } from 'react';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const CARRIERS = [
  {
    name: 'UPS',
    role: 'Domestic & Ground',
    icon: 'ri-truck-line',
    note: 'Ground, air, and freight contracts with complex discount tier and surcharge structures',
  },
  {
    name: 'FedEx',
    role: 'Domestic & Express',
    icon: 'ri-flight-takeoff-line',
    note: 'Express, Ground, and Home Delivery with separate rate schedules per service type',
  },
  {
    name: 'USPS',
    role: 'Lightweight Last-Mile',
    icon: 'ri-government-line',
    note: 'Commercial Plus pricing for high-volume shippers — often the lowest-cost option for lightweight parcels',
  },
  {
    name: 'DHL',
    role: 'International',
    icon: 'ri-global-line',
    note: 'DHL Express contracts for international shipments with zone-based pricing and import fee structures',
  },
];

const KEY_POINTS = [
  {
    icon: 'ri-stack-line',
    text: 'Each carrier has its own rate schedule, surcharge exhibit, and discount framework — reviewed in isolation, the picture is incomplete.',
  },
  {
    icon: 'ri-eye-off-line',
    text: 'Carriers know most companies don\'t have cross-carrier visibility. Contract terms reflect that asymmetry.',
  },
  {
    icon: 'ri-node-tree',
    text: 'TruParcel analyzes all of your carrier contracts together — identifying where your volume distribution is costing you leverage.',
  },
  {
    icon: 'ri-exchange-line',
    text: 'Where consolidation or diversification of carrier volume could unlock better terms, we surface it.',
  },
];

function AnimatedItem({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function MultiCarrierSection() {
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
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
            UPS, FedEx, USPS, DHL — and everything in between
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2
              className="text-4xl lg:text-5xl font-bold text-gray-900 max-w-2xl leading-tight tracking-tight"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Managing one carrier contract
              <br />
              is complex.{' '}
              <span className="text-[#0F9ED9]">Managing several
              <br />is a discipline.</span>
            </h2>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed lg:text-right">
              Many companies ship with more than one carrier. Each contract exists in a separate silo — which is exactly how carriers prefer it.
            </p>
          </div>
        </motion.div>

        <div className="mt-16 border-t border-gray-100" />

        {/* Two-column layout */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          {/* Left: carrier grid */}
          <div>
            <AnimatedItem delay={0.05}>
              <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-6">
                Carriers we analyze
              </p>
            </AnimatedItem>
            <div className="grid grid-cols-2 gap-5">
              {CARRIERS.map((carrier, i) => (
                <AnimatedItem key={carrier.name} delay={0.1 + i * 0.08}>
                  <div className="rounded-xl border border-gray-100 bg-[#F8F9FA] p-6 hover:border-[#0F9ED9]/30 hover:bg-[#EAF6FC] transition-all duration-200 cursor-default h-full">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 flex items-center justify-center rounded-lg bg-white border border-gray-100">
                        <span className="w-5 h-5 flex items-center justify-center text-[#0F9ED9]">
                          <i className={`${carrier.icon} text-base`} />
                        </span>
                      </div>
                      <div>
                        <p
                          className="text-base font-bold text-gray-900 leading-none"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                        >
                          {carrier.name}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">{carrier.role}</p>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed">{carrier.note}</p>
                  </div>
                </AnimatedItem>
              ))}
            </div>

            {/* Regional carriers note */}
            <AnimatedItem delay={0.35}>
              <div className="mt-5 rounded-lg border border-dashed border-gray-200 px-5 py-4 flex items-center gap-3">
                <span className="w-7 h-7 flex items-center justify-center text-gray-400 flex-shrink-0">
                  <i className="ri-map-2-line text-lg" />
                </span>
                <p className="text-xs text-gray-500 leading-relaxed">
                  <strong className="text-gray-700">Regional carriers included.</strong> OnTrac, LSO, Spee-Dee, and others — we analyze wherever you ship.
                </p>
              </div>
            </AnimatedItem>
          </div>

          {/* Right: key points + callout */}
          <div className="flex flex-col gap-6">
            <AnimatedItem delay={0.05}>
              <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-2">
                Why cross-carrier analysis matters
              </p>
            </AnimatedItem>
            {KEY_POINTS.map((pt, i) => (
              <AnimatedItem key={pt.text} delay={0.1 + i * 0.08}>
                <div className="flex gap-4 items-start">
                  <div className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#0F9ED9]/10 border border-[#0F9ED9]/15 flex-shrink-0 mt-0.5">
                    <span className="w-4 h-4 flex items-center justify-center text-[#0F9ED9]">
                      <i className={`${pt.icon} text-sm`} />
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed pt-1.5">{pt.text}</p>
                </div>
              </AnimatedItem>
            ))}

            {/* Strategy callout */}
            <AnimatedItem delay={0.4}>
              <div className="mt-2 rounded-xl bg-[#2E4F5F] px-7 py-7">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-3">
                  The bigger question
                </p>
                <p
                  className="text-white/85 text-sm leading-relaxed"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  The "UPS <em>or</em> FedEx contract" question is really a carrier mix strategy question — which carriers should you be using, at what volume, and what should each contract reflect given your full shipping profile? That's a question contract analysis is designed to answer.
                </p>
              </div>
            </AnimatedItem>
          </div>
        </div>
      </div>
    </section>
  );
}
