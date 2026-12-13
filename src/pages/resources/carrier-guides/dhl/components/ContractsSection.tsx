import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionCta from './SectionCta';

const BLOCKS = [
  {
    number: '01',
    title: 'How DHL Structures Commercial Pricing',
    icon: 'ri-building-4-line',
    content: [
      {
        label: 'Published vs. negotiated rates',
        text: 'DHL publishes annual rate guides with list pricing. All meaningful commercial accounts operate on negotiated rates that apply discounts to the published schedule. Published rates function as an anchor — the starting point for what discounts are applied against, not what any significant shipper actually pays.',
      },
      {
        label: 'Negotiated Service Agreements (NSAs)',
        text: 'DHL NSAs establish discount percentages by service level, weight break, and lane. The agreement defines how discounts interact with the annual rate increase cycle — a critical structural point that determines real-world cost trajectory year over year.',
      },
      {
        label: 'Account management structure',
        text: 'DHL assigns dedicated account management at different volume thresholds. The account manager is the primary contact for pricing discussions, dispute escalation, and service issues. The quality and responsiveness of account management is significantly better at higher volume tiers.',
      },
    ],
  },
  {
    number: '02',
    title: 'What Is Negotiable in a DHL NSA',
    icon: 'ri-edit-box-line',
    content: [
      {
        label: 'Base rate discounts by service and weight break',
        text: 'Discount percentages vary by service level (Worldwide, 12:00, 9:00) and weight break. Heavier shipments typically carry different discount structures than lightweight packages. The negotiation targets the combination of service levels and weight breaks that represent your actual shipment profile.',
      },
      {
        label: 'Fuel surcharge provisions',
        text: 'Fuel surcharge caps — maximum surcharge percentages regardless of index movement — are negotiable. Alternatively, the indexing formula itself can sometimes be negotiated. Fuel surcharge provisions are among the most impactful NSA terms for controlling long-term cost predictability.',
      },
      {
        label: 'Annual rate increase protections',
        text: 'NSAs can include annual rate increase caps (e.g., increases limited to a fixed percentage) or fixed discount preservation provisions (ensuring your discount percentage remains constant after general rate increases are applied). Without these provisions, GRI events can erode real-world savings.',
      },
    ],
  },
  {
    number: '03',
    title: 'Key Contract Terms to Understand',
    icon: 'ri-file-text-line',
    content: [
      {
        label: 'Minimum volume commitments',
        text: 'DHL NSAs require minimum revenue commitments in exchange for pricing. Understanding the downside scenario — what happens to pricing if volume falls short of commitment — is essential before signing. Penalty provisions and pricing reversion terms vary by agreement.',
      },
      {
        label: 'How discounts interact with rate increases',
        text: 'The most consequential NSA structural question: is your discount a fixed percentage off the current rate table (which means your absolute price rises with GRIs), or does the agreement lock specific rates? The answer drives your total cost trajectory for the full agreement term.',
      },
      {
        label: 'Dispute and credit terms',
        text: 'NSAs should explicitly define dispute windows, credit application timelines, and the process for resolving systematic billing issues. Companies that negotiate explicit dispute resolution provisions have significantly better outcomes on billing error recovery than those relying on DHL\'s standard terms.',
      },
    ],
  },
  {
    number: '04',
    title: 'Common Mistakes in DHL Agreements',
    icon: 'ri-error-warning-line',
    content: [
      {
        label: 'Negotiating without lane-level data',
        text: 'DHL pricing is highly lane-specific — the discount structure that optimizes cost for a U.S.-to-Europe lane may not be the right structure for Asia-Pacific lanes. Entering NSA negotiations without detailed lane, weight, and service mix data results in agreements optimized for the wrong volume segments.',
      },
      {
        label: 'Ignoring fuel surcharge provisions',
        text: 'Many companies focus exclusively on base rate discounts during NSA negotiations while accepting standard fuel surcharge terms. Over a 2–3 year agreement term, uncapped fuel surcharge exposure can erode or exceed the savings from base rate discounts. It deserves equal negotiating attention.',
      },
      {
        label: 'Not benchmarking against competitors',
        text: 'DHL faces competition from FedEx International and UPS Worldwide Express. Entering negotiations with current competitive benchmarks — even general market intelligence on available discount ranges — significantly improves leverage. DHL will move on pricing when it faces a credible alternative.',
      },
    ],
  },
  {
    number: '05',
    title: 'DHL vs. FedEx International vs. UPS International',
    icon: 'ri-scales-3-line',
    content: [
      {
        label: 'Network strength by region',
        text: 'DHL has historically had the deepest international network, particularly in Europe, Asia, and emerging markets. FedEx and UPS have strengthened international coverage but DHL\'s origin presence in more countries remains a differentiator for certain lanes.',
      },
      {
        label: 'Customs and clearance capability',
        text: 'DHL\'s customs brokerage infrastructure is extensive globally. For shippers with high-value commercial goods requiring formal customs entry in multiple markets, DHL\'s integrated customs capability is a real operational advantage over carriers that outsource clearance.',
      },
      {
        label: 'Pricing competitiveness',
        text: 'FedEx International Priority and UPS Worldwide Express are credible competitive alternatives to DHL on most lanes, and their presence in negotiations is what creates pricing movement. The right answer for most shippers with international volume is a primary/secondary structure that maintains competitive pressure on the primary carrier.',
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

export default function ContractsSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section id="contracts" className="bg-white py-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 28 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
            Agreements &amp; Pricing
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-10 border-b border-gray-200">
            <h2
              className="text-3xl lg:text-[40px] font-bold text-gray-900 leading-tight tracking-tight max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              How DHL Contracts Work —{' '}
              <span className="italic font-light text-gray-400">
                NSA Structure and What You Can Negotiate
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              DHL NSA negotiations are lane-specific and surcharge-complex. Getting the base
              rate discount right matters — but fuel surcharge provisions and GRI interaction
              terms often drive more long-term cost difference than the headline discount.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {BLOCKS.map((block, i) => (
            <Block key={block.number} block={block} index={i} isWide={i === 4} />
          ))}
        </div>

        <SectionCta
          headline="DHL fuel surcharge provisions and GRI interaction terms often matter more than the headline discount percentage."
          subtext="TruParcel brings current DHL benchmarks and competitive intelligence from FedEx International and UPS to every international carrier negotiation."
          buttonLabel="Talk to us about contract analysis"
          buttonHref="/services/contract-negotiation"
        />
      </div>
    </section>
  );
}
