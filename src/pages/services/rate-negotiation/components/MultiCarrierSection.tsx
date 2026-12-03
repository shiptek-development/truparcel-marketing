import type { ReactNode } from 'react';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const KEY_POINTS = [
  {
    icon: 'ri-refresh-line',
    title: 'Most companies default to their current carrier at renewal',
    body: 'Familiarity is comfortable, but it\'s not a strategy. Defaulting to your existing carrier without evaluating alternatives removes the single most powerful negotiating lever you have: competitive tension.',
  },
  {
    icon: 'ri-git-branch-line',
    title: 'Negotiating with multiple carriers simultaneously changes everything',
    body: 'Introducing real alternatives into the conversation — letting your current carrier know that their competitor is at the table — is one of the most effective ways to improve terms. Carriers move further when they believe volume could move.',
  },
  {
    icon: 'ri-node-tree',
    title: 'Volume distribution is leverage — if you know how to use it',
    body: 'TruParcel negotiates across UPS, FedEx, USPS, DHL, and regional carriers and understands how to use your total volume distribution as a negotiating asset. Where you ship — and with whom — affects what any single carrier will offer.',
  },
  {
    icon: 'ri-pie-chart-2-line',
    title: 'Consolidation or diversification — the answer depends on your profile',
    body: 'Sometimes the best contract comes from consolidating volume with one carrier for better tier pricing. Sometimes it\'s diversifying across two or three. There\'s no universal answer — and any advisor who gives you one without analyzing your shipping profile is guessing.',
  },
  {
    icon: 'ri-compass-3-line',
    title: 'Carrier mix strategy is part of the negotiation, not separate from it',
    body: 'We evaluate your carrier mix as part of the negotiation strategy — so the contract structure we negotiate reflects where your volume should actually be going, not just where it\'s been going.',
  },
];

function AnimatedItem({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function MultiCarrierSection() {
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
            UPS, FedEx, USPS, DHL — and How They Fit Together
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2
              className="text-4xl lg:text-5xl font-bold text-gray-900 max-w-2xl leading-tight tracking-tight"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              The best contract for your business
              <br />
              <span className="text-[#0F9ED9]">might not be with your current carrier.</span>
            </h2>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed lg:text-right">
              Competitive tension is a lever. Most companies never pull it — not because it isn't available, but because they don't know how.
            </p>
          </div>
        </motion.div>

        <div className="mt-14 border-t border-gray-200" />

        {/* Two-column layout */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left: key points */}
          <div className="flex flex-col gap-9">
            {KEY_POINTS.map((pt, i) => (
              <AnimatedItem key={pt.title} delay={0.08 + i * 0.07}>
                <div className="flex gap-5">
                  <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-lg bg-white border border-gray-100 mt-0.5">
                    <span className="w-5 h-5 flex items-center justify-center text-[#0F9ED9]">
                      <i className={`${pt.icon} text-lg`} />
                    </span>
                  </div>
                  <div>
                    <h3
                      className="text-sm font-semibold text-gray-900 leading-snug mb-2"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {pt.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{pt.body}</p>
                  </div>
                </div>
              </AnimatedItem>
            ))}
          </div>

          {/* Right: visual + dark callout */}
          <div className="flex flex-col gap-6">
            <AnimatedItem delay={0.1}>
              <div className="rounded-xl overflow-hidden w-full" style={{ height: 320 }}>
                <img
                  src="/assets/images/rate-neg-multi-carrier-001-37.webp"
                  alt="Multi-carrier logistics hub with UPS FedEx DHL aircraft — competitive carrier negotiation"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </AnimatedItem>

            <AnimatedItem delay={0.18}>
              <div className="rounded-xl bg-[#2E4F5F] px-7 py-7">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-3">
                  The question we answer first
                </p>
                <p
                  className="text-white/85 text-sm leading-relaxed"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Before we negotiate with any carrier, we determine the right carrier mix for your business. That answer shapes every conversation that follows — including which carriers we approach, in what order, and what we ask for.
                </p>
              </div>
            </AnimatedItem>

            <AnimatedItem delay={0.24}>
              <div className="grid grid-cols-4 gap-3">
                {[
                  { name: 'UPS', icon: 'ri-truck-line' },
                  { name: 'FedEx', icon: 'ri-flight-takeoff-line' },
                  { name: 'USPS', icon: 'ri-government-line' },
                  { name: 'DHL', icon: 'ri-global-line' },
                ].map((c) => (
                  <div
                    key={c.name}
                    className="flex flex-col items-center gap-2 py-4 px-3 rounded-xl bg-white border border-gray-100 hover:border-[#0F9ED9]/30 transition-colors duration-200"
                  >
                    <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#0F9ED9]/10">
                      <span className="w-4 h-4 flex items-center justify-center text-[#0F9ED9]">
                        <i className={`${c.icon} text-sm`} />
                      </span>
                    </div>
                    <span
                      className="text-sm font-bold text-gray-800"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {c.name}
                    </span>
                  </div>
                ))}
              </div>
            </AnimatedItem>
          </div>
        </div>
      </div>
    </section>
  );
}
