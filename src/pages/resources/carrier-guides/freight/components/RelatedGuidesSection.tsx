import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';

const GUIDES = [
  {
    href: '/resources/carrier-guides/fedex',
    carrier: 'FedEx',
    icon: 'ri-plane-line',
    description:
      'FedEx surcharges, billing errors, the refund claims process, contract structures, and where FedEx outperforms for high-volume shippers.',
  },
  {
    href: '/resources/carrier-guides/ups',
    carrier: 'UPS',
    icon: 'ri-truck-line',
    description:
      'UPS surcharge structures, billing errors, the UPS claims process, and how to approach UPS contract negotiations including earned discount structures.',
  },
  {
    href: '/resources/carrier-guides/regional-carriers',
    carrier: 'Regional Carriers',
    icon: 'ri-map-pin-line',
    description:
      'OnTrac, LSO, Spee-Dee, and other regional parcel carriers — pricing, billing errors, claims, agreements, and when regional carriers belong in your carrier mix.',
  },
];

function GuideCard({ guide, index }: { guide: (typeof GUIDES)[number]; index: number }) {
  const cardRef = useRef<HTMLElement>(null);
  const cardInView = useInView(cardRef, { once: true, margin: '-40px' });
  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 18 }}
      animate={cardInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Link
        to={guide.href}
        className="block group bg-white border border-gray-100 rounded-lg p-6 hover:border-[#0F9ED9]/40 hover:shadow-sm transition-all duration-200 h-full"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 flex items-center justify-center rounded-md bg-[#F8F9FA] border border-gray-100 group-hover:border-[#0F9ED9]/30 group-hover:bg-[#0F9ED9]/5 transition-all duration-200 shrink-0">
            <i className={`${guide.icon} text-[#0F9ED9] text-base`} />
          </div>
          <h3
            className="text-sm font-semibold text-gray-900 group-hover:text-[#0F9ED9] transition-colors duration-150"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {guide.carrier} Carrier Guide
          </h3>
        </div>
        <p className="text-sm text-gray-500 leading-relaxed">{guide.description}</p>
        <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-[#0F9ED9]">
          <span>Read the guide</span>
          <i className="ri-arrow-right-line text-sm" />
        </div>
      </Link>
    </motion.article>
  );
}

export default function RelatedGuidesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section className="bg-white py-20 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
            Carrier Guide Library
          </p>
          <h2
            className="text-2xl lg:text-3xl font-bold text-gray-900 mb-8"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Related Carrier Guides
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {GUIDES.map((guide, i) => (
              <GuideCard key={guide.carrier} guide={guide} index={i} />
            ))}
          </div>

          <div className="mt-6 text-center">
            <Link
              to="/resources/carrier-guides"
              className="inline-flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-[#0F9ED9] transition-colors duration-150"
            >
              <i className="ri-arrow-left-s-line text-base" />
              All carrier guides
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
