import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionCta from './SectionCta';

interface AssessmentItem {
  title: string;
  body: string;
}

const STRENGTHS: AssessmentItem[] = [
  {
    title: 'Express network depth',
    body: "FedEx's express infrastructure remains one of the most extensive in the industry. Time-definite overnight and 2-day services are particularly strong, with early morning delivery commitments that few carriers can match at scale. For businesses where delivery speed is a genuine competitive differentiator, FedEx Express is the benchmark against which alternatives are measured.",
  },
  {
    title: 'International coverage',
    body: 'FedEx International Priority and International Economy provide strong coverage to key global markets with competitive transit times. For companies with meaningful international shipping volume, FedEx\'s global express infrastructure is a genuine structural advantage over most domestic-first alternatives.',
  },
  {
    title: 'FedEx One Rate',
    body: 'Flat-rate pricing for select services and approved FedEx packaging removes the uncertainty of dimensional weight and zone-based pricing for qualifying shipments. Particularly cost-effective for heavier packages shipped within shorter zones — worth modeling explicitly against zone-rated alternatives for the right shipping profiles.',
  },
  {
    title: 'Specialized services',
    body: 'FedEx has invested significantly in temperature-controlled shipping, healthcare logistics, and high-value and high-security shipment handling. These capabilities are not uniformly available across carriers. For companies in regulated industries or with non-standard freight requirements, FedEx\'s specialization is a meaningful differentiator.',
  },
  {
    title: 'Technology and visibility',
    body: "FedEx's tracking infrastructure and API toolset are among the most capable in the industry. For technically sophisticated shippers requiring deep integration with carrier systems — real-time tracking, label generation, rate shopping — FedEx's developer tools are robust and well-documented.",
  },
];

const WEAKNESSES: AssessmentItem[] = [
  {
    title: 'Ground network density',
    body: 'FedEx Ground has expanded significantly in recent years but historically operates at lower delivery density than UPS Ground in some regional markets. The practical result is longer transit times and lower first-attempt delivery success rates in specific geographies — particularly relevant for shippers with high residential volume in lower-density areas.',
  },
  {
    title: 'Surcharge complexity',
    body: "FedEx's surcharge structure is among the most complex in the industry — numerous categories, frequent schedule changes, and increasingly specific application rules. The January 2026 cubic volume additions to additional handling and oversize thresholds are a recent example. This complexity creates ongoing management burden and billing error exposure for shippers without dedicated audit processes.",
  },
  {
    title: 'Residential surcharge exposure',
    body: 'For B2C shippers with high residential delivery volume, FedEx residential surcharges represent a significant cost layer. USPS last-mile options are more cost-effective for lightweight residential shipments. For medium-to-heavy B2C volume, FedEx residential rates are a structural disadvantage relative to hybrid delivery or regional carrier alternatives.',
  },
  {
    title: 'Claims process friction',
    body: "FedEx's refund and claims process requires documentation, strict filing deadlines, and has historically been less straightforward to navigate at scale than some alternatives. High-volume shippers without automated tooling regularly leave recoverable claims unfiled — not because the claims are invalid but because the process creates barriers that exceed internal capacity.",
  },
  {
    title: 'Rate increase cadence',
    body: 'FedEx implements annual general rate increases — typically in January — with additional mid-year surcharge adjustments that can affect total cost independent of the GRI. The frequency and complexity of changes creates ongoing contract management demands. Companies that renegotiate only at annual renewal often absorb mid-year changes without an offsetting adjustment.',
  },
];

