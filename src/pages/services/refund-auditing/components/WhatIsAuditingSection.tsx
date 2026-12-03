import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const STATS = [
  { value: '$1B+', label: 'Recovered in refunds', icon: 'ri-money-dollar-circle-line' },
  { value: '100%', label: 'Of invoices reviewed — not a sample', icon: 'ri-file-check-line' },
  { value: '48h', label: 'Time to first analysis', icon: 'ri-time-line' },
];

const KEY_POINTS = [
  {
    icon: 'ri-box-3-line',
    title: '"Small parcel" means individual packages — not company size',
    body: 'In logistics, small parcel refers to individual packages shipped through carriers like UPS, FedEx, USPS, and DHL — not the scale of your business. A company sending 10,000 parcels a month is a small parcel shipper regardless of package dimensions or company revenue.',
  },
  {
    icon: 'ri-bar-chart-2-line',
    title: 'Volume drives both spend and billing error frequency',
    body: 'The more you ship, the more invoices go unreviewed. Carriers process millions of shipments daily — errors compound at scale. Most go unclaimed not because they\'re hard to recover, but because no one is looking.',
  },
  {
    icon: 'ri-robot-2-line',
    title: 'Parcel audit software closes that gap automatically',
    body: 'Manual review isn\'t realistic at any meaningful volume. Parcel audit software connects directly to carrier accounts and runs every invoice against your contracted rates — catching what human review never could.',
  },
];

function AnimatedSection({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function WhatIsAuditingSection() {
  return (
    <section className="bg-white py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Header */}
        <AnimatedSection>
          <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
            Parcel Auditing Explained
          </p>
          <h2
            className="text-4xl lg:text-5xl font-bold text-gray-900 max-w-3xl leading-tight tracking-tight"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Every invoice your carrier sends
            <br />
            is worth scrutinizing.
          </h2>
        </AnimatedSection>

        {/* Intro paragraph */}
        <AnimatedSection delay={0.1}>
          <p className="mt-7 text-base lg:text-lg text-gray-500 max-w-2xl leading-relaxed">
            A parcel audit is the systematic review of carrier invoices to identify billing errors, service failures, and overcharges — and recover the credits you're owed. For companies with significant shipping volume, it's one of the highest-return, lowest-effort cost-reduction programs available.
          </p>
        </AnimatedSection>

        {/* Key points */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {KEY_POINTS.map((point, i) => (
            <AnimatedSection key={point.title} delay={0.1 + i * 0.1}>
              <div className="bg-gray-50 rounded-xl p-8 h-full border border-gray-100">
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#0F9ED9]/10 mb-5">
                  <span className="w-5 h-5 flex items-center justify-center text-[#0F9ED9]">
                    <i className={`${point.icon} text-xl`} />
                  </span>
                </div>
                <h3
                  className="text-base font-semibold text-gray-900 leading-snug mb-3"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {point.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">{point.body}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Stat block */}
        <AnimatedSection delay={0.2}>
          <div className="mt-20 grid grid-cols-3 divide-x divide-gray-100 border border-gray-100 rounded-xl overflow-hidden">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center py-10 px-6 text-center bg-gray-50">
                <span className="w-8 h-8 flex items-center justify-center text-[#0F9ED9] mb-3">
                  <i className={`${stat.icon} text-2xl`} />
                </span>
                <span
                  className="text-3xl lg:text-4xl font-bold text-gray-900"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {stat.value}
                </span>
                <span className="mt-2 text-sm text-gray-400 max-w-[160px] leading-snug">{stat.label}</span>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
