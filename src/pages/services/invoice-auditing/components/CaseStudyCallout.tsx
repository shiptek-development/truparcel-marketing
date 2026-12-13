import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';

const METRICS = [
  { label: 'Annual Parcel Spend', value: '$7M' },
  { label: 'Billing Errors Recovered', value: '$380K' },
  { label: 'Total First-Year Savings', value: '$2M' },
];

export default function CaseStudyCallout() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-24 bg-[#F3F4F5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-16" ref={ref}>
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4"
        >
          Client Result
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          {/* Left — narrative */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.05 }}
          >
            <h2
              className="text-3xl lg:text-4xl font-bold text-[#2E4F5F] leading-tight tracking-tight"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              $380,000 in billing errors —{' '}
              <span className="italic text-[#0F9ED9]">accumulating unnoticed for years.</span>
            </h2>

            <p className="mt-6 text-base text-gray-500 leading-relaxed">
              A national building materials distributor with $7M in annual parcel spend had no invoice
              auditing in place. Billing errors, late delivery refund credits, and misapplied surcharges
              were compounding across thousands of monthly shipments — none of it claimed.
            </p>

            <p className="mt-4 text-base text-gray-500 leading-relaxed">
              TruParcel implemented a continuous audit program across their FedEx and UPS accounts.
              The first year recovered $380,000 in credits the carriers owed but had never been asked to pay.
              That was one of four simultaneous savings streams that brought total first-year savings to $2M.
            </p>

            {/* Pull quote */}
            <div className="mt-8 border-l-2 border-[#0F9ED9] pl-5">
              <p className="text-sm text-gray-600 italic leading-relaxed">
                "We hadn't seriously renegotiated in four years. We assumed there was some room — but not
                $2M worth. The fact that it came from four different directions made it clear this wasn't
                a one-time event."
              </p>
              <p className="mt-2 text-xs font-semibold text-gray-400 tracking-wide uppercase">
                CEO — National Building Materials Distributor
              </p>
            </div>

            <Link
              to="/resources/case-studies#building-materials-distributor"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#0F9ED9] hover:text-[#0B85B8] transition-colors duration-150 group"
            >
              Read the full case study
              <span className="w-4 h-4 flex items-center justify-center transition-transform duration-150 group-hover:translate-x-0.5">
                <i className="ri-arrow-right-line text-sm" />
              </span>
            </Link>
          </motion.div>

          {/* Right — metric cards */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col gap-4"
          >
            {METRICS.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.2 + i * 0.1 }}
                className={`rounded-xl px-8 py-7 flex items-center justify-between gap-6 ${
                  i === 1
                    ? 'bg-[#2E4F5F] border border-[#2E4F5F]'
                    : 'bg-white border border-gray-100'
                }`}
              >
                <p
                  className={`text-sm font-medium leading-snug ${
                    i === 1 ? 'text-white/60' : 'text-gray-500'
                  }`}
                >
                  {m.label}
                </p>
                <p
                  className={`text-3xl font-bold tracking-tight shrink-0 ${
                    i === 1 ? 'text-[#0F9ED9]' : 'text-[#2E4F5F]'
                  }`}
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {m.value}
                </p>
              </motion.div>
            ))}

            {/* Industry tag */}
            <div className="flex items-center gap-2 mt-2 px-1">
              <span className="w-4 h-4 flex items-center justify-center text-gray-300">
                <i className="ri-building-2-line text-sm" />
              </span>
              <span className="text-xs text-gray-400 font-medium">
                Building Materials · 12 Distribution Centers · FedEx + UPS
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
