import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const BENEFITS = [
  {
    stat: '20–30%',
    label: 'Average Yearly Savings',
    description:
      'Our clients consistently save between 20–30% on annual parcel spend — and some have seen up to 40% — through a combined approach of refund recovery, contract analysis, and optimized negotiation.',
    icon: 'ri-money-dollar-circle-line',
  },
  {
    stat: '$0',
    label: 'Upfront Cost',
    description:
      'There are no upfront fees to get started. We only earn when you save — which means our incentives are perfectly aligned with yours from day one.',
    icon: 'ri-shield-check-line',
  },
  {
    stat: '100%',
    label: 'Performance-Based',
    description:
      'Every engagement is structured around your business — but the incentive never changes. We earn a share of what we save you, which means the more value we find, the more we earn. Our success is built on yours.',
    icon: 'ri-trophy-line',
  },
  {
    stat: '48h',
    label: 'Audit Turnaround',
    description:
      "Within 48 hours of receiving your data, we deliver an initial savings analysis. You'll know exactly what you stand to gain before making any commitment or signing anything.",
    icon: 'ri-time-line',
  },
];

const DIFFERENTIATORS = [
  {
    icon: 'ri-global-line',
    title: 'We work across all major carriers',
    text: "FedEx, UPS, DHL, USPS, and regional carriers — our expertise isn't limited to one relationship or one contract structure.",
  },
  {
    icon: 'ri-building-4-line',
    title: 'Built for businesses that ship at scale',
    text: 'We work with companies spending $500K or more on parcel annually — businesses where the complexity of carrier relationships is real and the stakes of getting it right are high.',
  },
  {
    icon: 'ri-user-star-line',
    title: 'Direct access to the owners — always',
    text: "Every client has a direct line to the people who built this company. Not a support queue, not an account rep rotation — the owners are personally invested in your results and reachable when it matters.",
  },
  {
    icon: 'ri-map-pin-2-line',
    title: 'We show up in person',
    text: "With three locations across the country, we're happy to meet face to face. Logistics is a relationship business — and we treat it that way.",
  },
  {
    icon: 'ri-eye-line',
    title: 'Continuous monitoring, not a one-time engagement',
    text: 'We stay connected to your invoices and carrier performance long after the contract is signed — filing refund claims, tracking savings, and flagging anything that needs attention.',
  },
  {
    icon: 'ri-lock-line',
    title: 'Your data stays protected',
    text: 'Everything shared with us is covered under a mutual NDA. Your shipping data, contract terms, and business details are never shared outside the engagement.',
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
              The Upside Is Real.
              <br className="hidden sm:block" />
              The Risk Isn&apos;t.
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-sm text-sm text-gray-500 leading-relaxed lg:text-right"
          >
            Most engagements that promise savings are transactional — a one-time event with no skin in the game after. We operate differently. No upfront costs, no vague results, and a fee structure that flexes to fit your business while staying tied entirely to what we save you.
          </motion.p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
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
              <p className="mt-3 text-xs text-gray-500 leading-relaxed">{b.description}</p>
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
            What Makes Us Different
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {DIFFERENTIATORS.map((d) => (
              <div key={d.title} className="flex items-start gap-3">
                <div className="w-8 h-8 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <i className={`${d.icon} text-[#0F9ED9] text-lg`} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#2E4F5F] leading-snug">{d.title}</p>
                  <p className="text-xs text-gray-500 leading-relaxed mt-1">{d.text}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Objection Handling */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {[
            {
              objection: '"We can do this ourselves."',
              icon: 'ri-user-settings-line',
              response:
                "You probably can — and your team is likely already stretched. Carrier contract negotiation is a full-time specialty. We've spent years building the benchmarks, the leverage, and the relationships that let us move faster and further than an internal team working it on the side. The question isn't capability. It's whether it's the best use of your people's time.",
            },
            {
              objection: '"We already have the best rates."',
              icon: 'ri-price-tag-3-line',
              response:
                "That's what most of our clients believed before they worked with us. Carriers don't volunteer better terms — they give you what you negotiate for. We consistently find significant gaps between what clients think they have and what's actually available. If we look and find nothing, you've lost nothing. But that outcome is rare.",
            },
          ].map((item) => (
            <div
              key={item.objection}
              className="rounded-lg border border-gray-200 bg-white p-7 flex flex-col gap-4"
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 flex items-center justify-center flex-shrink-0 rounded-md bg-[#F3F4F5]">
                  <i className={`${item.icon} text-[#0F9ED9] text-lg`} />
                </div>
                <p
                  className="text-base font-bold text-[#2E4F5F] leading-snug pt-1"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {item.objection}
                </p>
              </div>
              <div className="pl-12">
                <p className="text-sm text-gray-500 leading-relaxed">{item.response}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Parallax image accent */}
        <div className="mt-20 relative rounded-lg overflow-hidden h-72 lg:h-96">
          <motion.div className="absolute inset-0 w-full h-full" style={{ y: bgY }}>
            <div className="w-full h-full" style={{ height: '120%', marginTop: '-10%' }}>
              <img
                src="/assets/images/5-25.webp"
                alt="TruParcel team analyzing logistics data"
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
              Anyone can find savings once. We stay until the work is done — and beyond.
            </h4>
          </div>
        </div>
      </div>
    </section>
  );
}
