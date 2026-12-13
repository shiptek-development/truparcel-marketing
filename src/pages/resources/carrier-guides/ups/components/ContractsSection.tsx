import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionCta from './SectionCta';

interface ContractBlock {
  number: string;
  title: string;
  icon: string;
  body: string;
}

const CONTRACT_BLOCKS: ContractBlock[] = [
  {
    number: '01',
    title: 'How UPS structures its contracts',
    icon: 'ri-file-list-3-line',
    body: 'UPS negotiated contracts are built on top of published list rates, with discounts applied as a percentage off the standard tariff. Discounts are typically structured by service type — express and ground services are negotiated separately — and further tiered by weight class within each service. Accessorial surcharges may be addressed on a separate discount schedule or left at list rates, depending on what was explicitly negotiated.\n\nEarned discount structures are common: pricing improves incrementally as volume commitments are met within a defined period. This means your effective rate can vary within a contract cycle depending on whether your shipping volume hits the qualifying thresholds — a detail that matters most for seasonal shippers with uneven monthly volume.',
  },
  {
    number: '02',
    title: 'Key contract terms to understand',
    icon: 'ri-eye-line',
    body: 'Minimum revenue commitments define a floor for annual or weekly UPS spend — falling short can trigger a shortfall charge or repricing at the next review. Understanding how seasonal volume patterns interact with commitment calculations is essential before signing.\n\nEarned discount thresholds determine the volume tiers at which your discount improves. A dip below a threshold during a slow period affects pricing for the full reset cycle that follows. Service guarantee terms should specify which services are covered, under what conditions the guarantee applies, and when it can be suspended — these should be defined in your contract rather than left to UPS\'s general terms. Auto-renewal clauses with notification windows of 30–60 days are standard — missing the window locks in existing terms for another full term.',
  },
  {
    number: '03',
    title: 'What is typically negotiable',
    icon: 'ri-price-tag-3-line',
    body: 'Several elements of a UPS contract are genuinely open to negotiation for high-volume shippers. Starting position depends on current spend, volume profile, and carrier relationship. Elements companies regularly negotiate include:\n\nBase rate discounts by service type and weight class. Fuel surcharge discounts or caps — reducing fuel surcharge exposure as a percentage of transportation charges. Residential delivery surcharge reductions for shippers with significant B2C volume. Delivery area surcharge waivers for specific ZIP tiers. Large package and additional handling surcharge adjustments. Minimum revenue commitment flexibility for businesses with seasonal volume patterns. Service guarantee scope and remedy terms beyond UPS\'s standard provisions. SurePost and UPS Ground with Freight Pricing structures for lightweight residential volume.',
  },
  {
    number: '04',
    title: 'Common UPS contract mistakes',
    icon: 'ri-error-warning-line',
    body: 'Accepting the standard accessorial fee schedule without negotiating key surcharges — particularly residential and DAS for B2C-heavy shippers — is the most common contract gap. Accessorials left at list rates compound across every shipment, every year after signing.\n\nMissing auto-renewal notification windows locks in existing terms for another full period and eliminates the leverage that comes from an active renewal conversation. Not benchmarking negotiated discounts against current market rates for comparable shippers means there\'s no way to know whether the rates achieved are competitive. For seasonal shippers, failing to build volume flexibility into minimum commitment structures creates exposure during low-volume periods that isn\'t offset by savings during peak.',
  },
  {
    number: '05',
    title: 'How UPS contracts compare to FedEx',
    icon: 'ri-git-diff-line',
    body: 'UPS and FedEx share broadly similar contract architectures — both build discounts on top of list rates, both use earned discount structures, and both include minimum revenue commitment provisions. The meaningful differences lie in service weighting and surcharge structure.\n\nUPS has historically been stronger on ground network density and ground pricing in many markets. FedEx has been more competitive on express services and international. Fuel surcharge indexing differs: UPS and FedEx use different EIA indices and different multiplier tables, so a side-by-side comparison of stated fuel surcharge rates doesn\'t always reflect real-world cost differences across a shipment mix. For shippers using both carriers, understanding those structural differences is prerequisite to any meaningful renewal negotiation.',
  },
];

function ContractBlock({ block, index }: { block: ContractBlock; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const paragraphs = block.body.split('\n\n').filter(Boolean);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 2) * 0.08, ease: 'easeOut' }}
      className={`bg-[#F8F9FA] border border-gray-100 rounded-lg p-8 flex flex-col gap-5 ${
        block.number === '05' ? 'lg:col-span-2' : ''
      }`}
    >
      <div className="flex items-start gap-4">
        <div className="flex flex-col items-center gap-2 shrink-0">
          <span
            className="text-[11px] font-bold tracking-widest text-gray-200 select-none"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {block.number}
          </span>
          <div className="w-9 h-9 flex items-center justify-center rounded-md bg-white border border-gray-100">
            <i className={`${block.icon} text-[#0F9ED9] text-base`} />
          </div>
        </div>
        <h3
          className="text-base font-semibold text-gray-900 leading-snug pt-1"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {block.title}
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
            How UPS Contracts Work
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-10 border-b border-gray-200">
            <h2
              className="text-3xl lg:text-[40px] font-bold text-gray-900 leading-tight tracking-tight max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              How UPS Contracts Work —{' '}
              <span className="italic font-light text-gray-400">
                What&apos;s Inside and What&apos;s Negotiable
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              A UPS contract goes well beyond a base rate discount. Understanding how UPS
              structures its agreements — and which elements are genuinely open to negotiation
              — is essential for any company with significant UPS volume.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {CONTRACT_BLOCKS.map((block, i) => (
            <ContractBlock key={block.number} block={block} index={i} />
          ))}
        </div>

        <SectionCta
          headline="Most companies sign UPS contracts without knowing what they left on the table."
          subtext="TruParcel performs a forensic analysis of your UPS contract — benchmarking every term against current market rates and identifying every lever before your next renewal."
          buttonLabel="See how we analyze your UPS contract"
          buttonHref="/services/contract-negotiation"
        />
      </div>
    </section>
  );
}
