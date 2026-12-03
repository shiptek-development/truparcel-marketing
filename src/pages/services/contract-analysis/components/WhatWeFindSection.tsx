import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const FINDINGS = [
  {
    icon: 'ri-percent-line',
    issue: 'Above-Market Base Rates',
    meaning: 'Your negotiated discount looks good against the published tariff but is below what your shipping profile should command. The tariff is a ceiling, not a benchmark — and most companies are negotiating against the wrong reference point.',
  },
  {
    icon: 'ri-gas-station-line',
    issue: 'Surcharge Exposure',
    meaning: 'Fuel and residential surcharges are applied as a percentage of base rates. A poorly negotiated base rate compounds across every surcharge line — meaning the gap between your rates and market rates is wider than the headline discount suggests.',
  },
  {
    icon: 'ri-bar-chart-grouped-line',
    issue: 'Unfavorable Minimum Volume Commitments',
    meaning: 'Volume thresholds that create penalty exposure if your shipping patterns change seasonally or during slowdowns. Commitments that looked reasonable at signing can become cost exposure as your business — or carrier mix — evolves.',
  },
  {
    icon: 'ri-shield-cross-line',
    issue: 'Missing Service Guarantee Protections',
    meaning: 'Service failure terms that are vague or capped in ways that limit your refund entitlement. Guarantee carve-outs for weather, high-volume periods, and remote areas can quietly eliminate most of your recovery rights.',
  },
  {
    icon: 'ri-refresh-line',
    issue: 'Auto-Renewal Clauses',
    meaning: 'Contract language that automatically renews on carrier-favorable terms if you don\'t act within a narrow window. The notice period is typically 30–60 days — easy to miss in a busy operations calendar, costly if you do.',
  },
  {
    icon: 'ri-add-circle-line',
    issue: 'Uncontested Accessorial Fees',
    meaning: 'Add-on charges that were never negotiated and are being applied at standard rates across your full volume. Signature requirements, delivery area surcharges, and address correction fees accumulate fast at scale and are routinely negotiable.',
  },
];

function AnimatedRow({ item, index }: { item: typeof FINDINGS[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 14 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.07, ease: 'easeOut' }}
      className="grid grid-cols-[1fr_2fr] border-b border-gray-100 last:border-b-0 group hover:bg-[#EAF6FC] transition-colors duration-200"
    >
      {/* Issue column */}
      <div className="py-6 px-8 flex items-start gap-4 border-r border-gray-100">
        <div className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#0F9ED9]/10 flex-shrink-0 mt-0.5">
          <span className="w-5 h-5 flex items-center justify-center text-[#0F9ED9]">
            <i className={`${item.icon} text-base`} />
          </span>
        </div>
        <span
          className="text-sm font-semibold text-gray-900 leading-snug pt-1.5"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {item.issue}
        </span>
      </div>

      {/* Meaning column */}
      <div className="py-6 px-8 flex items-center">
        <p className="text-sm text-gray-500 leading-relaxed">{item.meaning}</p>
      </div>
    </motion.div>
  );
}

export default function WhatWeFindSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section className="py-28 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 32 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
            What We Typically Find
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-4">
            <h2
              className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight tracking-tight max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              The issues that come up most often —
              <br />
              <span className="text-[#0F9ED9]">and cost the most.</span>
            </h2>
            <p className="text-base text-gray-400 max-w-md leading-relaxed lg:text-right">
              Every contract analysis is different. But across hundreds of engagements, certain issues appear consistently.
            </p>
          </div>
          <div className="w-12 h-1 rounded-full bg-[#0F9ED9] mb-14" />
        </motion.div>

        {/* Table */}
        <div className="rounded-xl border border-gray-200 overflow-hidden">
          {/* Header row */}
          <div className="grid grid-cols-[1fr_2fr] bg-[#2E4F5F]">
            <div className="py-4 px-8 text-xs font-semibold tracking-widest uppercase text-white/50">
              Issue
            </div>
            <div className="py-4 px-8 text-xs font-semibold tracking-widest uppercase text-white/50 border-l border-white/10">
              What It Means for You
            </div>
          </div>

          {/* Rows */}
          <div className="bg-white">
            {FINDINGS.map((item, i) => (
              <AnimatedRow key={item.issue} item={item} index={i} />
            ))}
          </div>
        </div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 text-xs text-gray-400 text-center leading-relaxed"
        >
          These are the most common findings. What we find in any given contract depends on carrier, volume profile, and how long the contract has been in place without review.
        </motion.p>
      </div>
    </section>
  );
}
