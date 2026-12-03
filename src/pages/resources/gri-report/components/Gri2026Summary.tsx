import { motion } from 'framer-motion';

const CARRIER_CARDS = [
  {
    name: 'UPS',
    logo: 'ri-truck-line',
    gri: '5.9%',
    services: 'Air &amp; Ground',
    effective: 'January 2026',
    downloadLabel: 'Download 2026 UPS GRI Report PDF',
    accentColor: '#1a1a1a',
    badgeColor: 'bg-gray-900 text-white',
  },
  {
    name: 'FedEx',
    logo: 'ri-flight-takeoff-line',
    gri: '5.9%',
    services: 'Air &amp; Ground',
    effective: 'January 2026',
    downloadLabel: 'Download 2026 FedEx GRI Report PDF',
    accentColor: '#4D148C',
    badgeColor: 'bg-[#0F9ED9] text-white',
  },
];

const ROWS = [
  {
    label: 'Ground Residential Fee',
    ups: '$6.10 → $6.50',
    fedex: '$5.95 → $6.45',
  },
  {
    label: 'Ground Commercial Minimum Charge',
    ups: '$11.32 → $11.99',
    fedex: '$11.32 → $11.99',
  },
  {
    label: 'Ground Residential Minimum Total',
    ups: '$18.49',
    fedex: '$18.44',
  },
];

export default function Gri2026Summary() {
  return (
    <section id="gri-2026" className="py-20 bg-white">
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
            <i className="ri-focus-2-line text-sm" />
          </span>
          2026 at a Glance
        </motion.span>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.06 }}
          className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight tracking-tight max-w-2xl mb-12"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Both carriers raised rates by 5.9% in 2026 —{' '}
          <span className="text-gray-400 font-light italic">
            for the third consecutive year.
          </span>
        </motion.h2>

        {/* Carrier cards */}
        <div className="grid grid-cols-2 gap-6 mb-14">
          {CARRIER_CARDS.map((card, i) => (
            <motion.div
              key={card.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              className="rounded-xl border border-gray-200 bg-white overflow-hidden"
            >
              {/* Card header */}
              <div className="px-7 pt-7 pb-5 border-b border-gray-100">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {card.name}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${card.badgeColor}`}>
                    2026 GRI
                  </span>
                </div>
                <div className="flex items-end gap-1.5">
                  <span className="text-5xl font-bold text-gray-900" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {card.gri}
                  </span>
                  <span className="text-sm text-gray-400 mb-2 font-medium">increase</span>
                </div>
              </div>

              {/* Card details */}
              <div className="px-7 py-5 flex flex-col gap-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Services affected</span>
                  <span className="font-medium text-gray-700" dangerouslySetInnerHTML={{ __html: card.services }} />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Effective date</span>
                  <span className="font-medium text-gray-700">{card.effective}</span>
                </div>
                <div className="pt-2 border-t border-gray-100 mt-1">
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-sm text-[#0F9ED9] hover:text-[#0B85B8] font-medium transition-colors duration-150 cursor-pointer"
                  >
                    <span className="w-4 h-4 flex items-center justify-center">
                      <i className="ri-download-2-line text-sm" />
                    </span>
                    {card.downloadLabel}
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Key fee changes table */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.14 }}
          className="mb-14 rounded-xl border border-gray-200 overflow-hidden"
        >
          <div className="px-6 py-4 bg-gray-900">
            <p className="text-sm font-semibold text-white">Key fee changes — 2026</p>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-widest w-1/2">
                  Fee
                </th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-widest w-1/4">
                  UPS
                </th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-widest w-1/4">
                  FedEx
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, i) => (
                <tr
                  key={row.label}
                  className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                >
                  <td className="px-6 py-3.5 text-gray-700 font-medium">{row.label}</td>
                  <td className="px-6 py-3.5 text-gray-600 font-mono text-xs">{row.ups}</td>
                  <td className="px-6 py-3.5 text-gray-600 font-mono text-xs">{row.fedex}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Editorial commentary */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="max-w-3xl flex flex-col gap-7"
        >
          {/* Paragraph 1 — The headline number */}
          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-2.5">
              The headline number
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Both carriers announced a 5.9% GRI for 2026 — matching each other exactly, as they
              have for the prior two years. This follows the 6.9% increase in 2023. The 5.9%
              figure is the headline, but it understates total cost impact for most shippers. For a
              company spending $1M annually on parcel shipping, a 5.9% GRI represents approximately
              $59,000 in additional annual spend if nothing changes. That is the baseline impact —
              before surcharge adjustments, accessorial fee changes, and any dimensional weight
              threshold revisions are factored in.
            </p>
          </div>

          {/* Paragraph 2 — What the GRI affects */}
          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-2.5">
              What the GRI actually affects
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              The GRI does not apply identically to every shipper. For list rate shippers it
              applies directly to published rates. For negotiated contract shippers the impact
              depends on how discounts are structured — percentage-off discounts mean the dollar
              impact of the GRI increases proportionally as the base rate increases. Beyond the
              headline percentage, the 2026 rate changes include specific fee adjustments that
              affect nearly every residential delivery: the ground residential delivery fee
              increased from $5.95 to $6.45 for FedEx and from $6.10 to $6.50 for UPS. The ground
              commercial minimum charge increased from $11.32 to $11.99 for both carriers.
              Ground residential minimum totals reached $18.44 for FedEx and $18.49 for UPS.
            </p>
          </div>

          {/* Paragraph 3 — The pattern */}
          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-2.5">
              The pattern worth noting
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              UPS and FedEx have matched each other&apos;s GRI percentage exactly for four
              consecutive years. This is not coincidental — it reflects the duopolistic structure
              of the U.S. parcel carrier market. Shippers who assume switching carriers will solve
              the GRI problem are working with an incomplete picture. Both carriers will raise
              rates again next year, likely by a similar percentage. The more productive question
              is how the contract is structured relative to the GRI, and whether the current rate
              reflects the shipper&apos;s actual leverage. The GRI is the annual reset that makes
              contract structure — and the timing of contract renegotiation — the primary lever
              available to high-volume shippers.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
