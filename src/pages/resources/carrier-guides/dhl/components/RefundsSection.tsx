import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionCta from './SectionCta';

const BLOCKS = [
  {
    number: '01',
    title: 'What DHL Refunds You Can Claim',
    icon: 'ri-refund-2-line',
    content: [
      {
        label: 'Money-back guarantee',
        text: 'DHL Express offers a money-back guarantee on most express services when delivery is not made by the committed time. The guarantee applies to DHL Express Worldwide, DHL Express 12:00, and DHL Express 9:00. When a shipment misses its committed delivery time, the transportation charge is fully refundable.',
      },
      {
        label: 'Billing error credits',
        text: 'DIM weight discrepancies, remote area surcharge misclassification, service level upgrade errors, and duplicate charges are all disputable. Approved billing disputes result in credit applied to the account on future invoices.',
      },
      {
        label: 'Duty and tax refunds',
        text: 'For shipments where duties and taxes were incorrectly assessed or billed to the wrong party, refunds or credits can be requested through DHL\'s customs operations team. Documentation requirements for duty refunds are more extensive than standard billing disputes.',
      },
    ],
  },
  {
    number: '02',
    title: 'Time Limits — Act Before the Window Closes',
    icon: 'ri-timer-line',
    content: [
      {
        label: 'Money-back guarantee claims',
        text: '30 calendar days from the scheduled delivery date. DHL does not extend this deadline. For companies without automated tracking of service commitments versus actual delivery scans, the window regularly expires before a claim is filed.',
      },
      {
        label: 'Billing dispute claims',
        text: '30 days from the invoice date for most billing disputes. DHL\'s terms specify the dispute window clearly — late submissions are typically not accepted regardless of merit.',
      },
      {
        label: 'Duty and tax disputes',
        text: 'Duty dispute timelines vary by country of import and are governed by the customs authority of the destination country, not DHL\'s billing terms. For U.S. import duties, the Customs and Border Protection dispute timeline applies.',
      },
    ],
  },
  {
    number: '03',
    title: 'How to File — The DHL Claims Process',
    icon: 'ri-file-list-3-line',
    content: [
      {
        label: 'Money-back guarantee claims',
        text: 'Contact DHL Express customer service or your account manager with the waybill number, scheduled delivery time, actual delivery time, and account number. Claims are typically submitted via DHL\'s online customer portal or through the account management channel.',
      },
      {
        label: 'Billing disputes',
        text: 'Submit disputes through DHL\'s MyBill platform or via your account manager. Provide the invoice number, shipment waybill number, and specific line items being disputed. Supporting documentation (dimensional records, weight records, address verification) strengthens the claim.',
      },
      {
        label: 'Evidence needed',
        text: 'For money-back claims: waybill number and proof of missed commitment. For billing disputes: invoice number, specific line items, and documentation supporting the dispute (package dimensions, original booking data, payment confirmation for late fee disputes).',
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
        text: 'DHL Express money-back claims are typically resolved within 5–10 business days. Billing dispute credits are applied on subsequent invoices and may take 2–4 weeks to appear.',
      },
      {
        label: 'How credits are applied',
        text: 'Approved credits are applied to the DHL account and offset against future invoice charges. Credits are not issued as cash payments. Maintaining awareness of pending credits against outstanding invoices requires tracking approved disputes separately.',
      },
      {
        label: 'Denial reasons',
        text: 'Claims denied for late filing, force majeure circumstances (weather, natural disasters, customs authority delays), or insufficient documentation are typically not appealable. Understanding the force majeure scope in the DHL service guide is useful for assessing claim viability before filing.',
      },
    ],
  },
  {
    number: '05',
    title: 'What Most Companies Miss',
    icon: 'ri-eye-off-line',
    content: [
      {
        label: 'International transit scans are incomplete',
        text: 'DHL Express delivery scans for international shipments may not capture the precise committed delivery time comparison without reviewing the origin service guide for that lane. Many companies assume the tracking timestamp is a direct apples-to-apples comparison when it may require zone-adjusted interpretation.',
      },
      {
        label: 'Duty refund complexity',
        text: 'Duty and tax billing errors for international shippers are systematically under-disputed because they require coordination between the shipper\'s finance, logistics, and customs teams. The dollars involved per shipment are often substantial — particularly for high-value B2B goods — but the process friction discourages claims.',
      },
      {
        label: 'High-volume international shippers have more leverage',
        text: 'Companies with significant DHL volume have options beyond the standard dispute process. NSA holders with account management relationships can often resolve systematic billing issues more efficiently than per-shipment dispute submissions, particularly for structural issues like recurring remote area misclassification.',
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
              DHL Refund Claims —{' '}
              <span className="italic font-light text-gray-400">
                What You Can Recover and How
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              DHL Express offers a money-back guarantee on most express services. Claims must
              be filed within 30 days — and for international shipments, tracking the commitment
              versus actual delivery window adds complexity.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {BLOCKS.map((block, i) => (
            <Block key={block.number} block={block} index={i} isWide={i === 4} />
          ))}
        </div>

        <SectionCta
          headline="DHL Express late delivery refunds expire in 30 days — and international commitment tracking adds complexity most companies don't build."
          subtext="TruParcel audits DHL shipments alongside other carrier invoices, catching late deliveries and billing errors before the window closes."
          buttonLabel="See how our refund auditing works"
          buttonHref="/services/invoice-auditing"
        />
      </div>
    </section>
  );
}
