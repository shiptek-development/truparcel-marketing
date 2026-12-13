import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionCta from './SectionCta';

const CARRIERS = [
  {
    name: 'OnTrac',
    region: 'Western U.S.',
    coverage: 'CA, AZ, NV, OR, WA, UT, CO, ID, NM (and growing)',
  },
  {
    name: 'LSO (Lone Star Overnight)',
    region: 'South Central',
    coverage: 'TX, OK, LA, AR, NM, and selected markets',
  },
  {
    name: 'Spee-Dee Delivery',
    region: 'Midwest / Upper Midwest',
    coverage: 'MN, WI, IL, IA, ND, SD, NE, MO, KS, MI',
  },
  {
    name: 'Courier Express',
    region: 'Northeast',
    coverage: 'PA, NJ, NY, DE, MD and surrounding markets',
  },
  {
    name: 'Pitt Ohio',
    region: 'Mid-Atlantic / Midwest',
    coverage: 'PA, OH, WV, VA, MD, NY and surrounding states',
  },
];

interface SurchargeBlock {
  name: string;
  icon: string;
  whatItIs: string;
  howCalculated: string;
  whoAffected: string;
  howToManage: string;
}

const SURCHARGES: SurchargeBlock[] = [
  {
    name: 'Fuel Surcharge',
    icon: 'ri-gas-station-line',
    whatItIs:
      'Regional carriers apply fuel surcharges as a percentage of the transportation charge, similar to UPS and FedEx. The structure varies by carrier — some index weekly to the same EIA fuel price table used by national carriers, while others update monthly or use a fixed schedule.',
    howCalculated:
      'Percentage of the applicable transportation charge, adjusted on a defined schedule (weekly or monthly). The index source and adjustment frequency are carrier-specific. Review each carrier\'s published fuel surcharge schedule for the applicable service.',
    whoAffected:
      'All regional carrier customers. Fuel surcharge rates at regional carriers are often lower than UPS and FedEx for the same delivery geography, which is one component of the total cost advantage regional carriers can provide.',
    howToManage:
      'Compare fuel surcharge rates across regional and national carriers for your geographic footprint. Regional carrier fuel surcharge differentials compound at volume, contributing meaningfully to total cost savings versus national carriers.',
  },
  {
    name: 'Residential Delivery Surcharge',
    icon: 'ri-home-4-line',
    whatItIs:
      'Most regional carriers apply a residential delivery surcharge, but the per-package amount is typically lower than UPS and FedEx residential surcharge rates. Some regional carriers have structured their residential surcharges at a significant discount to national carrier rates to attract B2C e-commerce volume.',
    howCalculated:
      'Flat per-package fee applied to residential deliveries. The specific amount varies by carrier and may vary by geography within the carrier\'s service territory. Review each carrier\'s rate guide for the applicable residential surcharge.',
    whoAffected:
      'B2C shippers with residential delivery concentration in the carrier\'s geographic footprint. For shippers with high residential volume in regions like the Western U.S., the residential surcharge differential between OnTrac and UPS Ground can be substantial at scale.',
    howToManage:
      'Model the residential surcharge differential on a per-shipment basis against your UPS or FedEx rates for the same geography. At sufficient volume, even a $0.50–$1.00 per-package difference drives significant annual savings.',
  },
  {
    name: 'Delivery Area Surcharge (DAS)',
    icon: 'ri-map-2-line',
    whatItIs:
      'Regional carriers apply delivery area surcharges for remote or difficult-to-serve ZIP codes within their service territory. Regional carrier DAS lists are typically narrower than national carrier equivalents — regional carriers operate in geographies they know well and typically don\'t apply the same rural designation breadth as UPS or FedEx.',
    howCalculated:
      'Flat per-package fee applied to shipments destined for ZIP codes on the carrier\'s DAS list. The amount and list are carrier-specific. Obtaining and reviewing each carrier\'s current DAS list is a prerequisite for total cost modeling.',
    whoAffected:
      'Shippers with delivery destinations in rural or semi-rural portions of the carrier\'s service area. The narrower regional DAS list is a real cost advantage for shippers whose volume includes rural deliveries within the carrier\'s territory.',
    howToManage:
      'Cross-reference your destination ZIP code distribution against each regional carrier\'s DAS list. Compare the number of DAS-classified ZIPs against UPS and FedEx classifications for the same geography.',
  },
  {
    name: 'Additional Handling / Oversize',
    icon: 'ri-box-3-line',
    whatItIs:
      'Regional carriers apply additional handling surcharges for packages that exceed standard dimensional or weight thresholds for automated processing. Thresholds vary by carrier and may differ from UPS and FedEx limits.',
    howCalculated:
      'Per-package flat fee triggered when dimensional or weight thresholds are exceeded. Review each carrier\'s published thresholds — they are not uniform across regional carriers and differ from national carrier limits.',
    whoAffected:
      'Shippers of larger or heavier packages. If your product mix generates frequent additional handling surcharges at UPS or FedEx, compare each regional carrier\'s triggering thresholds — some carriers have more favorable dimensional limits for specific product categories.',
    howToManage:
      'Compare your existing UPS/FedEx additional handling surcharge exposure against regional carrier thresholds for the same package configurations. More favorable dimensional limits at regional carriers eliminate the surcharge for packages that trigger it nationally.',
  },
  {
    name: 'Dimensional Weight Pricing',
    icon: 'ri-ruler-2-line',
    whatItIs:
      'Regional carriers apply dimensional weight pricing, though the DIM factor may differ from the 139 factor used by UPS and FedEx. Some regional carriers use a higher DIM factor (meaning DIM weight kicks in at a higher actual-to-volume ratio), which benefits shippers of lightweight bulky goods.',
    howCalculated:
      'DIM weight = (L × W × H in inches) ÷ DIM factor. The billed weight is the greater of actual or DIM weight. Verify the specific DIM factor in each carrier\'s rate guide — it varies and directly affects billed weight for DIM-sensitive shipments.',
    whoAffected:
      'Shippers of lightweight products with significant dimensional volume. A higher DIM factor at a regional carrier can reduce billed weight for products that are currently DIM-weighted at national carriers.',
    howToManage:
      'Calculate DIM weight for your standard packaging configurations using each carrier\'s DIM factor. Products currently billed at DIM weight at UPS/FedEx may be billed at actual weight at a regional carrier with a higher DIM factor.',
  },
  {
    name: 'Peak and Demand Surcharges',
    icon: 'ri-calendar-event-line',
    whatItIs:
      'Regional carriers implement peak surcharges during high-volume periods, particularly Q4. The structure, timing, and amount vary by carrier. Some regional carriers use the national carrier peak windows as a guide; others set independent schedules based on their own capacity.',
    howCalculated:
      'Per-package flat fee during the applicable peak period. Amount and window vary by carrier. Monitor each carrier\'s peak surcharge announcements as a separate item from national carrier surcharge tracking.',
    whoAffected:
      'All regional carrier customers with Q4 shipping volume. Regional carrier peak surcharges are often lower than UPS and FedEx peak surcharges, which contributes to total cost advantages during the highest-surcharge period of the year.',
    howToManage:
      'Include regional carrier peak surcharge projections in Q4 budget modeling alongside national carrier equivalents. The differential during peak periods often represents some of the largest per-package cost savings in the regional carrier value case.',
  },
];

