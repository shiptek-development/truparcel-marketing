import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionCta from './SectionCta';

const BLOCKS = [
  {
    number: '01',
    title: 'What Regional Carrier Refunds You Can Claim',
    icon: 'ri-refund-2-line',
    content: [
      {
        label: 'Service guarantee refunds',
        text: 'Most regional carriers offer service guarantees on their express and time-definite services. When deliveries miss the committed time window, the shipping charge is typically refundable. Regional carrier guarantee terms vary — some offer full transportation charge refunds; others cap the credit or limit eligible service levels.',
      },
      {
        label: 'Billing error credits',
        text: 'Zone errors, DIM weight misapplication, residential surcharges applied to commercial addresses, and duplicate charges are all disputable. Approved disputes result in credit on future invoices.',
      },
      {
        label: 'Lost and damaged package claims',
        text: 'Regional carriers process claims for lost and damaged packages. Claims require a waiting period before filing (typically 5–10 business days for lost), documentation of the package contents and value, and — for damaged packages — preservation of the original packaging for carrier inspection.',
      },
    ],
  },
  {
    number: '02',
    title: 'Time Limits — Know Each Carrier\'s Window',
    icon: 'ri-timer-line',
    content: [
      {
        label: 'Service guarantee claims',
        text: 'Varies by carrier but typically 10–30 days from the scheduled delivery date. Regional carriers are less consistent in this window than UPS and FedEx. Review each carrier\'s service guide for the applicable claim deadline — do not assume 15 days applies across all regional carriers.',
      },
      {
        label: 'Billing dispute claims',
        text: '30–60 days from invoice date for most regional carriers. Some regional carriers have shorter windows. Establishing a regular billing review cadence is essential — waiting for quarterly review means some windows will have closed before the review runs.',
      },
      {
        label: 'Lost and damaged claims',
        text: 'Typically 60–90 days from delivery date for damaged packages; 30–60 days from expected delivery for lost packages. Terms vary by carrier. Document damage at point of receipt and retain packaging materials until the claim is fully resolved.',
      },
    ],
  },
  {
    number: '03',
    title: 'How to File — Regional Carrier Claims Processes',
    icon: 'ri-file-list-3-line',
    content: [
      {
        label: 'Service guarantee claims',
        text: 'Contact the carrier\'s account management or customer service channel with the tracking number and proof of service commitment. Most regional carriers process guarantee claims by phone or email — online claim portals are less consistently available than at UPS or FedEx.',
      },
      {
        label: 'Billing disputes',
        text: 'Most regional carriers handle billing disputes through account management rather than a self-service portal. Maintaining a direct account management relationship is more important at regional carriers than at national carriers for efficient dispute resolution.',
      },
      {
        label: 'What helps claims get resolved faster',
        text: 'Clean documentation: tracking number, invoice number, the specific line item being disputed, and supporting evidence. For zone disputes, the carrier\'s own zone chart applied to your origin ZIP and destination ZIP is the key evidence. For DIM weight disputes, your own measurement documentation with the carrier\'s DIM factor applied.',
      },
    ],
  },
  {
    number: '04',
    title: 'What to Expect After Filing',
    icon: 'ri-checkbox-circle-line',
    content: [
      {
        label: 'Resolution timelines',
        text: 'Regional carrier dispute resolution is less standardized than national carriers. Timelines range from a few days for simple billing credits to several weeks for complex claims. Account management relationships significantly affect resolution speed.',
      },
      {
        label: 'How credits are applied',
        text: 'Approved credits are typically applied to future invoices. Some regional carriers can issue credits faster than others — this is worth asking about when establishing the account management relationship.',
      },
      {
        label: 'When to escalate',
        text: 'Regional carriers are typically more responsive to direct account management escalation than to generic customer service channels. If a legitimate dispute is not being resolved through standard channels, escalating to a named account manager or sales contact moves it faster.',
      },
    ],
  },
  {
    number: '05',
    title: 'What Most Companies Miss',
    icon: 'ri-eye-off-line',
    content: [
      {
        label: 'Service guarantee monitoring is not automatic',
        text: 'Companies that add regional carriers to their mix rarely establish the same tracking and service guarantee auditing they have for UPS and FedEx. Setting up equivalent monitoring for regional carriers is a prerequisite for capturing guarantee refunds.',
      },
      {
        label: 'Carrier-specific claim windows require separate tracking',
        text: 'Because regional carrier claim windows vary — and some are shorter than 30 days — a single dispute review calendar does not work across all carriers. Each regional carrier in your mix requires its own deadline tracking.',
      },
      {
        label: 'Account management is the leverage point',
        text: 'Regional carriers are smaller and more relationship-dependent than UPS and FedEx. A well-managed account management relationship at a regional carrier provides more leverage for dispute resolution and service issues than equivalent national carrier relationships typically do.',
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
              Regional Carrier Refund Claims —{' '}
              <span className="italic font-light text-gray-400">
                What You Can Recover and How
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              Regional carrier claim windows vary and some are shorter than national carrier
              equivalents. Service guarantee monitoring must be established separately for each
              regional carrier in your mix.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {BLOCKS.map((block, i) => (
            <Block key={block.number} block={block} index={i} isWide={i === 4} />
          ))}
        </div>

        <SectionCta
          headline="Regional carrier refunds go unclaimed because most companies don't build the same monitoring infrastructure they have for UPS and FedEx."
          subtext="TruParcel applies the same systematic billing audit and refund capture process to regional carriers as to national carriers."
          buttonLabel="See how our refund auditing works"
          buttonHref="/services/invoice-auditing"
        />
      </div>
    </section>
  );
}
