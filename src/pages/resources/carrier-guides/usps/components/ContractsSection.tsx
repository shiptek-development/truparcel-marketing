import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionCta from './SectionCta';

const BLOCKS = [
  {
    number: '01',
    title: 'How USPS Structures Commercial Pricing',
    icon: 'ri-building-4-line',
    content: [
      {
        label: 'Commercial Base Pricing (CBP)',
        text: 'USPS Commercial Base Pricing is the standard discount tier available to businesses that use approved postage software, meters, or the Business Customer Gateway. CBP rates are meaningfully lower than retail counter rates and are the baseline for most e-commerce and commercial shippers without a dedicated USPS agreement.',
      },
      {
        label: 'Negotiated Service Agreements (NSAs)',
        text: 'Large-volume shippers can negotiate custom pricing through a Negotiated Service Agreement with USPS. NSAs can include discounts beyond CBP, volume commitments in exchange for pricing stability, and custom service provisions. NSAs require minimum volume thresholds and are subject to Postal Regulatory Commission review.',
      },
      {
        label: 'Reseller and platform pricing',
        text: 'Shippers using third-party platforms (Shippo, EasyPost, PitneyBowes, etc.) typically access commercial rates through that platform\'s volume agreement rather than directly with USPS. The rates available through a platform may be better or worse than direct CBP depending on the platform\'s volume with USPS.',
      },
    ],
  },
  {
    number: '02',
    title: 'What Is Negotiable in a USPS NSA',
    icon: 'ri-edit-box-line',
    content: [
      {
        label: 'Service-specific discount percentages',
        text: 'NSAs can establish discount percentages on specific USPS services — Priority Mail, Priority Mail Express, and Ground Advantage (which replaced First-Class Package Service in July 2023). Discounts are applied as a percentage off the published commercial rates rather than as a separate rate schedule.',
      },
      {
        label: 'Volume commitment structures',
        text: 'NSAs define minimum annual volume commitments in exchange for pricing. The commitment structure — and what happens to pricing if volume falls below threshold — is a key negotiating point. Flexibility provisions for seasonal volume swings protect against penalty exposure during low-shipping periods.',
      },
      {
        label: 'Annual rate increase provisions',
        text: 'NSAs typically allow USPS to apply general rate increases annually. The structure of how those increases interact with your negotiated discount — whether the discount is a fixed percentage off published rates or a fixed rate schedule — materially affects your real-world cost year over year.',
      },
    ],
  },
  {
    number: '03',
    title: 'Key Contract Terms to Understand',
    icon: 'ri-file-text-line',
    content: [
      {
        label: 'Minimum annual revenue commitment (MARC)',
        text: 'NSAs typically require a minimum annual revenue commitment to USPS. Understanding the MARC relative to your projected volume is critical — falling short of the MARC can result in retroactive pricing adjustments or contract termination. Model multiple scenarios including downside volume.',
      },
      {
        label: 'Term length and renewal provisions',
        text: 'NSAs typically run 2–3 years with defined renewal or renegotiation provisions. Auto-renewal clauses are common. Approaching an NSA renewal without advance preparation — and without current competitive benchmarks — is a missed optimization opportunity.',
      },
      {
        label: 'Rate increase application mechanics',
        text: 'How USPS general rate increases interact with your NSA discount matters more than the initial discount percentage. A fixed percentage off published rates means your absolute savings grow with rate increases; a fixed rate schedule means your pricing doesn\'t increase but your discount erodes relative to commercial rates.',
      },
    ],
  },
  {
    number: '04',
    title: 'Common Mistakes in USPS Agreements',
    icon: 'ri-error-warning-line',
    content: [
      {
        label: 'Negotiating without volume data',
        text: 'Entering NSA discussions without detailed shipment data by service class, weight, and zone puts you at a significant disadvantage. USPS has this data; you should too. Understanding your own volume profile is the prerequisite for knowing which service-level discounts matter most.',
      },
      {
        label: 'Accepting the first offer',
        text: 'USPS negotiates NSA terms. Initial proposals are starting points. Companies that accept the first pricing offer — particularly on volume commitment structures and annual increase provisions — typically leave meaningful savings on the table relative to what the agreement could have included.',
      },
      {
        label: 'Not modeling total cost alongside private carriers',
        text: 'USPS NSA pricing should be evaluated against your UPS and FedEx contract pricing for the same shipments. The right strategy may be a USPS-primary model for specific weight/zone combinations and private carriers for others. An NSA in isolation, without this cross-carrier analysis, may optimize the wrong things.',
      },
    ],
  },
  {
    number: '05',
    title: 'USPS vs. UPS and FedEx — Contract Structure Comparison',
    icon: 'ri-scales-3-line',
    content: [
      {
        label: 'Pricing mechanism',
        text: 'UPS and FedEx contracts use earned discount structures tied to base rates, with surcharges layered on top. USPS commercial pricing is based on published rate tables with percentage discounts or fixed NSA rates — no surcharge stack. This makes USPS total cost more predictable but potentially less optimal for large or heavy shipments.',
      },
      {
        label: 'Negotiating leverage',
        text: 'UPS and FedEx are more aggressively competitive in account retention and acquisition, particularly for shippers above $500K annually. USPS NSA negotiations are less fluid — the PRC review process constrains what USPS can offer and how quickly agreements can be finalized. UPS and FedEx can typically be moved faster in negotiation.',
      },
      {
        label: 'Best use case for USPS',
        text: 'USPS is structurally most competitive for lightweight packages (under 1 pound), residential deliveries (no residential surcharge), and rural last-mile (where private carrier rural delivery charges are highest). The right USPS strategy is not to replace UPS or FedEx — it\'s to route the specific shipment profiles where USPS genuinely wins on total cost.',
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
              How USPS Commercial Pricing Works —{' '}
              <span className="italic font-light text-gray-400">
                CBP, NSAs, and What You Can Negotiate
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              USPS commercial pricing is more straightforward than UPS or FedEx contracts, but
              NSA negotiations are less fluid. Understanding how the structure works is essential
              before entering agreement discussions.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {BLOCKS.map((block, i) => (
            <Block key={block.number} block={block} index={i} isWide={i === 4} />
          ))}
        </div>

        <SectionCta
          headline="USPS NSA negotiations are less frequent and less fluid than private carrier negotiations — preparation matters more."
          subtext="TruParcel brings current USPS benchmarks and cross-carrier analysis to every agreement engagement, ensuring USPS pricing is modeled in context of your full carrier mix."
          buttonLabel="Talk to us about contract analysis"
          buttonHref="/services/contract-negotiation"
        />
      </div>
    </section>
  );
}
