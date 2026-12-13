import type { ReactNode } from 'react';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';

const SERVICES = [
  { label: 'Refund auditing', href: '/services/invoice-auditing', icon: 'ri-refund-2-line' },
  { label: 'Contract analysis', href: '/services/contract-negotiation', icon: 'ri-file-list-3-line' },
  { label: 'Shipping strategy', href: '/services/contract-negotiation', icon: 'ri-route-line' },
  { label: 'Rate negotiation', href: '/services/contract-negotiation', icon: 'ri-price-tag-3-line' },
];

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

export default function HowWeUseItSection() {
  return (
    <section className="bg-white py-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left — label + headline */}
          <FadeIn delay={0}>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-5">
              How We Use It
            </p>
            <h2
              className="text-3xl lg:text-[40px] font-bold text-gray-900 leading-tight tracking-tight"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Knowledge is the foundation.{' '}
              <span className="italic font-light text-gray-400">
                Optimization is what we build on top of it.
              </span>
            </h2>
          </FadeIn>

          {/* Right — paragraph + service links */}
          <div className="flex flex-col gap-8">
            <FadeIn delay={0.12}>
              <p className="text-base text-gray-500 leading-relaxed">
                Understanding how carriers price, structure contracts, and handle billing
                is the prerequisite for every service TruParcel provides. TruParcel
                applies that deep carrier expertise across{' '}
                <Link
                  to="/services/invoice-auditing"
                  className="text-gray-700 underline underline-offset-2 decoration-gray-300 hover:text-[#0F9ED9] hover:decoration-[#0F9ED9] transition-colors duration-150"
                >
                  refund auditing
                </Link>
                ,{' '}
                <Link
                  to="/services/contract-negotiation"
                  className="text-gray-700 underline underline-offset-2 decoration-gray-300 hover:text-[#0F9ED9] hover:decoration-[#0F9ED9] transition-colors duration-150"
                >
                  contract analysis
                </Link>
                ,{' '}
                <Link
                  to="/services/contract-negotiation"
                  className="text-gray-700 underline underline-offset-2 decoration-gray-300 hover:text-[#0F9ED9] hover:decoration-[#0F9ED9] transition-colors duration-150"
                >
                  shipping strategy
                </Link>
                , and{' '}
                <Link
                  to="/services/contract-negotiation"
                  className="text-gray-700 underline underline-offset-2 decoration-gray-300 hover:text-[#0F9ED9] hover:decoration-[#0F9ED9] transition-colors duration-150"
                >
                  rate negotiation
                </Link>
                . The guides explain how carriers work — TruParcel puts that knowledge
                to work for clients.
              </p>
            </FadeIn>

            {/* Service links as discrete rows */}
            <FadeIn delay={0.22}>
              <div className="flex flex-col gap-0 border border-gray-100 rounded-lg overflow-hidden">
                {SERVICES.map((svc, i) => (
                  <Link
                    key={svc.href}
                    to={svc.href}
                    className={`flex items-center justify-between px-5 py-4 group hover:bg-gray-50 transition-colors duration-150 cursor-pointer ${
                      i < SERVICES.length - 1 ? 'border-b border-gray-100' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 flex items-center justify-center rounded-md bg-gray-50 border border-gray-100 group-hover:border-[#0F9ED9]/30 group-hover:bg-[#0F9ED9]/5 transition-all duration-150">
                        <i className={`${svc.icon} text-gray-400 group-hover:text-[#0F9ED9] text-sm transition-colors duration-150`} />
                      </span>
                      <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors duration-150 capitalize">
                        {svc.label}
                      </span>
                    </div>
                    <span className="w-5 h-5 flex items-center justify-center text-gray-300 group-hover:text-[#0F9ED9] transition-colors duration-150">
                      <i className="ri-arrow-right-line text-sm" />
                    </span>
                  </Link>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
