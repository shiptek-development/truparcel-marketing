import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionCta from './SectionCta';

interface Surcharge {
  name: string;
  icon: string;
  whatItIs: string;
  howCalculated: string;
  whoAffected: string;
  howToManage: string;
  decadeIncrease?: string;
}

const SURCHARGES: Surcharge[] = [
  {
    name: 'Fuel Surcharge',
    icon: 'ri-gas-station-line',
    whatItIs:
      'Applied as a weekly percentage of the base transportation charge. Express services are indexed to Gulf Coast jet fuel prices; Ground services to on-highway diesel, per U.S. Energy Information Administration data.',
    howCalculated:
      'A percentage of the transportation charge — not a flat fee. This means a higher negotiated base rate also creates higher absolute fuel surcharge exposure per package. Rates are updated every Monday and published on fedex.com.',
    whoAffected:
      'Every FedEx shipment. Shippers who negotiate large base discounts without examining fuel surcharge indexing frequently underestimate total landed cost.',
    howToManage:
      'Monitor weekly EIA index changes. Review whether your contract caps or ties fuel surcharge rates. A negotiated cap on the surcharge percentage can outweigh a transportation discount at high volume.',
  },
  {
    name: 'Residential Delivery Surcharge',
    icon: 'ri-home-4-line',
    whatItIs:
      'Applied per package to deliveries at residential addresses, including home-based businesses. FedEx determines the residential vs. commercial classification — not the shipper.',
    howCalculated:
      'Per-package flat fee that varies by service. Rates are typically updated at the annual General Rate Increase (GRI). Applied at time of delivery based on address classification.',
    whoAffected:
      'B2C shippers and e-commerce operations with significant residential delivery volume. Commercial addresses misclassified by FedEx as residential are a common source of recoverable billing errors.',
    howToManage:
      'Partially negotiable for high-volume shippers. Audit address classifications in your shipping data — incorrectly applied residential surcharges are refundable and frequently overlooked.',
  },
  {
    name: 'Delivery Area Surcharge (DAS)',
    icon: 'ri-map-pin-2-line',
    whatItIs:
      'Applied when FedEx delivers to ZIP codes on its DAS lists. Three tiers exist: standard DAS, extended DAS, and remote DAS. FedEx updates the ZIP code lists periodically — most recently June 2025.',
    howCalculated:
      'Per-package fee that varies by tier. Remote DAS carries the highest cost. ZIP code tier assignments can change between updates, shifting exposure for affected shipping lanes.',
    whoAffected:
      'Companies shipping to rural or suburban areas. Shippers can check specific destination ZIP codes against the published lists before committing to new delivery lanes.',
    howToManage:
      'Download and model your shipping volume against current DAS ZIP code lists. DAS exposure is consistently underestimated in shipping cost projections — especially when entering new regional markets.',
  },
  {
    name: 'Address Correction Fee',
    icon: 'ri-edit-2-line',
    decadeIncrease: '+77% since 2016',
    whatItIs:
      'Applied when FedEx modifies a delivery address in transit. Triggered by corrections that may appear minor — and sometimes by corrections that were not genuinely necessary.',
    howCalculated:
      'Per-package flat fee applied at the point of correction. Applied in addition to other surcharges and transportation charges for the shipment.',
    whoAffected:
      'Shippers with address data that hasn\'t been validated against carrier or USPS formats. However, a significant proportion of address correction fees are applied to addresses that did not require correction.',
    howToManage:
      'Validate shipping addresses using standardized tools before label creation. Address correction fees applied in error are reviewable and refundable — this is one of the most commonly recoverable billing errors at volume.',
  },
  {
    name: 'Additional Handling Surcharge',
    icon: 'ri-box-3-line',
    decadeIncrease: '+35% since 2016',
    whatItIs:
      'As of January 2026, applied to packages with cubic volume greater than 10,368 cubic inches (L × W × H). Also triggered by weight thresholds and specific packaging type criteria.',
    howCalculated:
      'Per-package flat fee. Applied per shipment, not per piece within a shipment. Thresholds and fee amounts are updated at each GRI — review the current FedEx Service Guide for current figures.',
    whoAffected:
      'Shippers with bulkier or heavier items whose packaging dimensions approach or exceed the cubic threshold. Minor packaging adjustments can sometimes move shipments below the triggering threshold.',
    howToManage:
      'Calculate cubic volume for your standard package configurations and compare against current thresholds. Packaging redesign may reduce exposure. Thresholds change at GRI — review annually.',
  },
  {
    name: 'Oversize Charge',
    icon: 'ri-truck-line',
    decadeIncrease: '+81% since 2016',
    whatItIs:
      'As of January 2026, applied to packages with cubic volume greater than 17,280 cubic inches or actual weight greater than 110 lbs. Applied in addition to other applicable charges.',
    howCalculated:
      'Per-package flat fee on top of all standard shipping charges. The cumulative impact of oversize, additional handling, and dimensional weight charges on a single package can exceed the base transportation charge.',
    whoAffected:
      'Shippers with large, heavy, or bulky items. Companies that don\'t model cumulative surcharge exposure per package often discover oversize is a significant cost driver late in their analysis.',
    howToManage:
      'Review current thresholds against your largest packages. For shipments that consistently qualify, freight alternatives may offer a lower all-in cost — particularly once all per-package surcharges are included.',
  },
  {
    name: 'Signature Required Surcharge',
    icon: 'ri-quill-pen-line',
    whatItIs:
      'Applied when a signature is requested or contractually required at delivery. Sometimes applied where signature was not required under the terms of the shipper\'s contract.',
    howCalculated:
      'Per-package flat fee that varies by service type. Applied at the point of delivery when signature capture occurs or is attempted.',
    whoAffected:
      'Shippers in industries requiring delivery confirmation — pharmaceuticals, electronics, high-value goods, legal. Also applied in error where blanket signature requirements have been set without contract review.',
    howToManage:
      'Review whether signature is genuinely required for each package type or if blanket requirements are overapplied. Incorrectly applied signature surcharges are reviewable against contract terms and recoverable.',
  },
  {
    name: 'Peak / Demand Surcharge',
    icon: 'ri-calendar-event-line',
    whatItIs:
      'Seasonal surcharge applied during high-volume shipping periods, most commonly Q4. Applies to select domestic and international services — the applicable service list changes year to year.',
    howCalculated:
      'Per-package fee. The surcharge schedule, applicable services, and rate amounts are published in advance at fedex.com/en-us/shipping/rate-changes/peak-surcharges.html.',
    whoAffected:
      'All high-volume shippers during Q4 peak season. The cumulative impact at scale is significant — especially for e-commerce operations shipping large residential volumes during November and December.',
    howToManage:
      'Review the published peak surcharge schedule each year when it becomes available, typically in early Q3. Factor peak dates and per-package rates into fourth-quarter shipping cost models before setting retail pricing.',
  },
  {
    name: 'Saturday Delivery Surcharge',
    icon: 'ri-calendar-2-line',
    whatItIs:
      'Applied to shipments requesting Saturday delivery. Not all FedEx services include Saturday delivery — availability and per-package surcharge amounts are service-specific.',
    howCalculated:
      'Per-package flat fee. Varies by service. Some premium FedEx Express services include Saturday delivery at no additional charge — review your specific service level before assuming the surcharge applies.',
    whoAffected:
      'Shippers with time-definite Saturday delivery requirements, particularly in B2C, healthcare, and legal industries where weekend delivery has genuine business value.',
    howToManage:
      'Confirm whether the recipient actually requires Saturday delivery before requesting it. Review your contract for any Saturday delivery accommodations — high-volume shippers sometimes negotiate favorable terms for specific service levels.',
  },
  {
    name: 'Late Payment Fee',
    icon: 'ri-bank-card-line',
    whatItIs:
      'Applied when a FedEx invoice is not paid within carrier payment terms. The fee increased from 8% to 9.9% of total past-due invoice balance effective June 2025.',
    howCalculated:
      'Percentage of total past-due invoice balance as of the date the fee is applied. Applied per invoice, not per shipment.',
    whoAffected:
      'Companies whose internal invoice review and approval processes create payment delays. Billing disputes on one invoice can inadvertently delay payment on unrelated invoices if not managed separately.',
    howToManage:
      'Review payment terms in your FedEx contract. Establish internal processes to flag, approve, and pay invoices on schedule — independent of any billing dispute resolution that may be in progress for other charges.',
  },
];

