import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const TESTIMONIALS = [
  {
    quote:
      'We love working with TruParcel. The refunds are great but their platform puts all of our carrier invoices in one place and makes reporting much easier.',
    name: 'Warehouse Manager',
    title: 'Warehouse Manager',
    company: 'Cosmetics',
    initials: 'CO',
    savings: 'Refunds + Reporting',
  },
  {
    quote:
      'We negotiated our contract by ourselves before finding TruParcel. When we had them take a look, they found an additional $100K in savings.',
    name: 'Chief Financial Officer',
    title: 'Chief Financial Officer',
    company: 'Electronics Distributor',
    initials: 'ED',
    savings: '$100K+ Found',
  },
  {
    quote:
      'We were already using another audit company when we were referred to TruParcel. Switching to their platform more than doubled our monthly recovery.',
    name: 'Chief Executive Officer',
    title: 'Chief Executive Officer',
    company: 'Commercial Printing',
    initials: 'CP',
    savings: '2x Monthly Recovery',
  },
];

export default function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setActive((a) => (a + 1) % TESTIMONIALS.length);

  const current = TESTIMONIALS[active];

  return (
    <section id="testimonials" className="py-28 bg-[#2E4F5F] w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-16" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9]">
            Client Stories
          </span>
          <h2
            className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Every parcel spend has a story.<br className="hidden sm:block" />Here are a few of ours.
          </h2>
          <p className="mt-5 text-base text-white/50 max-w-xl mx-auto leading-relaxed">
            No two businesses ship the same way — and no two engagements look identical. What they have in common is what was found when someone finally looked at the whole picture.
          </p>
        </motion.div>

        {/* Testimonial card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 max-w-4xl mx-auto"
        >
          <div className="relative rounded-lg border border-white/10 bg-white/5 p-10 lg:p-14">
            {/* Quote icon */}
            <div className="w-10 h-10 flex items-center justify-center mb-8">
              <i className="ri-double-quotes-l text-[#0F9ED9] text-4xl opacity-60" />
            </div>

            {/* Quote text with animation */}
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.45 }}
                className="text-lg lg:text-xl text-white/85 leading-relaxed italic"
              >
                &ldquo;{current.quote}&rdquo;
              </motion.blockquote>
            </AnimatePresence>

            {/* Author */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`author-${active}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="mt-8 flex items-center justify-between flex-wrap gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#0F9ED9]/20 border border-[#0F9ED9]/30">
                    <span
                      className="text-sm font-bold text-[#0F9ED9]"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {current.initials}
                    </span>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{current.title}</div>
                    <div className="text-xs text-white/50">{current.company}</div>
                  </div>
                </div>
                <div className="px-4 py-1.5 rounded-full bg-[#0F9ED9]/15 border border-[#0F9ED9]/25">
                  <span className="text-xs font-semibold text-[#0F9ED9]">{current.savings}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-between">
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    i === active ? 'w-8 bg-[#0F9ED9]' : 'w-3 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <div className="flex gap-3">
              <button
                onClick={prev}
                className="w-10 h-10 flex items-center justify-center rounded-full border border-white/20 text-white/60 hover:border-white/40 hover:text-white transition-colors duration-200 cursor-pointer"
                aria-label="Previous testimonial"
              >
                <i className="ri-arrow-left-s-line text-lg" />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 flex items-center justify-center rounded-full border border-white/20 text-white/60 hover:border-white/40 hover:text-white transition-colors duration-200 cursor-pointer"
                aria-label="Next testimonial"
              >
                <i className="ri-arrow-right-s-line text-lg" />
              </button>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
