import { motion } from 'framer-motion';

export default function PageHeader() {
  return (
    <section className="pt-36 pb-0 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Section label */}
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-block text-xs font-semibold tracking-widest text-[#0F9ED9] uppercase mb-5"
        >
          Carrier Guides
        </motion.span>

        {/* H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight tracking-tight max-w-3xl"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          The TruParcel Carrier Guide Library
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-5 text-base text-gray-500 leading-relaxed max-w-2xl"
        >
          Surcharges, billing errors, refund claims, contract structures, and an honest
          assessment of where each carrier performs best and worst — for companies shipping
          at scale.
        </motion.p>

        {/* Hairline separator — connects header to hub section */}
        <div className="mt-10 border-b border-gray-100" />
      </div>
    </section>
  );
}
