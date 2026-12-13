import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionCta from './SectionCta';

const STRENGTHS = [
  {
    icon: 'ri-stack-line',
    title: 'Right-Sized for Non-Parcel Shipments',
    description:
      'For shipments too large for parcel (over 150 lbs) but not requiring a full truckload, LTL freight fills the gap that parcel carriers are not designed to serve. Attempting to move freight-sized shipments through parcel networks — dimensional weight overcharges, size surcharges, and multiple-piece complexity — is consistently more expensive than LTL for the same weight.',
  },
  {
    icon: 'ri-money-dollar-circle-line',
    title: 'Shared Trailer Economics',
    description:
      'LTL carriers share trailer space across multiple shippers, distributing the fixed cost of truck movement across more freight. For shippers who don\'t have truckload volume in a given lane, LTL provides cost-efficient transport without paying for empty trailer space. The efficiency advantage is most pronounced for dense, non-accessorial freight in high-frequency LTL lanes.',
  },
  {
    icon: 'ri-route-line',
    title: 'Extensive Network Coverage',
    description:
      'Major LTL carriers (FedEx Freight, XPO, Old Dominion, ABF, Saia, Estes) operate national terminal networks covering all U.S. ZIP codes. Multi-carrier LTL programs provide redundancy and lane-specific pricing competition. Coverage is not a concern for most commercial freight origins and destinations — service to limited access locations is the main coverage exception.',
  },
  {
    icon: 'ri-shield-check-line',
    title: 'Carmack Amendment Liability Protections',
    description:
      'Unlike parcel carriers, LTL freight carriers are bound by the Carmack Amendment — federal statutory liability for cargo loss and damage that creates a legally enforceable recovery framework. The 9-month claim window and the carrier\'s statutory duty to investigate and respond make freight cargo claims more structured and recoverable than parcel claims, which are governed by carrier tariff terms.',
  },
  {
    icon: 'ri-bar-chart-box-line',
    title: 'Volume Visibility for Contract Leverage',
    description:
      'Unlike parcel, where thousands of small shipments create pricing complexity, freight volume is measurable in tonnage and lane concentration — metrics that translate directly into carrier negotiation leverage. A shipper with concentrated lane volume in efficient corridors has clear, quantifiable leverage. Freight volume analysis for contract negotiation is more tractable than parcel profile analysis.',
  },
];

const WEAKNESSES = [
  {
    icon: 'ri-time-line',
    title: 'Longer Transit Times Than Parcel',
    description:
      'LTL transit times are longer than parcel — standard LTL transit in long-haul lanes is 5–10 business days, compared to 1–5 days for ground parcel. The terminal-handling nature of LTL adds variability; freight moves through multiple terminal points where delays can compound. For time-sensitive freight, LTL guaranteed services carry significant premium.',
  },
  {
    icon: 'ri-file-list-3-line',
    title: 'Complex Pricing Requires Active Management',
    description:
      'LTL pricing complexity — tariff bases, discount tiers, FAK provisions, weight breaks, and accessorial schedules — creates ongoing billing verification requirements that parcel doesn\'t. Every LTL invoice should be audited against the contracted tariff; most shippers don\'t have the tooling or bandwidth to do this systematically, leading to unrecovered billing errors.',
  },
  {
    icon: 'ri-error-warning-line',
    title: 'Terminal Handling Damage Risk',
    description:
      'LTL freight is handled at multiple terminals between origin and destination — each terminal handling event is a damage risk. Terminal damage rates in LTL are meaningfully higher than FTL, where freight is loaded and sealed at origin and unsealed at destination without intermediate handling. Fragile or high-value freight may require FTL or special handling designations to reduce damage exposure.',
  },
  {
    icon: 'ri-search-eye-line',
    title: 'Limited Real-Time Visibility',
    description:
      'LTL tracking provides scan events at major terminal points, but visibility between terminals is limited. Real-time GPS tracking comparable to parcel carriers is available on FTL loads but not standard on LTL. For supply chains that require precise in-transit visibility for inventory management or customer communication, LTL tracking limitations create operational friction.',
  },
  {
    icon: 'ri-scales-3-line',
    title: 'Class System Creates Reclassification Exposure',
    description:
      'The NMFC freight class system is a persistent source of billing disputes — carrier-initiated reclassifications can significantly increase an invoice after delivery. Shippers with non-standard commodities, mixed-class shipments, or commodities near class boundaries face ongoing reclassification risk. FAK provisions mitigate this risk but require negotiation and ongoing billing verification to ensure they are applied correctly.',
  },
];

