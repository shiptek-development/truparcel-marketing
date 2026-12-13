import type { ReactNode } from 'react';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';

const ITEMS = [
  {
    number: '01',
    icon: 'ri-map-2-line',
    label: 'A Complete Shipping Profile',
    body: 'Before we open a parcel contract negotiation, we analyze how your business actually ships — carrier mix, service levels, zone distribution, package dimensions, and volume patterns. A contract built around your actual profile performs better than a generic rate discount applied across a poorly understood account.',
    accent: null,
  },
  {
    number: '02',
    icon: 'ri-bar-chart-2-line',
    label: 'Market Benchmarks — Real Contracts, Not Tariffs',
    body: 'We compare your current rates and terms against what companies at your spend level and shipping profile are actually achieving. Not published tariffs. Real contracts. That data tells us exactly where your contract underperforms, where the biggest improvements are available, and what to put on the table in the negotiation itself — base rates, surcharge structures, accessorial fees, and service-guarantee terms.',
    accent: null,
  },
  {
    number: '03',
    icon: 'ri-building-4-line',
    label: 'Carrier Relationship Expertise',
    body: 'We know how UPS, FedEx, USPS, and DHL structure their contracts, where they have flexibility, and what levers move the conversation. That knowledge takes years to build. Every TruParcel client has it available from day one — not built up over rounds of trial-and-error negotiations.',
    accent: null,
  },
  {
    number: '04',
    icon: 'ri-shield-star-line',
    label: 'Leverage From Your Audit',
    body: 'If we\'ve been auditing your invoices, we arrive at the negotiation with a documented record of carrier performance against their existing commitments. Carriers negotiate differently when they know you\'ve been tracking every missed guarantee, every billing discrepancy, and every surcharge applied outside your contract terms.',
    accent: 'border-[#0F9ED9]/25 bg-[#0F9ED9]/4',
  },
];

function AnimatedCard({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function WhatWeBringSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section className="bg-white py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 32 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
            What We Bring
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight tracking-tight"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Data, benchmarks, and a clear picture
            <br className="hidden sm:block" />of exactly what your contract
            <br className="hidden sm:block" /><span className="text-[#0F9ED9]">should look like.</span>
          </h2>
          <p className="mt-6 text-base lg:text-lg text-gray-500 leading-relaxed">
            By the time we sit down to handle your parcel contract negotiation, we've already done
            the work most companies skip entirely. Here is what that means in practice.
          </p>
        </motion.div>

        {/* 5-col grid — sticky image left, items right */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">

          {/* Left: sticky image + context note */}
          <AnimatedCard delay={0.1}>
            <div className="lg:col-span-2 lg:sticky lg:top-28">
              <div className="rounded-xl overflow-hidden w-full h-72 lg:h-[460px]">
                <img
                  src="/assets/images/rate-neg-what-we-bring-001-38.webp"
                  alt="TruParcel presenting carrier rate benchmarks and negotiation data to client team"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Context callout */}
              <div className="mt-6 rounded-lg bg-[#F8F9FA] border border-gray-100 p-5">
                <p className="text-sm text-gray-500 leading-relaxed">
                  <strong className="text-gray-900">Nothing left to chance.</strong> Refund auditing, contract analysis, and shipping strategy are complete before we reach the negotiating table — so every conversation is built on a complete picture.
                </p>
                <Link
                  to="/services/contract-negotiation"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F9ED9] hover:text-[#0B85B8] transition-colors cursor-pointer whitespace-nowrap"
                >
                  How contract analysis works
                  <span className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-arrow-right-line text-xs" />
                  </span>
                </Link>
              </div>
            </div>
          </AnimatedCard>

          {/* Right: 4-item list */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            {ITEMS.map((item, i) => (
              <AnimatedCard key={item.number} delay={0.12 + i * 0.09}>
                <div className={`group flex gap-5 p-7 rounded-xl border transition-all duration-200 cursor-default ${item.accent ? item.accent : 'bg-[#F8F9FA] border-gray-100 hover:border-[#0F9ED9]/30 hover:bg-white'}`}>
                  {/* Number */}
                  <div className="flex-shrink-0 pt-0.5">
                    <span
                      className="text-3xl font-bold text-gray-100 group-hover:text-[#0F9ED9]/20 transition-colors duration-200 leading-none"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {item.number}
                    </span>
                  </div>
                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="w-7 h-7 flex items-center justify-center text-[#0F9ED9]">
                        <i className={`${item.icon} text-lg`} />
                      </span>
                      <h3
                        className="text-sm font-semibold text-gray-900"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {item.label}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed">{item.body}</p>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
