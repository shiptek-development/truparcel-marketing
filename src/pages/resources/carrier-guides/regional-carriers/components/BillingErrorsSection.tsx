import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionCta from './SectionCta';

interface BillingError {
  title: string;
  icon: string;
  frequency: 'Common' | 'Very Common' | 'Occasional';
  description: string;
  howItHappens: string;
  howToSpotIt: string;
  deadlineToDispute: string;
}

const ERRORS: BillingError[] = [
  {
    title: 'Incorrect Zone Assignment',
    icon: 'ri-map-2-line',
    frequency: 'Common',
    description:
      'Regional carriers use zone-based pricing derived from the origin ZIP code. Incorrect zone assignments occur when the origin ZIP is misconfigured in the carrier\'s system, when zone tables are not updated to reflect carrier expansion, or when the wrong origin facility is used for zone calculation.',
    howItHappens:
      'Regional carrier zone tables differ from UPS and FedEx zone tables for the same ZIP pairs. Shippers who use third-party shipping software may have incorrect zone lookups if the software\'s regional carrier zone tables are stale or misconfigured.',
    howToSpotIt:
      'Request the carrier\'s current zone chart for your origin ZIP and verify zone assignments against invoiced charges for a sample of shipments. Systematic zone differences suggest a configuration error in your shipping platform rather than random billing errors.',
    deadlineToDispute: 'Varies by carrier; typically 30–60 days from invoice date.',
  },
  {
    title: 'DIM Weight Calculation Errors',
    icon: 'ri-ruler-2-line',
    frequency: 'Very Common',
    description:
      'Regional carriers may use a different DIM factor than UPS and FedEx. DIM calculation errors occur when the wrong DIM factor is applied — either because the shipment is inadvertently processed under a national carrier DIM factor, or because the carrier\'s own DIM weight system applies incorrect package dimensions.',
    howItHappens:
      'Shipping platforms configured for UPS/FedEx DIM factors may apply the wrong factor when processing regional carrier shipments. Additionally, regional carrier dimensioning equipment may record different dimensions than declared.',
    howToSpotIt:
      'Recalculate DIM weight using the regional carrier\'s specific DIM factor for flagged shipments. Compare to invoiced billed weight. Systematic differences indicate a platform configuration issue.',
    deadlineToDispute: 'Varies by carrier; typically 30 days from invoice date.',
  },
  {
    title: 'Residential Surcharge on Commercial Address',
    icon: 'ri-building-3-line',
    frequency: 'Common',
    description:
      'Regional carriers sometimes apply residential surcharges to commercial addresses, particularly for addresses in shared-use buildings, home-based businesses, or commercial districts with mixed residential zoning in their address database.',
    howItHappens:
      'Address classification in carrier systems lags address type changes. Addresses that were formerly residential, or that share a building with residential units, may remain classified as residential despite being commercial delivery destinations.',
    howToSpotIt:
      'Flag invoiced residential surcharges for commercial account addresses. Cross-reference against known-commercial delivery addresses. For persistent misclassification, provide carrier account management with commercial delivery confirmation to update the address database.',
    deadlineToDispute: '30 days from invoice date.',
  },
  {
    title: 'Duplicate Charges',
    icon: 'ri-file-copy-2-line',
    frequency: 'Occasional',
    description:
      'Duplicate billing occurs when the same package tracking number appears on multiple invoices. More common at regional carriers during system transitions, acquisition integration periods, or when shippers are transitioning from paper-based to EDI billing.',
    howItHappens:
      'System integration issues during carrier transitions or platform migration, double-scan events at processing facilities, or EDI submission errors.',
    howToSpotIt:
      'Match tracking numbers against invoices. Any tracking number appearing more than once on billing should be investigated. Regional carriers are sometimes in the process of consolidating billing systems following acquisitions or expansions.',
    deadlineToDispute: '30 days from invoice date.',
  },
  {
    title: 'Service Guarantee Failures — Unclaimed',
    icon: 'ri-time-line',
    frequency: 'Common',
    description:
      'Most regional carriers offer service guarantees on their express services. When deliveries miss the committed time, refunds are typically available but must be actively claimed — regional carriers do not proactively issue service failure credits any more than national carriers do.',
    howItHappens:
      'Regional carrier service guarantee failures go unclaimed because tracking is not systematically audited against delivery commitments. For shippers transitioning from national carriers, service guarantee monitoring may not have been established for the regional carrier.',
    howToSpotIt:
      'Audit delivery scans against committed delivery times for guaranteed service level shipments. Any delivery outside the commitment window is a potential refund opportunity.',
    deadlineToDispute: 'Varies by carrier; typically 10–30 days from scheduled delivery date.',
  },
  {
    title: 'Accessorial Misapplication',
    icon: 'ri-settings-line',
    frequency: 'Occasional',
    description:
      'Regional carrier accessorial charges — delivery notifications, signature services, declared value — are sometimes applied to shipments that did not request those services, or applied at incorrect rates.',
    howItHappens:
      'Configuration errors in the shipper\'s platform, or carrier-side accessorial defaults that don\'t match the service options specified at booking.',
    howToSpotIt:
      'Review accessorial charge line items against booking records. Any accessorial charge not present in the original booking data should be investigated.',
    deadlineToDispute: '30 days from invoice date.',
  },
];

