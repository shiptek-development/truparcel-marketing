import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const REASSURANCE_ITEMS = [
  { icon: 'ri-shield-check-line', text: 'Performance-based fees. No upfront cost.' },
  { icon: 'ri-lock-2-line', text: 'Everything covered under NDA.' },
  { icon: 'ri-group-line', text: 'Companies spending $500K+ annually on parcel shipping.' },
];

export default function CaseStudiesFooterCta() {
  return (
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
          backgroundImage: `url("/assets/images/cs-footer-cta-bg-30.webp")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(255,255,255,0.3) 39px, rgba(255,255,255,0.3) 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(255,255,255,0.3) 39px, rgba(255,255,255,0.3) 40px)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-16 text-center">

        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#0F9ED9] uppercase mb-6"
        >
          <span className="w-4 h-4 flex items-center justify-center">
            <i className="ri-phone-line text-sm" />
          </span>
          Schedule a consultation
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.07 }}
          className="text-4xl lg:text-[46px] font-bold text-white leading-tight tracking-tight max-w-3xl mx-auto mb-5"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Your parcel spend has a story too.{' '}
          <span className="text-[#0F9ED9]">Let&apos;s find out what&apos;s in it.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.13 }}
          className="text-sm text-gray-300 leading-relaxed max-w-lg mx-auto mb-10"
        >
          TruParcel works with companies spending $500K or more annually on parcel shipping.
          Performance-based fees. No upfront cost. Everything covered under NDA.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.19 }}
          className="flex items-center justify-center gap-5 flex-wrap mb-10"
        >
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-[#0F9ED9] text-white text-sm font-semibold hover:bg-[#0B85B8] transition-colors duration-200 cursor-pointer whitespace-nowrap"
          >
            <span className="w-4 h-4 flex items-center justify-center">
              <i className="ri-calendar-line text-sm" />
            </span>
            Schedule a consultation
          </Link>
        </motion.div>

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
  );
}
