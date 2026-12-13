import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const STEPS = [
  {
    number: '01',
    icon: 'ri-plug-line',
    title: 'Connect your carrier accounts',
    body: 'Integrates directly with UPS, FedEx, USPS, regional carriers, and DHL. Setup takes minutes — no changes to how you ship, no carrier notifications, no disruption to operations.',
    detail: 'No IT involvement required for most setups.',
  },
  {
    number: '02',
    icon: 'ri-scan-line',
    title: 'Automated invoice scanning',
    body: 'Every invoice is reviewed against your contract terms — automatically. The software checks for late deliveries, dimensional weight errors, duplicate charges, address correction fees, residential surcharge misapplications, and more.',
    detail: 'Runs continuously. Every invoice. Every shipment.',
  },
  {
    number: '03',
    icon: 'ri-send-plane-line',
    title: 'Refund claims filed automatically',
    body: 'When an error is identified, claims are filed with the carrier on your behalf. Your team doesn\'t touch it. The process runs in the background — no manual work, no follow-up required on your end.',
    detail: 'We manage the carrier relationship so you don\'t have to.',
  },
  {
    number: '04',
    icon: 'ri-bar-chart-box-line',
    title: 'Recovery reported monthly',
    body: 'Each month you receive clear reporting: what was recovered, which error types appeared most frequently, how your carriers are performing against SLAs, and where your shipping spend is trending.',
    detail: 'Data you can actually act on — not just line items.',
  },
];

function StepCard({ step, index }: { step: typeof STEPS[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const isLast = index === STEPS.length - 1;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -24 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, ease: 'easeOut' }}
      className="flex gap-8 relative"
    >
      {/* Timeline track */}
      <div className="flex flex-col items-center flex-shrink-0" style={{ width: 56 }}>
        {/* Step number circle */}
        <div className="w-14 h-14 rounded-full bg-[#0F9ED9] flex items-center justify-center flex-shrink-0 z-10">
          <span
            className="text-white text-lg font-bold"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {step.number}
          </span>
        </div>
        {/* Vertical line */}
        {!isLast && (
          <div className="w-px flex-1 mt-2 mb-0" style={{ minHeight: 48, background: 'linear-gradient(to bottom, #0F9ED9, #e5e7eb)' }} />
        )}
      </div>

      {/* Content */}
      <div className={`flex-1 pb-12 ${isLast ? 'pb-0' : ''}`}>
        <div className="flex items-center gap-3 mb-3">
          <span className="w-6 h-6 flex items-center justify-center text-[#0F9ED9]">
            <i className={`${step.icon} text-lg`} />
          </span>
          <h3
            className="text-lg font-semibold text-gray-900"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {step.title}
          </h3>
        </div>
        <p className="text-sm text-gray-500 leading-relaxed max-w-xl">{step.body}</p>
        <p className="mt-3 text-xs text-[#0F9ED9] font-medium">{step.detail}</p>
      </div>
    </motion.div>
  );
}

export default function HowItWorksSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section className="py-28" style={{ background: '#f7f9fb' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

          {/* Left — header + context */}
          <motion.div
            ref={headerRef}
            initial={{ opacity: 0, y: 32 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:sticky lg:top-28"
          >
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
              How It Works
            </p>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight tracking-tight"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Automated.
              <br className="hidden sm:block" />
              Continuous.
              <br className="hidden sm:block" />
              <span className="text-[#0F9ED9]">Nothing slips through.</span>
            </h2>
            <div className="mt-1 w-12 h-1 rounded-full bg-[#0F9ED9]" />
            <p className="mt-8 text-base text-gray-500 leading-relaxed max-w-sm">
              Most parcel audit companies review a sample.{' '}
              <strong className="text-gray-700 font-semibold">We review all of them.</strong>
            </p>

            {/* Carrier logos pill group */}
            <div className="mt-10">
              <p className="text-xs text-gray-400 uppercase tracking-widest mb-4 font-medium">Carrier integrations</p>
              <div className="flex flex-wrap gap-2">
                {['UPS', 'FedEx', 'USPS', 'DHL', 'Regional Carriers'].map((carrier) => (
                  <span
                    key={carrier}
                    className="px-3 py-1.5 rounded-full border border-gray-200 bg-white text-xs font-medium text-gray-600 whitespace-nowrap"
                  >
                    {carrier}
                  </span>
                ))}
              </div>
            </div>

            {/* Side image */}
            <div className="mt-12 rounded-xl overflow-hidden relative" style={{ height: 240 }}>
              <img
                src="/assets/images/how-it-works-analyst-001-41.webp"
                alt="TruParcel logistics analyst reviewing parcel audit data"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
          </motion.div>

          {/* Right — vertical timeline steps */}
          <div className="pt-2">
            {STEPS.map((step, i) => (
              <StepCard key={step.number} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
