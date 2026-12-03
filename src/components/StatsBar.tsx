import { motion } from 'framer-motion';

const STATS = [
  { value: '20–30%', label: 'Average Annual Savings' },
  { value: '$1B+', label: 'Recovered in Refunds' },
  { value: '100%', label: 'Performance-Based Fees' },
];

/**
 * Shared stats bar used across hero sections site-wide.
 * Rendered at the bottom of a hero section, anchored above the fold.
 */
export function StatsBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.9 }}
      className="relative z-20 w-full border-t border-white/10 bg-black/30 backdrop-blur-sm"
    >
      <div className="grid grid-cols-3">
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            className={`flex flex-col items-center py-4 lg:py-6 px-2 sm:px-4 text-center ${
              i < STATS.length - 1 ? 'border-r border-white/10' : ''
            }`}
          >
            <span
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {stat.value}
            </span>
            <span className="mt-1 text-[10px] sm:text-xs text-white/50 tracking-wide">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
