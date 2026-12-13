import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionCta from './SectionCta';

const BLOCKS = [
  {
    number: '01',
    title: 'What USPS Refunds You Can Claim',
    icon: 'ri-refund-2-line',
    content: [
      {
        label: 'Priority Mail Express service guarantees',
        text: 'USPS guarantees Priority Mail Express delivery by specific times depending on origin, destination, and service option selected. When a shipment is not delivered by the guaranteed time, the entire postage amount is refundable. This is a money-back guarantee, not a credit — but it must be actively claimed.',
      },
      {
        label: 'Billing error disputes',
        text: 'Incorrect weight charges, DIM weight misapplication, duplicate postage, invalid address correction fees, and postage adjustments applied in error are all disputable. Unlike UPS and FedEx, USPS does not have a separate service failure refund program for Priority Mail or Ground Advantage — billing error disputes are the primary refund mechanism for those services.',
      },
      {
        label: 'Return-to-sender postage credits',
        text: 'On certain service classes, when a package is returned to sender due to non-delivery, a postage credit may be available. The credit amount varies by service class and circumstances. Claims must be initiated — USPS does not automatically apply them.',
      },
    ],
  },
  {
    number: '02',
    title: 'Time Limits — Act Before the Window Closes',
    icon: 'ri-timer-line',
    content: [
      {
        label: 'Priority Mail Express guarantee claims',
        text: '30 calendar days from the date of mailing. This is a firm deadline. Shipments not claimed within 30 days are not eligible for refund regardless of the circumstances of the late delivery.',
      },
      {
        label: 'Billing disputes',
        text: '30 days from the billing date for most commercial account disputes. Some postage adjustment disputes may have a shorter window depending on account type. Filing promptly is essential — USPS does not extend dispute windows for late submissions.',
      },
      {
        label: 'Why most refunds go unclaimed',
        text: 'The 30-day window is short relative to typical invoice review cycles for many businesses. Without automated tracking of Priority Mail Express commitments and systematic invoice auditing, the window regularly expires before a dispute is ever considered.',
      },
    ],
  },
  {
    number: '03',
    title: 'How to File — The USPS Claims Process',
    icon: 'ri-file-list-3-line',
    content: [
      {
        label: 'Priority Mail Express refund requests',
        text: 'File at click.usps.com or via your commercial account representative. Claims require the tracking number, mailing date, and proof of purchase. USPS will verify the guaranteed delivery time against actual delivery scan data.',
      },
      {
        label: 'Billing disputes for commercial accounts',
        text: 'Contact USPS Business Customer Gateway (gateway.usps.com) or your USPS Business Development account manager. Bulk shippers with Negotiated Service Agreements (NSAs) may have a dedicated dispute channel under their agreement terms.',
      },
      {
        label: 'Evidence needed',
        text: 'Tracking numbers, postage payment records, and the specific billing line items being disputed. For weight-based disputes, having your own weight documentation for the shipment strengthens the claim.',
      },
    ],
  },
  {
    number: '04',
    title: 'What to Expect After Filing',
    icon: 'ri-checkbox-circle-line',
    content: [
      {
        label: 'Processing time',
        text: 'Priority Mail Express claims are typically processed within 2–4 weeks. Billing disputes may take longer depending on complexity and whether additional documentation is requested.',
      },
      {
        label: 'How credits are applied',
        text: 'Approved refunds are applied as credits to your USPS commercial account, not as cash disbursements. The credit reduces future postage charges on the account.',
      },
      {
        label: 'Denial reasons',
        text: 'Claims are denied for late filing, insufficient documentation, and — for PMX guarantees — force majeure circumstances (weather delays, natural disasters) that USPS considers outside its control. Understanding the denial categories in advance helps prioritize which claims are worth pursuing.',
      },
    ],
  },
  {
    number: '05',
    title: 'What Most Companies Miss',
    icon: 'ri-eye-off-line',
    content: [
      {
        label: 'PMX late deliveries are underreported',
        text: 'Most companies do not systematically audit Priority Mail Express commitments against actual delivery scans. Without this audit, late deliveries go undetected and refunds expire. PMX is typically a small percentage of USPS volume, but the per-package refund amount is the highest of any USPS service.',
      },
      {
        label: 'Weight adjustment disputes require documentation',
        text: 'USPS applies postage adjustments based on machine weights at processing facilities, which may differ from actual package weight. Without original weight documentation, disputes are harder to substantiate. Building weight records into your shipping workflow is the prerequisite for effective dispute.',
      },
      {
        label: 'NSA holders have additional leverage',
        text: 'Companies with Negotiated Service Agreements often have additional dispute rights and channels defined in their agreement. NSA dispute provisions are frequently underutilized because the terms of the agreement are not reviewed by operational teams.',
      },
    ],
  },
];

function Block({
  block,
  index,
  isWide,
}: {
  block: (typeof BLOCKS)[number];
  index: number;
  isWide: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: (index % 2) * 0.08, ease: 'easeOut' }}
      className={`bg-white border border-gray-100 rounded-lg overflow-hidden flex flex-col${isWide ? ' lg:col-span-2' : ''}`}
    >
      <div className="flex items-center gap-3 px-6 pt-6 pb-5 border-b border-gray-50">
        <span
          className="text-[11px] font-bold tracking-widest text-gray-200 shrink-0"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {block.number}
        </span>
        <div className="w-8 h-8 flex items-center justify-center rounded-md bg-[#F8F9FA] border border-gray-100 shrink-0">
          <i className={`${block.icon} text-[#0F9ED9] text-sm`} />
        </div>
        <h3
          className="text-sm font-semibold text-gray-900 leading-tight flex-1"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {block.title}
        </h3>
      </div>

      <div
        className={`flex flex-col flex-1 divide-y divide-gray-50 px-6${isWide ? ' lg:grid lg:grid-cols-3 lg:divide-y-0 lg:divide-x' : ''}`}
      >
        {block.content.map(({ label, text }) => (
          <div key={label} className={`py-4${isWide ? ' lg:px-5 lg:first:pl-0 lg:last:pr-0' : ''}`}>
            <p className="text-[10px] font-semibold tracking-widest uppercase text-gray-300 mb-1.5">
              {label}
            </p>
            <p className="text-sm text-gray-500 leading-relaxed">{text}</p>
          </div>
        ))}
      </div>
      <div className="pb-5" />
    </motion.article>
  );
}

export default function RefundsSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section id="refunds" className="bg-[#F8F9FA] py-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 28 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
            Refunds &amp; Claims
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-10 border-b border-gray-200">
            <h2
              className="text-3xl lg:text-[40px] font-bold text-gray-900 leading-tight tracking-tight max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              USPS Refund Claims —{' '}
              <span className="italic font-light text-gray-400">
                What You Can Recover and How
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              USPS refund opportunities are narrower than private carriers but real — primarily
              Priority Mail Express late delivery guarantees and billing error disputes. The
              30-day window makes systematic auditing essential.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {BLOCKS.map((block, i) => (
            <Block key={block.number} block={block} index={i} isWide={i === 4} />
          ))}
        </div>

        <SectionCta
          headline="Priority Mail Express refunds expire in 30 days — and most companies never file them."
          subtext="TruParcel audits USPS shipments alongside UPS and FedEx, catching PMX late deliveries and billing errors before the dispute window closes."
          buttonLabel="See how our refund auditing works"
          buttonHref="/services/invoice-auditing"
        />
      </div>
    </section>
  );
}
