import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionCta from './SectionCta';

const BLOCKS = [
  {
    number: '01',
    title: 'What You Can Claim for Freight',
    icon: 'ri-file-list-3-line',
    content: [
      {
        label: 'Cargo loss and damage',
        text: 'Freight carriers are liable under the Carmack Amendment (49 U.S.C. § 14706) for cargo loss or damage during transit. Liability is limited to the actual market value of the goods at the time and place of delivery (or intended delivery), unless a higher declared value is provided and a higher rate is paid. Claims for full replacement value require declared value documentation at tender.',
      },
      {
        label: 'Billing overcharges',
        text: 'Overcharges — charges billed in excess of what the carrier was entitled to collect under the applicable tariff and agreement — are separately claimable under 49 U.S.C. § 13710. Overcharge claims are distinct from cargo claims and have different procedures: overcharge claims go to the carrier\'s billing or claims department, while cargo claims typically go to a cargo claims unit.',
      },
      {
        label: 'Service failures',
        text: 'Most LTL carriers do not offer service guarantees on standard LTL service — time-definite guarantees are limited to premium guaranteed services (e.g., FedEx Freight Priority, XPO Guaranteed). For carriers that do offer guarantees, service failure claims require proof of the guarantee service, the committed delivery date, and the actual delivery date.',
      },
    ],
  },
  {
    number: '02',
    title: 'Cargo Claim Time Limits (Carmack Amendment)',
    icon: 'ri-time-line',
    content: [
      {
        label: 'Filing window: 9 months',
        text: 'Under the Carmack Amendment, shippers have 9 months from the date of delivery (or the date delivery should have occurred for complete loss) to file a written cargo claim. The 9-month window is significantly longer than parcel carrier claim windows (15 days for UPS/FedEx), but shippers consistently miss it by assuming claims must be filed immediately. A claim notation on the delivery receipt is documentation, not a claim filing.',
      },
      {
        label: 'Carrier response: within 30 days',
        text: 'After receiving a properly filed cargo claim, the carrier must acknowledge receipt within 30 days and provide a final disposition (accept, decline, or counter-offer) within 120 days. Failure to acknowledge or respond within statutory timeframes is a violation that can support recovery through legal action.',
      },
      {
        label: 'Overcharge claim window: 18 months',
        text: 'Overcharge claims have an 18-month statute of limitations from the date of accrual of the cause of action — typically the invoice date. The longer overcharge window gives freight shippers meaningful recovery opportunity for billing errors that weren\'t caught at invoice receipt, provided systematic invoice audit is conducted.',
      },
    ],
  },
  {
    number: '03',
    title: 'How to File a Freight Claim',
    icon: 'ri-file-add-line',
    content: [
      {
        label: 'Document at delivery',
        text: 'The delivery receipt (proof of delivery) is the foundational document for a freight claim. When freight arrives damaged, note the damage on the delivery receipt before signing — a clean signature without notation is treated as acceptance of the goods in good condition. Photograph damaged freight and packaging before moving it. For concealed damage discovered after delivery, note the discovery promptly and notify the carrier in writing within the carrier\'s concealed damage window (typically 5–15 days).',
      },
      {
        label: 'File a written claim',
        text: 'Freight claims must be filed in writing (email is acceptable) with the carrier\'s cargo claims department. The claim must identify: the PRO number, the shipper, consignee, commodity, weight, and declared value; describe the loss or damage; and state the amount claimed. Supporting documentation should include the original bill of lading, commercial invoice or purchase order (to establish value), and photos of damage.',
      },
      {
        label: 'Salvage and mitigation',
        text: 'The Carmack Amendment requires claimants to mitigate damages — damaged goods should be retained until the carrier disposes of them or waives salvage rights in writing. Disposing of damaged freight before carrier inspection can significantly reduce or eliminate recovery. If the carrier doesn\'t respond to a salvage inspection request within a reasonable time, document the follow-up and proceed with disposal, keeping records.',
      },
    ],
  },
  {
    number: '04',
    title: 'What to Expect After Filing',
    icon: 'ri-search-eye-line',
    content: [
      {
        label: 'Carrier investigation',
        text: 'Carriers investigate cargo claims against their own records — driver notes, terminal inspection records, and terminal photos. Investigation timelines vary; larger carriers typically complete investigations within 30–90 days. Complex claims involving high-value freight, third-party damage, or liability disputes take longer. Proactive follow-up at the 30-day mark maintains priority.',
      },
      {
        label: 'Partial recovery and negotiation',
        text: 'Freight carriers frequently make partial payment offers — accepting liability for part of the damage but disputing the claimed amount. Partial offers should be evaluated against the strength of documentation and the cost of continuing to dispute. Accepting a partial payment without explicit reservation of rights can waive claims to the balance.',
      },
      {
        label: 'Denial and escalation',
        text: 'Denied claims should receive a written denial with stated reasons. Improper denials — denial without stated cause, denial citing an incorrect defense, or denial after the statutory response window — can be contested. Options after denial: resubmit with additional documentation, negotiate directly with a senior claims representative, or pursue the claim through arbitration or small claims court depending on the amount.',
      },
    ],
  },
  {
    number: '05',
    title: 'What Most Shippers Miss About Freight Claims',
    icon: 'ri-lightbulb-line',
    content: [
      {
        label: 'The note on the delivery receipt matters',
        text: 'A clean delivery receipt signature is the single most common reason freight claims fail. Drivers are trained to expedite delivery without encouraging damage notation. Shippers must train receivers to inspect freight before signing and to note any apparent damage, shortages, or visible packaging damage on the proof of delivery before the driver leaves.',
      },
      {
        label: 'Concealed damage windows are short',
        text: 'Carrier concealed damage reporting windows (damage discovered after accepting apparently undamaged freight) range from 5–15 days depending on the carrier. These windows are enforced more strictly than the 9-month Carmack filing window. Shippers who open freight several days after delivery and discover damage need to notify the carrier promptly to preserve the claim.',
      },
      {
        label: 'LTL vs. FTL liability differs',
        text: 'LTL freight moves through terminals where cargo changes hands multiple times, complicating liability. FTL freight is loaded and sealed by the shipper, moves without terminal contact, and is unsealed by the consignee — so liability evidence is clearer. For FTL, carrier liability for damage is stronger when packaging was adequate and the seal was intact on arrival. For LTL, terminal damage is harder to attribute without terminal inspection records.',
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
            Claims &amp; Recovery
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-10 border-b border-gray-200">
            <h2
              className="text-3xl lg:text-[40px] font-bold text-gray-900 leading-tight tracking-tight max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Freight Claims and Billing Recovery —{' '}
              <span className="italic font-light text-gray-400">
                The Carmack Amendment and Overcharge Windows
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              Freight claim rights under the Carmack Amendment are broader and the time windows
              are longer than parcel — but exercising those rights requires documentation discipline
              at delivery and systematic invoice review after the fact.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {BLOCKS.map((block, i) => (
            <Block key={block.number} block={block} index={i} isWide={i === 4} />
          ))}
        </div>

        <SectionCta
          headline="The Carmack Amendment gives freight shippers 9 months to file cargo claims and 18 months to recover overcharges — but both require documentation and follow-through."
          subtext="TruParcel manages freight claims and overcharge recovery for shippers who don't have the bandwidth to audit every PRO against the contracted tariff."
          buttonLabel="Talk to us about freight audit and recovery"
          buttonHref="/services/invoice-auditing"
        />
      </div>
    </section>
  );
}
