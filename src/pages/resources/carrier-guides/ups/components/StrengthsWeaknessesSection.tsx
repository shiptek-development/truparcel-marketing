import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionCta from './SectionCta';

interface AssessmentItem {
  title: string;
  body: string;
}

const STRENGTHS: AssessmentItem[] = [
  {
    title: 'Ground network density',
    body: "UPS Ground has one of the most extensive delivery networks in the U.S., with historically strong coverage density in both urban and suburban markets. For business-to-business ground shipping, UPS Ground is often the benchmark. First-attempt delivery success rates and transit time reliability on ground service are strong across most markets.",
  },
  {
    title: 'B2B and commercial delivery',
    body: "UPS has a long-standing strength in commercial delivery — businesses, offices, and industrial locations. For shippers whose volume is predominantly commercial rather than residential, UPS's infrastructure is particularly well-suited. Lower residential surcharge exposure and higher first-attempt success rates make the commercial delivery cost profile more predictable.",
  },
  {
    title: 'UPS SurePost',
    body: "SurePost combines UPS pickup and line-haul with USPS last-mile delivery. For lightweight residential shipments — particularly those under one pound — SurePost can significantly reduce per-package cost compared to standard UPS Ground residential rates. The tradeoff is an additional transit day compared to full UPS Ground delivery.",
  },
  {
    title: 'International network',
    body: "UPS International provides strong coverage to major global markets with competitive transit times. For companies with meaningful international shipping volume across North America and Europe, UPS's international infrastructure is well-developed. UPS also has strong cross-border capabilities within North America.",
  },
  {
    title: 'Technology platform',
    body: "UPS's developer API and technology ecosystem are robust and well-documented. The UPS Billing Center provides detailed invoice access and dispute functionality. For technically sophisticated shippers requiring deep carrier system integration, UPS's tools are capable and widely supported across shipping software platforms.",
  },
];

const WEAKNESSES: AssessmentItem[] = [
  {
    title: 'Express service competitiveness',
    body: "FedEx has historically held an edge on time-definite overnight and 2-day express services, particularly for early morning delivery commitments. UPS Express is competitive across most service levels, but for shippers where express delivery speed is a genuine competitive differentiator, FedEx remains the default benchmark.",
  },
  {
    title: 'Residential surcharge exposure',
    body: "For B2C shippers with high residential delivery volume, UPS residential surcharges represent a significant cost layer. USPS last-mile options — including via UPS SurePost — are more cost-effective for lightweight residential packages. For medium-to-heavy residential volume, regional carriers and USPS hybrid strategies often outperform full UPS Ground residential rates.",
  },
  {
    title: 'Surcharge complexity',
    body: "UPS's surcharge structure is comparably complex to FedEx's — numerous categories, frequent schedule changes, and increasingly specific application criteria. The combination of large package, additional handling, and dimensional weight charges on a single shipment can substantially exceed the base transportation charge, and is frequently underestimated in shipping cost models.",
  },
  {
    title: 'Claims process friction',
    body: "UPS's refund and claims process requires documentation, strict filing deadlines, and has historically created friction for shippers filing at volume. High-volume shippers without automated tooling regularly leave recoverable claims unfiled — not because the claims are invalid, but because the process creates barriers that exceed internal capacity.",
  },
  {
    title: 'Rate increase cadence',
    body: "UPS implements annual general rate increases, typically in late January or early February, with additional mid-year surcharge changes. The frequency and complexity of changes create ongoing contract management demands. Companies that renegotiate only at annual renewal often absorb mid-year changes without an offsetting adjustment.",
  },
];

const COMPARISON_ROWS = [
  {
    dimension: 'Domestic ground performance',
    ups: 'Strong — extensive network density in most markets',
    fedex: 'Strong — improvement following network integration',
  },
  {
    dimension: 'Domestic express performance',
    ups: 'Strong — competitive across most service levels',
    fedex: 'Strong — particularly early morning and overnight',
  },
  {
    dimension: 'International capability',
    ups: 'Strong — competitive on major international lanes',
    fedex: 'Strong — particularly International Priority',
  },
  {
    dimension: 'Residential surcharge exposure',
    ups: 'Comparable to FedEx — significant at B2C volumes',
    fedex: 'Comparable to UPS — significant at B2C volumes',
  },
  {
    dimension: 'Surcharge complexity',
    ups: 'High — frequent changes, multiple tiers',
    fedex: 'High — comparable complexity',
  },
  {
    dimension: 'Contract flexibility',
    ups: 'Moderate — negotiable at sufficient volume',
    fedex: 'Moderate — comparable structure',
  },
];