const FREQ_COLOR: Record<BillingError['frequency'], string> = {
  'Very Common': 'text-red-600 bg-red-50 border-red-100',
  Common: 'text-amber-600 bg-amber-50 border-amber-100',
  Occasional: 'text-blue-600 bg-blue-50 border-blue-100',
};

function ErrorCard({ error, index }: { error: BillingError; index: number }) {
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
      <div className="flex items-start gap-3 px-6 pt-6 pb-4 border-b border-gray-50">
        <div className="w-9 h-9 flex items-center justify-center rounded-md bg-[#F8F9FA] border border-gray-100 shrink-0 mt-0.5">
          <i className={`${error.icon} text-[#0F9ED9] text-base`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <h3
              className="text-sm font-semibold text-gray-900 leading-tight"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {error.title}
            </h3>
            <span
              className={`inline-flex shrink-0 items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border ${FREQ_COLOR[error.frequency]}`}
            >
              {error.frequency}
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col divide-y divide-gray-50 flex-1 px-6">
        {[
          { label: 'What it is', value: error.description },
          { label: 'How it happens', value: error.howItHappens },
          { label: 'How to spot it', value: error.howToSpotIt },
          { label: 'Dispute deadline', value: error.deadlineToDispute },
        ].map(({ label, value }) => (
          <div key={label} className="py-4">
            <p className="text-[10px] font-semibold tracking-widest uppercase text-gray-300 mb-1.5">
              {label}
            </p>
            <p className="text-sm text-gray-500 leading-relaxed">{value}</p>
          </div>
        ))}
      </div>
      <div className="pb-5" />
    </motion.article>
  );
}

export default function BillingErrorsSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section id="billing-errors" className="bg-white py-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 28 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
            Billing Issues
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-10 border-b border-gray-200">
            <h2
              className="text-3xl lg:text-[40px] font-bold text-gray-900 leading-tight tracking-tight max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Common Regional Carrier Billing Errors —{' '}
              <span className="italic font-light text-gray-400">
                What to Look For and When to Dispute
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              Regional carrier billing errors tend to involve zone misassignment, DIM factor
              discrepancies, and unclaimed service guarantee failures. Dispute windows vary
              by carrier — some are shorter than national carrier windows.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {ERRORS.map((error, i) => (
            <ErrorCard key={error.title} error={error} index={i} />
          ))}
        </div>

        <SectionCta
          headline="Regional carrier billing errors are as common as national carrier errors — but fewer companies have systematic auditing in place for them."
          subtext="TruParcel audits regional carrier invoices as part of comprehensive billing review, applying the same systematic approach across all carriers in your network."
          buttonLabel="See how our audit process works"
          buttonHref="/services/invoice-auditing"
        />
      </div>
    </section>
  );
}
