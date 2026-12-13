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
      'UPS charges full service rates even when a shipment is delivered after the committed delivery time. The UPS Service Guarantee covers select services when this occurs — but UPS does not automatically issue a credit. Claims must be proactively filed.',
    whyItHappens:
      'UPS\'s billing system does not proactively flag late deliveries for credit. The guarantee applies only when a claim is filed within the applicable deadline — typically 15 calendar days from the scheduled delivery date. The guarantee may also be temporarily suspended during weather events or service disruptions.',
    howToIdentify:
      'Compare committed delivery times against actual delivery scans in your tracking records. Any shipment on a covered service where actual delivery occurred after the committed time is potentially claimable.',
    howToClaim:
      'File a service guarantee claim through the UPS Billing Center or ups.com within the applicable filing window. Tracking number and shipment details required. Most eligible claims expire unfiled simply because no one is monitoring delivery performance systematically.',
  },
  {
    name: 'Incorrect Dimensional Weight Calculation',
    icon: 'ri-ruler-2-line',
    whatItIs:
      'Dimensional weight is billed when it exceeds actual weight. Calculated as L × W × H ÷ 139 (the UPS dimensional factor for domestic services). Rounding errors at the carrier level — UPS rounds each dimension to the nearest whole inch — can inflate billed dimensional weight.',
    whyItHappens:
      'Measurement rounding can inflate package dimensions beyond their actual physical size. For large volumes of similar packages, even small per-package errors compound into significant overbilling over a billing period.',
    howToIdentify:
      'Cross-check UPS\'s billed dimensions against your own package measurement records for high-cost shipments. Any billed dimensional weight that exceeds what your recorded dimensions produce is a disputable error.',
    howToClaim:
      'Dispute the specific charge via the UPS Billing Center with your package measurement documentation. For high-value shipments, manual cross-checking at point of shipping is the most reliable prevention.',
  },
  {
    name: 'Duplicate Charges',
    icon: 'ri-file-copy-2-line',
    whatItIs:
      'The same shipment appears as a billable charge on more than one invoice. More common at high volumes, particularly during account transitions, billing system updates, or invoice consolidation periods.',
    whyItHappens:
      'Billing system errors, account restructuring, or carrier-side processing issues can cause a single tracking number to generate charges across multiple invoice cycles. Automated matching against tracking records is the only reliable way to catch this at scale.',
    howToIdentify:
      'Match tracking numbers across all invoice line items in a billing period. Any tracking number appearing more than once as a billable charge — not as a credit — warrants investigation.',
    howToClaim:
      'Dispute via UPS Billing Center with both invoice numbers and the matching tracking number. Include documentation showing the shipment was tendered only once.',
  },
  {
    name: 'Address Correction Fee Applied Without Correction',
    icon: 'ri-edit-box-line',
    whatItIs:
      'An address correction fee is billed for a shipment where the address on file was complete and accurate — and no material correction was made by UPS in transit.',
    whyItHappens:
      'Address correction fees are applied automatically by UPS\'s systems. Minor formatting differences between the shipper\'s address data and UPS\'s internal address database can trigger a fee even when the delivery address is operationally correct.',
    howToIdentify:
      'Check the original shipment address in your records against the address correction fee detail on the invoice. If no material correction was made to the delivery address, the fee is disputable.',
    howToClaim:
      'File a billing dispute through the UPS Billing Center with the original shipment address and tracking number. Address correction fees are among the most commonly recoverable billing errors at volume.',
  },
  {
    name: 'Large Package Surcharge Misapplication',
    icon: 'ri-truck-line',
    whatItIs:
      'The large package surcharge is applied to a package that does not meet the dimensional thresholds that trigger it — length plus girth does not exceed 130 inches, and length does not exceed 96 inches.',
    whyItHappens:
      'Packages measured near the triggering threshold are sometimes charged incorrectly. Billing systems may also carry forward incorrect dimensions from a prior measurement event on the same package type.',
    howToIdentify:
      'Cross-check package dimensions against the current large package thresholds. Any package billed with this surcharge that does not meet the dimensional criteria is a disputable charge.',
    howToClaim:
      'File a billing dispute with package dimension documentation. Calculate length plus girth explicitly in your documentation and reference the applicable threshold.',
  },
  {
    name: 'Charges on Voided Shipments',
    icon: 'ri-delete-back-2-line',
    whatItIs:
      'A charge appears on an invoice for a shipment label that was created but voided before the package was tendered to UPS.',
    whyItHappens:
      'UPS\'s billing system may charge for a label that was created even if subsequently voided in the shipper\'s system, particularly when the void was processed after the billing cutoff window.',
    howToIdentify:
      'Cross-reference voided label records against invoice charges. Any tracking number in your voided label records that also appears as a billable charge is claimable.',
    howToClaim:
      'File a billing dispute with documentation showing the label was voided and the package was never tendered. Void confirmation records from your shipping system are the primary supporting documentation.',
  },
  {
    name: 'Incorrect Zone Assignment',
    icon: 'ri-map-2-line',
    whatItIs:
      'A shipment is billed at a higher zone number than the origin-destination pair warrants, resulting in a higher transportation charge.',
    whyItHappens:
      'Zone assignments are based on origin-to-destination ZIP code tables. Errors in zone table application — or incorrect origin ZIP coding — can result in a shipment being billed at a longer-distance zone.',
    howToIdentify:
      'Use the UPS zone chart to verify the correct zone for high-cost shipments. Compare the billed zone against the calculated zone for your origin/destination pair.',
    howToClaim:
      'Dispute via UPS Billing Center with correct zone documentation from UPS\'s published zone charts. Include tracking number, origin, and destination ZIP codes.',
  },
  {
    name: 'Delivery Area Surcharge on Non-DAS ZIP Codes',
    icon: 'ri-map-pin-line',
    whatItIs:
      'A delivery area surcharge is applied to a shipment destined for a ZIP code that is not on UPS\'s current DAS list.',
    whyItHappens:
      'UPS updates its DAS ZIP code lists periodically. ZIP codes removed from the DAS list in an update may continue to generate DAS charges in the billing system until the list change is fully propagated.',
    howToIdentify:
      'Download the current DAS ZIP code list from ups.com and cross-reference against DAS charges on recent invoices. Charges applied to ZIP codes not on the current list are disputable.',
    howToClaim:
      'File a billing dispute referencing the effective date of the ZIP code list update and confirming the destination ZIP code is not on the current list. Include the tracking number and invoice detail.',
  },
  {
    name: 'Fuel Surcharge Miscalculation',
    icon: 'ri-gas-station-line',
    whatItIs:
      'The fuel surcharge is applied at an incorrect percentage — either higher than the published weekly rate, or calculated against a base rate that does not reflect the shipper\'s negotiated transportation rate.',
    whyItHappens:
      'Fuel surcharges are percentage-based. If the base rate used for calculation is incorrect — or if the published rate table is misapplied — the fuel surcharge will be wrong for every affected shipment in that billing period.',
    howToIdentify:
      'Compare the fuel surcharge percentage on your invoice against UPS\'s published weekly rate for the shipment date. Verify the base rate used for calculation reflects your negotiated rate.',
    howToClaim:
      'File a billing dispute with documentation showing the correct applicable weekly rate and the correct negotiated base rate. Miscalculation disputes covering a full billing period can represent significant recovery at volume.',
  },
  {
    name: 'Lost or Damaged Shipment Not Credited',
    icon: 'ri-error-warning-line',
    whatItIs:
      'UPS is liable for lost or damaged shipments up to declared value limits. Many eligible claims go unfiled — leaving recoverable money on the table — because the documentation burden makes systematic filing impractical without automation.',
    whyItHappens:
      'UPS does not automatically identify and credit lost or damaged shipments. Claims must be proactively filed with supporting documentation within applicable deadlines. At high volumes, the manual effort required makes systematic filing impossible without tooling.',
    howToIdentify:
      'Identify shipments with no delivery scan, an exception scan, or recipient-reported damage. Cross-reference against invoices to confirm charges were applied for shipments that were lost or damaged in transit.',
    howToClaim:
      'File a claim through ups.com. Required documentation: tracking number, declared value, proof of value, and for damage — photographs and packaging documentation. File within the applicable deadline for the claim type.',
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
              Common UPS Billing Errors —{' '}
              <span className="italic font-light text-gray-400">
                What to Watch For
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              At high shipping volumes, even a small billing error rate across thousands of
              UPS invoices generates significant recoverable revenue. These are the errors
              that appear most frequently — and the ones most companies never catch.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {BILLING_ERRORS.map((error, i) => (
            <ErrorCard key={error.name} error={error} index={i} />
          ))}
        </div>

        <SectionCta
          headline="Most UPS billing errors go unclaimed because finding them manually is not realistic at scale."
          subtext="TruParcel's automated audit system reviews 100% of your UPS invoices and files refund claims on every error found."
          buttonLabel="See how we recover what UPS owes you"
          buttonHref="/services/invoice-auditing"
        />
      </div>
    </section>
  );
}
