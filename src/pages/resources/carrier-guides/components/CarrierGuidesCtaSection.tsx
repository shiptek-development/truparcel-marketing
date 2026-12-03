import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function CarrierGuidesCtaSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="relative py-28 overflow-hidden bg-[#1D3540]" id="cta">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/assets/images/carrier-guides-cta-bg-v1-27.webp"
          alt="Aerial view of logistics and parcel shipping infrastructure"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-[#1D3540]/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1D3540]/70 via-transparent to-[#1D3540]/50" />
      </div>

      {/* Dot grid texture */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #ffffff 1px, transparent 0)',
          backgroundSize: '36px 36px',
        }}
      />

      <div
        ref={ref}
        className="relative z-10 max-w-3xl mx-auto px-6 lg:px-16 text-center"
      >
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mb-7 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#0F9ED9]/40 bg-[#0F9ED9]/10"
        >
          <span className="w-4 h-4 flex items-center justify-center text-[#0F9ED9]">
            <i className="ri-customer-service-2-line text-sm" />
          </span>
          <span className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9]">
            Talk to Our Team
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="text-3xl lg:text-[48px] font-bold text-white leading-tight tracking-tight"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Have a question about your carrier
          <br />
          <span className="text-[#0F9ED9]">that isn&apos;t answered here?</span>
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-6 text-base text-white/55 leading-relaxed max-w-xl mx-auto"
        >
          Schedule a 30-minute call with our team. We&apos;ll look at your specific carriers,
          contracts, and shipping profile and give you a straight answer on where
          the opportunities are.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.36 }}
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
          transition={{ duration: 0.6, delay: 0.52 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-6"
        >
          {[
            { icon: 'ri-time-line', text: '30 minutes, no prep required' },
            { icon: 'ri-percent-line', text: 'Performance-based fees' },
            { icon: 'ri-lock-line', text: 'Covered under NDA' },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-2">
              <span className="w-4 h-4 flex items-center justify-center text-[#0F9ED9]">
                <i className={`${item.icon} text-sm`} />
              </span>
              <span className="text-xs text-white/40 font-medium">{item.text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
