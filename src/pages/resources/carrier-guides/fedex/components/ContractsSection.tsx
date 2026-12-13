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
    title: 'How FedEx structures its contracts',
    icon: 'ri-file-list-3-line',
    body: 'FedEx negotiated contracts are built on top of standard list rates, with discounts applied as a percentage off published tariff rates. Discounts are typically tiered by service type — express and ground services are structured separately — and further broken down by weight class within each service category. Surcharges may be discounted on a separate schedule or partially bundled into the overall pricing structure, depending on what was negotiated.\n\nEarned discount structures are common: pricing improves incrementally as volume commitments are met, with thresholds resetting on a defined schedule. This means your effective rate can vary within a contract period based on whether your shipping volume hits the qualifying tiers.',
  },
  {
    number: '02',
    title: 'Key contract terms to understand',
    icon: 'ri-eye-line',
    body: 'Minimum revenue commitments define a floor for annual or weekly FedEx spend — falling short triggers a shortfall charge or triggers repricing. Know the consequence before signing and understand how your seasonal volume patterns interact with commitment calculations.\n\nEarned discount thresholds determine the volume tiers at which your discount improves. A dip below a threshold during a slow period can affect your pricing for the full reset cycle that follows. Service guarantee terms should specify which services are covered, under what conditions the guarantee applies, and when it can be suspended — these should be defined in your contract rather than left to FedEx\'s general terms. Auto-renewal clauses with notification windows of 30–60 days before contract expiration are standard — missing the window locks in existing terms for another full term.',
  },
  {
    number: '03',
    title: 'What is typically negotiable',
    icon: 'ri-price-tag-3-line',
    body: 'Several elements of a FedEx contract are genuinely open to negotiation for high-volume shippers, though starting position depends on current spend, volume profile, and carrier relationship. Elements that companies regularly negotiate include:\n\nBase rate discounts by service type and weight class. Fuel surcharge discounts or caps — reducing fuel surcharge exposure as a percentage of transportation charges. Residential delivery surcharge reductions for shippers with significant B2C volume. Delivery area surcharge waivers for specific ZIP tiers, particularly remote DAS. Additional handling surcharge threshold adjustments. Minimum revenue commitment flexibility for businesses with seasonal volume patterns. Service guarantee scope and remedy terms beyond FedEx\'s standard provisions.',
  },
  {
    number: '04',
    title: 'Common FedEx contract mistakes',
    icon: 'ri-error-warning-line',
    body: 'Accepting the standard accessorial fee schedule without negotiating key surcharges — particularly residential and DAS for B2C-heavy shippers — is the single most common contract gap we see. Accessorials left at list rates compound every year after signing.\n\nMissing auto-renewal notification windows (typically 30–60 days before contract end) locks in existing terms for another full period and eliminates the leverage that comes from an active renewal conversation. Not benchmarking negotiated discounts against current market rates for comparable shippers means there\'s no way to know whether the rates achieved are competitive or simply better than the previous contract. For seasonal shippers, failing to build volume flexibility into minimum commitment structures creates exposure during low-volume periods that isn\'t offset by savings during peak.',
  },
  {
    number: '05',
    title: 'How FedEx contracts compare to UPS',
    icon: 'ri-git-diff-line',
    body: 'FedEx and UPS share broadly similar contract architectures — both build discounts on top of list rates, both use earned discount structures, and both include minimum revenue commitment provisions. The meaningful differences lie in the weighting.\n\nFedEx has historically been more competitive on express services; UPS has been stronger on ground network density and ground pricing in many markets. Fuel surcharge indexing differs between the two carriers — FedEx and UPS use different EIA indices and different multiplier tables — so a side-by-side comparison of stated fuel surcharge rates doesn\'t always reflect real-world cost differences across a shipment mix. Minimum commitment flexibility and reset period structures also differ. For shippers using both carriers, understanding those structural differences is prerequisite to any meaningful renewal negotiation.',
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
      {/* Block header */}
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

      {/* Body */}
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
        {/* Section header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 28 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
            How FedEx Contracts Work
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-10 border-b border-gray-200">
            <h2
              className="text-3xl lg:text-[40px] font-bold text-gray-900 leading-tight tracking-tight max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              How FedEx Contracts Work —{' '}
              <span className="italic font-light text-gray-400">
                What&apos;s Inside and What&apos;s Negotiable
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              A FedEx contract goes well beyond a base rate discount. Understanding how FedEx
              structures its agreements — and which elements are genuinely open to negotiation
              — is essential for any company spending significant volume with this carrier.
            </p>
          </div>
        </motion.div>

        {/* 2×2 + full-width 5th block */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {CONTRACT_BLOCKS.map((block, i) => (
            <ContractBlock key={block.number} block={block} index={i} />
          ))}
        </div>

        {/* Section CTA */}
        <SectionCta
          headline="Most companies sign FedEx contracts without knowing what they left on the table."
          subtext="TruParcel performs a forensic analysis of your FedEx contract — benchmarking every term against current market rates and identifying every lever before your next renewal."
          buttonLabel="See how we analyze your FedEx contract"
          buttonHref="/services/contract-negotiation"
        />
      </div>
    </section>
  );
}
