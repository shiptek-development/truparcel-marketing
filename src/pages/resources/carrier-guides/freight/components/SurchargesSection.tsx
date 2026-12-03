import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionCta from './SectionCta';

const SURCHARGES = [
  {
    icon: 'ri-gas-station-line',
    title: 'Fuel Surcharge',
    badge: 'High Impact',
    badgeColor: 'bg-[#EAF6FC] text-[#0B85B8] border-[#D6EEF9]',
    content:
      'LTL fuel surcharges are indexed to the Department of Energy (DOE) weekly diesel price and adjusted weekly or monthly depending on the carrier. Fuel surcharges on LTL freight are applied as a percentage of the linehaul charge — typically ranging from 20–35% — making fuel one of the largest components of total freight cost. Surcharge tables are publicly available from major carriers and are the same for all customers unless a fuel surcharge cap is negotiated into the contract.',
  },
  {
    icon: 'ri-forklift-line',
    title: 'Liftgate Pickup or Delivery',
    badge: 'Common',
    badgeColor: 'bg-blue-50 text-blue-600 border-blue-100',
    content:
      'When a pickup or delivery location does not have a loading dock — a residential address, a storefront, a construction site — the carrier deploys a truck equipped with a liftgate to bridge the height gap. Liftgate charges are assessed per shipment for pickup and separately for delivery. Most carriers charge $75–$200+ per liftgate event. Accurate disclosure of dock vs. no-dock status at both origin and destination is required at tender; failure to disclose results in liftgate charges assessed after delivery.',
  },
  {
    icon: 'ri-home-4-line',
    title: 'Residential Delivery',
    badge: 'Common',
    badgeColor: 'bg-blue-50 text-blue-600 border-blue-100',
    content:
      'Residential delivery surcharges apply when freight is delivered to an address classified as residential by the carrier\'s address database. Most carriers apply residential surcharges in addition to liftgate charges when a residential delivery also requires a liftgate. The combination of residential + liftgate charges adds $150–$400 or more to the delivered cost of a freight shipment and is one of the most common sources of cost surprise in B2C freight programs.',
  },
  {
    icon: 'ri-building-4-line',
    title: 'Inside Delivery',
    badge: 'Situational',
    badgeColor: 'bg-gray-100 text-gray-500 border-gray-200',
    content:
      'Standard freight delivery is curbside or loading dock — the carrier delivers the shipment to the threshold of the facility. Inside delivery covers movement of freight beyond the threshold, including through doors, into a lobby, or to a specific room. Inside delivery charges vary significantly by carrier and shipment size. Failing to specify inside delivery at tender results in charges assessed after delivery. For high-value or large commercial shipments, inside delivery terms should be explicitly agreed in advance.',
  },
  {
    icon: 'ri-map-pin-range-line',
    title: 'Limited Access',
    badge: 'Situational',
    badgeColor: 'bg-gray-100 text-gray-500 border-gray-200',
    content:
      'Limited access surcharges apply when the delivery or pickup location presents non-standard access conditions — schools, churches, construction sites, storage units, military bases, farms, mines, and similar locations that restrict truck access, require escort, or require delivery at specific times. Limited access classifications vary by carrier. Shippers who regularly ship to or from classified locations should verify whether those locations trigger a limited access charge with each carrier and negotiate explicit handling in their agreement.',
  },
  {
    icon: 'ri-phone-line',
    title: 'Delivery Appointment',
    badge: 'Common',
    badgeColor: 'bg-blue-50 text-blue-600 border-blue-100',
    content:
      'When a consignee requires advance call-ahead or a specific delivery window rather than accepting delivery at any time during business hours, carriers assess an appointment or notification fee. Appointment fees range from $30–$75 depending on the carrier. For freight programs with high appointment rates — retail, healthcare, or commercial delivery to occupied buildings — appointment charges are a consistent line item that warrants contract negotiation.',
  },
  {
    icon: 'ri-palette-line',
    title: 'Hazardous Materials',
    badge: 'Situational',
    badgeColor: 'bg-gray-100 text-gray-500 border-gray-200',
    content:
      'Freight containing DOT-classified hazardous materials requires compliant labeling, documentation (hazmat bill of lading, safety data sheets), and carrier-specific hazmat handling. Carriers assess hazmat surcharges in addition to standard linehaul and fuel charges. Hazmat surcharges vary by classification (Class 1 through Class 9) and are typically assessed per shipment. Mislabeling hazmat freight or failing to disclose hazmat status creates regulatory liability that extends beyond the surcharge.',
  },
  {
    icon: 'ri-stack-line',
    title: 'Freight Class and Dimensionality',
    badge: 'Foundational',
    badgeColor: 'bg-purple-50 text-purple-600 border-purple-100',
    content:
      'Freight class (NMFC classification, classes 50–500) is the foundational pricing variable in LTL shipping. Class is determined by density (weight per cubic foot), stowability, handling difficulty, and liability. Higher classes command higher linehaul rates. Incorrect freight class — intentional or inadvertent — is corrected by carriers through a reclassification process, resulting in a higher invoice than quoted. Density-based pricing (DBP) bypasses class by pricing based on actual density — many major carriers now offer or require DBP for non-classified freight.',
  },
];

function SurchargeCard({ item, index }: { item: (typeof SURCHARGES)[number]; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 3) * 0.06, ease: 'easeOut' }}
      className="bg-white border border-gray-100 rounded-lg p-6 flex flex-col gap-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 flex items-center justify-center rounded-md bg-[#F8F9FA] border border-gray-100 shrink-0">
            <i className={`${item.icon} text-[#0F9ED9] text-base`} />
          </div>
          <h3
            className="text-sm font-semibold text-gray-900 leading-tight"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {item.title}
          </h3>
        </div>
        <span
          className={`shrink-0 text-[10px] font-semibold tracking-wide px-2.5 py-1 rounded-full border ${item.badgeColor}`}
        >
          {item.badge}
        </span>
      </div>
      <p className="text-sm text-gray-500 leading-relaxed">{item.content}</p>
    </motion.article>
  );
}

export default function SurchargesSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section id="surcharges" className="bg-[#F8F9FA] py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 28 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
            Accessorial Charges
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-10 border-b border-gray-200">
            <h2
              className="text-3xl lg:text-[40px] font-bold text-gray-900 leading-tight tracking-tight max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Freight Accessorial Charges —{' '}
              <span className="italic font-light text-gray-400">
                What They Are and Why They Add Up
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              Freight accessorial charges — added to the base linehaul and fuel charges — routinely
              add 20–50% to the base cost of an LTL shipment. Understanding which charges apply to
              your freight profile is the prerequisite to accurate cost modeling and negotiation.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {SURCHARGES.map((s, i) => (
            <SurchargeCard key={s.title} item={s} index={i} />
          ))}
        </div>

        <SectionCta
          headline="Freight accessorial charges are often the largest variable in total freight cost — and among the most negotiable."
          subtext="TruParcel models total accessorial exposure across your freight profile and negotiates freight contracts that address liftgate, residential, and fuel surcharge provisions explicitly."
          buttonLabel="Talk to us about freight cost analysis"
          buttonHref="/contact"
        />
      </div>
    </section>
  );
}
