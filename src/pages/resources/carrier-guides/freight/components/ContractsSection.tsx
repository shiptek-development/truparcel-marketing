import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionCta from './SectionCta';

const BLOCKS = [
  {
    number: '01',
    title: 'How Freight Pricing Is Structured',
    icon: 'ri-building-4-line',
    content: [
      {
        label: 'Tariff-based discounts',
        text: 'LTL pricing is fundamentally tariff-based: carriers publish base rate tariffs (e.g., CZA, CZAR) that represent the starting point before contract discounts are applied. Contracted shippers receive a percentage discount off the tariff base — for example, "65% off CZA500." The same published tariff may be used across many carriers; the discount depth determines the actual rate.',
      },
      {
        label: 'Freight class and weight breaks',
        text: 'LTL base rates are structured in a matrix: freight class (50–500) on one axis and weight break (minimum, 500 lbs, 1,000 lbs, etc.) on the other. Higher weight breaks typically produce lower per-hundredweight (CWT) rates. For shippers with heavy average shipment weights, ensuring the correct weight break is applied is as important as the discount percentage.',
      },
      {
        label: 'FAK (Freight All Kinds)',
        text: 'FAK provisions simplify billing by rating a range of freight classes as a single class — for example, "all classes 85–150 rate as class 85." FAK reduces billing complexity and protects shippers who ship a range of commodities against high-class reclassification. FAK is contractually specified and must be applied consistently by the carrier\'s billing system.',
      },
    ],
  },
  {
    number: '02',
    title: 'What Is Negotiable in Freight Contracts',
    icon: 'ri-edit-box-line',
    content: [
      {
        label: 'Discount depth',
        text: 'LTL discount depth is negotiable based on volume, shipment characteristics, and lane concentration. Carriers prefer volume in dense, efficient lanes — concentrated volume with favorable density and limited accessorials commands deeper discounts than fragmented, accessorial-heavy volume. Benchmarking discount depth against actual market pricing is the most effective way to identify negotiation leverage.',
      },
      {
        label: 'Minimum charges and FAK ranges',
        text: 'Minimum charges — the floor below which no shipment is billed regardless of weight and distance — are negotiable, particularly for shippers with high proportions of small freight. FAK class ranges and the rating class are negotiable; some carriers offer density-based pricing (DBP) as an alternative to class-based pricing for shippers with mixed commodity profiles.',
      },
      {
        label: 'Accessorial provisions',
        text: 'Accessorial charges — liftgate, residential, limited access, fuel — are negotiable. Fuel surcharge caps (maximum fuel surcharge percentage regardless of DOE price) are among the highest-value provisions for shippers concerned about fuel cost volatility. Carriers are more willing to cap fuel surcharges in exchange for volume commitments.',
      },
    ],
  },
  {
    number: '03',
    title: 'Key Terms in Freight Contracts',
    icon: 'ri-file-text-line',
    content: [
      {
        label: 'Volume commitments and shortfall',
        text: 'Freight contracts typically specify minimum volume commitments — monthly or annual — with shortfall provisions that allow carriers to reprice at higher rates if commitments are not met. Understanding what triggers the shortfall and how repricing works is critical before committing. Volume commitments are enforceable; shippers who miss minimums mid-contract have limited options beyond paying the shortfall differential.',
      },
      {
        label: 'Tariff publication and rate change notice',
        text: 'Carriers publish tariff updates periodically. Contract language should specify how the carrier must notify the shipper of tariff changes that affect contracted pricing, how much notice is required, and whether rate changes require shipper acceptance or are automatically effective. Carriers frequently publish tariff increases that cascade into higher bills if not monitored.',
      },
      {
        label: 'Claim limits and liability language',
        text: 'Beyond the Carmack Amendment baseline, freight contracts often include carrier-favorable liability limitations — cargo limits per shipment, exclusions for specific commodity types, and limitations on consequential damages. High-value commodity shippers should negotiate cargo liability limits that match actual shipment values or carry supplemental cargo insurance.',
      },
    ],
  },
  {
    number: '04',
    title: 'Common Mistakes in Freight Contracts',
    icon: 'ri-error-warning-line',
    content: [
      {
        label: 'Negotiating base rates without modeling accessorials',
        text: 'A deep base rate discount is compelling, but total freight cost includes fuel surcharge (25–35% of linehaul), accessorial charges, and minimum charges. Shippers who optimize discount depth without modeling total cost against their actual accessorial profile — particularly residential, liftgate, and limited access charges — sometimes end up with contracts that look good on the discount line and expensive on the delivered cost line.',
      },
      {
        label: 'Not benchmarking against current market rates',
        text: 'LTL pricing fluctuates with capacity availability and diesel prices. Contracts negotiated during tight capacity periods may be well above current market rates during loose capacity periods. Regular benchmarking — comparing contracted rates against actual market rates for your lane/class profile — identifies when to renegotiate and what level of discount improvement is achievable.',
      },
      {
        label: 'Ignoring minimum charge impact on small freight',
        text: 'Minimum charges set a floor on freight cost regardless of shipment weight. For shippers with high proportions of lightweight freight, minimum charges apply to a disproportionate number of shipments. Modeling the distribution of actual shipment weights against the minimum charge threshold identifies the real impact — which is often greater than anticipated.',
      },
    ],
  },
  {
    number: '05',
    title: 'LTL vs. FTL — When Each Makes Sense',
    icon: 'ri-scales-3-line',
    content: [
      {
        label: 'LTL economics',
        text: 'LTL (Less-Than-Truckload) is priced per hundredweight (CWT) — multiple shippers share trailer space, and cost is allocated by weight and density. LTL is cost-effective for shipments under approximately 10,000–12,000 lbs. Above that threshold, the per-hundredweight rate multiplied by the weight often approaches or exceeds FTL pricing, making FTL the economic choice regardless of whether the shipment fills a trailer.',
      },
      {
        label: 'FTL economics',
        text: 'FTL (Full Truckload) is priced per load — you pay for the trailer regardless of how much you fill it. FTL is priced on rate per mile plus fuel, with fewer accessorials than LTL. For shipments that approach truckload capacity, shipments where terminal handling damage risk is a concern, or shipments with tight delivery windows, FTL often produces better total cost and service outcomes than LTL.',
      },
      {
        label: 'The break-even analysis',
        text: 'The LTL-to-FTL break-even point — the shipment weight or density at which FTL becomes cheaper than LTL — varies by lane, carrier, and commodity. Running the break-even analysis across your lane distribution identifies which freight should be consolidated and tendered as FTL. This analysis is particularly valuable for shippers with predictable volume in consistent lanes.',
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
            Contracts &amp; Pricing
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-10 border-b border-gray-200">
            <h2
              className="text-3xl lg:text-[40px] font-bold text-gray-900 leading-tight tracking-tight max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              How Freight Contracts Work —{' '}
              <span className="italic font-light text-gray-400">
                Tariffs, FAK, and LTL vs. FTL
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              Freight pricing is more complex than parcel — tariff-based discounts, freight class
              matrices, FAK provisions, and accessorial schedules create multiple levers for both
              optimization and overspending.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {BLOCKS.map((block, i) => (
            <Block key={block.number} block={block} index={i} isWide={i === 4} />
          ))}
        </div>

        <SectionCta
          headline="Freight contract optimization requires modeling total cost — not just discount depth — against your actual lane and shipment profile."
          subtext="TruParcel brings full total cost analysis, tariff benchmarking, and FAK optimization to freight negotiations, ensuring the contract reflects how your freight actually moves."
          buttonLabel="Talk to us about freight contract analysis"
          buttonHref="/services/contract-negotiation"
        />
      </div>
    </section>
  );
}
