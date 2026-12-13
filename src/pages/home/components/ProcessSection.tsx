import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

// Review → Improve → Measure, per the TruParcel brand guide.
const STEPS = [
  {
    number: '01',
    icon: 'ri-file-search-line',
    title: 'Review',
    lead: 'We look at what you pay today.',
    description:
      'We review your carrier contracts and shipping invoices to see how your rates compare, where the billing errors are and where the savings sit.',
  },
  {
    number: '02',
    icon: 'ri-shake-hands-line',
    title: 'Improve',
    lead: 'We lower your costs.',
    description:
      'We negotiate better rates and terms with your carriers and file for the eligible refunds we find. Your team stays in control the whole way.',
  },
  {
    number: '03',
    icon: 'ri-line-chart-line',
    title: 'Measure',
    lead: 'We show you the savings.',
    description:
      'We report what you are saving and keep checking your invoices, so the better terms you secured show up on every bill.',
  },
];

export default function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inViewRef = useRef<HTMLDivElement>(null);
  const inView = useInView(inViewRef, { once: true, margin: '-80px' });

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative py-28 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #1D3540 0%, #2E4F5F 50%, #26434F 100%)' }}
    >
      {/* Subtle grid texture overlay */}
      <div
        className="absolute inset-0 z-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(255,255,255,1) 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(255,255,255,1) 40px)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16" ref={inViewRef}>

        {/* Header — centered */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9]">
            How It Works
          </span>
          <h2
            className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Review. Improve. Measure.
          </h2>
          <p className="mt-5 text-base text-white/65 leading-relaxed">
            Three simple steps, starting with your numbers and ending with savings you can see.
          </p>
        </motion.div>

        {/* Steps — horizontal 3-column */}
        <div className="mt-20 relative">
          {/* Horizontal connector line through the circles */}
          <div className="hidden lg:block absolute top-7 left-7 right-[calc(33.333%-3.25rem)] h-px bg-white/20 z-0" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 36 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.65, delay: i * 0.14 }}
                className="relative flex flex-col items-center lg:items-start text-center lg:text-left"
              >
                {/* Icon bubble */}
                <div className="relative z-10 w-14 h-14 flex items-center justify-center rounded-full border border-[#0F9ED9]/50 bg-[#2E4F5F] flex-shrink-0">
                  <i className={`${step.icon} text-[#0F9ED9] text-xl`} />
                </div>

                {/* Text content */}
                <div className="mt-6">
                  <span className="text-xs font-semibold tracking-widest text-[#88CFEC] tabular-nums">
                    {step.number}
                  </span>
                  <h3
                    className="mt-1 text-2xl font-bold text-white leading-snug"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {step.title}
                  </h3>
                  <p className="mt-2 text-base font-semibold text-white/85">{step.lead}</p>
                  <p className="mt-3 text-sm text-white/65 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-20 text-center border-t border-white/10 pt-12"
        >
          <p
            className="text-xl font-bold text-white"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Your first step costs nothing.
          </p>
          <p className="mt-1.5 text-white/65 text-sm">
            No upfront cost. We only earn when you save.
          </p>
          <button
            onClick={() => {
              const el = document.querySelector('#contact');
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="mt-6 px-8 py-3.5 rounded-md bg-[#0F9ED9] text-white font-semibold text-base hover:bg-[#0B85B8] transition-colors duration-200 cursor-pointer whitespace-nowrap"
          >
            Get Your Shipping Savings Review
          </button>
        </motion.div>

      </div>
    </section>
  );
}
