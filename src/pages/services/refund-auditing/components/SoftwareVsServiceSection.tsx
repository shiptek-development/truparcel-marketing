import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const ROWS = [
  {
    dimension: 'Invoice coverage',
    software:
      'Connects to carrier accounts and flags discrepancies on the invoices it can read — but acting on what it flags is left to you.',
    managed:
      'Every invoice line is reviewed and reconciled against your contract. Software does the flagging; our team works the exceptions it surfaces.',
  },
  {
    dimension: 'Claim filing',
    software:
      'Identifies eligible refunds. Filing each claim within the carrier\'s window is a manual task that falls back on your team.',
    managed:
      'We file every eligible claim on your behalf, inside the deadline, and track it through to credit.',
  },
  {
    dimension: 'Dispute & escalation',
    software:
      'A denied claim is typically where automated tools stop.',
    managed:
      'We dispute denials, escalate through carrier contacts, and pursue claims that a tool alone would abandon.',
  },
  {
    dimension: 'Contract benchmarking',
    software:
      'Audits against the rates already in your contract — it can\'t tell you whether those rates are competitive.',
    managed:
      'We benchmark your terms against what comparable shippers actually achieve, so auditing connects to a stronger contract over time.',
  },
  {
    dimension: 'Effort from your team',
    software:
      'Ongoing — someone has to review flags, file claims, and chase disputes.',
    managed:
      'Minimal. You forward access once; the recovery work runs in the background.',
  },
  {
    dimension: 'Cost model',
    software:
      'Usually a fixed subscription, owed whether or not it recovers anything.',
    managed:
      'Performance-based. Our fee comes only from the refunds we recover — no upfront cost.',
  },
];

function AnimatedRow({ row, index }: { row: typeof ROWS[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.07, ease: 'easeOut' }}
      className="flex flex-col sm:grid sm:grid-cols-[1fr_1.6fr_1.6fr] border-b border-gray-100 last:border-b-0 group hover:bg-[#f7fbff] transition-colors duration-200"
    >
      {/* Dimension */}
      <div className="py-4 sm:py-6 px-4 sm:px-8 flex items-start sm:border-r border-gray-100">
        <span
          className="text-sm font-semibold text-gray-900 leading-snug"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {row.dimension}
        </span>
      </div>

      {/* Software alone */}
      <div className="pb-2 sm:py-6 px-4 sm:px-8 flex items-center sm:border-r border-gray-100">
        <p className="text-sm text-gray-500 leading-relaxed">{row.software}</p>
      </div>

      {/* Managed audit */}
      <div className="pb-4 sm:py-6 px-4 sm:px-8 flex items-center bg-[#0F9ED9]/[0.03]">
        <p className="text-sm text-gray-600 leading-relaxed">{row.managed}</p>
      </div>
    </motion.div>
  );
}

export default function SoftwareVsServiceSection() {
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
            Software vs. Managed Service
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-4">
            <h2
              className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight tracking-tight max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Parcel audit software flags the errors.
              <br />
              <span className="text-[#0F9ED9]">Someone still has to recover the money.</span>
            </h2>
            <p className="text-base text-gray-400 max-w-md leading-relaxed lg:text-right">
              Auditing tools and managed audit services solve different parts of the same problem.
              Here is where the line sits — and where the recovered dollars actually come from.
            </p>
          </div>
          <div className="w-12 h-1 rounded-full bg-[#0F9ED9] mb-14" />
        </motion.div>

        {/* Comparison table */}
        <div className="rounded-xl border border-gray-200 overflow-hidden bg-white">
          {/* Table header — desktop only */}
          <div className="hidden sm:grid sm:grid-cols-[1fr_1.6fr_1.6fr] bg-[#2E4F5F]">
            <div className="py-4 px-8 text-xs font-semibold tracking-widest uppercase text-white/50">
              What It Takes
            </div>
            <div className="py-4 px-8 text-xs font-semibold tracking-widest uppercase text-white/50 border-l border-white/10">
              Parcel Audit Software Alone
            </div>
            <div className="py-4 px-8 text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] border-l border-white/10">
              TruParcel Managed Audit
            </div>
          </div>

          {/* Rows */}
          <div>
            {ROWS.map((row, i) => (
              <AnimatedRow key={row.dimension} row={row} index={i} />
            ))}
          </div>
        </div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 text-xs text-gray-400 text-center leading-relaxed max-w-3xl mx-auto"
        >
          TruParcel runs audit software under the hood — the difference is that the filing, disputing, and
          benchmarking that turn a flagged error into a recovered refund are handled for you.
        </motion.p>
      </div>
    </section>
  );
}