const FIELD_LABELS: { key: keyof Omit<SurchargeBlock, 'name' | 'icon'>; label: string }[] = [
  { key: 'whatItIs', label: 'What it is' },
  { key: 'howCalculated', label: 'How it\'s calculated' },
  { key: 'whoAffected', label: 'Who it affects most' },
  { key: 'howToManage', label: 'How to manage it' },
];

function SurchargeCard({ surcharge, index }: { surcharge: SurchargeBlock; index: number }) {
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
  const carriersRef = useRef<HTMLDivElement>(null);
  const carriersInView = useInView(carriersRef, { once: true, margin: '-40px' });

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
            Carriers &amp; Surcharges
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-10 border-b border-gray-200">
            <h2
              className="text-3xl lg:text-[40px] font-bold text-gray-900 leading-tight tracking-tight max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Regional Carrier Surcharges —{' '}
              <span className="italic font-light text-gray-400">
                What&apos;s Different from National Carriers
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              Regional carriers have similar surcharge categories to UPS and FedEx, but the
              amounts and DIM factors differ — often favorably. Modeling the specific
              differential for your geography and shipment profile is the core of the value case.
            </p>
          </div>
        </motion.div>

        <motion.div
          ref={carriersRef}
          initial={{ opacity: 0, y: 18 }}
          animate={carriersInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mt-8 mb-10"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-4">
            Major regional carriers covered in this guide
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {CARRIERS.map((carrier) => (
              <div
                key={carrier.name}
                className="bg-white border border-gray-100 rounded-lg p-4"
              >
                <p
                  className="text-xs font-semibold text-gray-900 mb-1"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {carrier.name}
                </p>
                <p className="text-[10px] text-[#0F9ED9] font-medium mb-1">{carrier.region}</p>
                <p className="text-[10px] text-gray-400 leading-relaxed">{carrier.coverage}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {SURCHARGES.map((surcharge, i) => (
            <SurchargeCard key={surcharge.name} surcharge={surcharge} index={i} />
          ))}
        </div>

        <SectionCta
          headline="Regional carrier surcharges are almost always lower than UPS and FedEx — but the exact difference requires modeling your specific shipment profile."
          subtext="TruParcel models regional carrier total cost alongside national carriers to identify where regional carriers create genuine per-package cost advantage for your geography."
          buttonLabel="See how we analyze your carrier mix"
          buttonHref="/services/contract-negotiation"
        />
      </div>
    </section>
  );
}