function AssessmentItemCard({
  item,
  type,
  index,
  startIndex,
  isLast,
}: {
  item: AssessmentItem;
  type: 'strength' | 'weakness';
  index: number;
  startIndex: number;
  isLast: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-30px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: type === 'strength' ? -16 : 16 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: (startIndex + index) * 0.05 }}
      className={`px-6 py-5 flex flex-col gap-2 bg-white ${!isLast ? 'border-b border-gray-50' : ''}`}
    >
      <div className="flex items-start gap-2.5">
        <span
          className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${
            type === 'strength' ? 'bg-emerald-400' : 'bg-amber-400'
          }`}
        />
        <p
          className="text-sm font-semibold text-gray-800"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {item.title}
        </p>
      </div>
      <p className="text-sm text-gray-500 leading-relaxed pl-4">
        {item.body}
      </p>
    </motion.div>
  );
}

function AssessmentColumn({
  heading,
  items,
  type,
  startIndex,
}: {
  heading: string;
  items: AssessmentItem[];
  type: 'strength' | 'weakness';
  startIndex: number;
}) {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-50px' });

  return (
    <div className="flex flex-col">
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 16 }}
        animate={headerInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className={`flex items-center gap-3 px-5 py-4 rounded-lg mb-1 ${
          type === 'strength'
            ? 'bg-emerald-50 border border-emerald-100'
            : 'bg-amber-50 border border-amber-100'
        }`}
      >
        <span
          className={`w-7 h-7 flex items-center justify-center rounded-md ${
            type === 'strength'
              ? 'bg-emerald-100 text-emerald-600'
              : 'bg-amber-100 text-amber-600'
          }`}
        >
          <i className={`${type === 'strength' ? 'ri-check-line' : 'ri-subtract-line'} text-sm`} />
        </span>
        <h3
          className={`text-sm font-semibold tracking-wide ${
            type === 'strength' ? 'text-emerald-800' : 'text-amber-800'
          }`}
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {heading}
        </h3>
      </motion.div>
      <div className="flex flex-col mt-2 border border-gray-100 rounded-lg overflow-hidden">
        {items.map((item, i) => (
          <AssessmentItemCard
            key={item.title}
            item={item}
            type={type}
            index={i}
            startIndex={startIndex}
            isLast={i === items.length - 1}
          />
        ))}
      </div>
    </div>
  );
}

function ProfileBlock({
  number,
  icon,
  title,
  body,
  delay,
}: {
  number: string;
  icon: string;
  title: string;
  body: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const paragraphs = body.split('\n\n').filter(Boolean);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className="bg-white border border-gray-100 rounded-lg p-8 flex flex-col gap-5"
    >
      <div className="flex items-start gap-4">
        <div className="flex flex-col items-center gap-2 shrink-0">
          <span
            className="text-[11px] font-bold tracking-widest text-gray-200 select-none"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {number}
          </span>
          <div className="w-9 h-9 flex items-center justify-center rounded-md bg-[#F8F9FA] border border-gray-100">
            <i className={`${icon} text-[#0F9ED9] text-base`} />
          </div>
        </div>
        <h3
          className="text-base font-semibold text-gray-900 leading-snug pt-1"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {title}
        </h3>
      </div>
      <div className="flex flex-col gap-3">
        {paragraphs.map((para, i) => (
          <p key={i} className="text-sm text-gray-500 leading-relaxed">
            {para}
          </p>
        ))}
      </div>
    </motion.div>
  );
}

