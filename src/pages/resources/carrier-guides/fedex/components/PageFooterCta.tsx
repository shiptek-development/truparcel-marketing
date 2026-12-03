import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';

const LAST_REVIEWED = 'March 22, 2026';

export default function PageFooterCta() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="relative overflow-hidden bg-[#1D3540]">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/assets/images/fedex-guide-footer-cta-v1-29.webp"
          alt="FedEx parcel shipping and logistics operations"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-[#1D3540]/88" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1D3540]/80 via-[#1D3540]/50 to-[#1D3540]/60" />
      </div>

      {/* Dot grid texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #ffffff 1px, transparent 0)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Content */}
      <div ref={ref} className="relative z-10 max-w-4xl mx-auto px-6 lg:px-16 py-28 text-center">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mb-7 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#0F9ED9]/40 bg-[#0F9ED9]/10"
        >
          <span className="w-4 h-4 flex items-center justify-center text-[#0F9ED9]">
            <i className="ri-ship-2-line text-sm" />
          </span>
          <span className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9]">
            TruParcel — FedEx Optimization
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.14 }}
          className="text-3xl lg:text-[52px] font-bold text-white leading-tight tracking-tight"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Understanding FedEx is step one.
          <br />
          <span className="text-[#0F9ED9]">Optimizing what you pay them is step two.</span>
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.24 }}
          className="mt-7 text-base text-white/55 leading-relaxed max-w-2xl mx-auto"
        >
          TruParcel works with companies spending $500K or more annually on parcel shipping —
          auditing FedEx invoices, analyzing contracts, and negotiating better terms.
          Performance-based fees. No upfront cost.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.34 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            to="/contact"
            className="px-10 py-4 rounded-md bg-[#0F9ED9] text-white font-semibold text-sm tracking-wide hover:bg-[#0B85B8] transition-all duration-200 cursor-pointer whitespace-nowrap inline-flex items-center gap-2"
          >
            <span className="w-4 h-4 flex items-center justify-center">
              <i className="ri-calendar-schedule-line text-sm" />
            </span>
            Schedule a consultation
          </Link>
        </motion.div>

        {/* Reassurances */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-6"
        >
          {[
            { icon: 'ri-percent-line', text: 'Performance-based fees' },
            { icon: 'ri-price-tag-3-line', text: 'No upfront cost' },
            { icon: 'ri-lock-line', text: 'Everything under NDA' },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-2">
              <span className="w-4 h-4 flex items-center justify-center text-[#0F9ED9]">
                <i className={`${item.icon} text-sm`} />
              </span>
              <span className="text-xs text-white/35 font-medium">{item.text}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Footer disclaimer */}
      <div className="relative z-10 border-t border-white/6 bg-[#1D3540]/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p
            className="text-xs text-white/28 leading-relaxed max-w-2xl"
            itemProp="dateModified"
            content={LAST_REVIEWED}
          >
            <strong className="text-white/40 font-medium">Last reviewed: {LAST_REVIEWED}.</strong>
            {' '}Surcharge rates, fee amounts, and contract terms are subject to change. Always
            verify current figures against the FedEx Service Guide before making business
            decisions:{' '}
            <a
              href="https://www.fedex.com/en-us/service-guide.html"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="underline underline-offset-2 text-white/35 hover:text-white/55 transition-colors duration-150"
            >
              fedex.com/en-us/service-guide.html
            </a>
          </p>
          {/*<a*/}
          {/*  href="/resources/carrier-guides"*/}
          {/*  className="shrink-0 text-xs text-white/28 hover:text-white/50 transition-colors duration-150 whitespace-nowrap inline-flex items-center gap-1.5"*/}
          {/*>*/}
          {/*  <span className="w-3.5 h-3.5 flex items-center justify-center">*/}
          {/*    <i className="ri-arrow-left-line text-xs" />*/}
          {/*  </span>*/}
          {/*  Back to carrier guides*/}
          {/*</a>*/}
        </div>
      </div>
    </section>
  );
}
