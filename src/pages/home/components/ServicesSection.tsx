import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';

// The two core services, given equal weight per the TruParcel brand guide.
const SERVICES = [
  {
    title: 'Contract Negotiation',
    href: '/services/contract-negotiation',
    icon: 'ri-file-list-3-line',
    intro: 'Pay less on every shipment.',
    description:
      'We review your carrier contracts, compare your rates and surcharges to what similar shippers pay, and negotiate better terms with your carriers. Already negotiated your own? We find what is still on the table.',
    points: ['Better rates and discounts', 'Lower surcharges and fees', 'Terms that fit how you ship'],
  },
  {
    title: 'Invoice Auditing',
    href: '/services/invoice-auditing',
    icon: 'ri-refund-2-line',
    intro: 'Get back what carriers overcharge.',
    description:
      'Carrier billing errors are more common than most companies realize — late deliveries, wrong weights, duplicate charges. We check your invoices, flag the errors and help you recover eligible refunds.',
    points: ['Billing errors identified', 'Eligible refunds recovered', 'Service failures tracked'],
  },
];

export default function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" ref={ref} className="py-28 bg-white w-full">
      <div className="max-w-6xl mx-auto px-6 lg:px-16">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9]">
            What We Do
          </span>
          <h2
            className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2E4F5F] leading-tight"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Two Ways We Lower<br className="hidden sm:block" /> Your Shipping Costs
          </h2>
          <p className="mt-5 text-base text-gray-500 leading-relaxed max-w-2xl">
            Better rates on what you ship next, and money back on what you have already paid.
          </p>
        </motion.div>

        {/* Divider */}
        <div className="mt-12 w-16 h-0.5 bg-[#0F9ED9]" />

        {/* Two equal service cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: index * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="flex flex-col rounded-lg border border-gray-100 bg-[#F3F4F5] p-8 lg:p-10"
            >
              <div className="w-12 h-12 rounded-md bg-white border border-gray-100 flex items-center justify-center">
                <i className={`${service.icon} text-[#0F9ED9] text-2xl`} />
              </div>

              <h3
                className="mt-6 text-2xl font-bold text-[#2E4F5F] tracking-tight"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {service.title}
              </h3>

              <p className="mt-2 text-lg font-semibold text-[#2E4F5F]/80 leading-snug">
                {service.intro}
              </p>

              <p className="mt-4 text-sm text-gray-600 leading-relaxed">
                {service.description}
              </p>

              <ul className="mt-6 flex flex-col gap-2.5">
                {service.points.map((point) => (
                  <li key={point} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="w-4 h-4 flex items-center justify-center flex-shrink-0">
                      <i className="ri-check-line text-[#0F9ED9] text-sm" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <Link
                  to={service.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2E4F5F] hover:text-[#0B85B8] transition-colors duration-200 group"
                >
                  Learn about {service.title.toLowerCase()}
                  <span className="w-4 h-4 flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                    <i className="ri-arrow-right-line" />
                  </span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
