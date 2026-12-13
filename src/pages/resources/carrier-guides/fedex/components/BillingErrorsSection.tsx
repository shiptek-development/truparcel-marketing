import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionCta from './SectionCta';

interface BillingError {
  name: string;
  icon: string;
  whatItIs: string;
  whyItHappens: string;
  howToIdentify: string;
  howToClaim: string;
}

const BILLING_ERRORS: BillingError[] = [
  {
    name: 'Late Delivery Charged Despite Service Failure',
    icon: 'ri-time-line',
    whatItIs:
      'FedEx charges full service rates even when a shipment is delivered after the committed delivery time. The FedEx money-back guarantee covers select services when this occurs — but FedEx does not automatically issue a credit.',
    whyItHappens:
      'FedEx\'s billing system does not proactively flag late deliveries for credit. The guarantee applies only when a claim is filed within the applicable deadline. The guarantee may also be temporarily suspended — check current status at fedex.com/en-us/service-guide/money-back-guarantee.html.',
    howToIdentify:
      'Compare committed delivery times against actual delivery scans on your tracking records. Any shipment where actual delivery occurred after the committed time on a covered service is potentially claimable.',
    howToClaim:
      'File a service guarantee claim online at fedex.com/en-us/customer-support/claims.html within the applicable deadline — typically 15 calendar days of the invoice date. Tracking number and shipment details required.',
  },
  {
    name: 'Incorrect Dimensional Weight Calculation',
    icon: 'ri-ruler-2-line',
    whatItIs:
      'Dimensional weight is billed when it exceeds actual weight. Calculated as L × W × H ÷ dimensional factor. As of August 2025, FedEx rounds every fractional inch up to the next higher whole inch — rounding errors can inflate dimensional weight and result in a higher billed weight.',
    whyItHappens:
      'Measurement rounding at the carrier level can inflate package dimensions beyond their physical dimensions. For large volumes, even small per-package errors compound into significant overbilling.',
    howToIdentify:
      'Cross-check FedEx\'s billed dimensions against your own package measurement records for high-cost shipments. Billed dimensional weight greater than what your package dimensions produce is a disputable error.',
    howToClaim:
      'Dispute the specific charge via fedex.com with your package measurement documentation. For high-value shipments, manual cross-checking at point of shipping is the most reliable prevention.',
  },
  {
    name: 'Duplicate Charges',
    icon: 'ri-file-copy-2-line',
    whatItIs:
      'The same shipment appears as a billable charge on more than one invoice. More common than expected on high-volume accounts, particularly during system transitions or invoice consolidation periods.',
    whyItHappens:
      'Billing system errors, account restructuring, or carrier-side processing issues can cause a single tracking number to generate charges on multiple invoice cycles.',
    howToIdentify:
      'Match tracking numbers across all invoice line items in a billing period. Any tracking number appearing more than once as a billable charge — not a credit — warrants investigation.',
    howToClaim:
      'Dispute via invoice dispute process with both invoice numbers and the matching tracking number. Include documentation showing the shipment was tendered only once.',
  },
  {
    name: 'Address Correction Fee Applied Without Correction',
    icon: 'ri-edit-box-line',
    whatItIs:
      'An address correction fee is billed for a shipment where the address on file was complete and accurate and no correction was made by FedEx in transit.',
    whyItHappens:
      'Address correction fees are applied automatically by FedEx\'s systems. Minor formatting differences between the shipper\'s address and FedEx\'s address database can trigger a fee even when the delivery address is operationally correct.',
    howToIdentify:
      'Check the original shipment address in your records against the address correction fee detail on the invoice. If no material correction was made to the address, the fee is disputable.',
    howToClaim:
      'File a billing dispute with the original shipment address and tracking number. Address correction fees are among the most commonly recoverable billing errors at volume — and among the least frequently claimed.',
  },
  {
    name: 'Additional Handling Surcharge Misapplication',
    icon: 'ri-box-3-line',
    whatItIs:
      'The additional handling surcharge is applied to a package that does not meet the dimensional, weight, or cubic volume thresholds that trigger it.',
    whyItHappens:
      'Thresholds changed in January 2026. Packages measured at or near the threshold boundary are sometimes charged incorrectly. Billing systems may also apply criteria from prior threshold versions.',
    howToIdentify:
      'Cross-check package dimensions and weight against the current January 2026 thresholds. Any package billed with this surcharge that falls below the triggering criteria is a disputable charge.',
    howToClaim:
      'File a billing dispute with package dimension and weight documentation. Reference the current applicable thresholds in your dispute documentation.',
  },
  {
    name: 'Charges on Voided Shipments',
    icon: 'ri-delete-back-2-line',
    whatItIs:
      'A charge appears on an invoice for a shipment label that was created but voided before the package was tendered to FedEx.',
    whyItHappens:
      'FedEx\'s billing system may charge for a label that was created even if the label was subsequently voided in the shipper\'s system, particularly if the void was not processed before a billing cutoff.',
    howToIdentify:
      'Cross-reference your voided label records against invoice charges. Any tracking number in your voided label records that also appears as a billable charge is claimable.',
    howToClaim:
      'File a billing dispute with documentation showing the label was voided and the package was never tendered. Void confirmation records from your shipping system are the primary supporting documentation.',
  },
  {
    name: 'Incorrect Zone Assignment',
    icon: 'ri-map-2-line',
    whatItIs:
      'A shipment is billed at a higher zone number than the origin-destination pair warrants, resulting in a higher transportation charge.',
    whyItHappens:
      'Zone assignments are based on origin ZIP code to destination ZIP code tables. Errors in zone table application — or origin ZIP miscoding — can result in a shipment being billed at a longer-distance zone.',
    howToIdentify:
      'Use FedEx\'s zone locator tool to verify the correct zone for high-cost shipments. Compare the billed zone against the calculated zone for your origin/destination pair.',
    howToClaim:
      'Dispute the specific charge with the correct zone documentation from FedEx\'s published zone charts. Include the tracking number, origin, and destination ZIP codes in the dispute.',
  },
  {
    name: 'Delivery Area Surcharge on Non-DAS ZIP Codes',
    icon: 'ri-map-pin-line',
    whatItIs:
      'A delivery area surcharge is applied to a shipment destined for a ZIP code that is not on FedEx\'s current DAS list.',
    whyItHappens:
      'FedEx updates its DAS ZIP code lists periodically. ZIP codes removed from the DAS list in an update may continue to generate DAS charges in the billing system until the list is fully propagated.',
    howToIdentify:
      'Download the current DAS ZIP code list from fedex.com and cross-reference against any DAS charges on recent invoices. Charges applied to ZIP codes not on the current list are disputable.',
    howToClaim:
      'File a billing dispute referencing the effective date of the ZIP code list update and confirming the destination ZIP code is not on the current list. Include the tracking number and invoice detail.',
  },
  {
    name: 'Fuel Surcharge Miscalculation',
    icon: 'ri-gas-station-line',
    whatItIs:
      'The fuel surcharge is applied at an incorrect percentage — either a rate higher than the FedEx-published weekly rate, or calculated against a base rate that does not reflect the shipper\'s negotiated transportation rate.',
    whyItHappens:
      'Fuel surcharges are percentage-based. If the base rate used for calculation is incorrect — or if the published rate table is misapplied — the fuel surcharge amount will be wrong for every affected shipment in that billing period.',
    howToIdentify:
      'Compare the fuel surcharge percentage on your invoice against FedEx\'s published weekly rate for the shipment date. Verify the base rate used for calculation reflects your negotiated rate.',
    howToClaim:
      'File a billing dispute with documentation showing the correct applicable weekly rate and the correct negotiated base rate. Miscalculation disputes covering a full billing period can represent significant recovery at volume.',
  },
  {
    name: 'Lost or Damaged Shipment Not Credited',
    icon: 'ri-error-warning-line',
    whatItIs:
      'FedEx is liable for lost or damaged shipments up to the declared value limits. Despite this, many eligible claims go unfiled — leaving recoverable money on the table — due to the documentation burden of the claims process.',
    whyItHappens:
      'FedEx does not automatically identify and credit lost or damaged shipments. Claims must be proactively filed with supporting documentation within applicable deadlines. At high volumes, the manual effort required makes systematic filing impractical without automation.',
    howToIdentify:
      'Identify shipments with no delivery scan, an exception scan, or recipient-reported damage. Cross-reference against invoices to confirm charges were applied for shipments that were lost or damaged in transit.',
    howToClaim:
      'File a claim at fedex.com/en-us/customer-support/claims.html. Required documentation: tracking number, declared value, proof of value (purchase invoice or product cost documentation), and for damage claims — photographs and packaging documentation. File within the applicable deadline for the claim type.',
  },
];

