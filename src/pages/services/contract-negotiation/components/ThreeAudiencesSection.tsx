import type { ReactNode } from 'react';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const SCENARIOS = [
  {
    number: '01',
    icon: 'ri-file-add-line',
    tag: 'Negotiating for the First Time',
    tagColor: 'text-[#0F9ED9] bg-[#0F9ED9]/10',
    cardAccent: 'bg-[#0F9ED9]/5 border-[#0F9ED9]/20',
    headline: 'You\'ve never had a formal carrier contract. That\'s about to change.',
    body: 'Some companies are shipping significant volume on published tariffs or informal agreements with no contract protections in place. Starting from scratch is an opportunity — there are no legacy terms to work around and no renewal timeline forcing your hand. We build a contract structure from the ground up, benchmarked against what your shipping profile should command, and negotiate with whichever carriers make the most sense for your business.',
    proof: null,
  },
  {
    number: '02',
    icon: 'ri-scales-3-line',
    tag: 'Self-Negotiated, Looking for More',
    tagColor: 'text-gray-600 bg-gray-100',
    cardAccent: 'bg-[#F8F9FA] border-gray-200',
    headline: 'You got a better rate. But how much better could it have been?',
    body: 'Many companies negotiate their own carrier contracts and achieve real savings over standard rates. What they rarely have is visibility into where the ceiling was. Without market benchmarks, a negotiated discount that feels significant may still leave substantial savings uncaptured. We bring the benchmarks, the carrier knowledge, and the process to push the conversation further than it\'s gone before.',
    proof: {
      icon: 'ri-double-quotes-l',
      text: 'Without benchmarks, a negotiated discount that feels significant may still leave substantial savings uncaptured.',
      italic: true,
    },
  },
  {
    number: '03',
    icon: 'ri-calendar-check-line',
    tag: 'Approaching a Renewal',
    tagColor: 'text-[#0F9ED9] bg-[#0F9ED9]/10',
    cardAccent: 'bg-[#0F9ED9]/5 border-[#0F9ED9]/20',
    headline: 'Renewal is your highest point of leverage. Most companies don\'t use it that way.',
    body: 'Carriers invest in retaining existing volume — but renewal is also when they\'re most willing to make concessions to avoid losing it. Coming to renewal with a forensic analysis of your current contract, a clear picture of your shipping profile, and real market benchmarks completely changes the dynamic. We prepare you to walk into renewal with leverage you\'ve never had before — and we stay at the table until the contract reflects it.',
    proof: {
      icon: 'ri-links-line',
      text: 'We stay at the table until the contract reflects it.',
      italic: false,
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
            Where Are You in the Process?
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight tracking-tight max-w-4xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Every negotiation starts somewhere different.
            <br className="hidden sm:block" />
            <span className="text-[#0F9ED9]">We meet you where you are.</span>
          </h2>
        </motion.div>

        {/* Three scenario cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {SCENARIOS.map((s, i) => (
            <AnimatedCard key={s.number} delay={0.1 + i * 0.12}>
              <div className={`relative rounded-xl border p-8 h-full flex flex-col ${s.cardAccent}`}>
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

                {/* Proof callout */}
                {s.proof && (
                  <div className="mt-6 pt-5 border-t border-gray-200/60 flex gap-3 items-start">
                    <span className="w-5 h-5 flex items-center justify-center text-[#0F9ED9] flex-shrink-0 mt-0.5">
                      <i className={`${s.proof.icon} text-base`} />
                    </span>
                    <p className={`text-xs leading-relaxed ${s.proof.italic ? 'text-gray-400 italic' : 'text-[#0F9ED9] font-semibold'}`}>
                      {s.proof.text}
                    </p>
                  </div>
                )}
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
