import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const DIFFERENTIATORS = [
  {
    number: '01',
    icon: 'ri-database-2-line',
    title: 'We negotiate from a position of knowledge — not hope',
    body: 'Every TruParcel negotiation is backed by a complete shipping profile analysis, real market benchmarks, and documented carrier performance data. We don\'t walk into a carrier conversation without knowing exactly what the contract should look like — and exactly what it will take to get there.',
    link: '/services/contract-negotiation',
    linkText: 'How we build that picture first',
  },
  {
    number: '02',
    icon: 'ri-team-line',
    title: 'Your logistics team stays in control',
    body: 'For companies with a logistics team, we work alongside them — giving them the data, context, and expertise to lead the conversation with confidence. We make them harder to ignore at the carrier table, not redundant. The relationship with the carrier stays yours.',
    link: null,
    linkText: null,
  },
  {
    number: '03',
    icon: 'ri-global-line',
    title: 'We work across all major carriers',
    body: 'UPS, FedEx, USPS, DHL, and regional carriers — our negotiation expertise isn\'t tied to one relationship or one carrier playbook. We understand how each carrier structures concessions, where they have genuine flexibility, and how to use competitive tension across all of them simultaneously.',
    link: null,
    linkText: null,
  },
  {
    number: '04',
    icon: 'ri-radar-line',
    title: 'The relationship continues after the contract is signed',
    body: 'Negotiation is one step in a continuous process. We monitor your invoices through our refund auditing service, track carrier performance against the terms we secured, and flag anything that needs attention — so the contract you negotiated actually delivers what it promised.',
    link: '/services/invoice-auditing',
    linkText: 'Learn about refund auditing',
  },
];

function DifferentiatorCard({ item, index }: { item: typeof DIFFERENTIATORS[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.1, ease: 'easeOut' }}
      className="flex gap-6 p-8 rounded-xl border border-gray-100 bg-white hover:border-[#0F9ED9]/30 transition-colors duration-200 cursor-default"
    >
      <div className="flex-shrink-0">
        <span
          className="text-4xl font-bold text-[#0F9ED9]/20 leading-none select-none"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {item.number}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#0F9ED9]/10 flex-shrink-0">
            <span className="w-4 h-4 flex items-center justify-center text-[#0F9ED9]">
              <i className={`${item.icon} text-base`} />
            </span>
          </div>
          <h3
            className="text-base font-semibold text-gray-900 leading-snug"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {item.title}
          </h3>
        </div>
        <p className="text-sm text-gray-500 leading-relaxed">{item.body}</p>
        {item.link && (
          <a
            href={item.link}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F9ED9] hover:text-[#0B85B8] transition-colors duration-150 cursor-pointer whitespace-nowrap"
          >
            {item.linkText}
            <span className="w-4 h-4 flex items-center justify-center">
              <i className="ri-arrow-right-line text-xs" />
            </span>
          </a>
        )}
      </div>
    </motion.div>
  );
}

export default function WhyTruParcelSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section className="py-28" style={{ background: '#f7f9fb' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-16 lg:gap-24 items-start">
          <motion.div
            ref={headerRef}
            initial={{ opacity: 0, y: 32 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:sticky lg:top-28"
          >
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
              Why TruParcel
            </p>
            <h2
              className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight tracking-tight"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Negotiation is only
              <br />as good as the
              <br />
              <span className="text-[#0F9ED9]">preparation behind it.</span>
            </h2>
            <div className="mt-3 w-12 h-1 rounded-full bg-[#0F9ED9]" />
            <p className="mt-8 text-sm text-gray-500 leading-relaxed max-w-xs">
              Here is what separates a TruParcel negotiation from an in-house conversation with a carrier rep.
            </p>
            <div className="mt-12 rounded-xl overflow-hidden" style={{ height: 260 }}>
              <img
                src="/assets/images/why-truparcel-rateneg-001-39.webp"
                alt="TruParcel presenting carrier negotiation data to client leadership team"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </motion.div>

          <div className="flex flex-col gap-5">
            {DIFFERENTIATORS.map((item, i) => (
              <DifferentiatorCard key={item.number} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
