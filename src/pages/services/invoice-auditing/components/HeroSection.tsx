import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { StatsBar } from '@/components/StatsBar.tsx';

export default function RefundHeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Parallax background */}
      <motion.div className="absolute inset-0 w-full h-full" style={{ y: bgY }}>
        <div className="w-full" style={{ height: '120%', marginTop: '-10%' }}>
          <img
            src="/assets/images/refund-auditing-hero.webp"
            alt="Aerial view of massive logistics hub and distribution facility"
            className="w-full h-full object-cover object-top"
          />
        </div>
      </motion.div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1D3540]/80 via-[#1D3540]/65 to-[#1D3540]/88 z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1D3540]/50 via-transparent to-transparent z-10" />

      {/* Content */}
      <motion.div
        className="relative z-20 flex-1 flex flex-col items-center justify-center text-center px-6 pt-28 pb-20 w-full"
        style={{ y: textY, opacity }}
      >
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#0F9ED9]/40 bg-[#0F9ED9]/10"
        >
          <span className="w-4 h-4 flex items-center justify-center text-[#0F9ED9]">
            <i className="ri-shield-check-line text-sm" />
          </span>
          <span className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9]">Parcel Invoice Auditing</span>
        </motion.div>

        {/* H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="text-3xl sm:text-5xl lg:text-[64px] font-bold text-white max-w-5xl leading-[1.1] tracking-tight"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Parcel Audit Service That Recovers
          <br className="hidden sm:block" />
          <span className="text-[#0F9ED9]">Money You're Already Owed</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-7 text-base lg:text-xl text-white/60 max-w-2xl leading-relaxed"
        >
          Carrier billing errors are more common than most companies realize. Our parcel audit software
          automatically reviews every invoice, identifies every error, and files every refund claim —
          so you recover what's already yours without lifting a finger.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-10 flex flex-col items-center gap-4"
        >
          <Link
            to="/contact"
            className="px-9 py-4 rounded-md bg-[#0F9ED9] text-white font-semibold text-sm tracking-wide hover:bg-[#0B85B8] transition-all duration-200 cursor-pointer whitespace-nowrap inline-flex items-center gap-2"
          >
            Schedule a consultation
            <span className="w-4 h-4 flex items-center justify-center">
              <i className="ri-arrow-right-line text-sm" />
            </span>
          </Link>
          <p className="text-xs text-white/35 tracking-wide">
            Performance-based &nbsp;·&nbsp; No upfront cost &nbsp;·&nbsp; Results within 48 hours
          </p>
        </motion.div>
      </motion.div>

      {/* Stats bar */}
      <StatsBar />
    </section>
  );
}
