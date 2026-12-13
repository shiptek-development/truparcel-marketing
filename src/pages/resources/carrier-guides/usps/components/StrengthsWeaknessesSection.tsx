import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionCta from './SectionCta';

const STRENGTHS = [
  {
    icon: 'ri-home-4-line',
    title: 'No Residential Delivery Surcharge',
    description:
      'The most structurally significant cost advantage USPS holds over private carriers. UPS and FedEx apply a per-package residential surcharge on every residential delivery. USPS does not. For B2C shippers with high residential delivery concentration, this difference alone can justify USPS or hybrid strategies at scale.',
  },
  {
    icon: 'ri-map-pin-line',
    title: 'Rural and Remote Last-Mile Delivery',
    description:
      'USPS delivers to every address in the United States — including rural, remote, and P.O. Box addresses where private carriers either do not deliver or charge significantly elevated delivery area surcharges. For shippers with meaningful rural volume, USPS last-mile delivery is frequently the only cost-competitive option.',
  },
  {
    icon: 'ri-scales-2-line',
    title: 'Lightweight Package Economics',
    description:
      'For packages under one pound shipped via USPS Ground Advantage (which replaced First-Class Package Service and Parcel Select in July 2023), rates are often materially lower than the comparable UPS or FedEx offering once surcharges are included. The combination of no residential surcharge and favorable lightweight rates creates a clear cost advantage in this segment.',
  },
  {
    icon: 'ri-calendar-check-line',
    title: 'Saturday Delivery — No Surcharge',
    description:
      'USPS delivers on Saturdays as part of standard service, with no additional Saturday delivery surcharge. UPS and FedEx charge extra for Saturday delivery on most service levels. For shippers whose customers expect weekend delivery, USPS removes what would otherwise be a separate per-package surcharge.',
  },
  {
    icon: 'ri-line-chart-line',
    title: 'Predictable Cost Structure',
    description:
      'USPS rates are set through a regulated process and adjusted on a defined schedule, with advance notice. The absence of weekly fuel surcharge adjustments and the simpler surcharge structure relative to private carriers makes USPS shipping costs more predictable for financial planning purposes.',
  },
];

const WEAKNESSES = [
  {
    icon: 'ri-truck-speed-line',
    title: 'Limited Express Service Performance',
    description:
      'Priority Mail Express is the USPS overnight/2-day option, but it is not as consistently performant as UPS Next Day Air or FedEx Priority Overnight for time-critical B2B shipments. Private carriers offer more service level options, better network density for express, and more reliable scan visibility.',
  },
  {
    icon: 'ri-building-line',
    title: 'B2B Commercial Delivery Limitations',
    description:
      'USPS is primarily structured for residential delivery. For high-volume B2B commercial delivery to businesses, distribution centers, and commercial addresses, UPS and FedEx offer more consistent delivery windows, better signature and delivery confirmation options, and more robust commercial delivery infrastructure.',
  },
  {
    icon: 'ri-search-eye-line',
    title: 'Tracking Granularity',
    description:
      'USPS tracking provides fewer scan events than private carriers, particularly in transit between facilities. For shippers and customers who expect detailed in-transit visibility — or for operations that depend on scan data for exception management — private carrier tracking is more granular and reliable.',
  },
  {
    icon: 'ri-shield-check-line',
    title: 'Claims and Service Recovery',
    description:
      'Filing and resolving claims with USPS is generally slower and less predictable than with UPS or FedEx. The claims process for lost or damaged packages can be lengthy, and the dispute resolution infrastructure is less service-oriented than private carrier account management.',
  },
  {
    icon: 'ri-scales-3-line',
    title: 'Heavier Package Economics',
    description:
      'USPS loses its cost advantage over UPS and FedEx as package weight increases. For packages above 2–3 pounds — particularly in higher zones — private carrier rates and service quality often outperform USPS. USPS is most competitive in the lightweight, short-distance segment.',
  },
];

const PROFILES = [
  {
    icon: 'ri-checkbox-circle-line',
    color: 'text-green-600',
    bg: 'bg-green-50',
    border: 'border-green-100',
    title: 'When USPS is the right choice',
    points: [
      'Lightweight packages — under 1 pound — especially with residential destination',
      'Deliveries to rural, remote, or P.O. Box addresses',
      'High residential delivery concentration where private carrier residential surcharges accumulate at scale',
      'Saturday delivery without surcharge',
      'Ground Advantage (formerly First-Class Package Service, discontinued July 2023) for lightweight items where 2–5 day delivery is acceptable',
    ],
  },
  {
    icon: 'ri-close-circle-line',
    color: 'text-red-500',
    bg: 'bg-red-50',
    border: 'border-red-100',
    title: 'When to use private carriers instead',
    points: [
      'Time-definite express delivery with tight commit windows',
      'High-value B2B commercial shipments requiring signature and delivery confirmation',
      'Packages above 3 pounds in zones 5–8',
      'Shipments requiring detailed in-transit tracking and exception management',
      'Operations that require proactive delivery notifications and carrier-managed delivery attempts',
    ],
  },
];

const COMPARISON_ROWS = [
  { label: 'Residential surcharge', usps: 'None', private: 'Per-package (UPS Ground $6.50, FedEx similar)' },
  { label: 'Fuel surcharge', usps: 'Embedded in rates', private: 'Weekly adjustment (10–20%+)' },
  { label: 'Saturday delivery', usps: 'Standard, no surcharge', private: 'Surcharge applies' },
  { label: 'Rural / P.O. Box delivery', usps: 'Full service', private: 'DAS / EDAS surcharges' },
  { label: 'DIM weight threshold', usps: '> 1 cu ft; divisor 166 (→ 139 eff. Jul 12, 2026)', private: 'All packages; divisor 139' },
  { label: 'Express reliability', usps: 'Moderate', private: 'Strong' },
  { label: 'Tracking granularity', usps: 'Moderate', private: 'High' },
  { label: 'Claims process', usps: 'Slower', private: 'Faster / more structured' },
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
              Where USPS Wins and Where It Doesn&apos;t —{' '}
              <span className="italic font-light text-gray-400">
                An Honest Assessment
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              USPS is not a replacement for UPS or FedEx for most shipping profiles. It is a
              cost-effective option for specific shipment characteristics. Knowing where that
              line is determines whether USPS belongs in your carrier mix.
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
              USPS vs. Private Carriers — Key Structural Differences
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
                    USPS
                  </th>
                  <th className="px-6 py-3 text-left text-[10px] font-semibold tracking-widest uppercase text-gray-300 w-[33%]">
                    UPS / FedEx
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.label} className="hover:bg-gray-50/50 transition-colors duration-100">
                    <td className="px-6 py-3.5 text-xs font-medium text-gray-600">{row.label}</td>
                    <td className="px-6 py-3.5 text-xs text-gray-500">{row.usps}</td>
                    <td className="px-6 py-3.5 text-xs text-gray-500">{row.private}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <SectionCta
          headline="USPS belongs in your carrier mix for specific shipment profiles — but only if you've modeled the total cost."
          subtext="TruParcel analyzes your shipment data across carriers to identify where USPS creates genuine cost advantage and where private carriers are the right answer."
          buttonLabel="Talk to us about your carrier strategy"
          buttonHref="/services/contract-negotiation"
        />
      </div>
    </section>
  );
}
