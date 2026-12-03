import type { ReactNode } from 'react';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const POINTS = [
  {
    icon: 'ri-user-settings-line',
    title: 'Carriers employ dedicated contract teams — you face professionals every time',
    body: 'On the other side of every carrier negotiation is a team whose full-time job is retaining your volume at the best possible margin for the carrier. They\'ve had this conversation thousands of times. Most companies have had it once or twice.',
  },
  {
    icon: 'ri-eye-off-line',
    title: 'Most companies negotiate without market benchmarks',
    body: 'Without visibility into what comparable companies are paying, there\'s no reference point for what\'s achievable. You can move the number — but you don\'t know where the ceiling is. That asymmetry doesn\'t resolve itself at the negotiating table.',
  },
  {
    icon: 'ri-price-tag-3-line',
    title: 'Published tariffs are not a benchmark',
    body: 'They\'re a starting position that no sophisticated shipper accepts at face value. A discount off the published tariff is not a measure of how competitive your contract is. It\'s a measure of how far you moved from a number that was never meant to be paid.',
  },
  {
    icon: 'ri-bar-chart-line',
    title: 'The gap is rarely visible from inside your own data',
    body: 'The difference between what you\'re paying and what you could be paying isn\'t visible in your own invoices or rate schedules alone. It requires industry data, comparable contract benchmarks, and a full read of every contract term — not just the headline rate.',
  },
  {
    icon: 'ri-scales-3-line',
    title: 'Self-negotiated savings are real — and often incomplete',
    body: 'Companies that negotiate in-house frequently capture genuine improvements. What they can\'t see, without external benchmarks, is how much further the conversation could have gone. Most leave meaningful savings on the table without knowing it.',
  },
  {
    icon: 'ri-alarm-warning-line',
    title: 'Approaching renewal unprepared gives the carrier a structural advantage',
    body: 'Renewal timelines are short, operations teams are busy, and carriers know it. Walking in without preparation — without a forensic read of your current contract, real benchmarks, and a clear picture of your shipping profile — is the single most expensive thing a high-volume shipper can do.',
  },
];

function AnimatedItem({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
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

export default function TheProblemSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section className="bg-[#F8F9FA] py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 32 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
            The Problem
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2
              className="text-4xl lg:text-5xl font-bold text-gray-900 max-w-2xl leading-tight tracking-tight"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              The carrier across the table
              <br />negotiates contracts for a living.
              <br />
              <span className="text-[#0F9ED9]">Do you?</span>
            </h2>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed lg:text-right">
              This is a high-stakes conversation. Preparation isn't an advantage — it's the table stakes.
            </p>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="mt-14 border-t border-gray-200" />

        {/* Points grid */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-10">
          {POINTS.map((point, i) => (
            <AnimatedItem key={point.title} delay={0.08 + i * 0.07}>
              <div className="flex gap-5">
                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-lg bg-white border border-gray-100 mt-0.5">
                  <span className="w-5 h-5 flex items-center justify-center text-[#0F9ED9]">
                    <i className={`${point.icon} text-lg`} />
                  </span>
                </div>
                <div>
                  <h3
                    className="text-sm font-semibold text-gray-900 leading-snug mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {point.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{point.body}</p>
                </div>
              </div>
            </AnimatedItem>
          ))}
        </div>

        {/* Closing callout */}
        <AnimatedItem delay={0.35}>
          <div className="mt-16 rounded-xl bg-[#2E4F5F] px-10 py-9 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <span className="w-8 h-8 flex items-center justify-center text-[#0F9ED9] flex-shrink-0 mt-0.5">
                <i className="ri-focus-3-line text-2xl" />
              </span>
              <p
                className="text-white/85 text-base leading-relaxed max-w-2xl"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <strong className="text-white">This is a high-stakes conversation.</strong>{' '}
                And preparation is everything. By the time TruParcel reaches the negotiating table, your shipping profile is fully documented, your contract has been analyzed against market benchmarks, and nothing is left to chance.
              </p>
            </div>
            <span className="flex-shrink-0 text-xs text-[#0F9ED9] font-semibold tracking-wide uppercase whitespace-nowrap">
              That's the difference
            </span>
          </div>
        </AnimatedItem>
      </div>
    </section>
  );
}