function ComparisonTable() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      className="bg-white border border-gray-100 rounded-lg overflow-hidden"
    >
      <div className="flex items-center gap-0 bg-[#2E4F5F]">
        <div className="flex-1 px-6 py-4 border-r border-white/8">
          <p className="text-[10px] font-semibold tracking-widest uppercase text-white/40">
            Dimension
          </p>
        </div>
        <div className="flex-1 px-6 py-4 border-r border-white/8">
          <p
            className="text-sm font-semibold text-white"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            UPS
          </p>
        </div>
        <div className="flex-1 px-6 py-4">
          <p
            className="text-sm font-semibold text-white/70"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            FedEx
          </p>
        </div>
      </div>
      {COMPARISON_ROWS.map((row, i) => (
        <div
          key={row.dimension}
          className={`flex items-stretch ${i < COMPARISON_ROWS.length - 1 ? 'border-b border-gray-50' : ''} ${i % 2 === 1 ? 'bg-[#FAFAFA]' : 'bg-white'}`}
        >
          <div className="flex-1 px-6 py-4 border-r border-gray-50 flex items-center">
            <p
              className="text-xs font-semibold text-gray-700"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {row.dimension}
            </p>
          </div>
          <div className="flex-1 px-6 py-4 border-r border-gray-50 flex items-center">
            <p className="text-sm text-gray-500 leading-relaxed">{row.ups}</p>
          </div>
          <div className="flex-1 px-6 py-4 flex items-center">
            <p className="text-sm text-gray-500 leading-relaxed">{row.fedex}</p>
          </div>
        </div>
      ))}
    </motion.div>
  );
}

export default function StrengthsWeaknessesSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section id="strengths-weaknesses" className="bg-[#F8F9FA] py-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 28 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
            Strengths &amp; Weaknesses
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-10 border-b border-gray-200">
            <h2
              className="text-3xl lg:text-[40px] font-bold text-gray-900 leading-tight tracking-tight max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              UPS Strengths and Weaknesses —{' '}
              <span className="italic font-light text-gray-400">
                An Honest Assessment
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              UPS is the largest parcel carrier by volume in the U.S. Here is an honest
              assessment of where UPS performs well and where it falls short — for
              high-volume business shippers spending $500K or more annually.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AssessmentColumn
            heading="Where UPS performs best"
            items={STRENGTHS}
            type="strength"
            startIndex={0}
          />
          <AssessmentColumn
            heading="Where UPS falls short"
            items={WEAKNESSES}
            type="weakness"
            startIndex={5}
          />
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-5">
          <ProfileBlock
            number="03"
            icon="ri-user-star-line"
            title="Best fit shipping profile"
            body={"UPS performs best for shippers with significant commercial ground volume — B2B deliveries, office and industrial accounts, and shipments where residential surcharge exposure is low. For companies where ground transit time consistency is more important than express speed, UPS's network density is a genuine structural advantage.\n\nFor lightweight residential volume, UPS SurePost offers a cost-effective USPS last-mile option that significantly reduces residential surcharge exposure. High-volume B2C shippers should model SurePost as a core component of their UPS cost structure rather than as an exception service."}
            delay={0}
          />
          <ProfileBlock
            number="04"
            icon="ri-git-branch-line"
            title="When to consider alternatives or a mixed approach"
            body={"E-commerce shippers with predominantly lightweight residential shipments should evaluate USPS and regional carriers for last-mile delivery. The cost differential for packages under one pound can be significant at scale — residential surcharge exposure largely disappears with USPS, making it structurally cheaper for that shipment type.\n\nFor express requirements where early morning delivery is a genuine business need, FedEx Express may offer better service levels on specific lanes. Regional carriers — OnTrac, LSO, Spee-Dee — offer competitive alternatives for high-density delivery lanes within their coverage geographies, often at lower residential cost than UPS Ground. A mixed approach — UPS for commercial ground and heavier residential, regional or USPS-hybrid for lightweight residential — often outperforms exclusive reliance on UPS."}
            delay={0.08}
          />
        </div>

        <div className="mt-5">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-semibold tracking-widest uppercase text-gray-400">
              05
            </span>
            <h3
              className="text-sm font-semibold text-gray-700"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              UPS vs FedEx — quick comparison
            </h3>
          </div>
          <ComparisonTable />
        </div>

        <SectionCta
          headline="Not sure if UPS is the right fit — or the right mix — for your shipping profile?"
          subtext="Share a recent invoice and we'll show you what your current parcel spend could be saving, and whether your carrier mix is working as hard as it should."
          buttonLabel="Get your shipping savings review"
          buttonHref="/contact"
        />
      </div>
    </section>
  );
}
