import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { StatsBar } from '../../../components/StatsBar';


export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section ref={ref} id="hero" className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Parallax background */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{ y: bgY }}
      >
        <div className="w-full h-full" style={{ height: '120%', marginTop: '-10%' }}>
          <img
            src="/assets/images/truparcel-hero-sorting-lines-002-26.webp"
            alt="TruParcel automated parcel sorting assembly lines"
            className="w-full h-full object-cover object-top"
          />
        </div>
      </motion.div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1D3540]/75 via-[#1D3540]/60 to-[#1D3540]/85 z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1D3540]/40 via-transparent to-transparent z-10" />

      {/* Content */}
      <motion.div
        className="relative z-20 flex-1 flex flex-col items-center justify-center text-center px-6 pt-24 pb-16 w-full"
        style={{ y: textY, opacity }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="text-3xl sm:text-5xl lg:text-7xl font-bold text-white max-w-5xl leading-tight tracking-tight"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Your Parcel Spend Is More Negotiable
          <br className="hidden sm:block" />
          <span className="text-[#0F9ED9]">Than You Think.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-6 text-base lg:text-xl text-white/65 max-w-2xl leading-relaxed"
        >
          Parcel logistics is complex. The savings hidden within it can be too. TruParcel partners with you to surface them — through contract audits, refund recovery, and a strategy built around how you actually ship.
          <strong className="text-white/90 font-semibold"> 20–30% average annual savings.</strong>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 items-center justify-center"
        >
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); handleScroll('#contact'); }}
            className="px-8 py-3.5 rounded-md bg-[#0F9ED9] text-white font-semibold text-sm tracking-wide hover:bg-[#0B85B8] transition-all duration-200 cursor-pointer whitespace-nowrap"
          >
            Find my savings
          </a>
          <a
            href="#services"
            onClick={(e) => { e.preventDefault(); handleScroll('#services'); }}
            className="px-8 py-3.5 rounded-md border border-white/30 text-white font-semibold text-sm tracking-wide hover:bg-white/10 transition-all duration-200 cursor-pointer whitespace-nowrap"
          >
            See how it works
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-16 flex flex-col items-center gap-2 cursor-pointer"
          onClick={() => handleScroll('#services')}
        >
          <a href="#services" onClick={(e) => { e.preventDefault(); handleScroll('#services'); }} className="flex flex-col items-center gap-2 group">
            <span className="text-white/40 text-xs tracking-widest uppercase group-hover:text-white/60 transition-colors">Scroll</span>
            <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent group-hover:from-white/60 transition-colors" />
          </a>
        </motion.div>
      </motion.div>

      {/* Stats bar */}
      <StatsBar />
    </section>
  );
}
