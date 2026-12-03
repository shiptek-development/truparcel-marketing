import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';

const REASSURANCES = [
  { icon: 'ri-percent-line', text: 'Performance-based fees' },
  { icon: 'ri-price-tag-3-line', text: 'No upfront cost' },
  { icon: 'ri-lock-line', text: 'Everything covered under NDA' },
];

export default function CtaSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="relative py-32 overflow-hidden" id="cta">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/assets/images/contract-cta-bg-001-33.webp"
          alt="Carrier contract strategy and shipping decision pathways"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-[#1D3540]/82" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1D3540]/60 via-[#1D3540]/40 to-[#1D3540]/60" />
      </div>

      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #ffffff 1px, transparent 0)',
          backgroundSize: '36px 36px',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-16 text-center" ref={ref}>

        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-7 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#0F9ED9]/40 bg-[#0F9ED9]/10"
        >
          <span className="w-4 h-4 flex items-center justify-center text-[#0F9ED9]">
            <i className="ri-calculator-line text-sm" />
          </span>
          <span className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9]">
            Get Your Estimate
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 36 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, delay: 0.2 }}
          className="text-4xl lg:text-[56px] font-bold text-white leading-tight tracking-tight"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          See what your contract
          <br />
          <span className="text-[#0F9ED9]">could be worth.</span>
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-7 text-base lg:text-lg text-white/60 max-w-2xl mx-auto leading-relaxed"
        >
          Answer 5 questions and we'll estimate what your parcel spend could be saving you —
          based on your carriers, spend level, and contract history. It takes less than 2 minutes.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.42 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            to="/contact"
            className="px-8 py-4 rounded-md border border-white/20 text-white/80 text-sm font-medium hover:bg-white/10 hover:text-white transition-all duration-200 cursor-pointer whitespace-nowrap inline-flex items-center gap-2"
          >
            <span className="w-4 h-4 flex items-center justify-center">
              <i className="ri-calendar-line text-sm" />
            </span>
            Or schedule a call with our team
          </Link>
        </motion.div>

        {/* Reassurances */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6"
        >
          {REASSURANCES.map((item) => (
            <div key={item.text} className="flex items-center gap-2">
              <span className="w-4 h-4 flex items-center justify-center text-[#0F9ED9]">
                <i className={`${item.icon} text-sm`} />
              </span>
              <span className="text-xs text-white/45 font-medium">{item.text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
