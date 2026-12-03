import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';

const FINDINGS = [
  {
    icon: 'ri-box-3-line',
    finding: 'Dimensional weight charges exceeding actual weight across a significant portion of shipments',
    meaning: 'Packaging decisions made for convenience are inflating cost per shipment. At scale, the cumulative impact is significant — and often addressable without fundamentally changing how products are packed. The fix is precision, not compromise.',
  },
  {
    icon: 'ri-timer-flash-line',
    finding: 'Service level mismatch',
    meaning: 'A meaningful percentage of shipments are moving on overnight or 2-day services where ground would meet delivery commitments. The speed premium is being paid without a corresponding customer benefit — and without anyone having made a deliberate decision to pay it.',
  },
  {
    icon: 'ri-exchange-line',
    finding: 'Suboptimal carrier selection by shipment type',
    meaning: 'One carrier is being used broadly across shipment types where another would be more cost-effective for a portion of the volume. The default carrier becomes the universal carrier, and the cost difference across weight classes and delivery areas compounds silently.',
  },
  {
    icon: 'ri-map-2-line',
    finding: 'High average zone exposure',
    meaning: 'Fulfillment location or carrier selection is resulting in a higher average zone than the delivery destination distribution requires. Zone optimization or fulfillment strategy changes could reduce this — but only once the zone distribution is actually modeled.',
  },
  {
    icon: 'ri-map-pin-2-line',
    finding: 'Delivery area surcharge concentration',
    meaning: 'A disproportionate share of volume is landing in extended delivery area zones, with no strategy in place to reduce that exposure. These surcharges apply automatically and accumulate across every affected shipment without any visibility at the invoice level.',
  },
  {
    icon: 'ri-flight-takeoff-line',
    finding: 'Unconsolidated high-volume lanes',
    meaning: 'Shipment lanes with sufficient volume to benefit from injection or zone-skipping strategies are being handled as individual parcels at full zone cost. The volume is there — the strategy to use it isn\'t.',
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
      className="grid grid-cols-[2fr_3fr] border-b border-gray-100 last:border-b-0 group hover:bg-[#f7fbff] transition-colors duration-200"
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
          {item.finding}
        </span>
      </div>
      <div className="py-6 px-8 flex items-center">
        <p className="text-sm text-gray-500 leading-relaxed">{item.meaning}</p>
      </div>
    </motion.div>
  );
}

export default function WhatWeTypicallyFindSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section className="py-28 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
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
              <span className="text-[#0F9ED9]">and what they cost.</span>
            </h2>
            <p className="text-base text-gray-400 max-w-md leading-relaxed lg:text-right">
              Every shipping profile is different. But across hundreds of engagements, certain patterns appear consistently.
            </p>
          </div>
          <div className="w-12 h-1 rounded-full bg-[#0F9ED9] mb-14" />
        </motion.div>

        <div className="rounded-xl border border-gray-200 overflow-hidden">
          {/* Table header */}
          <div className="grid grid-cols-[2fr_3fr] bg-[#2E4F5F]">
            <div className="py-4 px-8 text-xs font-semibold tracking-widest uppercase text-white/50">
              Finding
            </div>
            <div className="py-4 px-8 text-xs font-semibold tracking-widest uppercase text-white/50 border-l border-white/10">
              What It Means for Your Spend
            </div>
          </div>

          {/* Rows */}
          <div className="bg-white">
            {FINDINGS.map((item, i) => (
              <AnimatedRow key={item.finding} item={item} index={i} />
            ))}
          </div>
        </div>

        {/* Callout note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.3 }}
          className="mt-10 rounded-xl bg-[#2E4F5F] px-10 py-9 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
        >
          <div className="flex items-start gap-4">
            <span className="w-8 h-8 flex items-center justify-center text-[#0F9ED9] flex-shrink-0 mt-0.5">
              <i className="ri-search-eye-line text-2xl" />
            </span>
            <p
              className="text-white/85 text-base leading-relaxed max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <strong className="text-white">None of these findings are visible without the analysis.</strong>{' '}
              They don't appear on carrier invoices. They don't surface in spend reports. They exist in the gap between how your business ships and how it could ship — and they stay there until someone looks.
            </p>
          </div>
          <Link
            to="/services/contract-analysis"
            className="flex-shrink-0 inline-flex items-center gap-2 text-xs font-semibold text-[#0F9ED9] hover:text-[#88CFEC] transition-colors cursor-pointer whitespace-nowrap"
          >
            See how findings feed contract strategy
            <span className="w-4 h-4 flex items-center justify-center">
              <i className="ri-arrow-right-line text-xs" />
            </span>
          </Link>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-8 text-xs text-gray-400 text-center leading-relaxed"
        >
          Findings vary by company, shipping profile, and carrier mix. These represent patterns observed across TruParcel engagements — not a guaranteed checklist for every account.
        </motion.p>
      </div>
    </section>
  );
}