const FIELD_LABELS: { key: keyof Omit<BillingError, 'name' | 'icon'>; label: string }[] = [
  { key: 'whatItIs', label: 'What it is' },
  { key: 'whyItHappens', label: 'Why it happens' },
  { key: 'howToIdentify', label: 'How to identify it' },
  { key: 'howToClaim', label: 'How to claim it' },
];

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
      {/* Card header */}
      <div className="flex items-center gap-3 px-6 pt-6 pb-5 border-b border-gray-50">
        <div className="w-9 h-9 flex items-center justify-center rounded-md bg-[#F8F9FA] border border-gray-100 shrink-0">
          <i className={`${error.icon} text-[#0F9ED9] text-base`} />
        </div>
        <h3
          className="text-sm font-semibold text-gray-900 leading-tight"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {error.name}
        </h3>
      </div>

      {/* Card body */}
      <div className="flex flex-col divide-y divide-gray-50 flex-1 px-6">
        {FIELD_LABELS.map(({ key, label }) => (
          <div key={key} className="py-4">
            <p className="text-[10px] font-semibold tracking-widest uppercase text-gray-300 mb-1.5">
              {label}
            </p>
            <p className="text-sm text-gray-500 leading-relaxed">
              {error[key]}
            </p>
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
        {/* Section header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 28 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
            Common Billing Errors
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-10 border-b border-gray-200">
            <h2
              className="text-3xl lg:text-[40px] font-bold text-gray-900 leading-tight tracking-tight max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Common FedEx Billing Errors —{' '}
              <span className="italic font-light text-gray-400">
                What to Watch For
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              At high shipping volumes, even a small billing error rate across thousands of
              FedEx invoices generates significant recoverable revenue. These are the errors
              that appear most frequently — and the ones most companies never catch.
            </p>
          </div>
        </motion.div>

        {/* Error cards — 2-column grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {BILLING_ERRORS.map((error, i) => (
            <ErrorCard key={error.name} error={error} index={i} />
          ))}
        </div>

        {/* Section CTA */}
        <SectionCta
          headline="Most FedEx billing errors go unclaimed because finding them manually is not realistic at scale."
          subtext="TruParcel's automated audit system reviews 100% of your FedEx invoices and files refund claims on every error found."
          buttonLabel="See how we recover what FedEx owes you"
          buttonHref="/services/invoice-auditing"
        />
      </div>
    </section>
  );
}
