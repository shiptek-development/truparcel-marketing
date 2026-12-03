import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { StatsBar } from '@/components/StatsBar.tsx';

export default function ShippingStrategyHeroSection() {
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
            src="/assets/images/shipping-strategy-hero-drone-002-45.webp"
            alt="Aerial drone view of highway interchange and logistics network — TruParcel shipping strategy sees the whole picture"
            className="w-full h-full object-cover object-top"
          />
        </div>
      </motion.div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1D3540]/78 via-[#1D3540]/65 to-[#1D3540]/85 z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1D3540]/55 via-transparent to-transparent z-10" />
      <div className="absolute inset-0 bg-[#1D3540]/20 z-10" />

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
            <i className="ri-route-line text-sm" />
          </span>
          <span className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9]">
            Parcel Shipping Strategy
          </span>
        </motion.div>

        {/* H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="text-3xl sm:text-5xl lg:text-[60px] font-bold text-white max-w-5xl leading-[1.1] tracking-tight"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          A Smarter Parcel Shipping Strategy
          <br className="hidden sm:block" />
          <span className="text-[#0F9ED9]">Starts With Understanding</span>
          <br className="hidden sm:block" />
          How You Actually Ship
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-7 text-base lg:text-xl text-white max-w-2xl leading-relaxed"
        >
          Rising shipping costs aren't always a carrier pricing problem. Often they're a strategy
          problem — carrier mix, packaging dimensions, zone distribution, service levels. TruParcel
          analyzes your full shipping profile to find where smarter decisions reduce cost without
          touching performance.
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
          <p className="text-xs text-white/70 tracking-wide">
            Performance-based &nbsp;·&nbsp; No upfront cost &nbsp;·&nbsp; Works across UPS, FedEx, USPS, DHL, and regional carriers
          </p>
        </motion.div>
      </motion.div>

      {/* Stats bar */}
      <StatsBar />
    </section>
  );
}
