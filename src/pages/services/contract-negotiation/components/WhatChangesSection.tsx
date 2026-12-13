import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const OUTCOMES = [
  {
    icon: 'ri-percent-line',
    element: 'Base Rates',
    after: 'Discounts benchmarked against comparable shippers — not just an improvement on your previous rate. The reference point changes from your prior contract to what the market actually delivers at your spend level.',
  },
  {
    icon: 'ri-gas-station-line',
    element: 'Surcharge Structures',
    after: 'Fuel and accessorial surcharges negotiated as part of the overall package, not accepted at standard rates. Surcharges compound across every shipment — a point of improvement here multiplies across your full volume.',
  },
  {
    icon: 'ri-bar-chart-grouped-line',
    element: 'Minimum Volume Commitments',
    after: 'Thresholds set against your actual shipping patterns with appropriate protections for seasonal or volume fluctuations. Commitments that reflect how your business actually ships — not what the carrier assumed when the term was drafted.',
  },
  {
    icon: 'ri-shield-check-line',
    element: 'Service Guarantee Terms',
    after: 'Clear, enforceable commitments with meaningful refund entitlements when carriers miss them. Vague guarantee language and low-cap carve-outs replaced with terms that actually compensate you when service fails.',
  },
  {
    icon: 'ri-add-circle-line',
    element: 'Accessorial Fees',
    after: 'Common add-on charges either reduced, capped, or removed entirely based on your shipping profile. Address correction fees, residential surcharges, and delivery area charges are negotiable — most companies never test that.',
  },
  {
    icon: 'ri-refresh-line',
    element: 'Contract Term & Renewal Terms',
    after: 'Renewal windows and auto-renewal clauses structured to preserve your leverage at the next negotiation. The terms that govern your next negotiation are set in this one — and most companies sign without ever reading them.',
  },
];

function AnimatedRow({ item, index }: { item: typeof OUTCOMES[0]; index: number }) {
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
          {item.element}
        </span>
      </div>
      <div className="py-6 px-8 flex items-center">
        <p className="text-sm text-gray-500 leading-relaxed">{item.after}</p>
      </div>
    </motion.div>
  );
}

export default function WhatChangesSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 32 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
            What Changes
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-4">
            <h2
              className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight tracking-tight max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              A contract negotiated with benchmarks
              <br />
              <span className="text-[#0F9ED9]">looks different from one without them.</span>
            </h2>
            <p className="text-base text-gray-400 max-w-md leading-relaxed lg:text-right">
              Here is what TruParcel clients typically see change after a negotiation engagement.
            </p>
          </div>
          <div className="w-12 h-1 rounded-full bg-[#0F9ED9] mb-14" />
        </motion.div>

        <div className="rounded-xl border border-gray-200 overflow-hidden">
          <div className="grid grid-cols-[1fr_2fr] bg-[#2E4F5F]">
            <div className="py-4 px-8 text-xs font-semibold tracking-widest uppercase text-white/50">
              Contract Element
            </div>
            <div className="py-4 px-8 text-xs font-semibold tracking-widest uppercase text-white/50 border-l border-white/10">
              What It Looks Like After Negotiation
            </div>
          </div>
          <div className="bg-white">
            {OUTCOMES.map((item, i) => (
              <AnimatedRow key={item.element} item={item} index={i} />
            ))}
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 text-xs text-gray-400 text-center leading-relaxed"
        >
          Results vary by carrier, current contract terms, and shipping profile. These represent common outcomes — not a guaranteed minimum.
        </motion.p>
      </div>
    </section>
  );
}
