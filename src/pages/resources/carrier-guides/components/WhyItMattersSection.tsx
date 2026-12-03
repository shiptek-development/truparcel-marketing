import type { ReactNode } from 'react';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';

function FadeIn({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function WhyItMattersSection() {
  return (
    <section className="bg-[#F8F9FA] py-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left — label + headline */}
          <FadeIn delay={0}>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-5">
              Why It Matters
            </p>
            <h2
              className="text-3xl lg:text-[40px] font-bold text-gray-900 leading-tight tracking-tight max-w-md"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Most companies know their carrier.
              <br />
              <span className="italic font-light text-gray-400">
                Few know their carrier contract.
              </span>
            </h2>

            {/* Decorative rule */}
            <div className="mt-10 flex items-center gap-3">
              <div className="h-px w-8 bg-[#0F9ED9]" />
              <span className="text-xs text-gray-400 font-medium tracking-wide">
                Updated regularly as carrier terms change
              </span>
            </div>
          </FadeIn>

          {/* Right — body copy */}
          <div className="flex flex-col gap-7">
            <FadeIn delay={0.12}>
              <p className="text-base text-gray-500 leading-relaxed">
                Carriers are sophisticated negotiating entities. They understand their own
                pricing structures, surcharge schedules, and contract terms better than most
                of their clients — and they price accordingly. The companies that consistently
                secure favorable terms are the ones that close that knowledge gap before
                they enter a renewal. These guides exist to help close it.
              </p>
            </FadeIn>

            <FadeIn delay={0.22}>
              <p className="text-base text-gray-500 leading-relaxed">
                Carrier knowledge is not static. Surcharge structures change year over year —
                sometimes significantly — and contract frameworks evolve as carriers respond
                to market conditions. A company that understood its{' '}
                <Link
                  to="/resources/carrier-guides/fedex"
                  className="text-gray-700 underline underline-offset-2 decoration-gray-300 hover:text-[#0F9ED9] hover:decoration-[#0F9ED9] transition-colors duration-150"
                >
                  FedEx contract
                </Link>{' '}
                three years ago may not understand it today. These guides are reviewed and
                updated on a rolling basis to reflect current carrier terms.
              </p>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
