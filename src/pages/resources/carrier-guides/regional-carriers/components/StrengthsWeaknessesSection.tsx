import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionCta from './SectionCta';

const STRENGTHS = [
  {
    icon: 'ri-money-dollar-circle-line',
    title: 'Lower Total Cost in Geographic Footprint',
    description:
      'Regional carriers consistently offer lower total cost than UPS and FedEx within their service territory — across base rates, residential surcharges, fuel surcharges, and DAS fees. The magnitude of the advantage varies by carrier and geography, but the directional advantage for shippers with concentrated regional volume is consistent.',
  },
  {
    icon: 'ri-home-4-line',
    title: 'Lower Residential Surcharges',
    description:
      'Regional carrier residential surcharges are typically meaningfully lower than UPS and FedEx rates. For B2C shippers with high residential delivery concentration in a regional carrier\'s service area, the residential surcharge differential alone can justify routing volume through the regional carrier.',
  },
  {
    icon: 'ri-time-line',
    title: 'Comparable or Better Service in Core Markets',
    description:
      'Within their primary service territory, established regional carriers often match or exceed UPS and FedEx service performance. In states like California (OnTrac), Texas (LSO), and the upper Midwest (Spee-Dee), regional carriers have deep local infrastructure that supports reliable next-day and 2-day ground delivery.',
  },
  {
    icon: 'ri-user-3-line',
    title: 'More Direct Account Relationships',
    description:
      'Regional carriers are smaller organizations with more direct access to decision-makers. Account issues, service failures, and rate discussions are handled more quickly and with more accountability than at national carriers, where account escalation paths are longer and less responsive.',
  },
  {
    icon: 'ri-calendar-event-line',
    title: 'Lower Peak Surcharges',
    description:
      'Regional carrier peak surcharges during Q4 are typically lower than UPS and FedEx peak fees. For shippers with high Q4 residential volume in a regional carrier\'s footprint, the peak surcharge differential during the highest-cost period of the year is one of the most impactful components of total cost savings.',
  },
];

const WEAKNESSES = [
  {
    icon: 'ri-map-pin-2-line',
    title: 'Geographic Limitations',
    description:
      'Regional carriers serve defined geographies — they cannot replace national carriers for nationwide shipping programs. Shippers with destinations across the full U.S. must maintain national carrier agreements for coverage outside the regional carrier\'s footprint, requiring volume allocation discipline to avoid triggering national carrier shortfall provisions.',
  },
  {
    icon: 'ri-computer-line',
    title: 'Technology Integration Complexity',
    description:
      'Adding a regional carrier to your shipping platform requires integration work — API or EDI setup, label generation configuration, tracking integration, and billing reconciliation. Regional carrier technology infrastructure varies widely, and the integration cost and ongoing maintenance overhead must be modeled against the per-package cost advantage.',
  },
  {
    icon: 'ri-search-eye-line',
    title: 'Less Sophisticated Tracking',
    description:
      'Regional carrier tracking typically provides fewer scan events than UPS and FedEx, with less consistent real-time visibility across the delivery network. For operations that depend on detailed in-transit tracking data for customer communication or exception management, regional carrier tracking gaps create operational friction.',
  },
  {
    icon: 'ri-building-line',
    title: 'Acquisition and Footprint Risk',
    description:
      'The regional carrier landscape is not stable — carriers merge, are acquired, or expand footprints in ways that change service quality and pricing. Building a significant share of volume through a regional carrier creates acquisition risk. Regional carrier agreements should address what happens to pricing and service terms in a change-of-control scenario.',
  },
  {
    icon: 'ri-customer-service-2-line',
    title: 'Variable Claims and Service Recovery',
    description:
      'Regional carrier claims processes are less standardized than national carriers. Claims window terms, documentation requirements, and resolution timelines vary by carrier and are less predictable. Companies that use regional carriers need to establish carrier-specific claims procedures rather than applying a national carrier template.',
  },
];

const PROFILES = [
  {
    icon: 'ri-checkbox-circle-line',
    color: 'text-green-600',
    bg: 'bg-green-50',
    border: 'border-green-100',
    title: 'When regional carriers belong in your mix',
    points: [
      'High residential delivery concentration in a regional carrier\'s primary service territory',
      'Geographic concentration — when a meaningful percentage of volume originates from or ships to a single region',
      'After total cost modeling confirms per-package advantage when all surcharges are included',
      'After service performance validation confirms the carrier reliably meets delivery commitments in your core markets',
      'When the technology integration cost is manageable relative to the annual savings',
    ],
  },
  {
    icon: 'ri-close-circle-line',
    color: 'text-red-500',
    bg: 'bg-red-50',
    border: 'border-red-100',
    title: 'When to stick with national carriers',
    points: [
      'Nationwide shipment distribution without geographic concentration',
      'Operations requiring detailed in-transit tracking and exception management',
      'When integration overhead would eliminate the per-package cost advantage',
      'Time-definite shipments where service performance visibility and guarantee terms are critical',
      'When national carrier volume commitments would be impaired by diverting regional volume',
    ],
  },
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
              Where Regional Carriers Win and Where They Don&apos;t —{' '}
              <span className="italic font-light text-gray-400">
                An Honest Assessment
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              Regional carriers offer genuine cost advantages in the right geography for the
              right shipment profile. The question is whether those advantages outweigh the
              operational complexity of running a multi-carrier program.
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

        <SectionCta
          headline="Regional carriers offer real cost advantages — but only for shippers who model total cost, validate service performance, and manage volume allocation carefully."
          subtext="TruParcel analyzes your shipment data to identify whether regional carriers create a genuine cost advantage for your geography, and negotiates the agreements to capture it."
          buttonLabel="Talk to us about your carrier strategy"
          buttonHref="/services/contract-negotiation"
        />
      </div>
    </section>
  );
}
