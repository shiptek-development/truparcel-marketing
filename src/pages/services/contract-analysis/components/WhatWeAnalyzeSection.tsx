import type { ReactNode } from 'react';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const ANALYSIS_ITEMS = [
  {
    number: '01',
    icon: 'ri-percent-line',
    label: 'Base Rates & Discount Tiers',
    body: 'Your negotiated rates benchmarked against what companies at your volume and shipping profile typically achieve. Discount tiers are not created equal — the structure matters as much as the headline number.',
  },
  {
    number: '02',
    icon: 'ri-gas-station-line',
    label: 'Surcharge Structures',
    body: 'Fuel surcharges, residential delivery fees, extended area surcharges, and others that routinely add 20–40% on top of base rates. Many are negotiable. Most are never questioned.',
  },
  {
    number: '03',
    icon: 'ri-bar-chart-grouped-line',
    label: 'Minimum Volume Commitments',
    body: 'Thresholds that trigger penalties if your volume drops, benchmarked against your actual shipping patterns. Volume commitments that looked reasonable at signing can become cost exposure as your business evolves.',
  },
  {
    number: '04',
    icon: 'ri-shield-check-line',
    label: 'Service Guarantee Terms',
    body: 'What your carrier has contractually committed to — and what they owe you when they miss it. Guarantee carve-outs are a common place where carrier contracts quietly shift liability.',
  },
  {
    number: '05',
    icon: 'ri-add-circle-line',
    label: 'Accessorial Fees',
    body: 'The long list of add-on charges that accumulate across high-volume shipments — address corrections, delivery area surcharges, signature requirements, and more. Many are negotiable terms buried deep in the contract schedule.',
  },
  {
    number: '06',
    icon: 'ri-refresh-line',
    label: 'Renewal & Termination Clauses',
    body: 'Terms that govern your flexibility at renewal and your leverage in future negotiations. Auto-renewal language, notice periods, and rate escalation provisions can quietly limit your options if left unexamined.',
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
          className="max-w-3xl"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
            What We Analyze
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight tracking-tight"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            A forensic review of every term,
            <br className="hidden sm:block" />condition, and surcharge.
          </h2>
          <p className="mt-6 text-base lg:text-lg text-gray-500 leading-relaxed">
            Our carrier contract analysis goes clause by clause — benchmarking every element of your
            UPS, FedEx, USPS, or DHL contract against current market rates and industry standards.
            Here is what we examine.
          </p>
        </motion.div>

        {/* Image + grid layout */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          {/* Left: sticky image */}
          <AnimatedCard delay={0.1}>
            <div className="lg:col-span-2 lg:sticky lg:top-28">
              <div className="rounded-xl overflow-hidden w-full h-72 lg:h-[480px]">
                <img
                  src="/assets/images/contract-analysis-what-we-analyze-001-34.webp"
                  alt="Carrier contract documents under forensic review — TruParcel shipping contract analysis"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="mt-6 rounded-lg bg-[#F8F9FA] border border-gray-100 p-5">
                <p className="text-sm text-gray-500 leading-relaxed">
                  <strong className="text-gray-900">Carrier contracts run dozens of pages.</strong> Rate schedules, surcharge exhibits, and amendment addendums are often filed separately — and rarely reviewed together. We read all of it.
                </p>
              </div>
            </div>
          </AnimatedCard>

          {/* Right: 6-item list */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            {ANALYSIS_ITEMS.map((item, i) => (
              <AnimatedCard key={item.number} delay={0.1 + i * 0.08}>
                <div className="group flex gap-5 p-6 rounded-xl bg-[#F8F9FA] border border-gray-100 hover:border-[#0F9ED9]/30 hover:bg-white transition-all duration-200 cursor-default">
                  {/* Number */}
                  <div className="flex-shrink-0 pt-0.5">
                    <span
                      className="text-3xl font-bold text-gray-100 group-hover:text-[#0F9ED9]/20 transition-colors duration-200 leading-none"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {item.number}
                    </span>
                  </div>
                  {/* Icon + content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="w-7 h-7 flex items-center justify-center text-[#0F9ED9]">
                        <i className={`${item.icon} text-lg`} />
                      </span>
                      <h3
                        className="text-sm font-semibold text-gray-900"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {item.label}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed">{item.body}</p>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
