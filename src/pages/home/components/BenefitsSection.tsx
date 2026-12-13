import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

// Proof points approved for TruParcel (2026-12): the savings stat and the
// performance-based fee. Don't add stats here without verified backing.
const BENEFITS = [
  {
    stat: '20–30%',
    label: 'Average Annual Savings',
    description:
      'Our clients save 20–30% on annual parcel spend on average, and some have saved up to 40%.',
    icon: 'ri-money-dollar-circle-line',
  },
  {
    stat: '$0',
    label: 'Upfront Cost',
    description: 'No fees to get started. We only earn when you save.',
    icon: 'ri-shield-check-line',
  },
  {
    stat: '100%',
    label: 'Performance-Based',
    description: 'Our fee is a share of what we save you. If we find nothing, you pay nothing.',
    icon: 'ri-trophy-line',
  },
];

const DIFFERENTIATORS = [
  {
    icon: 'ri-global-line',
    title: 'All major carriers',
    text: 'UPS, FedEx, USPS, DHL and regional carriers.',
  },
  {
    icon: 'ri-building-4-line',
    title: 'Built for shippers at scale',
    text: 'For businesses spending $500K or more a year on parcel shipping.',
  },
  {
    icon: 'ri-user-star-line',
    title: 'Direct access to the owners',
    text: 'You work with the people who run the company, not a support queue.',
  },
  {
    icon: 'ri-lock-line',
    title: 'Your data stays private',
    text: 'Every engagement starts with a mutual NDA.',
  },
];

export default function BenefitsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const inViewRef = useRef<HTMLDivElement>(null);
  const inView = useInView(inViewRef, { once: true, margin: '-80px' });

  return (
    <section id="why-us" ref={sectionRef} className="relative py-28 bg-[#F3F4F5] overflow-hidden w-full">
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16" ref={inViewRef}>
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="max-w-xl"
          >
            <span className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9]">
              Why TruParcel
            </span>
            <h2
              className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2E4F5F] leading-tight"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Real Savings.
              <br className="hidden sm:block" />
              No Upfront Risk.
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-sm text-base text-gray-600 leading-relaxed lg:text-right"
          >
            You don&apos;t pay to find out what you could save. Our fees are tied entirely to the savings we deliver.
          </motion.p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {BENEFITS.map((b, i) => (
            <motion.div
              key={b.label}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className="p-8 rounded-lg bg-white border border-gray-100 flex flex-col"
            >
              <div className="w-10 h-10 flex items-center justify-center">
                <i className={`${b.icon} text-[#0F9ED9] text-2xl`} />
              </div>
              <div
                className="mt-5 text-4xl font-bold text-[#2E4F5F] whitespace-nowrap"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {b.stat}
              </div>
              <div className="mt-1 text-sm font-semibold text-[#2E4F5F]">{b.label}</div>
              <p className="mt-3 text-sm text-gray-600 leading-relaxed">{b.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Differentiators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="rounded-lg border border-gray-200 bg-white p-5 sm:p-10"
        >
          <h3
            className="text-xl font-bold text-[#2E4F5F] mb-8"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Working With TruParcel
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {DIFFERENTIATORS.map((d) => (
              <div key={d.title} className="flex items-start gap-3">
                <div className="w-8 h-8 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <i className={`${d.icon} text-[#0F9ED9] text-lg`} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#2E4F5F] leading-snug">{d.title}</p>
                  <p className="text-sm text-gray-600 leading-relaxed mt-1">{d.text}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Parallax image accent */}
        <div className="mt-20 relative rounded-lg overflow-hidden h-72 lg:h-96">
          <motion.div className="absolute inset-0 w-full h-full" style={{ y: bgY }}>
            <div className="w-full h-full" style={{ height: '120%', marginTop: '-10%' }}>
              <img
                src="/assets/images/truparcel-team-review-daylight.webp"
                alt="A finance leader reviewing shipping costs with two operations managers"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#2E4F5F]/80 via-[#2E4F5F]/40 to-transparent z-10" />
          <div className="relative z-20 h-full flex flex-col justify-center px-6 sm:px-10 lg:px-16">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9]">Our Approach</p>
            <h4
              className="mt-2 text-2xl lg:text-3xl font-bold text-white max-w-md leading-tight"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Better terms only matter if they show up on your bill. We keep checking.
            </h4>
          </div>
        </div>
      </div>
    </section>
  );
}
