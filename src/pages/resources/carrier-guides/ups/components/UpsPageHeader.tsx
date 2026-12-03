import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';

const ANCHORS = [
  { label: 'Accessorial Charges', href: '#surcharges' },
  { label: 'Billing Errors', href: '#billing-errors' },
  { label: 'Claims & Refunds', href: '#refunds' },
  { label: 'Contracts & Pricing', href: '#contracts' },
  { label: 'Strengths & Weaknesses', href: '#strengths-weaknesses' },
];

export default function UpsPageHeader() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <section className="relative overflow-hidden bg-[#2E4F5F] pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div className="absolute inset-0">
        <img
          src="/assets/images/rate-neg-multi-carrier-001-37.webp"
          alt="Commercial delivery and logistics operations"
          className="w-full h-full object-cover object-center opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2E4F5F]/60 via-[#2E4F5F]/80 to-[#2E4F5F]" />
      </div>

      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #ffffff 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="flex items-center gap-2 mb-6"
        >
          <Link
            to="/resources/carrier-guides"
            className="text-xs font-medium text-white/35 hover:text-white/70 transition-colors duration-150"
          >
            Carrier Guides
          </Link>
          <i className="ri-arrow-right-s-line text-white/25 text-sm" />
          <span className="text-xs font-medium text-white/55">UPS</span>
        </motion.div>

        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mb-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#0F9ED9]/35 bg-[#0F9ED9]/10"
          >
            <span className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9]">
              Carrier Guide — UPS
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl lg:text-[60px] font-bold text-white leading-tight tracking-tight"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            The UPS Carrier Guide
            <br />
            <span className="text-[#0F9ED9]">for Business Shippers</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="mt-6 text-base text-white/55 leading-relaxed max-w-2xl"
          >
            Everything you need to understand how UPS structures its pricing, where billing
            errors occur, how the claims process works, what's inside a UPS contract, and
            where UPS performs best — and worst — for high-volume business shippers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            {ANCHORS.map((anchor) => (
              <a
                key={anchor.href}
                href={anchor.href}
                className="px-4 py-2 rounded-md border border-white/12 bg-white/5 text-xs font-medium text-white/55 hover:bg-white/10 hover:text-white/80 transition-all duration-150"
              >
                {anchor.label}
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.38 }}
          className="mt-12 pt-8 border-t border-white/8"
        >
          <p className="text-[11px] text-white/25 leading-relaxed max-w-3xl">
            <strong className="text-white/35 font-medium">Disclaimer:</strong> Surcharge rates
            and fee amounts are subject to change. Always verify current figures at{' '}
            <a
              href="https://www.ups.com/us/en/support/shipping-support/shipping-costs-rates/surcharges.page"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="underline underline-offset-2 hover:text-white/45 transition-colors duration-150"
            >
              ups.com/surcharges
            </a>
            {' '}and the{' '}
            <a
              href="https://www.ups.com/us/en/support/shipping-support/shipping-costs-rates.page"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="underline underline-offset-2 hover:text-white/45 transition-colors duration-150"
            >
              current UPS rate information
            </a>
            {' '}before making business decisions.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