const COMPARISON_ROWS = [
  {
    dimension: 'Domestic express performance',
    fedex: 'Strong — particularly early morning and overnight',
    ups: 'Strong — competitive across most service levels',
  },
  {
    dimension: 'Ground network',
    fedex: 'Solid — improvement following network integration',
    ups: 'Extensive — historically strong density in most markets',
  },
  {
    dimension: 'International capability',
    fedex: 'Strong — particularly International Priority',
    ups: 'Strong — competitive on major international lanes',
  },
  {
    dimension: 'Surcharge complexity',
    fedex: 'High — frequent changes, multiple tiers',
    ups: 'High — comparable complexity',
  },
  {
    dimension: 'Contract flexibility',
    fedex: 'Moderate — negotiable at sufficient volume',
    ups: 'Moderate — comparable structure',
  },
  {
    dimension: 'Claims process',
    fedex: 'Documentation-heavy, strict deadlines',
    ups: 'Documentation-heavy, strict deadlines',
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
      {/* Column heading */}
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

      {/* Items */}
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
      {/* Table header */}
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
            FedEx
          </p>
        </div>
        <div className="flex-1 px-6 py-4">
          <p
            className="text-sm font-semibold text-white/70"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            UPS
          </p>
        </div>
      </div>

      {/* Table rows */}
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
            <p className="text-sm text-gray-500 leading-relaxed">{row.fedex}</p>
          </div>
          <div className="flex-1 px-6 py-4 flex items-center">
            <p className="text-sm text-gray-500 leading-relaxed">{row.ups}</p>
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
        {/* Section header */}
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
              FedEx Strengths and Weaknesses —{' '}
              <span className="italic font-light text-gray-400">
                An Honest Assessment
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              FedEx is one of the two dominant parcel carriers in the U.S. Here is an honest
              assessment of where FedEx performs well and where it falls short — for
              high-volume business shippers spending $500K or more annually.
            </p>
          </div>
        </motion.div>

        {/* Two-column strengths / weaknesses */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AssessmentColumn
            heading="Where FedEx performs best"
            items={STRENGTHS}
            type="strength"
            startIndex={0}
          />
          <AssessmentColumn
            heading="Where FedEx falls short"
            items={WEAKNESSES}
            type="weakness"
            startIndex={5}
          />
        </div>

        {/* Blocks 3 & 4 — side by side */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-5">
          <ProfileBlock
            number="03"
            icon="ri-user-star-line"
            title="Best fit shipping profile"
            body={"FedEx performs best for shippers with significant express volume — overnight, 2-day, or time-definite services where reliability carries a real business cost. International requirements are well-served, particularly to markets where FedEx International Priority is competitive on transit time. Healthcare and specialized cargo — temperature-controlled shipments, pharmaceutical logistics, high-security or high-value goods — represent a genuine differentiator. For companies where carrier API integration and tracking visibility are operational priorities, FedEx's technical infrastructure is among the strongest available.\n\nLess advantageous as a primary carrier for high-volume lightweight residential ground shipments, where residential surcharge exposure and USPS hybrid options create a cost structure that's difficult to compete with. Shippers in geographies where FedEx Ground density is lower than UPS may see transit time differences that matter for residential delivery performance."}
            delay={0}
          />
          <ProfileBlock
            number="04"
            icon="ri-git-branch-line"
            title="When to consider alternatives or a mixed approach"
            body={"E-commerce shippers with predominantly lightweight residential shipments should evaluate USPS for last-mile delivery. The cost differential for packages under one pound can be significant at scale, and residential surcharge exposure largely disappears with USPS — making it structurally cheaper for that shipment type regardless of negotiated FedEx rates.\n\nRegional carriers — OnTrac, LaserShip/LSO, Spee-Dee, and others — offer cost-effective alternatives for high-density lanes in specific geographies. UPS Ground may offer transit time or pricing advantages for specific weight classes and origin-destination pairs — worth modeling against FedEx Ground before defaulting to one carrier for all ground volume. In practice, a mixed approach — FedEx for express and international, regional or USPS-hybrid for lightweight residential ground — often outperforms exclusive reliance on either FedEx or UPS."}
            delay={0.08}
          />
        </div>

        {/* Block 5 — FedEx vs UPS comparison table */}
        <div className="mt-5">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-semibold tracking-widest uppercase text-gray-400">
              05
            </span>
            <h3
              className="text-sm font-semibold text-gray-700"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              FedEx vs UPS — quick comparison
            </h3>
          </div>
          <ComparisonTable />
        </div>

        {/* Section CTA — updated */}
        <SectionCta
          headline="Not sure if FedEx is the right fit — or the right mix — for your shipping profile?"
          subtext="Share a recent invoice and we'll show you what your current parcel spend could be saving, and whether your carrier mix is working as hard as it should."
          buttonLabel="Get your shipping savings review"
          buttonHref="/contact"
        />
      </div>
    </section>
  );
}
