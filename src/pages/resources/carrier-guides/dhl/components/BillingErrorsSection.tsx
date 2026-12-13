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
    title: 'Incorrect DIM Weight Calculation',
    icon: 'ri-ruler-2-line',
    frequency: 'Very Common',
    description:
      'DHL Express uses a DIM factor of 5,000 (cm) or 139 (in) for international shipments. Errors occur when incorrect dimensions are recorded at point of shipment creation, or when DHL\'s automated dimensioning equipment measures the package differently than the declared dimensions.',
    howItHappens:
      'Package dimensions recorded inaccurately at shipping, or DHL dimensioning equipment measures differently than declared. Discrepancies between declared and machine-measured dimensions result in billed weight adjustments that may exceed actual DIM weight.',
    howToSpotIt:
      'Compare invoiced DIM weight against your own package dimensions using the published DIM factor. Any significant discrepancy between declared and billed DIM weight should be flagged for review.',
    deadlineToDispute: '30 days from invoice date.',
  },
  {
    title: 'Remote Area Surcharge on Non-Remote Addresses',
    icon: 'ri-map-pin-2-line',
    frequency: 'Common',
    description:
      'DHL Remote Area surcharges are applied based on postal code classifications. Classification errors occur when postal codes are incorrectly mapped to the remote area list, or when the shipper\'s destination falls within a ZIP code boundary but outside the actual remote geography.',
    howItHappens:
      'ZIP code-level classification sometimes results in addresses that are geographically accessible being classified as remote due to ZIP code boundaries extending into remote territory. DHL\'s remote area list is updated periodically, and transitional classifications can create billing inconsistencies.',
    howToSpotIt:
      'Cross-reference remote area surcharges against DHL\'s published remote area list. Flag addresses that appear to be standard commercial or residential locations but are billed with a remote area surcharge.',
    deadlineToDispute: '30 days from invoice date.',
  },
  {
    title: 'Duplicate Shipment Charges',
    icon: 'ri-file-copy-2-line',
    frequency: 'Occasional',
    description:
      'Duplicate billing occurs when the same shipment is invoiced more than once. Can result from system integration errors between the shipper\'s platform and DHL systems, or from re-entry of shipment data after an initial booking attempt that appeared to fail.',
    howItHappens:
      'Booking system errors — particularly during high-volume periods or system connectivity issues — can result in duplicate shipment records. If the initial booking attempt fails silently and a second attempt succeeds, both records may generate invoices.',
    howToSpotIt:
      'Match shipment tracking numbers against invoices. Any tracking number appearing more than once on billing should be investigated for duplicate charges.',
    deadlineToDispute: '30 days from invoice date.',
  },
  {
    title: 'Incorrect Service Level Billing',
    icon: 'ri-arrow-up-circle-line',
    frequency: 'Occasional',
    description:
      'Shipments occasionally billed at a premium service level (e.g., DHL Express Worldwide) when they were booked at a lower tier (e.g., DHL Express Economy). This can occur due to system routing changes or classification errors at origin.',
    howItHappens:
      'Automated service level upgrades triggered by network conditions, or classification errors at origin that route a shipment to a premium service tier without authorization from the shipper.',
    howToSpotIt:
      'Match service level on invoices against the service level booked at time of shipment creation. Service level upgrades not requested by the shipper should be disputed.',
    deadlineToDispute: '30 days from invoice date.',
  },
  {
    title: 'Duties and Taxes Billed to Shipper Erroneously',
    icon: 'ri-government-line',
    frequency: 'Common',
    description:
      'DHL collects import duties and taxes from the appropriate party (shipper or recipient) based on the payment terms declared at shipment. When DDP (Delivered Duty Paid) is not selected but duties are billed to the shipper account, or when duty and tax amounts are miscalculated, billing errors result.',
    howItHappens:
      'Incorrect payment terms on shipment records, or customs valuation errors that result in duties calculated on an incorrect declared value. For high-volume international shippers, duty calculation errors compound across large shipment sets.',
    howToSpotIt:
      'Review duty and tax charges against payment terms on the waybill. Validate duty amounts against the applicable duty rate for the HS code and declared value. Systematic overcharges on duty amounts for a specific product category suggest a tariff classification issue.',
    deadlineToDispute: '30 days from invoice date for billing errors; customs disputes may have longer or shorter windows depending on country of import.',
  },
  {
    title: 'Late Payment Fees — Applied in Error',
    icon: 'ri-money-dollar-circle-line',
    frequency: 'Occasional',
    description:
      'DHL applies late payment fees when invoices are not settled within the payment terms. Errors occur when payments are applied to incorrect invoices, when payment terms are misconfigured on the account, or when system processing delays result in payments being recorded as late despite timely submission.',
    howItHappens:
      'Payment processing delays, payment allocation errors, or account configuration issues can trigger late payment fees on invoices that were paid on time. ACH or wire payment confirmation delays are a common source.',
    howToSpotIt:
      'Cross-reference late payment fees against payment records and bank confirmation dates. Any late payment fee where payment was submitted within terms should be disputed with payment confirmation documentation.',
    deadlineToDispute: '30 days from billing; contact DHL account management directly for late fee disputes with payment documentation.',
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
              Common DHL Billing Errors —{' '}
              <span className="italic font-light text-gray-400">
                What to Look For and When to Dispute
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              DHL billing errors tend to involve DIM weight discrepancies, remote area
              misclassification, and duties applied to the wrong party. International
              invoices add customs-related complexity that domestic shipping doesn&apos;t have.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {ERRORS.map((error, i) => (
            <ErrorCard key={error.title} error={error} index={i} />
          ))}
        </div>

        <SectionCta
          headline="International billing complexity — DIM discrepancies, remote area misclassification, duty errors — adds up fast at scale."
          subtext="TruParcel audits DHL invoices as part of comprehensive carrier billing review, catching errors before the 30-day dispute window closes."
          buttonLabel="See how our audit process works"
          buttonHref="/services/invoice-auditing"
        />
      </div>
    </section>
  );
}
