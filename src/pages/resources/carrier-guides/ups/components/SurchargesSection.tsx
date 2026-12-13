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
      'Applied as a weekly percentage of the base transportation charge. UPS Express services are indexed to the U.S. Energy Information Administration jet fuel index; UPS Ground services use the on-highway diesel index. Rates are published weekly on ups.com.',
    howCalculated:
      'A percentage of the transportation charge — not a flat fee. A higher negotiated base rate creates higher absolute fuel surcharge exposure per package. Both the index rate and the multiplier table matter for understanding your actual exposure.',
    whoAffected:
      'Every UPS shipment. Shippers who negotiate base rate discounts without addressing fuel surcharge indexing frequently underestimate total landed cost, particularly as fuel prices fluctuate.',
    howToManage:
      'Monitor weekly EIA index changes. Review whether your contract caps or adjusts fuel surcharge rates. A negotiated cap or alternative index arrangement can outweigh additional transportation discounts at high volume.',
  },
  {
    name: 'Residential Delivery Surcharge',
    icon: 'ri-home-4-line',
    whatItIs:
      'Applied per package to deliveries at residential addresses, including home-based businesses. UPS determines the residential vs. commercial classification — not the shipper — using its own address database.',
    howCalculated:
      'Per-package flat fee that varies by service. Updated annually at the General Rate Increase. Applied at delivery based on UPS address classification, which can differ from what the shipper has on file.',
    whoAffected:
      'B2C shippers and e-commerce operations with significant residential delivery volume. Commercial addresses misclassified by UPS as residential are a common source of recoverable billing errors.',
    howToManage:
      'Partially negotiable for high-volume shippers. Audit address classifications regularly — incorrectly applied residential surcharges are refundable. High residential volume shippers should evaluate USPS or regional carrier hybrid options to reduce this exposure.',
  },
  {
    name: 'Delivery Area Surcharge (DAS)',
    icon: 'ri-map-pin-2-line',
    whatItIs:
      'Applied when UPS delivers to ZIP codes on its DAS lists. Three tiers: standard DAS, extended DAS, and remote DAS. UPS updates its ZIP code lists periodically — new assignments can shift exposure without notice.',
    howCalculated:
      'Per-package fee that varies by tier. Remote DAS carries the highest cost. ZIP code tier assignments change between list updates, which can affect cost projections for specific shipping lanes.',
    whoAffected:
      'Companies shipping to rural, suburban, or lower-density areas. DAS exposure is consistently underestimated in shipping cost projections, especially when entering new markets or geographies.',
    howToManage:
      'Download and model your shipping volume against the current DAS ZIP code lists from ups.com. Factor tier changes into your lane-level cost analysis annually and after any UPS list update.',
  },
  {
    name: 'Address Correction Fee',
    icon: 'ri-edit-2-line',
    decadeIncrease: '+80% since 2016',
    whatItIs:
      'Applied when UPS modifies a delivery address in transit. Can be triggered by minor formatting differences that do not represent genuine addressing errors — and sometimes applied when no correction was actually made.',
    howCalculated:
      'Per-package flat fee, applied in addition to all other surcharges and transportation charges. Has increased substantially over the past decade and is one of the more commonly disputed surcharges at volume.',
    whoAffected:
      'Shippers with address data that hasn\'t been validated against carrier formats. A significant proportion of address correction fees are applied to addresses that did not require correction and are recoverable through dispute.',
    howToManage:
      'Validate shipping addresses against standardized tools before label creation. Address correction fees applied in error are among the most frequently recoverable billing errors at scale — and among the least systematically claimed.',
  },
  {
    name: 'Large Package Surcharge',
    icon: 'ri-truck-line',
    decadeIncrease: '+68% since 2016',
    whatItIs:
      'Applied to packages where the length plus girth exceeds 130 inches, or the length exceeds 96 inches. This is distinct from UPS\'s additional handling surcharge and applies even when the package meets other dimension thresholds.',
    howCalculated:
      'Per-package flat fee applied in addition to all other applicable charges. Thresholds and amounts are updated at the annual GRI. Packages near the threshold boundary warrant close measurement before shipping.',
    whoAffected:
      'Shippers of bulky, long, or irregularly shaped items. Cumulative surcharge exposure — additional handling plus large package plus dimensional weight — can exceed base transportation charges on the same shipment.',
    howToManage:
      'Calculate length plus girth for your largest standard package configurations against current thresholds. For shipments that consistently qualify, freight alternatives may offer a lower all-in cost once all applicable surcharges are included.',
  },
  {
    name: 'Additional Handling Surcharge',
    icon: 'ri-box-3-line',
    decadeIncrease: '+42% since 2016',
    whatItIs:
      'Applied based on package dimensions, weight, and packaging type criteria. Triggered when length exceeds 48 inches, the second-longest side exceeds 30 inches, actual weight exceeds 50 lbs, or certain packaging types are used.',
    howCalculated:
      'Per-package flat fee. Applied per shipment, not per piece. Thresholds and fee amounts are updated at each GRI — the current UPS rate schedule is the authoritative source.',
    whoAffected:
      'Shippers with medium-to-large packages. Combined with large package and dimensional weight charges on the same shipment, the cumulative surcharge burden can be substantial.',
    howToManage:
      'Review current thresholds against your standard package configurations. Packaging adjustments that move shipments below triggering thresholds may be cost-effective at volume. Review annually after GRI.',
  },
  {
    name: 'Signature Required Surcharge',
    icon: 'ri-quill-pen-line',
    whatItIs:
      'Applied when a signature is requested at delivery. Sometimes applied where signature was not required under the shipper\'s contract terms — particularly when blanket signature requirements are set at the account level.',
    howCalculated:
      'Per-package flat fee that varies by service type. Applied at the point of delivery when signature capture occurs or is attempted.',
    whoAffected:
      'Shippers in industries requiring delivery confirmation — pharmaceuticals, electronics, high-value goods, regulated products. Incorrectly applied signature surcharges are reviewable and recoverable.',
    howToManage:
      'Review whether signature is genuinely required for each package type or if requirements are overapplied across your account. Incorrectly applied signature surcharges are among the commonly recoverable billing errors at volume.',
  },
  {
    name: 'Peak / Demand Surcharge',
    icon: 'ri-calendar-event-line',
    whatItIs:
      'Seasonal surcharge applied during high-volume shipping periods, primarily Q4. UPS announces the peak surcharge schedule in advance each year — the specific services, effective dates, and per-package amounts are published on ups.com.',
    howCalculated:
      'Per-package fee. The applicable service list, rate amounts, and effective date ranges are published annually. Review each year when the schedule is released, typically in early Q3.',
    whoAffected:
      'All high-volume shippers during Q4 peak season. For e-commerce operations shipping large residential volumes in November and December, peak surcharges represent a significant cost layer that must be factored into retail pricing and margin models.',
    howToManage:
      'Review the published peak surcharge schedule each year when it becomes available. Factor peak dates and per-package rates into fourth-quarter shipping cost models before setting pricing for the season.',
  },
  {
    name: 'Saturday Delivery Surcharge',
    icon: 'ri-calendar-2-line',
    whatItIs:
      'Applied to shipments requesting Saturday delivery. Availability and surcharge amounts vary by service level — not all UPS services offer Saturday delivery, and the per-package surcharge applies differently across service types.',
    howCalculated:
      'Per-package flat fee that varies by service. Some service levels include Saturday delivery without an additional charge — verify your specific service level before assuming the surcharge applies.',
    whoAffected:
      'Shippers with time-definite Saturday delivery requirements, particularly in B2C, healthcare, and professional services where weekend delivery carries genuine business value.',
    howToManage:
      'Confirm whether recipients actually require Saturday delivery before requesting it. Review your contract for any Saturday delivery accommodations — high-volume shippers sometimes negotiate favorable terms for specific service levels.',
  },
  {
    name: 'Late Payment Fee',
    icon: 'ri-bank-card-line',
    whatItIs:
      'Applied when a UPS invoice is not paid within carrier payment terms. The fee is calculated as a percentage of the total past-due invoice balance and compounds with each billing cycle the balance remains outstanding.',
    howCalculated:
      'Percentage of total past-due invoice balance as of the fee application date. Applied per invoice — billing disputes on one invoice can inadvertently create late payment exposure on otherwise valid invoices if not managed carefully.',
    whoAffected:
      'Companies whose internal invoice review and approval processes cause payment delays. High-volume accounts with large invoices and active billing disputes are most exposed.',
    howToManage:
      'Review payment terms in your UPS contract. Separate disputed charges from undisputed charges and pay the undisputed portion on schedule. Establish internal processes to flag and approve invoices independently of any active disputes.',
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
              UPS Surcharge Structures —{' '}
              <span className="italic font-light text-gray-400">
                What You&apos;re Paying and Why
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              For high-volume UPS shippers, surcharges routinely represent 20–40% of total
              shipping cost on top of base rates. Understanding how each surcharge is structured
              is the first step to managing their cumulative impact.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {SURCHARGES.map((surcharge, i) => (
            <SurchargeCard key={surcharge.name} surcharge={surcharge} index={i} />
          ))}
        </div>

        <SectionCta
          headline="UPS surcharges compound quickly at scale."
          subtext="TruParcel audits every UPS invoice to identify surcharges applied outside your contract terms — and recovers the difference."
          buttonLabel="See how we reduce surcharge exposure"
          buttonHref="/services/invoice-auditing"
        />
      </div>
    </section>
  );
}
