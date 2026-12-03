import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';

interface GuideCard {
  title: string;
  description: string;
  href: string;
  icon: string;
}

const RELATED_GUIDES: GuideCard[] = [
  {
    title: 'UPS Carrier Guide',
    description:
      'Surcharges, billing errors, contracts, and an honest assessment of UPS for high-volume shippers.',
    href: '/resources/carrier-guides/ups',
    icon: 'ri-map-2-line',
  },
  {
    title: 'USPS Carrier Guide',
    description:
      'How USPS pricing works, where it outperforms private carriers, and what business shippers need to know.',
    href: '/resources/carrier-guides/usps',
    icon: 'ri-government-line',
  },
  {
    title: 'DHL Carrier Guide',
    description:
      'DHL Express contract structures, surcharges, and when DHL makes sense as part of your carrier mix.',
    href: '/resources/carrier-guides/dhl',
    icon: 'ri-earth-line',
  },
];

function RelatedGuideCard({ guide, index }: { guide: GuideCard; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.08 }}
    >
      <Link
        to={guide.href}
        className="group flex flex-col gap-4 p-6 bg-white border border-gray-100 rounded-lg hover:border-gray-300 transition-all duration-200 cursor-pointer"
      >
        {/* Icon + title */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 flex items-center justify-center rounded-md bg-[#F8F9FA] border border-gray-100 shrink-0 group-hover:border-[#0F9ED9]/30 group-hover:bg-[#0F9ED9]/5 transition-all duration-200">
            <i
              className={`${guide.icon} text-gray-400 group-hover:text-[#0F9ED9] text-base transition-colors duration-200`}
            />
          </div>
          <h3
            className="text-sm font-semibold text-gray-900 group-hover:text-[#0F9ED9] transition-colors duration-200"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {guide.title}
          </h3>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-500 leading-relaxed flex-1">
          {guide.description}
        </p>

        {/* Read link — standard anchor for crawlability */}
        <div className="flex items-center gap-1.5 text-sm font-medium text-gray-300 group-hover:text-[#0F9ED9] transition-colors duration-200">
          Read the guide
          <span className="w-4 h-4 flex items-center justify-center">
            <i className="ri-arrow-right-line text-sm" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export default function RelatedGuidesSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-50px' });

  return (
    <section className="bg-white py-20 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-2">
              Related Guides
            </p>
            <h2
              className="text-2xl font-bold text-gray-900 tracking-tight"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Explore other carrier guides
            </h2>
          </div>
          <Link
            to="/resources/carrier-guides"
            className="hidden lg:inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-[#0F9ED9] transition-colors duration-150 whitespace-nowrap"
          >
            View all guides
            <span className="w-4 h-4 flex items-center justify-center">
              <i className="ri-arrow-right-line text-sm" />
            </span>
          </Link>
        </motion.div>

        {/* Cards — 3 columns */}
        <div className="grid grid-cols-3 gap-5">
          {RELATED_GUIDES.map((guide, i) => (
            <RelatedGuideCard key={guide.href} guide={guide} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
