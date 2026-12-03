import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const STEPS = [
  {
    number: '01',
    icon: 'ri-map-2-line',
    title: 'Shipping Profile Analysis',
    body: 'We build a complete picture of how your business ships across all carriers — volume, zones, service levels, packaging dimensions, seasonal patterns. Everything that affects what a well-structured contract should look like for you specifically. Generic contracts perform generically. Contracts built around your profile perform.',
    detail: 'Carrier mix · Zone distribution · Service level breakdown · Volume trends',
  },
  {
    number: '02',
    icon: 'ri-bar-chart-2-line',
    title: 'Contract & Benchmark Review',
    body: 'We analyze your existing contracts or rate agreements against real market benchmarks — what companies at your spend level and shipping profile are actually achieving. We identify every gap between what you\'re paying and what you should be paying, and we quantify it.',
    detail: 'Rate benchmarking · Surcharge analysis · Term-by-term review',
  },
  {
    number: '03',
    icon: 'ri-compass-3-line',
    title: 'Negotiation Strategy',
    body: 'We develop a carrier-specific strategy based on your shipping profile, your leverage points, and the concessions each carrier is realistically positioned to make. No generic playbook. The strategy for your FedEx renewal is not the same strategy we use for a first-time UPS contract at a different volume profile.',
    detail: 'Leverage identification · Carrier-specific positioning · Priority term sequencing',
  },
  {
    number: '04',
    icon: 'ri-handshake-line',
    title: 'Carrier Negotiation',
    body: 'We negotiate directly with UPS, FedEx, USPS, DHL, regional carriers, or a combination — on your behalf or alongside your logistics team, depending on what works best for your business. For companies with an in-house logistics team, we work alongside them. We make your team more effective at the carrier table.',
    detail: 'UPS · FedEx · USPS · DHL · Regional carriers',
  },
  {
    number: '05',
    icon: 'ri-file-check-2-line',
    title: 'Contract Review & Sign-Off',
    body: 'Before anything is signed, we review the final terms clause by clause against the benchmarks and negotiation strategy. We confirm the contract reflects what was agreed — not a carrier-favored version of it. Nothing goes to signature that hasn\'t been fully verified.',
    detail: 'Final term verification · Benchmark confirmation · Surcharge schedule review',
  },
];

function StepItem({ step, index }: { step: typeof STEPS[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const isLast = index === STEPS.length - 1;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.1, ease: 'easeOut' }}
      className="relative flex gap-8"
    >
      {/* Left: number + connector */}
      <div className="flex flex-col items-center flex-shrink-0">
        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#2E4F5F] border border-[#0F9ED9]/30 flex-shrink-0 z-10">
          <span
            className="text-sm font-bold text-[#0F9ED9]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {step.number}
          </span>
        </div>
        {!isLast && (
          <div className="flex-1 w-px mt-2 mb-0" style={{ background: 'linear-gradient(to bottom, #0F9ED9/40, transparent)', minHeight: 48 }}>
            <div className="w-full h-full bg-gradient-to-b from-[#0F9ED9]/30 to-transparent" />
          </div>
        )}
      </div>

      {/* Right: content */}
      <div className={`flex-1 pb-12 ${isLast ? 'pb-0' : ''}`}>
        <div className="flex items-center gap-3 mb-3">
          <span className="w-6 h-6 flex items-center justify-center text-[#0F9ED9]">
            <i className={`${step.icon} text-base`} />
          </span>
          <h3
            className="text-base font-bold text-gray-900 leading-snug"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {step.title}
          </h3>
        </div>
        <p className="text-sm text-gray-500 leading-relaxed mb-3">{step.body}</p>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#0F9ED9]/8 border border-[#0F9ED9]/15">
          <span className="w-3.5 h-3.5 flex items-center justify-center text-[#0F9ED9]">
            <i className="ri-list-check-2 text-xs" />
          </span>
          <span className="text-xs text-[#0F9ED9] font-medium tracking-wide">{step.detail}</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function HowItWorksSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section className="bg-white py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-16 lg:gap-24 items-start">

          {/* Left — sticky header */}
          <motion.div
            ref={headerRef}
            initial={{ opacity: 0, y: 32 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:sticky lg:top-28"
          >
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
              How It Works
            </p>
            <h2
              className="text-4xl lg:text-[44px] font-bold text-gray-900 leading-tight tracking-tight"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Nothing is left to chance
              <br />by the time we reach
              <br />
              <span className="text-[#0F9ED9]">the carrier.</span>
            </h2>
            <div className="mt-3 w-12 h-1 rounded-full bg-[#0F9ED9]" />
            <p className="mt-8 text-sm text-gray-500 leading-relaxed max-w-xs">
              Our negotiation process is built on preparation. Every step before the carrier conversation is designed to shift leverage in your favor.
            </p>

            {/* Carrier logos grid */}
            <div className="mt-10">
              <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-4">
                Carriers we negotiate with
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: 'UPS', icon: 'ri-truck-line' },
                  { name: 'FedEx', icon: 'ri-flight-takeoff-line' },
                  { name: 'USPS', icon: 'ri-government-line' },
                  { name: 'DHL', icon: 'ri-global-line' },
                ].map((c) => (
                  <div
                    key={c.name}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-[#F8F9FA] border border-gray-100"
                  >
                    <span className="w-5 h-5 flex items-center justify-center text-[#0F9ED9]">
                      <i className={`${c.icon} text-sm`} />
                    </span>
                    <span
                      className="text-sm font-semibold text-gray-700"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {c.name}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs text-gray-400">+ regional carriers</p>
            </div>
          </motion.div>

          {/* Right — timeline */}
          <div className="pt-2">
            {STEPS.map((step, i) => (
              <StepItem key={step.number} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
