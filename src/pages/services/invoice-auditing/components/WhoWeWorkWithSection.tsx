import type { ReactNode } from 'react';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';

const INDUSTRIES = [
  { icon: 'ri-shopping-cart-2-line', label: 'E-commerce & DTC' },
  { icon: 'ri-cpu-line', label: 'Electronics Distribution' },
  { icon: 'ri-heart-pulse-line', label: 'Cosmetics & Health & Beauty' },
  { icon: 'ri-printer-line', label: 'Commercial Printing' },
  { icon: 'ri-tools-line', label: 'Industrial & B2B Distribution' },
  { icon: 'ri-store-2-line', label: 'Retail & Omnichannel Fulfillment' },
];

const QUALIFIERS = [
  {
    icon: 'ri-coin-line',
    title: 'Designed for $500K+ annual parcel spend',
    body: 'At that volume, billing errors are a predictable, ongoing source of recoverable revenue — not an occasional anomaly.',
  },
  {
    icon: 'ri-stack-line',
    title: 'Volume is what matters',
    body: 'Not company size. Not package dimensions. An e-commerce company sending 10,000 parcels a month may spend more than a much larger business with lower shipment frequency.',
  },
  {
    icon: 'ri-refresh-line',
    title: 'Errors are continuous, so recovery should be too',
    body: 'Carrier billing errors don\'t stop. A one-time audit finds last year\'s errors. Our continuous model finds them every week — before the claim windows close.',
  },
];

function AnimatedItem({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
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

export default function WhoWeWorkWithSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section className="py-28 bg-white">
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
            Who We Work With
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight tracking-tight max-w-3xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Built for businesses where parcel
            <br className="hidden sm:block" />
            <span className="text-[#0F9ED9]">volume is significant.</span>
          </h2>
          <div className="mt-5 flex justify-center">
            <div className="w-12 h-1 rounded-full bg-[#0F9ED9]" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left — qualifiers */}
          <div className="flex flex-col gap-8">
            {QUALIFIERS.map((q, i) => (
              <AnimatedItem key={q.title} delay={i * 0.1}>
                <div className="flex gap-5">
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#0F9ED9]/10 border border-[#0F9ED9]/20 flex-shrink-0">
                    <span className="w-6 h-6 flex items-center justify-center text-[#0F9ED9]">
                      <i className={`${q.icon} text-xl`} />
                    </span>
                  </div>
                  <div>
                    <h3
                      className="text-base font-semibold text-gray-900 mb-2 leading-snug"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {q.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{q.body}</p>
                  </div>
                </div>
              </AnimatedItem>
            ))}

            {/* Spend qualifier callout */}
            <AnimatedItem delay={0.35}>
              <div className="mt-2 p-6 rounded-xl border border-[#0F9ED9]/20 bg-[#0F9ED9]/5">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
                    <span className="w-5 h-5 flex items-center justify-center text-[#0F9ED9]">
                      <i className="ri-information-line text-lg" />
                    </span>
                  </div>
                  <div>
                    <p className="text-sm text-[#2E4F5F] font-semibold mb-1">Not sure if you qualify?</p>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      If you're spending over $500K annually on parcel shipping across any combination of carriers,
                      there's almost certainly recoverable revenue in your invoices. Schedule a consultation and we'll give
                      you a straight answer.
                    </p>
                    <Link
                      to="/contact"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F9ED9] hover:text-[#0B85B8] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Schedule a consultation
                      <span className="w-4 h-4 flex items-center justify-center">
                        <i className="ri-arrow-right-line text-xs" />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </AnimatedItem>
          </div>

          {/* Right — industries + image */}
          <div>
            <AnimatedItem delay={0.1}>
              <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-6">
                Industries we serve
              </p>
              <div className="grid grid-cols-2 gap-4 mb-10">
                {INDUSTRIES.map((industry, i) => (
                  <motion.div
                    key={industry.label}
                    initial={{ opacity: 0, scale: 0.96 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.5, delay: 0.15 + i * 0.07, ease: 'easeOut' }}
                    className="flex items-center gap-3 p-4 rounded-lg border border-gray-100 bg-gray-50 hover:border-[#0F9ED9]/30 hover:bg-[#EAF6FC] transition-colors duration-200"
                  >
                    <div className="w-8 h-8 flex items-center justify-center rounded-md bg-[#0F9ED9]/10 flex-shrink-0">
                      <span className="w-4 h-4 flex items-center justify-center text-[#0F9ED9]">
                        <i className={`${industry.icon} text-sm`} />
                      </span>
                    </div>
                    <span className="text-sm font-medium text-gray-700">{industry.label}</span>
                  </motion.div>
                ))}
              </div>
            </AnimatedItem>

            <AnimatedItem delay={0.2}>
              <div className="rounded-xl overflow-hidden relative" style={{ height: 260 }}>
                <img
                  src="/assets/images/who-we-work-with-warehouse-001-42.webp"
                  alt="High-volume parcel shipping and fulfillment warehouse"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E4F5F]/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-white/90 text-sm font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>
                    High-volume parcel shippers
                  </p>
                  <p className="text-white/50 text-xs mt-1">$500K+ annual parcel spend</p>
                </div>
              </div>
            </AnimatedItem>
          </div>
        </div>
      </div>
    </section>
  );
}
