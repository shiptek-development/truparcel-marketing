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
    name: 'No Residential Delivery Surcharge',
    icon: 'ri-home-4-line',
    whatItIs:
      'USPS does not apply a residential delivery surcharge. Unlike UPS and FedEx, which add a per-package fee for every residential delivery, USPS delivers to all residential addresses at the same rate as commercial ones. This is USPS\'s single most significant structural cost advantage for B2C shippers.',
    howCalculated:
      'Not applicable — no residential surcharge exists in the USPS rate structure. For shippers comparing total landed cost across carriers, this zero should be explicitly modeled against UPS and FedEx residential surcharge exposure for each residential shipment.',
    whoAffected:
      'Every B2C shipper with residential delivery volume. For lightweight packages — under one pound — the absence of a residential surcharge, combined with USPS\'s base rate structure, frequently produces a lower all-in cost than UPS Ground or FedEx Ground on the same shipment.',
    howToManage:
      'Model residential shipment volume explicitly against USPS rates. For companies currently routing all residential volume through UPS or FedEx, the residential surcharge differential alone can justify a USPS or SurePost/SmartPost hybrid strategy at scale.',
  },
  {
    name: 'Dimensional Weight Pricing',
    icon: 'ri-ruler-2-line',
    whatItIs:
      'USPS applies dimensional weight pricing to Priority Mail, Priority Mail Express, and Ground Advantage packages that exceed one cubic foot (1,728 cubic inches). Packages at or below one cubic foot are billed at actual weight only — a meaningful advantage for bulkier lightweight products.',
    howCalculated:
      'DIM weight = (L × W × H) ÷ 166 for domestic services through July 11, 2026. Effective July 12, 2026, the USPS DIM divisor changes to 139 — matching UPS and FedEx — which will increase DIM weight for packages above the 1,728 cubic inch threshold. The billed weight is the greater of actual weight or DIM weight.',
    whoAffected:
      'Shippers of lightweight but dimensionally larger packages. Products that shipped under the USPS DIM threshold because of the 166 divisor advantage will see higher billed weights once the divisor drops to 139 on July 12, 2026. This change eliminates a meaningful cost advantage USPS held over private carriers for DIM-sensitive shipments.',
    howToManage:
      'Audit your standard packaging configurations before July 12, 2026 using the new 139 divisor to identify where billed weights will change. For packages over one cubic foot that benefited from the 166 divisor, model total cost against UPS and FedEx after the change — USPS may still win on no residential surcharge, but the DIM weight advantage will no longer apply.',
  },
  {
    name: 'Fuel Surcharge',
    icon: 'ri-gas-station-line',
    whatItIs:
      'USPS incorporates fuel costs into its rate structure rather than publishing a separate weekly fuel surcharge. This is structurally different from UPS and FedEx, where fuel surcharges are applied as a separate, weekly-adjusted percentage on top of base transportation charges.',
    howCalculated:
      'Fuel costs are embedded in USPS base rates and adjusted periodically through the Postal Regulatory Commission (PRC) rate-setting process. There is no separate weekly fuel surcharge line item on USPS invoices.',
    whoAffected:
      'All USPS commercial customers. The embedded fuel structure provides more predictable per-package cost over short timeframes, since USPS rates don\'t move weekly with fuel price changes the way UPS and FedEx rates do.',
    howToManage:
      'The embedded fuel structure is an advantage from a cost predictability standpoint. Include it in total cost comparisons with UPS and FedEx — the absence of a separate weekly fuel surcharge line item is a real cost difference, not just a formatting distinction.',
  },
  {
    name: 'Non-Machinable Surcharge',
    icon: 'ri-settings-line',
    whatItIs:
      'Applied to First-Class Mail parcels and some Priority Mail items that cannot be processed through USPS automated sorting equipment. Triggered by specific physical characteristics including thickness, weight, aspect ratio, and packaging type.',
    howCalculated:
      'Per-piece flat fee applied in addition to standard postage. Triggered by physical item characteristics — not by shipper designation. Items that fall outside automated processing parameters are assessed the surcharge automatically.',
    whoAffected:
      'Shippers using First-Class Mail or Priority Mail for items with non-standard dimensions or packaging. Machinable packaging design — keeping dimensions within USPS processing parameters — is the primary mitigation.',
    howToManage:
      'Review current USPS machinable piece requirements and test packaging configurations before committing to high-volume formats. Packaging adjustments that qualify items as machinable can eliminate the surcharge entirely at no increase in base postage.',
  },
  {
    name: 'Delivery Confirmation / Tracking Fees',
    icon: 'ri-map-pin-line',
    whatItIs:
      'For certain First-Class Mail and Media Mail services, tracking and delivery confirmation carry separate fees. Priority Mail, Priority Mail Express, and Ground Advantage include tracking at no additional charge.',
    howCalculated:
      'Per-piece fee for services where tracking is not included by default. Varies by service class and whether tracking is added at point of postage purchase versus through a commercial account.',
    whoAffected:
      'Shippers using First-Class Mail or Media Mail where tracking is operationally required. For most commercial volume, choosing a service class that includes tracking by default eliminates this as a separate line item.',
    howToManage:
      'Choose service classes that include tracking for shipments where delivery confirmation is required. For bulk mail operations where tracking is not needed, the absence of this fee is a legitimate cost savings — model service class selection against actual operational tracking requirements.',
  },
  {
    name: 'Annual Rate Increases',
    icon: 'ri-line-chart-line',
    whatItIs:
      'USPS implements annual general rate increases approved by the Postal Regulatory Commission. Since 2020, USPS has also been permitted to implement above-CPI rate increases to address financial losses. Rate change schedules are published in advance.',
    howCalculated:
      'Applied as percentage increases to published USPS rates. Rate changes affect all service classes but are not uniform — some service levels see larger increases than others. Commercial and negotiated rates are affected separately from retail rates.',
    whoAffected:
      'All USPS commercial customers. High-volume shippers with Negotiated Service Agreements (NSAs) should review how annual increases interact with their negotiated pricing terms.',
    howToManage:
      'Monitor USPS rate change announcements through the Postal Regulatory Commission website. Factor anticipated rate increases into multi-year shipping cost projections. NSA holders should review adjustment provisions in their agreements before each rate change cycle.',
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
            Pricing Structures
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-10 border-b border-gray-200">
            <h2
              className="text-3xl lg:text-[40px] font-bold text-gray-900 leading-tight tracking-tight max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              How USPS Pricing Works —{' '}
              <span className="italic font-light text-gray-400">
                What&apos;s Different and Why It Matters
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              USPS pricing is structurally different from private carriers. No residential
              surcharge, no weekly fuel adjustment, different DIM weight thresholds — these
              differences create real cost advantages for specific shipping profiles.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {SURCHARGES.map((surcharge, i) => (
            <SurchargeCard key={surcharge.name} surcharge={surcharge} index={i} />
          ))}
        </div>

        <SectionCta
          headline="USPS often makes sense as part of a mixed carrier strategy — but the cost model requires explicit analysis."
          subtext="TruParcel models USPS alongside UPS and FedEx in every shipping strategy engagement, ensuring you capture the cost advantage where it exists."
          buttonLabel="See how we optimize your carrier mix"
          buttonHref="/services/contract-negotiation"
        />
      </div>
    </section>
  );
}
