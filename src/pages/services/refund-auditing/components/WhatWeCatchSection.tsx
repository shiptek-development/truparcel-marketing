import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const ERRORS = [
  {
    icon: 'ri-time-line',
    type: 'Late Delivery Refunds',
    description:
      'Carriers guarantee delivery times. Missed guarantees entitle you to a full refund. Most companies never claim them — the window closes in days and the process is entirely manual without audit software.',
  },
  {
    icon: 'ri-weight-line',
    type: 'Dimensional Weight Errors',
    description:
      'Carriers charge based on the greater of actual or dimensional weight. Miscalculations are common across high-volume shipments and often go undetected without automated invoice verification.',
  },
  {
    icon: 'ri-file-copy-line',
    type: 'Duplicate Charges',
    description:
      'The same shipment billed twice. More common than it should be on high-volume accounts — and nearly impossible to catch without reviewing every invoice line.',
  },
  {
    icon: 'ri-map-pin-2-line',
    type: 'Address Correction Fees',
    description:
      'Up 77% since 2016 — and often applied incorrectly or to addresses that didn\'t require any correction. Carriers apply these broadly; we verify every one against your records and dispute those that don\'t hold up.',
  },
  {
    icon: 'ri-gas-station-line',
    type: 'Invalid Surcharges',
    description:
      'Additional handling is up 35% and large & oversized charges up 81% since 2016 — and both are frequently misapplied. Fuel surcharges and residential fees billed outside contract terms are also routine. Rate variances between what you were billed and what you agreed to add up fast at scale.',
  },
  {
    icon: 'ri-shield-cross-line',
    type: 'Lost & Damaged Shipments',
    description:
      'Carriers are liable. Claims require documentation and filing within strict deadlines — we handle both so no eligible claim expires uncollected.',
  },
  {
    icon: 'ri-delete-bin-line',
    type: 'Voided Shipment Charges',
    description:
      'Charges applied to shipments that were voided or never tendered to the carrier. These persist on invoices and accumulate quietly across high-volume shippers.',
  },
  {
    icon: 'ri-road-map-line',
    type: 'Delivery Area Surcharges',
    description:
      'Fees applied to delivery addresses that don\'t qualify under your contract terms. Zone and delivery area definitions vary by contract — we cross-reference every charge.',
  },
];

function AnimatedRow({ error, index }: { error: typeof ERRORS[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.07, ease: 'easeOut' }}
      className="flex flex-col sm:grid sm:grid-cols-[1fr_2fr] border-b border-gray-100 last:border-b-0 group hover:bg-[#f7fbff] transition-colors duration-200"
    >
      {/* Error type */}
      <div className="py-4 sm:py-6 px-4 sm:px-8 flex items-start gap-4 sm:border-r border-gray-100">
        <div className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#0F9ED9]/10 flex-shrink-0 mt-0.5">
          <span className="w-5 h-5 flex items-center justify-center text-[#0F9ED9]">
            <i className={`${error.icon} text-base`} />
          </span>
        </div>
        <span
          className="text-sm font-semibold text-gray-900 leading-snug pt-1.5"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {error.type}
        </span>
      </div>

      {/* Description */}
      <div className="pb-4 sm:py-6 px-4 sm:px-8 flex items-center">
        <p className="text-sm text-gray-500 leading-relaxed">{error.description}</p>
      </div>
    </motion.div>
  );
}

export default function WhatWeCatchSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 32 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
            What We Catch
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-4">
            <h2
              className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight tracking-tight max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Billing errors hide in places
              <br />
              <span className="text-[#0F9ED9]">most companies never look.</span>
            </h2>
            <p className="text-base text-gray-400 max-w-md leading-relaxed lg:text-right">
              Our small parcel auditing software catches every category of carrier billing error.
              Here is what we routinely recover.
            </p>
          </div>
          <div className="w-12 h-1 rounded-full bg-[#0F9ED9] mb-10" />

          {/* Surcharge increase callout */}
          <div className="mb-14 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: 'Address Correction Fee', increase: '+77%', note: 'increase since 2016' },
              { label: 'Large & Oversized Charge', increase: '+81%', note: 'increase since 2016' },
              { label: 'Additional Handling Surcharge', increase: '+35%', note: 'increase since 2016' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-lg border border-red-100 bg-red-50/60 px-5 py-4 flex items-start gap-3">
                <span className="w-6 h-6 flex items-center justify-center rounded-md bg-red-100 shrink-0 mt-0.5">
                  <i className="ri-arrow-up-line text-red-500 text-sm" />
                </span>
                <div>
                  <p className="text-xl font-bold text-red-600" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {stat.increase}
                  </p>
                  <p className="text-xs text-gray-500 leading-snug mt-0.5">{stat.note}</p>
                  <p className="text-xs font-semibold text-gray-700 mt-1">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Table */}
        <div className="rounded-xl border border-gray-100 overflow-hidden">
          {/* Table header — desktop only */}
          <div className="hidden sm:grid sm:grid-cols-[1fr_2fr] bg-[#2E4F5F]">
            <div className="py-4 px-8 text-xs font-semibold tracking-widest uppercase text-white/50">
              Error Type
            </div>
            <div className="py-4 px-8 text-xs font-semibold tracking-widest uppercase text-white/50 border-l border-white/10">
              What It Means for Your Account
            </div>
          </div>

          {/* Rows */}
          <div className="bg-white">
            {ERRORS.map((error, i) => (
              <AnimatedRow key={error.type} error={error} index={i} />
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
          This list covers the most common error categories. The full scope of what we audit is broader — and varies by carrier, contract, and shipping profile.
        </motion.p>
      </div>
    </section>
  );
}
