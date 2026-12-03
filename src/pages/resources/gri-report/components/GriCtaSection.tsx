import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const REASSURANCE_ITEMS = [
  { icon: 'ri-shield-check-line', text: 'Performance-based fees. No upfront cost.' },
  { icon: 'ri-lock-2-line',       text: 'Everything covered under NDA.' },
  { icon: 'ri-time-line',         text: 'Takes less than 2 minutes.' },
];

// const RELATED_GUIDES = [
//   { label: 'FedEx Carrier Guide', href: '/resources/carrier-guides/fedex', icon: 'ri-flight-takeoff-line' },
//   { label: 'UPS Carrier Guide',   href: '/resources/carrier-guides/ups',   icon: 'ri-truck-line'         },
//   { label: 'All Carrier Guides',  href: '/resources/carrier-guides',        icon: 'ri-book-open-line'     },
// ];

export default function GriCtaSection() {
  return (
    <>
      {/* ── Main CTA block ────────────────────────────────────────────────── */}
      <section
        className="relative py-24 overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #2E4F5F 0%, #26434F 60%, #2E4F5F 100%)',
        }}
      >
        {/* Background image */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("/assets/images/gri-cta-bg-31.webp")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />

        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(255,255,255,0.3) 39px, rgba(255,255,255,0.3) 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(255,255,255,0.3) 39px, rgba(255,255,255,0.3) 40px)',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-16 text-center">

          {/* Label */}
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#0F9ED9] uppercase mb-6"
          >
            <span className="w-4 h-4 flex items-center justify-center">
              <i className="ri-calculator-line text-sm" />
            </span>
            Savings Calculator
          </motion.span>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.07 }}
            className="text-4xl lg:text-[48px] font-bold text-white leading-tight tracking-tight max-w-2xl mx-auto mb-5"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Rates just went up.{' '}
            <span className="text-[#0F9ED9]">Find out how much of that increase is recoverable.</span>
          </motion.h2>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.13 }}
            className="text-sm text-gray-300 leading-relaxed max-w-lg mx-auto mb-10"
          >
            Answer 5 questions and we&apos;ll estimate what your current parcel spend could be
            saving — based on your carriers, spend level, and contract history. Takes less than
            2 minutes.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.19 }}
            className="flex items-center justify-center gap-5 flex-wrap mb-10"
          >
            <Link
              to="/contact"
              className="text-sm text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer whitespace-nowrap underline underline-offset-4 decoration-gray-600 hover:decoration-gray-300"
            >
              Or schedule a call with our team
            </Link>
          </motion.div>

          {/* Reassurance row */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="flex items-center justify-center gap-8 flex-wrap"
          >
            {REASSURANCE_ITEMS.map((item) => (
              <div key={item.text} className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 flex items-center justify-center text-[#0F9ED9]">
                  <i className={`${item.icon} text-xs`} />
                </span>
                <span className="text-xs text-gray-400">{item.text}</span>
              </div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* ── Footer strip — last updated + related guides ──────────────────── */}
      <div className="bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 py-5 flex items-center justify-between flex-wrap gap-4">

          {/* Last updated */}
          <p
            className="text-xs text-gray-400"
            itemProp="dateModified"
            content="2026-01-01"
          >
            <span className="font-medium text-gray-500">Last updated:</span> January 2026 &mdash;
            Surcharge rates, fee amounts, and contract terms are subject to change. Verify current
            figures at{' '}
            <a
              href="https://www.ups.com/us/en/support/shipping-support/shipping-costs-rates/rate-guide.page"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="text-[#0F9ED9] hover:text-[#0B85B8] transition-colors duration-150"
            >
              ups.com
            </a>{' '}
            and{' '}
            <a
              href="https://www.fedex.com/en-us/service-guide.html"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="text-[#0F9ED9] hover:text-[#0B85B8] transition-colors duration-150"
            >
              fedex.com
            </a>{' '}
            before making business decisions.
          </p>

          {/* Related guides */}
          {/*<div className="flex items-center gap-1.5 flex-wrap">*/}
          {/*  <span className="text-xs text-gray-400 font-medium mr-1 whitespace-nowrap">*/}
          {/*    Related —*/}
          {/*  </span>*/}
          {/*  {RELATED_GUIDES.map((g, i) => (*/}
          {/*    <span key={g.href} className="flex items-center gap-1.5">*/}
          {/*      <a*/}
          {/*        href={g.href}*/}
          {/*        className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-[#0F9ED9] transition-colors duration-150 whitespace-nowrap cursor-pointer"*/}
          {/*      >*/}
          {/*        <span className="w-3.5 h-3.5 flex items-center justify-center">*/}
          {/*          <i className={`${g.icon} text-xs`} />*/}
          {/*        </span>*/}
          {/*        {g.label}*/}
          {/*      </a>*/}
          {/*      {i < RELATED_GUIDES.length - 1 && (*/}
          {/*        <span className="text-gray-200 text-xs select-none">·</span>*/}
          {/*      )}*/}
          {/*    </span>*/}
          {/*  ))}*/}
          {/*</div>*/}

        </div>
      </div>
    </>
  );
}
