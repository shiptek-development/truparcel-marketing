import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function InlineCtaBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
      className="my-10 rounded-xl border border-gray-200 bg-white overflow-hidden"
    >
      <div className="px-8 py-8 lg:py-7">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-7">

          {/* Left — copy */}
          <div>
            <p
              className="text-base font-semibold text-gray-900 mb-2 tracking-tight"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Results like these start with a conversation.
            </p>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xl">
              Schedule a 30-minute call with our team. We&apos;ll look at your carriers,
              contracts, and shipping profile and give you a straight answer on what&apos;s
              possible for your business.
            </p>
          </div>

          {/* Right — actions */}
          <div className="flex items-center gap-5 shrink-0">
            <Link
              to="/contact"
              className="px-5 py-2.5 rounded-md bg-gray-900 text-white text-sm font-semibold hover:bg-gray-700 transition-colors duration-200 cursor-pointer whitespace-nowrap"
            >
              Schedule a consultation
            </Link>
          </div>

        </div>
      </div>
    </motion.div>
  );
}
