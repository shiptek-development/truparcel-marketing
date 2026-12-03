import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const STEPS = [
  {
    number: '01',
    icon: 'ri-refund-2-line',
    title: 'We start recovering money before anything else.',
    description:
      'The first thing we do is connect to your shipping invoices and begin auditing for carrier billing errors — late deliveries, incorrect charges, duplicates. You don\'t have to wait for a strategy or a negotiation to see results. Money that\'s already owed to you starts coming back from day one. This also gives us an immediate, real-world view of how your carriers are actually performing.',
  },
  {
    number: '02',
    icon: 'ri-file-search-line',
    title: 'We get to know your contract — or help you build one.',
    description:
      'Not every company we work with has a formal carrier contract in place — and that\'s not uncommon. If you do, we go through it clause by clause, benchmarking every term against current industry standards to understand exactly where you stand. If you don\'t, we use this stage to understand your baseline and establish what a contract built around your business should look like.',
  },
  {
    number: '03',
    icon: 'ri-route-line',
    title: 'We learn how your business ships — and find where it can work harder.',
    description:
      'This is where we go deep. We analyze your full shipping profile — carrier mix, packaging, service levels, zones, volume patterns — to find savings you can act on immediately and to build the intelligence that will drive a far stronger negotiation. By the end of this step, we know your parcel spend better than most internal teams do. That\'s intentional.',
  },
  {
    number: '04',
    icon: 'ri-shake-hands-line',
    title: 'We go to the table — and we stay at your side after.',
    description:
      'With everything we\'ve built across the previous steps, we negotiate with your existing carriers, new ones, or a combination — structured entirely around your business. Your team stays in control throughout. Once the contract is in place, we don\'t disappear. We continue monitoring invoices, filing refund claims, and reporting on savings every month. The engagement evolves with your business, not against it.',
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
            What Working With Us<br className="hidden sm:block" />Actually Looks Like
          </h2>
          <p className="mt-5 text-base text-white/55 leading-relaxed">
            From the first conversation to ongoing management, here is what you can expect when you
            engage TruParcel — and why each step is designed the way it is.
          </p>
        </motion.div>

        {/* Steps — horizontal 4-column */}
        <div className="mt-20 relative">
          {/* Horizontal connector line through the circles */}
          <div className="hidden lg:block absolute top-7 left-7 right-[calc(25%-3.25rem)] h-px bg-white/20 z-0" />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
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
                  <h3
                    className="text-base font-bold text-white leading-snug"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm text-white/50 leading-relaxed">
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
          <p className="mt-1.5 text-white/45 text-sm">
            A free analysis is all it takes to find out what&apos;s already yours.
          </p>
          <button
            onClick={() => {
              const el = document.querySelector('#contact');
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="mt-6 px-8 py-3.5 rounded-md bg-[#0F9ED9] text-white font-semibold text-sm hover:bg-[#0B85B8] transition-colors duration-200 cursor-pointer whitespace-nowrap"
          >
            Start Your Free Analysis
          </button>
        </motion.div>

      </div>
    </section>
  );
}
