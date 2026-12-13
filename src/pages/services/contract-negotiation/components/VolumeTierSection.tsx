import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const TIERS = [
  {
    spend: 'Under $500K',
    leverage:
      'Smaller annual volume means less raw leverage — so the gains come from benchmarking and surcharge cleanup rather than headline base-rate cuts. This is where knowing the market rate for your profile matters most.',
    range: '5–15%',
  },
  {
    spend: '$500K – $1M',
    leverage:
      'Enough volume to matter to a carrier, but rarely enough that you feel it on your own. Competitive tension between carriers starts to move base rates here, not just accessorials.',
    range: '10–20%',
  },
  {
    spend: '$1M – $5M',
    leverage:
      'Volume becomes a genuine asset. Tier thresholds, earned-discount structures, and surcharge concessions are all on the table — and how your volume is distributed across carriers becomes a negotiating lever in itself.',
    range: '15–30%',
  },
  {
    spend: '$5M+',
    leverage:
      'At this level the contract is bespoke. Base rates, minimums, guarantees, and accessorials are negotiated as one package, and a single point of improvement compounds across millions of shipments.',
    range: 'up to 40%',
  },
];

function AnimatedRow({ item, index }: { item: typeof TIERS[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 14 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.07, ease: 'easeOut' }}
      className="grid grid-cols-[1fr_2.4fr_0.9fr] border-b border-gray-100 last:border-b-0 hover:bg-[#EAF6FC] transition-colors duration-200"
    >
      <div className="py-6 px-8 flex items-center border-r border-gray-100">
        <span
          className="text-sm font-semibold text-gray-900 leading-snug"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {item.spend}
        </span>
      </div>
      <div className="py-6 px-8 flex items-center border-r border-gray-100">
        <p className="text-sm text-gray-500 leading-relaxed">{item.leverage}</p>
      </div>
      <div className="py-6 px-8 flex items-center justify-center">
        <span
          className="text-base font-bold text-[#0F9ED9]"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {item.range}
        </span>
      </div>
    </motion.div>
  );
}

export default function VolumeTierSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section className="py-28 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 32 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9] mb-4">
            How Volume Shapes Leverage
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-4">
            <h2
              className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight tracking-tight max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              What you ship determines
              <br />
              <span className="text-[#0F9ED9]">what you can negotiate.</span>
            </h2>
            <p className="text-base text-gray-400 max-w-md leading-relaxed lg:text-right">
              Annual parcel spend changes where your leverage comes from — and how far a negotiation can move your rates.
            </p>
          </div>
          <div className="w-12 h-1 rounded-full bg-[#0F9ED9] mb-14" />
        </motion.div>

        <div className="rounded-xl border border-gray-200 overflow-hidden bg-white">
          <div className="grid grid-cols-[1fr_2.4fr_0.9fr] bg-[#2E4F5F]">
            <div className="py-4 px-8 text-xs font-semibold tracking-widest uppercase text-white/50">
              Annual Parcel Spend
            </div>
            <div className="py-4 px-8 text-xs font-semibold tracking-widest uppercase text-white/50 border-l border-white/10">
              Where Your Leverage Comes From
            </div>
            <div className="py-4 px-8 text-xs font-semibold tracking-widest uppercase text-white/50 border-l border-white/10 text-center">
              Typical Savings
            </div>
          </div>
          <div>
            {TIERS.map((item, i) => (
              <AnimatedRow key={item.spend} item={item} index={i} />
            ))}
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 text-xs text-gray-400 text-center leading-relaxed max-w-3xl mx-auto"
        >
          Ranges are illustrative, not a guarantee. TruParcel clients see 20–30% in annual savings on average, and up to 40% in some engagements. Actual results depend on your current contract, carrier mix, and shipping profile. Our fees are tied entirely to the savings we generate — there is no upfront cost.
        </motion.p>
      </div>
    </section>
  );
}
