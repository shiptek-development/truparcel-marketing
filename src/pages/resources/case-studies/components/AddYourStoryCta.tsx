import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function AddYourStoryCta() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
      className="mt-16 mb-8"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 px-10 py-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-3">
              Add Your Company
            </p>
            <h2
              className="text-2xl font-bold text-gray-900 leading-snug tracking-tight mb-4"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Your results could be on this page.
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed">
              If your company has worked with TruParcel and you'd like your results documented
              here — without identifying your business by name — we'd be glad to add it. These
              case studies exist to help other businesses recognize the same problem you had.
            </p>
          </div>
          <div className="flex flex-col items-center lg:items-end gap-3 shrink-0">
            <Link
              to="/contact"
              className="px-6 py-3 rounded-md bg-gray-900 text-white text-sm font-semibold hover:bg-gray-800 transition-colors duration-200 cursor-pointer whitespace-nowrap"
            >
              Get in touch
            </Link>
            <p className="text-xs text-gray-400 text-center lg:text-right max-w-[220px] leading-relaxed">
              All case studies are published without identifying client information.
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
