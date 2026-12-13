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
    title: 'Incorrect Weight on Prepaid Labels',
    icon: 'ri-scales-2-line',
    frequency: 'Very Common',
    description:
      'Prepaid or Click-N-Ship labels generated with an inaccurate declared weight result in postage adjustments applied after the shipment clears USPS processing. The billed amount may exceed what was paid at label creation.',
    howItHappens:
      'Shippers estimate package weight when creating labels rather than using a scale. USPS weighs packages at processing facilities and issues postage adjustments for any underpayment.',
    howToSpotIt:
      'Review postage adjustment line items on your USPS account. Systematic adjustments on a particular product or SKU signal a weight calibration issue at the packing station.',
    deadlineToDispute: '30 days from the adjustment date for most commercial accounts.',
  },
  {
    title: 'Incorrect Zone Rating',
    icon: 'ri-map-2-line',
    frequency: 'Occasional',
    description:
      'USPS zone-based pricing depends on the originating ZIP code and destination ZIP code. Rate discrepancies can occur if the wrong origin ZIP is associated with a permit or meter account, or if zone chart lookups are applied incorrectly by postage software.',
    howItHappens:
      'Postage software configured with an incorrect origin ZIP, or carrier-billed zone that doesn\'t match the actual entry point ZIP for origin-entry agreements, generates systematic overcharges on zone-rated services.',
    howToSpotIt:
      'Audit zone designations on Priority Mail and Ground Advantage shipments against the USPS Zone Chart for your actual shipping origin. Systematic zone overcharges often indicate a misconfigured origin ZIP in your postage platform.',
    deadlineToDispute: '30 days from billing date.',
  },
  {
    title: 'DIM Weight Misapplication',
    icon: 'ri-ruler-2-line',
    frequency: 'Common',
    description:
      'USPS dimensional weight applies only to packages exceeding one cubic foot (1,728 cubic inches). Packages at or below one cubic foot should be billed at actual weight only. Errors occur when DIM weight is applied to packages that fall within the actual-weight-only threshold.',
    howItHappens:
      'Postage software errors or incorrect rate table configurations apply DIM weight calculations to packages that fall under the USPS cubic foot threshold, resulting in higher billed weight than warranted.',
    howToSpotIt:
      'Flag any shipment billed at DIM weight where L × W × H ≤ 1,728 cubic inches. These should be billed at actual weight. The error is most likely to occur when DIM weight logic from UPS or FedEx rate tables is incorrectly reused for USPS shipments.',
    deadlineToDispute: '30 days from billing date.',
  },
  {
    title: 'Duplicate Postage Charges',
    icon: 'ri-file-copy-2-line',
    frequency: 'Occasional',
    description:
      'Duplicate postage billings occur when a package is scanned multiple times in the USPS network — particularly at origin entry and processing facilities — or when a postage platform submits the same label data twice due to a software error.',
    howItHappens:
      'Multiple scans on a single barcode within a short time window can trigger duplicate billing. Platform-side submission errors during postage purchase can also result in double-charging for label generation.',
    howToSpotIt:
      'Match tracking numbers against postage invoices. Any tracking number appearing more than once on the same billing cycle should be flagged for review.',
    deadlineToDispute: '30 days from billing date.',
  },
  {
    title: 'Non-Delivery Credits Not Applied',
    icon: 'ri-truck-line',
    frequency: 'Common',
    description:
      'When USPS is unable to deliver a package and returns it to the sender, a credit may be applicable depending on the service class. Shippers frequently do not claim these credits, leaving refundable postage on the table.',
    howItHappens:
      'USPS return-to-sender events qualify for postage credits on some service classes. Without a systematic refund claim process, these credits are not automatically applied — they must be actively claimed.',
    howToSpotIt:
      'Review tracking events for "Return to Sender" or "Undeliverable as Addressed" outcomes. Cross-reference against your billing for postage credits. The credit is most commonly available on Priority Mail Express.',
    deadlineToDispute: '30 days from the delivery attempt date.',
  },
  {
    title: 'Priority Mail Express Late Delivery — Unclaimed Refunds',
    icon: 'ri-time-line',
    frequency: 'Very Common',
    description:
      'Priority Mail Express carries a money-back guarantee for delivery by the guaranteed time. When USPS misses the committed delivery time, the postage is refundable — but USPS does not proactively issue these refunds. They must be claimed by the shipper.',
    howItHappens:
      'USPS misses the Priority Mail Express guaranteed delivery commitment. Without a tracking audit, the event goes unnoticed and no claim is filed.',
    howToSpotIt:
      'Audit Priority Mail Express shipments against the committed delivery time for each destination. Any missed commitment is claimable. Many shippers never check, leaving these refunds entirely uncaptured.',
    deadlineToDispute: '30 days from the scheduled delivery date.',
  },
  {
    title: 'Address Correction Fees — Invalid Application',
    icon: 'ri-home-3-line',
    frequency: 'Occasional',
    description:
      'USPS applies address correction fees when address forwarding or delivery to a corrected address occurs. These are occasionally applied on packages that were delivered to the originally specified address without any actual correction.',
    howItHappens:
      'USPS address-matching systems sometimes interpret minor address formatting differences (apartment abbreviation variants, directional abbreviations) as requiring a correction, triggering the fee even when the physical delivery did not require any corrective action.',
    howToSpotIt:
      'Cross-reference address correction fees against the original shipping address and the final delivery address. If the delivery address matches the shipping address, the correction fee is invalid.',
    deadlineToDispute: '30 days from billing date.',
  },
  {
    title: 'Service Downgrade — Billed at Original Rate',
    icon: 'ri-arrow-down-circle-line',
    frequency: 'Occasional',
    description:
      'When USPS cannot fulfill a Priority Mail Express commitment, the shipment may be delivered via Priority Mail instead. Ideally, the shipper should be billed at the Priority Mail rate or receive a full refund. Errors occur when the original Priority Mail Express postage is retained without an offsetting credit.',
    howItHappens:
      'USPS delivers a Priority Mail Express shipment outside the guaranteed window via standard Priority Mail delivery, but the original Priority Mail Express postage is not credited.',
    howToSpotIt:
      'Identify Priority Mail Express shipments that were delivered late. Any shipment delivered after the committed time is eligible for a full postage refund — which effectively constitutes a service downgrade credit.',
    deadlineToDispute: '30 days from scheduled delivery date.',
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
              Common USPS Billing Errors —{' '}
              <span className="italic font-light text-gray-400">
                What to Look For and When to Dispute
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              USPS billing errors tend to involve weight adjustments, misapplied DIM weight,
              and unclaimed service guarantee refunds. Most disputes must be filed within 30
              days — systematic auditing is the only reliable way to catch them.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {ERRORS.map((error, i) => (
            <ErrorCard key={error.title} error={error} index={i} />
          ))}
        </div>

        <SectionCta
          headline="Most USPS billing disputes go unfiled because no one is systematically reviewing the invoices."
          subtext="TruParcel audits USPS accounts alongside UPS and FedEx, capturing refundable charges and weight adjustment disputes before the 30-day window closes."
          buttonLabel="See how our audit process works"
          buttonHref="/services/invoice-auditing"
        />
      </div>
    </section>
  );
}
