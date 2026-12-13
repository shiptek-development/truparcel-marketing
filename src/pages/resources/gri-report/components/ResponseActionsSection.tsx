import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ACTIONS = [
  {
    number: '01',
    headline: 'Understand how your contract absorbs the GRI.',
    label: 'Audit your current contract structure',
    body: 'Percentage-off discount contracts mean the dollar impact of the GRI grows every year as the base rate increases. If your contract was negotiated several years ago, the rate it was built on has been compounding upward while your discount structure has stayed static. The first step is understanding exactly how your contract is structured relative to the GRI.',
    icon: 'ri-file-list-3-line',
    link: { label: 'Contract analysis', href: '/services/contract-negotiation' },
  },
  {
    number: '02',
    headline: 'The GRI is not the only thing that changed.',
    label: 'Review surcharge exposure',
    body: 'GRI announcements are accompanied by surcharge adjustments — residential fees, delivery area surcharges, additional handling thresholds. The headline GRI percentage rarely captures the full cost increase. A complete review of surcharge exposure alongside the base rate change gives a more accurate picture of the total impact.',
    icon: 'ri-price-tag-3-line',
    link: { label: 'Rate negotiation', href: '/services/contract-negotiation' },
  },
  {
    number: '03',
    headline: 'Rate increases make billing errors more expensive.',
    label: 'Audit your invoices for billing errors',
    body: 'As base rates increase, the dollar value of billing errors increases proportionally — particularly for percentage-based surcharges like fuel. A GRI is a good trigger to review recent invoices for errors that may have been tolerable at lower rates but are now worth recovering.',
    icon: 'ri-search-eye-line',
    link: { label: 'Refund auditing', href: '/services/invoice-auditing' },
  },
  {
    number: '04',
    headline: 'The GRI resets your negotiating baseline — use it.',
    label: 'Prepare for your next contract negotiation',
    body: 'A GRI announcement is leverage. It gives shippers a natural reason to reopen a conversation with their carrier — and an opportunity to structure a contract that caps the GRI impact or builds in protections for future increases. Companies that approach renewal immediately after a GRI are in a stronger position than those who wait.',
    icon: 'ri-shake-hands-line',
    link: { label: 'Rate negotiation', href: '/services/contract-negotiation' },
  },
];

const SERVICE_LINKS = [
  { label: 'Refund auditing', href: '/services/invoice-auditing' },
  { label: 'Contract analysis', href: '/services/contract-negotiation' },
  { label: 'Rate negotiation', href: '/services/contract-negotiation' },
];

export default function ResponseActionsSection() {
  return (
    <section id="response-actions" className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">

        {/* Section label */}
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#0F9ED9] uppercase mb-5"
        >
          <span className="w-4 h-4 flex items-center justify-center">
            <i className="ri-compass-3-line text-sm" />
          </span>
          What to Do About It
        </motion.span>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.06 }}
          className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight tracking-tight max-w-2xl mb-4"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          The GRI is announced.{' '}
          <span className="text-gray-400 font-light italic">
            Here is what high-volume shippers should do next.
          </span>
        </motion.h2>

        {/* Intro */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-sm text-gray-500 leading-relaxed max-w-xl mb-14"
        >
          The GRI is not negotiable — but its impact on your total shipping cost is. Here are four
          actions worth taking in the weeks following a GRI announcement.
        </motion.p>

        {/* Action items */}
        <div className="flex flex-col gap-0 mb-14">
          {ACTIONS.map((action, i) => (
            <motion.div
              key={action.number}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.09 }}
              className={`flex gap-8 items-start py-9 ${
                i < ACTIONS.length - 1 ? 'border-b border-gray-100' : ''
              }`}
            >
              {/* Number */}
              <div className="shrink-0 w-12 text-right">
                <span
                  className="text-4xl font-bold text-gray-100 select-none"
                  style={{ fontFamily: "'Inter', sans-serif", lineHeight: 1 }}
                >
                  {action.number}
                </span>
              </div>

              {/* Icon */}
              <div className="shrink-0 w-10 h-10 flex items-center justify-center rounded-lg bg-gray-50 border border-gray-200 mt-0.5">
                <span className="w-5 h-5 flex items-center justify-center text-[#0F9ED9]">
                  <i className={`${action.icon} text-base`} />
                </span>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1.5">
                  {action.label}
                </p>
                <h3
                  className="text-lg font-bold text-gray-900 mb-3 leading-snug"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {action.headline}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed max-w-2xl">
                  {action.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Service links strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="flex items-center gap-2 flex-wrap pt-2"
        >
          <span className="text-xs text-gray-400 font-medium mr-1 whitespace-nowrap">
            Explore TruParcel services —
          </span>
          {SERVICE_LINKS.map((link, i) => (
            <span key={link.href} className="flex items-center gap-2">
              <Link
                to={link.href}
                className="text-sm text-[#0F9ED9] hover:text-[#0B85B8] font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                {link.label}
              </Link>
              {i < SERVICE_LINKS.length - 1 && (
                <span className="text-gray-200 text-xs select-none">·</span>
              )}
            </span>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
