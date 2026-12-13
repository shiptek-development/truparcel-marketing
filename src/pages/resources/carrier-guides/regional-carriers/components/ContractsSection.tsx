import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionCta from './SectionCta';

const BLOCKS = [
  {
    number: '01',
    title: 'How Regional Carrier Agreements Are Structured',
    icon: 'ri-building-4-line',
    content: [
      {
        label: 'Published rates and discounts',
        text: 'Regional carriers publish rate guides that function similarly to UPS and FedEx rate cards — as a starting point for negotiation rather than what significant shippers actually pay. Discount structures vary by carrier: some apply discounts as a percentage off published rates; others negotiate flat rate tables.',
      },
      {
        label: 'Account-level pricing',
        text: 'Regional carrier pricing is account-specific. Unlike UPS and FedEx where pricing tiers are broadly consistent within volume bands, regional carrier pricing is more individualized and relationship-dependent. Two shippers with similar volume may have meaningfully different rate structures.',
      },
      {
        label: 'Agreement length and terms',
        text: 'Regional carrier agreements are typically shorter (1–2 years) and less formal than UPS and FedEx master service agreements. Some regional carriers operate on rate confirmations or letter agreements rather than comprehensive contracts — this simplicity is an advantage for shippers who want flexibility.',
      },
    ],
  },
  {
    number: '02',
    title: 'What Is Negotiable',
    icon: 'ri-edit-box-line',
    content: [
      {
        label: 'Base rate discounts',
        text: 'Regional carrier base rate discounts are negotiable and typically more responsive to competitive benchmarks than national carrier negotiations. Presenting credible competitive alternatives — including national carrier rates and other regional carriers — creates genuine pricing movement.',
      },
      {
        label: 'Surcharge provisions',
        text: 'Residential surcharge rates, fuel surcharge caps, and DAS classifications are negotiable at regional carriers — often with more flexibility than national carriers offer. Regional carriers competing for volume are more willing to waive or cap surcharges that national carriers treat as non-negotiable.',
      },
      {
        label: 'Service guarantees',
        text: 'Regional carrier service guarantee terms — which services carry guarantees, what the commitment windows are, and how claims are processed — can sometimes be explicitly negotiated into agreements rather than accepting standard published terms.',
      },
    ],
  },
  {
    number: '03',
    title: 'Key Considerations for Regional Carrier Agreements',
    icon: 'ri-file-text-line',
    content: [
      {
        label: 'Footprint limitations',
        text: 'Regional carrier agreements should explicitly define the service territory and what happens to shipments that fall outside it — whether they are rejected, handled by a secondary carrier, or passed to a national carrier at what rate. Footprint edge cases are a common source of unexpected cost in regional carrier programs.',
      },
      {
        label: 'Minimum volume requirements',
        text: 'Regional carriers may require minimum weekly or annual shipment counts to maintain pricing. Below-threshold provisions should be explicitly addressed — some regional carriers will revert to published rates on a per-shipment basis if weekly volume drops below minimums.',
      },
      {
        label: 'Integration and technology requirements',
        text: 'Regional carriers vary widely in their API, EDI, and label integration capabilities. Before committing to a regional carrier agreement, validate that the carrier\'s technology infrastructure is compatible with your shipping platform and that the integration cost doesn\'t erode the pricing advantage.',
      },
    ],
  },
  {
    number: '04',
    title: 'Common Mistakes in Regional Carrier Agreements',
    icon: 'ri-error-warning-line',
    content: [
      {
        label: 'Modeling base rates without surcharges',
        text: 'The value case for a regional carrier is total cost — base rates plus all surcharges on your actual shipment profile. Comparing base rate discounts without modeling surcharge differentials is the most common mistake, and it sometimes reverses the apparent advantage.',
      },
      {
        label: 'Not testing service performance before committing volume',
        text: 'Regional carrier service performance varies more than national carriers — some regional carriers have excellent service quality in their core markets and struggle at the edges. Running a pilot period before committing major volume allows operational validation before the contract locks in pricing terms.',
      },
      {
        label: 'Ignoring the technology integration assessment',
        text: 'The operational cost of maintaining a regional carrier integration — label generation, tracking visibility, reporting, billing reconciliation — needs to be modeled against the per-package pricing advantage. For low-volume regional carrier programs, the integration overhead can eliminate the cost benefit.',
      },
    ],
  },
  {
    number: '05',
    title: 'Regional Carriers vs. UPS and FedEx — Pricing Structure Comparison',
    icon: 'ri-scales-3-line',
    content: [
      {
        label: 'Negotiating dynamics',
        text: 'Regional carriers are more relationship-driven and more responsive to competitive pressure than national carriers. Bringing real alternative quotes to a regional carrier negotiation creates more movement than the same approach at UPS or FedEx. The smaller the carrier, the more a single account matters.',
      },
      {
        label: 'Contract complexity',
        text: 'Regional carrier agreements are simpler than national carrier MSAs — shorter, fewer defined terms, less complex surcharge language. This simplicity is an advantage (faster negotiations, less legal overhead) and a risk (fewer explicit protections if the carrier is acquired or changes policies).',
      },
      {
        label: 'When to use both',
        text: 'The most effective strategy is national carrier agreements for national reach plus regional carrier agreements for high-volume geographic concentrations where the regional carrier genuinely wins on total cost. Running both requires volume allocation discipline — enough to maintain regional carrier pricing tiers without triggering national carrier shortfall provisions.',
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
              How Regional Carrier Agreements Work —{' '}
              <span className="italic font-light text-gray-400">
                What&apos;s Negotiable and What to Watch For
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              Regional carrier agreements are simpler and more flexible than national carrier
              contracts — but total cost modeling, service performance validation, and technology
              integration assessment are prerequisites before committing volume.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {BLOCKS.map((block, i) => (
            <Block key={block.number} block={block} index={i} isWide={i === 4} />
          ))}
        </div>

        <SectionCta
          headline="Regional carrier negotiations move faster than national carrier negotiations — but the value case requires total cost modeling, not just rate comparison."
          subtext="TruParcel brings full total cost analysis and competitive benchmarks to regional carrier negotiations, ensuring the surcharge structure is as favorable as the base rates."
          buttonLabel="Talk to us about contract analysis"
          buttonHref="/services/contract-negotiation"
        />
      </div>
    </section>
  );
}
