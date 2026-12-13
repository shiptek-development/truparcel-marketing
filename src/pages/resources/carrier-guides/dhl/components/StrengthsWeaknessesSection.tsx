import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionCta from './SectionCta';

const STRENGTHS = [
  {
    icon: 'ri-global-line',
    title: 'International Network Depth',
    description:
      'DHL operates the world\'s most extensive international express network, with direct flight connections, owned ground infrastructure, and customs clearance capability in more countries than any other express carrier. For shippers with complex international destination coverage, this network depth is a genuine operational advantage.',
  },
  {
    icon: 'ri-file-search-line',
    title: 'Integrated Customs Clearance',
    description:
      'DHL\'s customs brokerage infrastructure is built into its express network, not bolted on. For commercial shippers sending goods requiring formal customs entry across multiple markets, DHL\'s integrated clearance capability reduces friction and risk compared to carriers that outsource customs handling.',
  },
  {
    icon: 'ri-building-2-line',
    title: 'Emerging Market Delivery',
    description:
      'DHL maintains owned infrastructure in markets where FedEx and UPS rely more heavily on agent networks. For shippers with meaningful volume to Southeast Asia, Africa, the Middle East, and Latin America, DHL\'s direct presence often means better service reliability and faster transit times.',
  },
  {
    icon: 'ri-time-line',
    title: 'Committed Delivery Times',
    description:
      'DHL Express offers defined delivery time commitments — including 9:00 and 12:00 guaranteed delivery options — backed by a money-back guarantee. The specificity of time-definite commitments makes DHL Express suitable for time-critical international B2B shipments where delivery timing drives business decisions.',
  },
  {
    icon: 'ri-scan-line',
    title: 'Tracking Across International Borders',
    description:
      'DHL Express provides consistent tracking visibility across international borders, including customs clearance events, which many carriers handle opaquely. For operations requiring accurate international shipment status visibility, DHL\'s cross-border scan events are meaningfully more granular than alternatives.',
  },
];

const WEAKNESSES = [
  {
    icon: 'ri-home-2-line',
    title: 'Domestic U.S. Parcel — Not Competitive',
    description:
      'DHL does not maintain a meaningful domestic U.S. parcel network for standard ground and express services. DHL eCommerce provides some domestic services through postal and delivery partner networks, but DHL Express is designed for international shipments. For domestic U.S. volume, UPS, FedEx, and USPS are the appropriate carriers.',
  },
  {
    icon: 'ri-money-dollar-circle-line',
    title: 'Total Cost for High-Surcharge Lanes',
    description:
      'For shipments to remote area classified destinations, fuel surcharges during peak fuel periods, and DIM-heavy packages, DHL\'s total landed cost can significantly exceed published base rates. Modeling total cost including all surcharges — not just base rate discounts — is essential before benchmarking DHL against alternatives.',
  },
  {
    icon: 'ri-customer-service-2-line',
    title: 'Claims Process Complexity',
    description:
      'DHL Express claims and dispute resolution — particularly for international shipments involving customs and duty components — is more complex than domestic carrier claims processes. Coordination between logistics, finance, and customs teams is often required, and resolution timelines can be extended.',
  },
  {
    icon: 'ri-exchange-dollar-line',
    title: 'Currency and Duty Exposure',
    description:
      'International shippers using DHL face exposure to currency fluctuations on international invoices (particularly for shipments billed in destination currency), customs duty volatility from tariff changes, and de minimis threshold changes that can dramatically affect landed cost for certain product categories.',
  },
  {
    icon: 'ri-scales-2-line',
    title: 'Less Competitive for Domestic Express',
    description:
      'For U.S. domestic express (overnight, 2-day) where FedEx Priority Overnight and UPS Next Day Air are the benchmarks, DHL Express is not a competitive domestic option. Companies that use DHL for international and UPS or FedEx for domestic should not assume DHL will compete on domestic express pricing.',
  },
];

const PROFILES = [
  {
    icon: 'ri-checkbox-circle-line',
    color: 'text-green-600',
    bg: 'bg-green-50',
    border: 'border-green-100',
    title: 'When DHL is the right choice',
    points: [
      'International express to destinations with complex customs requirements',
      'Shipments to emerging markets where DHL\'s owned network outperforms agent alternatives',
      'Time-definite international B2B deliveries requiring committed delivery time windows',
      'Cross-border e-commerce with multi-market customs clearance needs',
      'Lanes where DHL\'s direct infrastructure produces meaningfully better transit times than alternatives',
    ],
  },
  {
    icon: 'ri-close-circle-line',
    color: 'text-red-500',
    bg: 'bg-red-50',
    border: 'border-red-100',
    title: 'When to use other carriers instead',
    points: [
      'All domestic U.S. parcel volume — DHL is not a domestic ground or express carrier',
      'International lanes where FedEx or UPS have equivalent transit time at lower total cost',
      'High-surcharge-risk shipments (remote destination, heavy DIM ratio) where total cost modeling favors alternatives',
      'Simple, low-value international shipments where USPS international services offer lower total cost',
      'Routes where agent-network quality creates service reliability concerns',
    ],
  },
];

const COMPARISON_ROWS = [
  { label: 'Domestic U.S. parcel', dhl: 'Not competitive', private: 'Core strength' },
  { label: 'International express network', dhl: 'Strongest', private: 'Strong but narrower' },
  { label: 'Emerging market coverage', dhl: 'Owned infrastructure', private: 'More agent-reliant' },
  { label: 'Customs clearance integration', dhl: 'Best-in-class', private: 'Strong but variable' },
  { label: 'Time-definite delivery options', dhl: '9:00, 12:00, EOD', private: '10:30, 12:00, EOD' },
  { label: 'Fuel surcharge structure', dhl: 'Weekly indexed, capped by NSA', private: 'Weekly indexed, capped by contract' },
  { label: 'Domestic last-mile', dhl: 'Not applicable', private: 'Full own infrastructure' },
];

