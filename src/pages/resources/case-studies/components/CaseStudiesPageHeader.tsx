import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import type { IndustryTag } from '@/mocks/case-studies.ts';
import { INDUSTRY_FILTERS } from '@/mocks/case-studies.ts';

interface CaseStudiesPageHeaderProps {
  activeFilter: IndustryTag;
  onFilterChange: (filter: IndustryTag) => void;
}

export default function CaseStudiesPageHeader({
  activeFilter,
  onFilterChange,
}: CaseStudiesPageHeaderProps) {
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
          <span className="text-gray-600 font-medium">Case Studies</span>
        </motion.div>

        {/* Section label */}
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#0F9ED9] uppercase mb-5"
        >
          <span className="w-4 h-4 flex items-center justify-center">
            <i className="ri-file-chart-line text-sm" />
          </span>
          Case Studies
        </motion.span>

        {/* H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="text-4xl lg:text-[52px] font-bold text-gray-900 leading-tight tracking-tight max-w-3xl"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Client Case Studies
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18 }}
          className="mt-5 text-base text-gray-500 leading-relaxed max-w-2xl"
        >
          Every engagement is different — different carriers, different contracts, different
          challenges. What these companies have in common is what was found when someone finally
          looked at the whole picture.
        </motion.p>

        {/* Industry filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.26 }}
          className="mt-9 pb-7 flex items-center gap-2 flex-wrap"
          role="tablist"
          aria-label="Filter by industry"
        >
          {INDUSTRY_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => onFilterChange(filter.id)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap border ${
                  isActive
                    ? 'bg-gray-900 text-white border-gray-900'
                    : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400 hover:text-gray-800'
                }`}
                dangerouslySetInnerHTML={{ __html: filter.label }}
              />
            );
          })}
        </motion.div>

      </div>
    </header>
  );
}
