import type { ReactNode } from 'react';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const SCENARIOS = [
  {
    number: '01',
    icon: 'ri-folder-open-line',
    tag: 'The Unreviewed Contract',
    headline: 'You have a contract. You just haven\'t read all of it.',
    body: 'Most carrier contracts run to dozens of pages. Surcharge schedules, accessorial fee tables, and service guarantee fine print are easy to overlook — and carriers know it. The companies that benefit most from contract analysis are often those who assumed their contract was straightforward.',
    accent: 'bg-[#0F9ED9]/8 border-[#0F9ED9]/20',
    tagColor: 'text-[#0F9ED9] bg-[#0F9ED9]/10',
    proof: null,
  },
  {
    number: '02',
    icon: 'ri-scales-3-line',
    tag: 'The Self-Negotiated Contract',
    headline: 'You negotiated. But did you have benchmarks?',
    body: 'Many companies negotiate their carrier contracts in-house and achieve real savings over published tariffs. What they rarely have is visibility into what companies at comparable volume profiles are actually paying. Without benchmarks, it\'s impossible to know how much further the conversation could have gone.',
    accent: 'bg-[#2E4F5F]/3 border-gray-200',
    tagColor: 'text-gray-600 bg-gray-100',
    proof: {
      icon: 'ri-double-quotes-l',
      text: 'One of our clients negotiated their own FedEx contract before working with us — we found an additional $100,000 in annual savings they hadn\'t captured.',
    },
  },
  {
    number: '03',
    icon: 'ri-calendar-event-line',
    tag: 'The Upcoming Renewal',
    headline: 'Renewal is your best leverage point. Most companies don\'t use it.',
    body: 'Carriers prefer renewals to new negotiations — they require less concession to retain existing volume. But renewal is also when your leverage is highest. Coming to the table with a forensic analysis of your current contract, market benchmarks, and a clear picture of your shipping profile changes the conversation entirely.',
    accent: 'bg-[#0F9ED9]/8 border-[#0F9ED9]/20',
    tagColor: 'text-[#0F9ED9] bg-[#0F9ED9]/10',
    proof: {
      icon: 'ri-links-line',
      text: 'We help companies prepare for renewal so they walk in with leverage they\'ve never had before.',
      isHighlight: true,
    },
  },
];

function AnimatedCard({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function ThreeAudiencesSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section className="bg-[#F8F9FA] py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 32 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-20"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
            Sound Familiar?
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight tracking-tight max-w-4xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Most companies fall into one of three situations.
            <br className="hidden sm:block" />
            <span className="text-[#0F9ED9]">All of them leave savings on the table.</span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {SCENARIOS.map((s, i) => (
            <AnimatedCard key={s.number} delay={0.1 + i * 0.12}>
              <div className={`relative rounded-xl border p-8 h-full flex flex-col ${s.accent}`}>
                {/* Top row */}
                <div className="flex items-start justify-between mb-6">
                  <div className="w-11 h-11 flex items-center justify-center rounded-lg bg-white border border-gray-100">
                    <span className="w-5 h-5 flex items-center justify-center text-[#0F9ED9]">
                      <i className={`${s.icon} text-lg`} />
                    </span>
                  </div>
                  <span
                    className="text-4xl font-bold text-gray-900/6 leading-none"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {s.number}
                  </span>
                </div>

                {/* Tag */}
                <span className={`self-start text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full mb-4 ${s.tagColor}`}>
                  {s.tag}
                </span>

                {/* Headline */}
                <h3
                  className="text-lg font-bold text-gray-900 leading-snug mb-4"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {s.headline}
                </h3>

                {/* Body */}
                <p className="text-sm text-gray-500 leading-relaxed flex-1">{s.body}</p>

                {/* Proof / callout */}
                {s.proof && (
                  <div className={`mt-6 pt-5 border-t border-gray-200/60 flex gap-3 items-start`}>
                    <span className="w-5 h-5 flex items-center justify-center text-[#0F9ED9] flex-shrink-0 mt-0.5">
                      <i className={`${s.proof.icon} text-base`} />
                    </span>
                    <p className={`text-xs leading-relaxed ${s.proof.isHighlight ? 'text-[#0F9ED9] font-semibold' : 'text-gray-400 italic'}`}>
                      {s.proof.text}
                    </p>
                  </div>
                )}
              </div>
            </AnimatedCard>
          ))}
        </div>

        {/* Bottom note */}
        <AnimatedCard delay={0.4}>
          <div className="mt-10 text-center">
            <p className="text-sm text-gray-400 leading-relaxed">
              Not sure which scenario fits? All three are common — and none of them require a bad contract to fix.
            </p>
          </div>
        </AnimatedCard>
      </div>
    </section>
  );
}
