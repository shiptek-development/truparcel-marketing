import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';

const STEPS = [
  {
    number: '01',
    badge: 'Immediate results',
    title: 'Refund Auditing',
    href: '/services/refund-auditing',
    intro: 'Carriers make mistakes. We make sure you get paid back.',
    description:
      'We start here because the results are immediate. Late deliveries, incorrect dimensional weights, duplicate charges — billing errors are more common than most companies realize. Our automated audit system begins recovering money owed to you from day one, before any strategic work begins.',
    points: ['Automated invoice scanning', 'Guaranteed refund filing', 'Recovery of past overcharges'],
  },
  {
    number: '02',
    badge: null,
    title: 'Contract Analysis',
    href: '/services/contract-analysis',
    intro: 'Your contract says more than you think. If you have one.',
    description:
      'Some companies are operating without a formal carrier contract at all — leaving significant savings on the table by default. For those who do have one, we perform a forensic analysis of every term, condition, and surcharge — revealing leverage you didn\'t know you had before your next renewal.',
    points: ['Clause-by-clause review', 'Benchmark against industry standards', 'Hidden fee identification'],
  },
  {
    number: '03',
    badge: 'Dual purpose',
    title: 'Shipping Strategy',
    href: '/services/shipping-strategy',
    intro: 'Sometimes the biggest savings aren\'t in your contract.',
    description:
      'We take a deep look at how your business actually ships — carrier mix, packaging, service levels, zones. This serves two purposes: uncovering savings opportunities you can act on right now, and building the intelligence that shapes a far stronger contract negotiation ahead.',
    points: ['Carrier mix optimization', 'Packaging & dim weight strategy', 'Zone-skipping & transit analysis'],
  },
  {
    number: '04',
    badge: null,
    title: 'Rate Negotiation',
    href: '/services/rate-negotiation',
    intro: 'The carriers know their contracts. Now so do you.',
    description:
      'By the time we reach the negotiating table, nothing is left to chance. Armed with a full picture of your shipping profile, contract gaps, and market benchmarks, we negotiate with existing carriers, new ones, or a mix — structured around your business, not a generic template. Your logistics team stays in control. We give them the data and expertise to walk in with leverage they\'ve never had before.',
    points: ['Multi-carrier negotiation', 'Discount structure optimization', 'Performance incentives secured'],
  },
];

export default function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" ref={ref} className="py-28 bg-white w-full">
      <div className="max-w-6xl mx-auto px-6 lg:px-16">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9]">
            What We Do
          </span>
          <h2
            className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2E4F5F] leading-tight"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            A Process Built Around<br className="hidden sm:block" />Your Parcel Spend
          </h2>
          <p className="mt-5 text-base text-gray-500 leading-relaxed max-w-2xl">
            Most companies treat parcel optimization as a single event. We treat it as a progression — each step building on the last, starting with results you'll see immediately.
          </p>
          <p className="mt-3 text-base text-gray-500 leading-relaxed max-w-2xl">
            Whether you have a logistics team or not, we work alongside you — filling gaps, strengthening what's already there, and handling as much or as little as you need.
          </p>
        </motion.div>

        {/* Divider */}
        <div className="mt-12 w-16 h-0.5 bg-[#0F9ED9]" />

        {/* Steps */}
        <div className="mt-20 flex flex-col">
          {STEPS.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: index * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative flex gap-6 sm:gap-12 lg:gap-20 pb-12 sm:pb-16 last:pb-0"
            >
              {/* Left: number + vertical line */}
              <div className="flex flex-col items-center flex-shrink-0">
                <div
                  className="w-14 h-14 rounded-full border-2 border-[#0F9ED9]/30 flex items-center justify-center flex-shrink-0"
                >
                  <span
                    className="text-sm font-bold text-[#0F9ED9] tabular-nums"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {step.number}
                  </span>
                </div>
                {index < STEPS.length - 1 && (
                  <div className="mt-4 flex-1 w-px bg-gray-300" />
                )}
              </div>

              {/* Right: content */}
              <div className="pt-2 pb-2 flex-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap">
                  <h3
                    className="text-2xl font-bold text-[#2E4F5F] tracking-tight"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {step.title}
                  </h3>
                  {step.badge && (
                    <span className="text-xs font-semibold tracking-wide uppercase text-[#0F9ED9] bg-[#0F9ED9]/8 px-2.5 py-1 rounded-full border border-[#0F9ED9]/20 whitespace-nowrap">
                      {step.badge}
                    </span>
                  )}
                </div>

                <p className="mt-2 text-base font-medium text-[#2E4F5F]/70 italic leading-snug">
                  {step.intro}
                </p>

                <p className="mt-4 text-sm text-gray-500 leading-relaxed max-w-2xl">
                  {step.description}
                </p>

                <ul className="mt-5 flex flex-row flex-wrap gap-x-6 gap-y-2">
                  {step.points.map((point) => (
                    <li key={point} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-4 h-4 flex items-center justify-center flex-shrink-0">
                        <i className="ri-check-line text-[#0F9ED9] text-sm" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Link
                    to={step.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F9ED9] hover:text-[#0B85B8] transition-colors duration-200 group"
                  >
                    Learn about {step.title.toLowerCase()}
                    <span className="w-4 h-4 flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                      <i className="ri-arrow-right-line" />
                    </span>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
