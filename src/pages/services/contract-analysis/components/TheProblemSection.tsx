import type { ReactNode } from 'react';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const POINTS = [
  {
    icon: 'ri-file-text-line',
    title: 'Written by carriers to protect carrier interests',
    body: 'Carrier contracts are dense, complex documents — and they\'re written by teams whose job is to preserve carrier margin. The language is deliberately precise where it benefits the carrier, and deliberately vague where it doesn\'t.',
  },
  {
    icon: 'ri-time-line',
    title: 'Time pressure at renewal drives shallow review',
    body: 'Most businesses sign at renewal without clause-by-clause scrutiny. Deadlines are real, operations teams are stretched, and the carrier rep is ready to move. Analysis gets skipped — and so does leverage.',
  },
  {
    icon: 'ri-money-dollar-circle-line',
    title: 'The savings aren\'t just in the rate',
    body: 'They\'re buried in surcharge structures, minimum volume commitments, accessorial fees, and service guarantee terms. Companies focused only on the base rate routinely miss the larger opportunity sitting underneath it.',
  },
  {
    icon: 'ri-line-chart-line',
    title: 'Self-negotiated doesn\'t mean competitive',
    body: 'Many companies have negotiated their own contract — and moved their rates in the right direction. But without benchmarks, there\'s no way to know how far you still are from what\'s achievable at your volume and profile.',
  },
  {
    icon: 'ri-compass-3-line',
    title: 'Approaching a renewal without analysis means negotiating blind',
    body: 'Every renewal is a negotiation. Walking in without knowing which terms are negotiable, what benchmarks exist, and where your current contract underperforms is the single most expensive thing a high-volume shipper can do.',
  },
  {
    icon: 'ri-building-2-line',
    title: 'This complexity is intentional — and it\'s exactly where we work',
    body: 'TruParcel\'s contract analysis doesn\'t simplify what isn\'t simple. It goes where most reviews stop — into the surcharge schedules, the guarantee carve-outs, the volume thresholds — and surfaces what\'s actually recoverable.',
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
        {/* Section header */}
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
              A carrier contract is not a formality.
              <br />
              <span className="text-[#0F9ED9]">It's a negotiation you're already in.</span>
            </h2>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed lg:text-right">
              The question isn't whether there's money in the contract. There is. The question is whether you have the visibility to find it.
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

        {/* Editorial callout */}
        <AnimatedItem delay={0.3}>
          <div className="mt-16 rounded-xl bg-[#2E4F5F] px-10 py-9 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <span className="w-8 h-8 flex items-center justify-center text-[#0F9ED9] mt-0.5 flex-shrink-0">
                <i className="ri-alert-line text-2xl" />
              </span>
              <p
                className="text-white/85 text-base leading-relaxed max-w-2xl"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <strong className="text-white">Some companies have no formal carrier contract at all.</strong>{' '}
                They're shipping on published tariffs — paying carrier list rates with no negotiated terms, no benchmarked discounts, and no service guarantees. That's the highest-cost position in the market.
              </p>
            </div>
            <span className="flex-shrink-0 text-xs text-[#0F9ED9] font-semibold tracking-wide uppercase whitespace-nowrap">
              We address this too
            </span>
          </div>
        </AnimatedItem>
      </div>
    </section>
  );
}
