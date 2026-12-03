import { motion } from 'framer-motion';

const ARCHIVE_ROWS = [
  { year: 2026, ups: '5.9%', fedex: '5.9%', id: '2026', hasReport: true  },
  { year: 2025, ups: '5.9%', fedex: '5.9%', id: '2025', hasReport: true  },
  // { year: 2024, ups: '5.9%', fedex: '5.9%', id: 'year-2024', hasReport: false },
  // { year: 2023, ups: '6.9%', fedex: '6.9%', id: 'year-2023', hasReport: false },
  // { year: 2022, ups: '5.9%', fedex: '5.9%', id: 'year-2022', hasReport: false },
];

export default function ArchiveSection() {
  return (
    <section id="archive" className="py-20 bg-gray-50/40 border-t border-gray-100">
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
            <i className="ri-archive-line text-sm" />
          </span>
          GRI Report Archive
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
          Previous GRI reports —{' '}
          <span className="text-gray-400 font-light italic">download by year.</span>
        </motion.h2>

        {/* Intro */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-sm text-gray-500 leading-relaxed max-w-xl mb-10"
        >
          Every annual GRI report TruParcel has published is available below. Use the historical
          data to understand how rate increases have compounded and to prepare for contract
          negotiations.
        </motion.p>

        {/* Archive table */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.14 }}
          className="rounded-xl border border-gray-200 overflow-hidden mb-5"
        >
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-900">
                <th className="text-left px-6 py-4 text-xs font-semibold text-white uppercase tracking-widest w-24">
                  Year
                </th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-widest">
                  UPS GRI
                </th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-widest">
                  FedEx GRI
                </th>
                <th className="text-right px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-widest">
                  Download
                </th>
              </tr>
            </thead>
            <tbody>
              {ARCHIVE_ROWS.map((row, i) => {
                const isCurrent = row.year === 2026;
                return (
                  <tr
                    key={row.year}
                    id={row.id}
                    className={`border-b border-gray-50 last:border-0 transition-colors duration-150 ${
                      isCurrent
                        ? 'bg-[#0F9ED9]/5'
                        : i % 2 === 0
                        ? 'bg-white'
                        : 'bg-gray-50/60'
                    }`}
                  >
                    {/* Year */}
                    <td className="px-6 py-4">
                      <span
                        className={`font-bold text-base ${
                          isCurrent ? 'text-[#0F9ED9]' : 'text-gray-800'
                        }`}
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {row.year}
                      </span>
                      {isCurrent && (
                        <span className="ml-2 text-[10px] font-semibold text-[#0F9ED9] uppercase tracking-wide bg-[#0F9ED9]/10 px-1.5 py-0.5 rounded-full">
                          Current
                        </span>
                      )}
                    </td>

                    {/* UPS GRI */}
                    <td className="px-6 py-4 text-gray-700 font-mono text-xs">
                      {row.ups}
                    </td>

                    {/* FedEx GRI */}
                    <td className="px-6 py-4 text-gray-700 font-mono text-xs">
                      {row.fedex}
                    </td>

                    {/* Download */}
                    <td className="px-6 py-4 text-right">
                      {row.hasReport ? (
                        <a
                          href={`/assets/pdfs/${row.year}-ShipRx-GRI-Report.pdf`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F9ED9] hover:text-[#0B85B8] transition-colors duration-150 cursor-pointer whitespace-nowrap"
                          rel="nofollow"
                        >
                          <span className="w-3.5 h-3.5 flex items-center justify-center">
                            <i className="ri-download-2-line text-xs" />
                          </span>
                          Download PDF
                        </a>
                      ) : (
                        <span className="text-xs text-gray-300">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </motion.div>

        {/* Note below table */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="flex items-start gap-2.5"
        >
          <span className="w-3.5 h-3.5 flex items-center justify-center text-gray-400 mt-0.5 shrink-0">
            <i className="ri-information-line text-xs" />
          </span>
          <p className="text-xs text-gray-400 leading-relaxed">
            GRI reports cover announced changes to UPS and FedEx base rates, surcharge
            adjustments, and fee changes effective January of each year.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
