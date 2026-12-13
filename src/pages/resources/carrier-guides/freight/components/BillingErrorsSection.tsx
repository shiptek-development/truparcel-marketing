import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionCta from './SectionCta';

const ERRORS = [
  {
    icon: 'ri-scales-3-line',
    title: 'Freight Class Misclassification',
    frequency: 'Very Common',
    frequencyColor: 'bg-red-50 text-red-600 border-red-100',
    content:
      'Freight class is determined by NMFC (National Motor Freight Classification) codes — density, stowability, handling difficulty, and liability. Carriers reclassify shipments when declared class doesn\'t match inspection findings, resulting in a higher invoice. Two error types: shipper-initiated (incorrect class declared at tender) and carrier-initiated (reclassification applied incorrectly or without basis). Carrier reclassifications should always be reviewed for accuracy — the reclass is sometimes applied to the wrong shipment or uses outdated commodity codes.',
  },
  {
    icon: 'ri-ruler-line',
    title: 'Incorrect Dimensions or Weight',
    frequency: 'Very Common',
    frequencyColor: 'bg-red-50 text-red-600 border-red-100',
    content:
      'LTL carriers inspect and reweigh freight at the terminal. When carrier-measured weight or dimensions differ from declared values, freight charges are adjusted upward — and a reweigh or reclassification fee is assessed on top. A single overcharge dispute requires the shipper to provide original bill of lading, packing slips, and a counter-measurement — a documentation burden that most shippers don\'t maintain. High-frequency reweigh disputes are a signal of a measurement process problem at the origin.',
  },
  {
    icon: 'ri-error-warning-line',
    title: 'Duplicate Charges',
    frequency: 'Common',
    frequencyColor: 'bg-[#EAF6FC] text-[#0B85B8] border-[#D6EEF9]',
    content:
      'Duplicate freight charges occur when the same PRO number (shipment identifier) is billed twice — due to carrier billing system errors, re-billing after a service failure, or automated billing triggered by both a pickup scan and a delivery scan. Duplicate charges in freight are harder to catch than parcel because invoices arrive days or weeks after delivery and shipments don\'t have the same scan-event pattern as parcel. PRO-based reconciliation against your TMS is the most reliable detection method.',
  },
  {
    icon: 'ri-file-list-3-line',
    title: 'Incorrect FAK Application',
    frequency: 'Common',
    frequencyColor: 'bg-[#EAF6FC] text-[#0B85B8] border-[#D6EEF9]',
    content:
      'FAK (Freight All Kinds) is a contracted rate simplification — all NMFC classes within a defined range are priced as a single class, regardless of actual NMFC classification. When a carrier\'s billing system ignores a FAK provision and bills at the actual class (which is typically higher), the error reduces to the difference between the billed class and the FAK class times the linehaul rate. FAK provisions must be confirmed as active in the carrier\'s rating system before each contract term and after any billing system changes.',
  },
  {
    icon: 'ri-subtract-line',
    title: 'Accessorial Misapplication',
    frequency: 'Common',
    frequencyColor: 'bg-[#EAF6FC] text-[#0B85B8] border-[#D6EEF9]',
    content:
      'Accessorial charges are assessed based on freight characteristics at pickup and delivery. Common misapplications: liftgate charges assessed on shipments delivered to dock-equipped locations; residential surcharges applied to commercial addresses; limited access fees applied to standard commercial facilities; appointment fees applied when no appointment was required. Each error requires documentation of the actual delivery conditions — photos, delivery receipts noting dock access, or signed driver notes.',
  },
  {
    icon: 'ri-exchange-funds-line',
    title: 'Incorrect Discount Application',
    frequency: 'Occasional',
    frequencyColor: 'bg-blue-50 text-blue-600 border-blue-100',
    content:
      'LTL pricing is typically structured as a discount off a carrier\'s published base tariff (e.g., "65% off CZA tariff"). Discount errors occur when the carrier\'s billing system applies the wrong tariff base, applies the wrong discount percentage, or applies the discount to the wrong charge components. Discount verification requires knowing the tariff base, the contracted discount, and applying both to the shipment characteristics — a calculation that requires access to the carrier\'s tariff and is impractical without freight audit tooling.',
  },
];

function ErrorCard({ item, index }: { item: (typeof ERRORS)[number]; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 2) * 0.07, ease: 'easeOut' }}
      className="bg-white border border-gray-100 rounded-lg p-6 flex flex-col gap-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 flex items-center justify-center rounded-md bg-red-50 border border-red-100 shrink-0">
            <i className={`${item.icon} text-red-400 text-base`} />
          </div>
          <h3
            className="text-sm font-semibold text-gray-900 leading-tight"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {item.title}
          </h3>
        </div>
        <span
          className={`shrink-0 text-[10px] font-semibold tracking-wide px-2.5 py-1 rounded-full border ${item.frequencyColor}`}
        >
          {item.frequency}
        </span>
      </div>
      <p className="text-sm text-gray-500 leading-relaxed">{item.content}</p>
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
            Billing Errors
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-10 border-b border-gray-200">
            <h2
              className="text-3xl lg:text-[40px] font-bold text-gray-900 leading-tight tracking-tight max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Common Freight Billing Errors —{' '}
              <span className="italic font-light text-gray-400">
                What They Are and How to Catch Them
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              Freight billing errors are harder to detect than parcel errors because each shipment
              requires verification against contracted tariffs, FAK provisions, and measurement
              records. Without systematic freight audit, most errors go unrecovered.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {ERRORS.map((error, i) => (
            <ErrorCard key={error.title} item={error} index={i} />
          ))}
        </div>

        <SectionCta
          headline="Freight billing error recovery requires tariff-level verification — a manual process that most finance teams don't have bandwidth for."
          subtext="TruParcel audits freight invoices against contracted tariffs and FAK provisions, recovering charges that standard invoice review misses."
          buttonLabel="Talk to us about freight auditing"
          buttonHref="/services/invoice-auditing"
        />
      </div>
    </section>
  );
}
