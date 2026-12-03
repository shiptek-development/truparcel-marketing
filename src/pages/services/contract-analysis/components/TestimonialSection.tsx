import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function TestimonialSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-24 bg-[#2E4F5F] relative overflow-hidden">
      {/* Subtle dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #ffffff 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Ghost quote mark */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white/[0.03] select-none pointer-events-none"
        style={{ fontSize: '40rem', fontFamily: "'Inter', sans-serif", lineHeight: 1 }}
        aria-hidden="true"
      >
        &ldquo;
      </div>

      <div className="max-w-5xl mx-auto px-6 lg:px-16 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center"
        >
          {/* Opening icon */}
          <div className="flex justify-center mb-10">
            <div className="w-12 h-12 flex items-center justify-center rounded-full border border-[#0F9ED9]/30 bg-[#0F9ED9]/10">
              <span className="w-6 h-6 flex items-center justify-center text-[#0F9ED9]">
                <i className="ri-double-quotes-l text-xl" />
              </span>
            </div>
          </div>

          {/* Quote */}
          <blockquote
            className="text-2xl lg:text-4xl font-bold text-white leading-snug lg:leading-tight tracking-tight"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            We negotiated our contract by ourselves before finding TruParcel. When we had them take a look,{' '}
            <span className="text-[#0F9ED9]">
              they found an additional $100K in savings.
            </span>
          </blockquote>

          {/* Rule */}
          <div className="mt-10 flex justify-center">
            <div className="w-16 h-px bg-[#0F9ED9]/50" />
          </div>

          {/* Attribution */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
            className="mt-8 flex flex-col items-center gap-2"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#0F9ED9]/20 border border-[#0F9ED9]/30">
                <span className="w-5 h-5 flex items-center justify-center text-[#0F9ED9]">
                  <i className="ri-user-line text-sm" />
                </span>
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-white">Chief Financial Officer</p>
                <p className="text-xs text-white/40">Electronics Distributor</p>
              </div>
            </div>
          </motion.div>

          {/* Context note for self-negotiated audience */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-10 text-xs text-white/25 tracking-wide"
          >
            Negotiated your own contract? It's a starting point, not a ceiling.{' '}{' '}
            to see what's still on the table.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
