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
}

const SURCHARGES: Surcharge[] = [
  {
    name: 'Fuel Surcharge',
    icon: 'ri-gas-station-line',
    whatItIs:
      'DHL Express applies a fuel surcharge as a weekly-adjusted percentage of the base transportation charge, indexed to published jet fuel and road fuel prices. Rates are published separately for air and ground movements and updated weekly based on aviation fuel indices for international shipments.',
    howCalculated:
      'Published weekly as a percentage of the applicable base rate. DHL Express fuel surcharges are indexed to the jet fuel price index published by the IATA for air shipments. The surcharge applies to the base transportation charge before other surcharges are added.',
    whoAffected:
      'Every DHL Express shipper. Fuel surcharges are one of the largest additional cost elements beyond base rates for international express shipments, and their week-to-week variability makes total cost forecasting more complex than carriers with embedded fuel pricing.',
    howToManage:
      'Track the DHL fuel surcharge schedule as part of total cost modeling. For NSA holders, fuel surcharge caps or indexed provisions are negotiable elements — addressing fuel surcharge structure in agreement negotiations is as important as negotiating base rate discounts.',
  },
  {
    name: 'Remote Area Surcharge',
    icon: 'ri-map-pin-2-line',
    whatItIs:
      'Applied to shipments originating from or destined for geographic locations that DHL classifies as remote or requiring additional delivery effort. The remote area surcharge covers both domestic remote locations and international remote destination surcharges.',
    howCalculated:
      'Per-shipment flat fee, varying by origin or destination geography. Remote area classifications are maintained in the DHL Remote Area List, which is periodically updated. The surcharge applies when either the origin or destination ZIP or postal code falls within the remote area classification.',
    whoAffected:
      'Shippers with volume to rural U.S. destinations or international shipments to developing markets, island territories, or areas with limited infrastructure. For companies with global e-commerce, remote area surcharges can account for a meaningful percentage of total surcharge spend.',
    howToManage:
      'Review your destination ZIP/postal code distribution against the DHL remote area list. Model remote area surcharge exposure by destination geography. For international shipments, country-level analysis of remote area concentration helps identify which markets carry disproportionate surcharge cost.',
  },
  {
    name: 'Oversize / Additional Handling Surcharge',
    icon: 'ri-box-3-line',
    whatItIs:
      'Applied to packages that exceed defined dimensional or weight thresholds for standard automated handling. DHL Express additional handling surcharges apply to packages that require special processing due to size, weight, or packaging characteristics.',
    howCalculated:
      'Per-shipment flat fee triggered when any single dimension exceeds 47.2 inches (120 cm), when the length plus girth exceeds 118 inches (300 cm), or when actual or DIM weight exceeds the applicable threshold. Triggered by the single most applicable criterion.',
    whoAffected:
      'Shippers of large, heavy, or irregularly shaped items — industrial equipment, oversized B2B products, or specialty goods. For companies that standardized on packaging configurations that approach dimensional limits, incremental packaging changes can eliminate the surcharge.',
    howToManage:
      'Audit packaging configurations against DHL dimensional limits. Products shipping in packaging that consistently triggers the surcharge should be evaluated for packaging optimization or carrier re-routing for those specific SKUs.',
  },
  {
    name: 'Dimensional Weight Pricing',
    icon: 'ri-ruler-2-line',
    whatItIs:
      'DHL Express applies dimensional weight to all shipments using a DIM factor of 5,000 (for measurements in centimeters) or 139 (for inches) for international shipments. For domestic U.S. DHL eCommerce, the DIM factor varies by service. Billed weight is the greater of actual or DIM weight.',
    howCalculated:
      'DIM weight = (L × W × H in cm) ÷ 5,000. The billed weight is the greater of actual weight or DIM weight. For light but bulky items — product packaging, soft goods with large footprints, hollow products — DIM weight frequently exceeds actual weight and drives the billed rate.',
    whoAffected:
      'Any shipper with packages where the dimensional weight exceeds actual weight. This is particularly common for lightweight consumer goods, apparel in large boxes, or any product where packaging volume is disproportionate to product weight.',
    howToManage:
      'Model DIM weight versus actual weight across your standard packaging configurations. Right-sizing packaging to minimize void fill and reduce cube relative to weight directly reduces billed weight for DIM-driven shipments.',
  },
  {
    name: 'Peak / Emergency Situation Surcharge',
    icon: 'ri-calendar-event-line',
    whatItIs:
      'DHL Express applies temporary surcharges during peak shipping periods (typically November–January) and has implemented emergency situation surcharges during periods of network disruption. These surcharges are announced in advance but are not fixed recurring fees like fuel surcharges.',
    howCalculated:
      'Per-shipment flat fee applied during the defined surcharge period. Amount varies by announcement. Peak surcharges are published 6–8 weeks in advance with defined start and end dates.',
    whoAffected:
      'All DHL Express shippers during the applicable period. Companies with high Q4 international volume face the highest exposure. Peak surcharge announcements are published on the DHL website and by account managers.',
    howToManage:
      'Build peak surcharge projections into Q4 budgets. For companies that can shift international shipment timing — pushing volume outside the peak window — even modest timing adjustments on non-urgent shipments can reduce peak surcharge exposure.',
  },
  {
    name: 'Signature Required / Delivery Confirmation',
    icon: 'ri-pen-nib-line',
    whatItIs:
      'DHL Express includes delivery with delivery confirmation as standard on most service levels. Signature services — requiring a specific recipient to sign — carry an additional per-shipment fee. International shipments requiring customs clearance with formal documentation may also carry additional clearance fees.',
    howCalculated:
      'Per-shipment fee for signature-required services. The fee varies by service level and destination country. For international B2B shipments, formal customs entry fees (separate from duties and taxes) apply when commercial invoice value exceeds applicable de minimis thresholds.',
    whoAffected:
      'Shippers of high-value goods, regulated products, or shipments requiring proof of delivery for compliance or financial purposes. International shippers sending above-threshold commercial values face formal customs entry fees in addition to standard shipping charges.',
    howToManage:
      'Evaluate which shipment types genuinely require explicit signature versus standard delivery with tracking confirmation. For low-value or non-sensitive shipments, waiving signature service eliminates the fee without meaningful operational risk.',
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
      </div>
      <div className="flex flex-col divide-y divide-gray-50 flex-1 px-6">
        {FIELD_LABELS.map(({ key, label }) => (
          <div key={key} className="py-4">
            <p className="text-[10px] font-semibold tracking-widest uppercase text-gray-300 mb-1.5">
              {label}
            </p>
            <p className="text-sm text-gray-500 leading-relaxed">{surcharge[key]}</p>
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
            Surcharges
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-10 border-b border-gray-200">
            <h2
              className="text-3xl lg:text-[40px] font-bold text-gray-900 leading-tight tracking-tight max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              DHL Surcharges —{' '}
              <span className="italic font-light text-gray-400">
                What They Are and How They Accumulate
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              DHL Express surcharges are applied on top of base transportation rates. For
              international shipments, fuel, remote area, and peak surcharges can collectively
              approach or exceed the base rate for some destination markets.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {SURCHARGES.map((surcharge, i) => (
            <SurchargeCard key={surcharge.name} surcharge={surcharge} index={i} />
          ))}
        </div>

        <SectionCta
          headline="DHL surcharges for international shipments can equal or exceed the base rate — modeling the full cost is essential."
          subtext="TruParcel analyzes DHL total cost of shipment, including surcharge accumulation by destination market, as part of every carrier strategy engagement."
          buttonLabel="See how we analyze your carrier costs"
          buttonHref="/services/contract-negotiation"
        />
      </div>
    </section>
  );
}
