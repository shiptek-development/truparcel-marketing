import type { ReactNode } from 'react';
import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const LEVERS = [
  {
    number: '01',
    icon: 'ri-exchange-line',
    label: 'Carrier Mix Optimization',
    keywords: 'carrier mix strategy · ups pricing strategy · fedex pricing strategy',
    body: [
      'Most companies default to one or two carriers and apply them broadly across their shipment types. The reality is that different carriers perform differently across weight classes, zones, service levels, and delivery area types.',
      'A carrier that is cost-effective for lightweight ground shipments may not be the right choice for heavier packages or extended delivery areas. Analyzing your shipment profile by type and matching each to the most cost-effective carrier option can generate meaningful savings without any change to delivery performance.',
      'Carrier mix analysis also affects contract leverage. Volume concentration with a single carrier may simplify operations while weakening your negotiating position at renewal. The right mix is the one that optimizes cost, performance, and leverage together — not just one of the three.',
    ],
    stat: { value: 'Up to 40%', label: 'total savings potential across all optimization levers' },
  },
  {
    number: '02',
    icon: 'ri-box-3-line',
    label: 'Dimensional Weight Strategy',
    keywords: 'dimensional weight optimization · how does dimensional weight pricing work · packaging optimization shipping',
    body: [
      'Carriers charge based on the greater of actual weight or dimensional weight — calculated from package length, width, and height divided by a carrier-specific divisor. For many companies, packaging decisions made for convenience or protection are generating dimensional weight charges that significantly exceed the actual product weight.',
      'Identifying where packaging can be rightsized — without compromising product safety — directly reduces cost per shipment at scale. A reduction in dimensional weight charges of $0.75 per shipment translates to $750,000 annually at one million shipments.',
      'This analysis isn\'t about cutting corners on packaging — it\'s about understanding the exact point at which packaging dimensions trigger dimensional weight pricing, and making deliberate decisions about where that threshold is worth exceeding.',
    ],
    stat: { value: '$750K', label: 'annual savings from a $0.75/shipment dim weight reduction at 1M shipments' },
  },
  {
    number: '03',
    icon: 'ri-map-2-line',
    label: 'Zone Optimization and Zone Skipping',
    keywords: 'zone skipping strategy · how to optimize shipping zones · shipping zone optimization · what is zone skipping shipping',
    body: [
      'Every parcel is assigned a zone based on the distance between origin and destination. The higher the zone, the higher the cost. Zone optimization examines whether your fulfillment location, carrier selection, or shipment routing could reduce your average zone — even by a single level — across a meaningful portion of your volume.',
      'Zone skipping analyzes whether consolidating volume and injecting it closer to its destination could reduce transit zones entirely for high-volume lanes. For e-commerce companies with predictable geographic concentrations of customers, zone skipping is a significant lever that most have never evaluated.',
      'Both strategies require modeling your actual shipment data against zone maps and fulfillment economics — the kind of analysis that requires the complete shipping profile picture we build before making any recommendations.',
    ],
    stat: { value: 'Zone –1', label: 'on average zone can produce significant savings at volume without touching service levels' },
  },
  {
    number: '04',
    icon: 'ri-timer-flash-line',
    label: 'Service Level Rationalization',
    keywords: 'parcel shipping optimization · reduce shipping costs · shipping cost reduction strategy',
    body: [
      'Overnight and 2-day services cost significantly more than ground — and for many shipments, the speed premium isn\'t necessary. Carriers make it easy to upgrade service levels. They make it very easy to stay there once you\'ve upgraded.',
      'Analyzing your shipment data against your actual delivery commitments to customers often reveals a meaningful percentage of expedited shipments that could move to ground without any customer-facing impact. At high volumes, the difference compounds quickly.',
      'Service level rationalization doesn\'t mean defaulting everything to ground. It means making deliberate decisions about which shipments genuinely require speed, and which are using it by default. That distinction is where a significant portion of avoidable spend lives.',
    ],
    stat: { value: '15–25%', label: 'of expedited volume is often movable to ground without delivery impact' },
  },
  {
    number: '05',
    icon: 'ri-map-pin-2-line',
    label: 'Delivery Area Surcharge Reduction',
    keywords: 'how to reduce UPS shipping costs · how to reduce FedEx shipping costs · how to lower shipping costs for business',
    body: [
      'Extended delivery area and remote area surcharges can add significant cost to a portion of your shipment volume — often without any corresponding increase in carrier service investment. These surcharges apply automatically based on destination zip code, and most companies have never modeled the total surcharge exposure across their volume.',
      'Understanding which of your delivery destinations trigger these surcharges is the first step. The second is evaluating whether carrier selection, fulfillment location changes, or last-mile strategy adjustments could reduce that exposure meaningfully.',
      'For companies shipping significant volume to rural or suburban destinations, delivery area surcharge reduction can be one of the highest-return optimization levers available — particularly in combination with carrier mix changes that shift volume between carriers with different surcharge zone definitions.',
    ],
    stat: { value: 'Varies by profile', label: 'but consistently one of the highest-return levers for rural and suburban volume' },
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
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function KeyLeversSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <section className="bg-white py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Two-col layout: sticky header left, accordion right */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

          {/* Left — sticky header + image */}
          <motion.div
            ref={headerRef}
            initial={{ opacity: 0, y: 32 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-2 lg:sticky lg:top-28 flex flex-col gap-7"
          >
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
                Where the Savings Live
              </p>
              <h2
                className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight tracking-tight"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                The variables
                <br />most companies
                <br />have{' '}
                <span className="text-[#0F9ED9]">never optimized.</span>
              </h2>
              <p className="mt-5 text-sm text-gray-500 leading-relaxed">
                Shipping cost optimization isn't one lever — it's several, working together.
                These are the ones that consistently generate the largest savings across
                TruParcel clients.
              </p>
            </div>

            {/* Image */}
            <div className="rounded-xl overflow-hidden w-full h-56 lg:h-64">
              <img
                src="/assets/images/shipping-strategy-levers-measure-003-46.webp"
                alt="Package being measured for dimensional weight — TruParcel shipping strategy lever optimization"
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Context note */}
            <div className="rounded-lg bg-[#F8F9FA] border border-gray-100 p-5">
              <p className="text-sm text-gray-500 leading-relaxed">
                <strong className="text-gray-900">These levers compound.</strong> Packaging optimization reduces dim weight charges. Zone optimization reduces the base rate applied to every shipment. Service level changes reduce the premium paid on volume that doesn't need it. Together, they produce savings that a contract negotiation alone can't achieve.
              </p>
            </div>
          </motion.div>

          {/* Right — accordion */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            {LEVERS.map((lever, i) => {
              const isOpen = expanded === i;
              return (
                <AnimatedItem key={lever.number} delay={0.08 + i * 0.07}>
                  <div
                    className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                      isOpen
                        ? 'border-[#0F9ED9]/30 bg-white'
                        : 'border-gray-100 bg-[#F8F9FA] hover:border-[#0F9ED9]/20 hover:bg-white'
                    }`}
                  >
                    {/* Accordion header */}
                    <button
                      className="w-full flex items-center gap-4 p-6 text-left cursor-pointer"
                      onClick={() => setExpanded(isOpen ? null : i)}
                    >
                      <div
                        className={`flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-lg border transition-colors duration-200 ${
                          isOpen
                            ? 'bg-[#0F9ED9]/10 border-[#0F9ED9]/25 text-[#0F9ED9]'
                            : 'bg-white border-gray-100 text-[#0F9ED9]'
                        }`}
                      >
                        <span className="w-5 h-5 flex items-center justify-center">
                          <i className={`${lever.icon} text-base`} />
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className="text-xs font-semibold text-gray-300"
                            style={{ fontFamily: "'Inter', sans-serif" }}
                          >
                            {lever.number}
                          </span>
                          <h3
                            className="text-sm font-semibold text-gray-900 leading-snug"
                            style={{ fontFamily: "'Inter', sans-serif" }}
                          >
                            {lever.label}
                          </h3>
                        </div>
                        {!isOpen && (
                          <p className="mt-0.5 text-xs text-gray-400 truncate">{lever.keywords}</p>
                        )}
                      </div>
                      <span
                        className={`flex-shrink-0 w-6 h-6 flex items-center justify-center text-gray-400 transition-transform duration-200 ${
                          isOpen ? 'rotate-45' : ''
                        }`}
                      >
                        <i className="ri-add-line text-lg" />
                      </span>
                    </button>

                    {/* Accordion body */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="body"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-7 flex flex-col gap-3">
                            {lever.body.map((para, j) => (
                              <p key={j} className="text-sm text-gray-500 leading-relaxed">
                                {para}
                              </p>
                            ))}
                            {/* Stat chip */}
                            <div className="mt-4 inline-flex items-center gap-3 rounded-lg bg-[#F8F9FA] border border-gray-100 px-4 py-3 self-start">
                              <span
                                className="text-base font-bold text-[#0F9ED9] whitespace-nowrap"
                                style={{ fontFamily: "'Inter', sans-serif" }}
                              >
                                {lever.stat.value}
                              </span>
                              <span className="text-xs text-gray-400 leading-snug max-w-xs">
                                {lever.stat.label}
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </AnimatedItem>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