const FIELD_LABELS: { key: keyof Omit<Surcharge, 'name' | 'icon'>; label: string }[] = [
  { key: 'whatItIs', label: 'What it is' },
  { key: 'howCalculated', label: 'How it\'s calculated' },
  { key: 'whoAffected', label: 'Who it affects most' },
  { key: 'howToManage', label: 'How to manage it' },
];

function SurchargeCard({ surcharge, index }: { surcharge: Surcharge; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: (index % 2) * 0.08, ease: 'easeOut' }}
      className="bg-white border border-gray-100 rounded-lg overflow-hidden flex flex-col"
    >
      {/* Card header */}
      <div className="flex items-center gap-3 px-6 pt-6 pb-5 border-b border-gray-50">
        <div className="w-9 h-9 flex items-center justify-center rounded-md bg-[#F8F9FA] border border-gray-100 shrink-0">
          <i className={`${surcharge.icon} text-[#0F9ED9] text-base`} />
        </div>
        <h3
          className="text-sm font-semibold text-gray-900 leading-tight flex-1"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {surcharge.name}
        </h3>
        {surcharge.decadeIncrease && (
          <span className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-red-50 border border-red-100 text-[10px] font-bold tracking-wide text-red-600 whitespace-nowrap">
            <span className="w-3 h-3 flex items-center justify-center">
              <i className="ri-arrow-up-line text-[10px]" />
            </span>
            {surcharge.decadeIncrease}
          </span>
        )}
      </div>

      {/* Card body — four fields */}
      <div className="flex flex-col divide-y divide-gray-50 flex-1 px-6">
        {FIELD_LABELS.map(({ key, label }) => (
          <div key={key} className="py-4">
            <p className="text-[10px] font-semibold tracking-widest uppercase text-gray-300 mb-1.5">
              {label}
            </p>
            <p className="text-sm text-gray-500 leading-relaxed">
              {surcharge[key]}
            </p>
          </div>
        ))}
      </div>
      <div className="pb-5" />
    </motion.article>
  );
}

export default function SurchargesSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section id="surcharges" className="bg-[#F8F9FA] py-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Section header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 28 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
            Surcharge Structures
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-10 border-b border-gray-200">
            <h2
              className="text-3xl lg:text-[40px] font-bold text-gray-900 leading-tight tracking-tight max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              FedEx Surcharge Structures —{' '}
              <span className="italic font-light text-gray-400">
                What You&apos;re Paying and Why
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              For high-volume FedEx shippers, surcharges frequently represent 20–40% of total
              shipping cost on top of base rates. Understanding how each surcharge is structured
              is the first step to managing their cumulative impact.
            </p>
          </div>
        </motion.div>

        {/* Surcharge cards — 2-column grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {SURCHARGES.map((surcharge, i) => (
            <SurchargeCard key={surcharge.name} surcharge={surcharge} index={i} />
          ))}
        </div>

        {/* Section CTA */}
        <SectionCta
          headline="FedEx surcharges compound quickly at scale."
          subtext="TruParcel audits every FedEx invoice to identify surcharges applied outside your contract terms — and recovers the difference."
          buttonLabel="See how we reduce surcharge exposure"
          buttonHref="/services/invoice-auditing"
        />
      </div>
    </section>
  );
}