const PROFILES = [
  {
    icon: 'ri-checkbox-circle-line',
    color: 'text-green-600',
    bg: 'bg-green-50',
    border: 'border-green-100',
    title: 'When freight is the right mode',
    points: [
      'Shipments over 150 lbs that exceed parcel dimensional weight limits economically',
      'Non-palletized or palletized freight that doesn\'t fill a full trailer',
      'When Carmack Amendment cargo protection matters for high-value goods',
      'Lane concentration that generates negotiating leverage with LTL carriers',
      'When transit time tolerance is 3+ business days and cost efficiency outweighs speed',
    ],
  },
  {
    icon: 'ri-close-circle-line',
    color: 'text-red-500',
    bg: 'bg-red-50',
    border: 'border-red-100',
    title: 'When to consider alternatives',
    points: [
      'Time-sensitive shipments requiring 1–2 day delivery without paying guaranteed LTL premiums',
      'Fragile or high-value goods where terminal handling damage risk is unacceptable',
      'Shipments approaching truckload weight (10,000–12,000 lbs) where FTL may be comparable or cheaper',
      'Mixed parcel-and-freight programs where maintaining separate freight relationships adds complexity without savings',
      'Small and infrequent freight shipments where managed freight or parcel is simpler to administer',
    ],
  },
];

const COMPARISON_ROWS = [
  { factor: 'Mode', ltl: 'Multiple shippers share trailer', ftl: 'Single shipper, dedicated trailer' },
  { factor: 'Pricing', ltl: 'Per CWT — tariff discount', ftl: 'Per load — rate per mile + fuel' },
  { factor: 'Handling', ltl: 'Multiple terminal touches', ftl: 'Direct load, no terminal stops' },
  { factor: 'Transit', ltl: '3–10 business days', ftl: '1–5 business days' },
  { factor: 'Damage risk', ltl: 'Higher — terminal handling', ftl: 'Lower — sealed trailer' },
  { factor: 'Break-even', ltl: 'Under ~10,000–12,000 lbs', ftl: 'Approaching or exceeds trailer weight' },
  { factor: 'Liability', ltl: 'Carmack Amendment, per CWT limits', ftl: 'Carmack Amendment, stronger evidence' },
  { factor: 'Tracking', ltl: 'Terminal scan events', ftl: 'GPS real-time visibility (typically)' },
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
  const tableInView = useInView(tableRef, { once: true, margin: '-40px' });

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
              Where Freight Works and Where It Doesn&apos;t —{' '}
              <span className="italic font-light text-gray-400">
                LTL vs. FTL and Mode Selection
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              Freight is the right mode for the right shipment. Mode selection — LTL vs. FTL, and
              freight vs. parcel for borderline weights — has a larger cost impact than carrier
              selection within a mode.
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
          transition={{ duration: 0.6 }}
          className="mt-10 bg-white border border-gray-100 rounded-lg overflow-hidden"
        >
          <div className="px-6 py-5 border-b border-gray-50">
            <h3
              className="text-sm font-semibold text-gray-900"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              LTL vs. FTL — Side-by-Side Comparison
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F8F9FA]">
                  <th className="text-left px-6 py-3 text-[10px] font-semibold tracking-widest uppercase text-gray-400">
                    Factor
                  </th>
                  <th className="text-left px-6 py-3 text-[10px] font-semibold tracking-widest uppercase text-gray-400">
                    LTL
                  </th>
                  <th className="text-left px-6 py-3 text-[10px] font-semibold tracking-widest uppercase text-gray-400">
                    FTL
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.factor} className="hover:bg-[#F8F9FA]/60 transition-colors duration-100">
                    <td className="px-6 py-3.5 font-medium text-gray-700 whitespace-nowrap">
                      {row.factor}
                    </td>
                    <td className="px-6 py-3.5 text-gray-500">{row.ltl}</td>
                    <td className="px-6 py-3.5 text-gray-500">{row.ftl}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <SectionCta
          headline="Mode selection — freight vs. parcel, LTL vs. FTL — has a larger cost impact than carrier selection. It's where optimization starts."
          subtext="TruParcel analyzes your shipment profile to identify mode-switching opportunities and carrier contract improvements that reduce total freight cost."
          buttonLabel="Talk to us about shipping strategy"
          buttonHref="/services/contract-negotiation"
        />
      </div>
    </section>
  );
}
