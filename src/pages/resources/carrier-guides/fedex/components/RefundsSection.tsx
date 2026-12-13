import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionCta from './SectionCta';

interface RefundBlock {
  number: string;
  title: string;
  icon: string;
  body: string;
  note?: string;
  noteLink?: { text: string; href: string };
}

const REFUND_BLOCKS: RefundBlock[] = [
  {
    number: '01',
    title: 'What you can claim a refund for',
    icon: 'ri-shield-check-line',
    body: 'FedEx offers refunds and credits across several claim categories. The money-back guarantee covers select services — primarily FedEx Express — when a shipment is delivered after the committed time. Beyond service guarantee failures, eligible claim types include: billing errors (incorrect surcharges, wrong zone assignments, miscalculated dimensional weight), duplicate charges, address correction fees applied in error, surcharge misapplication, lost shipments up to declared value limits, and damaged shipments with appropriate documentation. Each category has its own documentation requirements and filing window.',
    note: 'The money-back guarantee may be temporarily suspended during peak periods, weather events, or service disruptions. Check current suspension status before filing.',
    noteLink: {
      text: 'fedex.com/en-us/service-guide/money-back-guarantee.html',
      href: 'https://www.fedex.com/en-us/service-guide/money-back-guarantee.html',
    },
  },
  {
    number: '02',
    title: 'Time limits for filing',
    icon: 'ri-timer-line',
    body: 'FedEx claims have strict, non-negotiable time limits that vary by claim type. Service guarantee claims under the money-back guarantee must typically be filed within 15 calendar days of the invoice date. Billing error disputes generally have a 60-day window from invoice date — though this can vary by claim type and should be confirmed against your contract terms. Lost and damaged shipment claims have separate deadlines that differ from billing disputes. Missing any of these deadlines forfeits the claim entirely, regardless of the merits. At high shipping volumes, deadline management is the single most important factor in claim recovery — and the most common reason recoverable money goes uncollected.',
  },
  {
    number: '03',
    title: 'How to file a claim with FedEx',
    icon: 'ri-file-upload-line',
    body: 'FedEx accepts all refund and billing dispute filings online at fedex.com/en-us/customer-support/claims.html. For service guarantee claims: tracking number, shipment date, service type, and reason for the claim. For billing disputes: invoice number, specific charge description, reason for dispute, and supporting documentation. For lost or damaged shipment claims: tracking number, declared value, proof of value (purchase invoice or product cost documentation), and for damage claims — photographs of the damage and original packaging. High-volume shippers with dedicated FedEx account management may be able to escalate claims directly through their account rep, though the online portal is the standard filing path.',
  },
  {
    number: '04',
    title: 'What to expect after filing',
    icon: 'ri-mail-check-line',
    body: 'FedEx typically responds to service guarantee claims within 5–7 business days. Billing dispute timelines vary and can take longer depending on the claim type and supporting documentation provided. Credits are applied to the shipper\'s account — not refunded as cash — and appear as line items on subsequent FedEx invoices. Monitor credit application carefully across subsequent invoices, as credits are sometimes applied at an incorrect amount or attributed to the wrong billing period. The most common rejection reasons are: filing outside the eligible time window, insufficient or missing documentation for the claim type, and service guarantee suspension at the time of the service failure in question.',
  },
  {
    number: '05',
    title: 'What most companies miss',
    icon: 'ri-search-eye-line',
    body: 'Most companies that do file FedEx claims manually focus on the highest-value individual shipments — late deliveries on large express shipments, lost packages with significant declared values. That\'s a reasonable prioritization given the effort involved.\n\nWhat gets missed is the volume problem. Tracking 15-calendar-day filing windows across hundreds or thousands of shipments per week requires either dedicated staff or software. Without it, the majority of individually small but collectively significant claims expire unfiled — not because the claims don\'t exist, but because no one had the capacity to find and file them in time.\n\nThere is also a pattern problem. Individual claims recover individual errors. But patterns — an address correction fee applied consistently to a specific lane, a surcharge threshold misapplied to a recurring package type — reveal systemic billing issues addressable at the contract level rather than claim by claim. That visibility only emerges from reviewing 100% of invoices over time. Automated auditing changes both sides of this equation: it closes the volume gap and surfaces the patterns.',
  },
];

function RefundBlockComponent({ block, index }: { block: RefundBlock; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  const paragraphs = block.body.split('\n\n').filter(Boolean);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 22 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.07, ease: 'easeOut' }}
      className={`bg-white border border-gray-100 rounded-lg p-8 flex flex-col gap-5 ${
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
          <div className="w-9 h-9 flex items-center justify-center rounded-md bg-[#F8F9FA] border border-gray-100">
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

      {/* Body — supports multi-paragraph content */}
      <div className="flex flex-col gap-3">
        {paragraphs.map((para, i) => (
          <p key={i} className="text-sm text-gray-500 leading-relaxed">
            {para}
          </p>
        ))}
      </div>

      {/* Optional note */}
      {block.note && (
        <div className="flex items-start gap-3 px-4 py-3 rounded-md bg-amber-50 border border-amber-200/60">
          <span className="w-4 h-4 flex items-center justify-center text-amber-600 shrink-0 mt-0.5">
            <i className="ri-information-line text-sm" />
          </span>
          <p className="text-xs text-amber-800 leading-relaxed">
            {block.note}
            {block.noteLink && (
              <>
                {' '}
                <a
                  href={block.noteLink.href}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="underline underline-offset-2 hover:text-amber-900 transition-colors duration-150"
                >
                  {block.noteLink.text}
                </a>
              </>
            )}
          </p>
        </div>
      )}
    </motion.div>
  );
}

export default function RefundsSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section id="refunds" className="bg-[#F8F9FA] py-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Section header */}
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
              How to File a FedEx Refund Claim —{' '}
              <span className="italic font-light text-gray-400">
                and What Most Companies Miss
              </span>
            </h2>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed lg:text-right">
              FedEx offers refunds for service failures, billing errors, and lost or damaged
              shipments — but the process has strict time limits and documentation requirements
              that cause most eligible claims to go unfiled.
            </p>
          </div>
        </motion.div>

        {/* 2×2 content blocks */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {REFUND_BLOCKS.map((block, i) => (
            <RefundBlockComponent key={block.number} block={block} index={i} />
          ))}
        </div>

        {/* Section CTA */}
        <SectionCta
          headline="Filing FedEx claims manually at scale is not a sustainable process."
          subtext="TruParcel's automated system identifies every refund-eligible error on your FedEx invoices and files every claim — without your team managing the process."
          buttonLabel="Let us handle your FedEx claims automatically"
          buttonHref="/services/invoice-auditing"
        />
      </div>
    </section>
  );
}