function StrengthCard({ item, index }: { item: (typeof STRENGTHS)[number]; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 2) * 0.07 }}
      className="flex gap-4 bg-white border border-gray-100 rounded-lg p-6"
    >
      <div className="w-9 h-9 flex items-center justify-center rounded-md bg-green-50 border border-green-100 shrink-0 mt-0.5">
        <i className={`${item.icon} text-green-600 text-base`} />
      </div>
      <div>
        <h4
          className="text-sm font-semibold text-gray-900 mb-2"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {item.title}
        </h4>
        <p className="text-sm text-gray-500 leading-relaxed">{item.description}</p>
      </div>
    </motion.article>
  );
}

function WeaknessCard({ item, index }: { item: (typeof WEAKNESSES)[number]; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 2) * 0.07 }}
      className="flex gap-4 bg-white border border-gray-100 rounded-lg p-6"
    >
      <div className="w-9 h-9 flex items-center justify-center rounded-md bg-red-50 border border-red-100 shrink-0 mt-0.5">
        <i className={`${item.icon} text-red-400 text-base`} />
      </div>
      <div>
        <h4
          className="text-sm font-semibold text-gray-900 mb-2"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {item.title}
        </h4>
        <p className="text-sm text-gray-500 leading-relaxed">{item.description}</p>
      </div>
    </motion.article>
  );
}

function ProfileCard({ profile }: { profile: (typeof PROFILES)[number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55 }}
      className={`rounded-lg border p-6 ${profile.bg} ${profile.border}`}
    >
      <div className="flex items-center gap-2.5 mb-4">
        <i className={`${profile.icon} ${profile.color} text-lg`} />
        <h3
          className="text-sm font-semibold text-gray-900"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {profile.title}
        </h3>
      </div>
      <ul className="space-y-2.5">
        {profile.points.map((point) => (
          <li key={point} className="flex items-start gap-2.5 text-sm text-gray-600 leading-relaxed">
            <i className={`ri-checkbox-blank-circle-fill ${profile.color} text-[6px] mt-2 shrink-0`} />
            {point}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function StrengthsWeaknessesSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });
  const tableRef = useRef<HTMLDivElement>(null);
  const tableInView = useInView(tableRef, { once: true, margin: '-60px' });

  return (
    <section id="strengths-weaknesses" className="bg-[#F8F9FA] py-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 28 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
            Strengths &amp; Weaknesses
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-10 border-b border-gray-200">
            <h2
              className="text-3xl lg:text-[40px] font-bold text-gray-900 leading-tight tracking-tight max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Where DHL Wins and Where It Doesn&apos;t —{' '}
              <span className="italic font-light text-gray-400">
                An Honest Assessment
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              DHL is the right answer for international express — particularly to markets where
              network depth matters. It is not a domestic U.S. carrier. The strategic question
              is which international lanes DHL genuinely wins on total cost and service.
            </p>
          </div>
        </motion.div>

        <div className="mt-12">
          <p
            className="text-xs font-semibold tracking-widest uppercase text-green-600 mb-5"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Strengths
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {STRENGTHS.map((s, i) => (
              <StrengthCard key={s.title} item={s} index={i} />
            ))}
          </div>
        </div>

        <div className="mt-10">
          <p
            className="text-xs font-semibold tracking-widest uppercase text-red-500 mb-5"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Weaknesses
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {WEAKNESSES.map((w, i) => (
              <WeaknessCard key={w.title} item={w} index={i} />
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-4">
          {PROFILES.map((profile) => (
            <ProfileCard key={profile.title} profile={profile} />
          ))}
        </div>

        <motion.div
          ref={tableRef}
          initial={{ opacity: 0, y: 24 }}
          animate={tableInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="mt-10 bg-white border border-gray-100 rounded-lg overflow-hidden"
        >
          <div className="px-6 py-5 border-b border-gray-50">
            <h3
              className="text-sm font-semibold text-gray-900"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              DHL vs. FedEx International / UPS Worldwide — Key Differences
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px]">
              <thead>
                <tr className="border-b border-gray-50">
                  <th className="px-6 py-3 text-left text-[10px] font-semibold tracking-widest uppercase text-gray-300 w-[35%]">
                    Factor
                  </th>
                  <th className="px-6 py-3 text-left text-[10px] font-semibold tracking-widest uppercase text-gray-300 w-[32%]">
                    DHL
                  </th>
                  <th className="px-6 py-3 text-left text-[10px] font-semibold tracking-widest uppercase text-gray-300 w-[33%]">
                    FedEx / UPS International
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.label} className="hover:bg-gray-50/50 transition-colors duration-100">
                    <td className="px-6 py-3.5 text-xs font-medium text-gray-600">{row.label}</td>
                    <td className="px-6 py-3.5 text-xs text-gray-500">{row.dhl}</td>
                    <td className="px-6 py-3.5 text-xs text-gray-500">{row.private}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <SectionCta
          headline="DHL is the right answer for specific international lanes — but total cost modeling by lane is what determines which ones."
          subtext="TruParcel analyzes your international shipment data across carriers to identify where DHL creates genuine cost and service advantage."
          buttonLabel="Talk to us about your carrier strategy"
          buttonHref="/services/contract-negotiation"
        />
      </div>
    </section>
  );
}
