import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
const ANCHOR_LINKS = [
  { label: '2026 GRI summary', href: '#gri-2026' },
  { label: 'Historical rate data', href: '#historical-data' },
  { label: 'What to do about it', href: '#response-actions' },
  { label: 'Previous reports', href: '#archive' },
  { label: 'FAQ', href: '#faq' },
];

interface GriPageHeaderProps {
  selectedYear: number;
  onSelectYear: (year: number) => void;
}

export default function GriPageHeader({ selectedYear, onSelectYear }: GriPageHeaderProps) {
  const handleYearClick = (year: number) => {
    onSelectYear(year);
    const target = document.getElementById(`year-${year}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      const archive = document.getElementById('archive');
      if (archive) archive.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="pt-36 pb-0 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">

        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex items-center gap-2 text-xs text-gray-400 mb-6"
        >
          <Link to="/" className="hover:text-[#0F9ED9] transition-colors duration-150 cursor-pointer">
            Home
          </Link>
          <span className="w-3 h-3 flex items-center justify-center">
            <i className="ri-arrow-right-s-line text-gray-300" style={{ fontSize: 13 }} />
          </span>
          <Link to="/resources/carrier-guides" className="hover:text-[#0F9ED9] transition-colors duration-150 cursor-pointer">
            Resources
          </Link>
          <span className="w-3 h-3 flex items-center justify-center">
            <i className="ri-arrow-right-s-line text-gray-300" style={{ fontSize: 13 }} />
          </span>
          <span className="text-gray-600 font-medium">GRI Report</span>
        </motion.div>

        {/* Section label */}
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#0F9ED9] uppercase mb-5"
        >
          <span className="w-4 h-4 flex items-center justify-center">
            <i className="ri-bar-chart-line text-sm" />
          </span>
          GRI Report
        </motion.span>

        {/* H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="text-2xl sm:text-4xl lg:text-[52px] font-bold text-gray-900 leading-tight tracking-tight max-w-3xl"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          UPS &amp; FedEx General Rate
          <br className="hidden sm:block" />
          <span className="italic font-light text-gray-400">Increase Report — 2026 Edition</span>
        </motion.h1>

        {/* Subtext */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-5 max-w-2xl"
        >
          <p className="text-base font-semibold text-gray-800 leading-relaxed">
            Carrier rates have spiked more than 70% over the last decade —{' '}
            <span className="text-[#0F9ED9]">nearly double the rate of inflation.</span>
          </p>
          <p className="mt-3 text-base text-gray-500 leading-relaxed">
            Every year UPS and FedEx announce a General Rate Increase — a baseline adjustment to
            their published rates that affects every shipper, negotiated contract or not. This page
            tracks the 2026 GRI, what changed, and how this year&apos;s increase fits into a longer
            pattern of cumulative rate growth that has far outpaced broader economic inflation.
          </p>
        </motion.div>

        {/* GRI definition callout */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28 }}
          className="mt-7 flex items-start gap-4 px-5 py-4 rounded-lg bg-gray-50 border border-gray-200 max-w-2xl"
        >
          <span className="w-5 h-5 flex items-center justify-center text-[#0F9ED9] mt-0.5 shrink-0">
            <i className="ri-question-line text-base" />
          </span>
          <div>
            <p className="text-xs font-semibold text-gray-700 uppercase tracking-widest mb-1.5">
              What is a GRI?
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              A General Rate Increase (GRI) is an annual adjustment to UPS and FedEx&apos;s
              published base rates, typically announced in Q4 and effective in January of the
              following year. GRIs apply to all services — air and ground — and affect both list
              rate shippers and negotiated contract shippers, though the net impact on negotiated
              rates depends on how the contract is structured.
            </p>
          </div>
        </motion.div>

        {/* Year tabs + Download row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.36 }}
          className="mt-7 flex items-center justify-end flex-wrap gap-3 sm:gap-4 pb-7"
        >
          {/* Download button */}
          <a
            href="/assets/pdfs/2026-ShipRx-GRI-Report.pdf"
            download="2026-ShipRx-GRI-Report.pdf"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#0F9ED9] text-white text-sm font-semibold hover:bg-[#0B85B8] transition-colors duration-200 cursor-pointer whitespace-nowrap"
          >
            <span className="w-4 h-4 flex items-center justify-center">
              <i className="ri-download-2-line text-sm" />
            </span>
            Download the 2026 GRI Report PDF
          </a>
        </motion.div>

        {/* Anchor nav */}
        <motion.nav
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.42 }}
          aria-label="Jump to section"
          className="pb-7 border-t border-gray-100 pt-5"
        >
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs text-gray-400 font-medium mr-1 whitespace-nowrap">
              On this page —
            </span>
            {ANCHOR_LINKS.map((link, i) => (
              <span key={link.href} className="flex items-center gap-1.5">
                <a
                  href={link.href}
                  className="text-sm text-gray-500 hover:text-[#0F9ED9] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  {link.label}
                </a>
                {i < ANCHOR_LINKS.length - 1 && (
                  <span className="text-gray-200 text-xs select-none">·</span>
                )}
              </span>
            ))}
          </div>
        </motion.nav>

      </div>
    </header>
  );
}
