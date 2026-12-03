import type { ReactNode } from 'react';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const POINTS = [
  {
    icon: 'ri-arrow-up-line',
    title: 'Annual carrier rate increases get absorbed without question',
    body: "Carriers announce rate increases every year and most companies treat them as fixed costs. They negotiate where they can, absorb the rest, and move on. The assumption is that pricing is out of their control — and that assumption is expensive.",
  },
  {
    icon: 'ri-scales-3-line',
    title: 'Carrier pricing is only one variable. How you ship is another.',
    body: 'The belief that shipping costs are primarily a negotiation problem leads companies to focus entirely on the rate side of the equation. In reality, a significant portion of what companies pay is driven by carrier selection, packaging decisions, service level choices, and zone distribution — variables that exist entirely within the company\'s control.',
  },
  {
    icon: 'ri-function-line',
    title: 'At scale, small inefficiencies become enormous costs',
    body: "For scaling e-commerce companies, volume growth doesn't just increase spend — it compounds inefficiencies that were manageable at lower volumes. A packaging decision that costs $0.50 per shipment is a rounding error at 1,000 shipments a month. At 100,000 shipments a month, it's $50,000. The math changes before most companies notice.",
  },
  {
    icon: 'ri-git-branch-line',
    title: 'Multi-carrier volume distribution is rarely optimized',
    body: 'Companies using multiple carriers often arrived at their current distribution through operational convenience, not strategic analysis. Which carrier handles which shipment type, at what service level, going to which zones — these decisions affect surcharge exposure, leverage, and operational complexity in ways that are almost never explicitly evaluated.',
  },
  {
    icon: 'ri-box-3-line',
    title: 'Dimensional weight charges inflate cost invisibly',
    body: "Dim weight pricing means that what you're paying per shipment is determined by whichever is greater — actual weight or dimensional weight. Companies that haven't analyzed their packaging against their product dimensions are often paying for air. That gap compounds at volume.",
  },
  {
    icon: 'ri-map-pin-line',
    title: 'Zone distribution is a cost driver most companies have never modeled',
    body: 'Where your packages are going relative to where they originate determines your average zone — and zone is one of the primary drivers of ground and express shipping cost. Fulfillment location decisions and carrier selection can both move that number, but only if someone is looking at it.',
  },
  {
    icon: 'ri-eye-off-line',
    title: 'Most companies know their spend. They don\'t know what\'s driving it.',
    body: "Shipping cost visibility tends to stop at the invoice level. Total spend by carrier. Maybe by service level. The variables underneath — dim weight exposure, zone distribution, delivery area surcharges, service level mismatch — are rarely visible without a deliberate analysis. That's exactly where shipping cost optimization starts.",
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
              Most companies accept rising
              <br />shipping costs as a cost
              <br />of doing business.
              <br />
              <span className="text-[#0F9ED9]">They shouldn't.</span>
            </h2>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed lg:text-right">
              The variables driving your parcel spend are mostly within your control. The problem is that most of them aren't visible.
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
        <AnimatedItem delay={0.4}>
          <div className="mt-16 rounded-xl bg-[#2E4F5F] px-10 py-9 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <span className="w-8 h-8 flex items-center justify-center text-[#0F9ED9] flex-shrink-0 mt-0.5">
                <i className="ri-lightbulb-line text-2xl" />
              </span>
              <p
                className="text-white/85 text-base leading-relaxed max-w-2xl"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <strong className="text-white">Shipping strategy is the discipline of making those variables visible.</strong>{' '}
                The cost reduction comes from understanding what's driving your spend — and then making better decisions about carrier mix, packaging, zones, and service levels. That work exists entirely before you reach the negotiating table.
              </p>
            </div>
            <span className="flex-shrink-0 text-xs text-[#0F9ED9] font-semibold tracking-wide uppercase whitespace-nowrap">
              That's where we start
            </span>
          </div>
        </AnimatedItem>
      </div>
    </section>
  );
}
