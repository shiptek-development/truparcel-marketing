import { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { CaseStudy } from '../../../../mocks/case-studies';
import CaseStudyExpandedContent from './CaseStudyExpandedContent';

interface Props {
  study: CaseStudy;
  isExpanded: boolean;
  onToggle: () => void;
  onCollapse: () => void;
}

const SERVICE_COLORS: Record<string, string> = {
  'Contract Negotiation': 'bg-[#EAF6FC] text-[#0B85B8]',
  'Cost Analysis': 'bg-gray-100 text-gray-600',
  'Shipping Cost Analysis': 'bg-gray-100 text-gray-600',
  'Parcel Audit': 'bg-amber-50 text-amber-700',
  'Carrier Mix': 'bg-emerald-50 text-emerald-700',
  'Service Optimization': 'bg-violet-50 text-violet-700',
  'Declared Value Optimization': 'bg-[#EAF6FC] text-[#0B85B8]',
  'Rebate Recovery': 'bg-teal-50 text-teal-700',
};

export default function CaseStudyCard({ study, isExpanded, onToggle, onCollapse }: Props) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isExpanded && cardRef.current) {
      setTimeout(() => {
        cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    }
  }, [isExpanded]);

  return (
    <motion.div
      ref={cardRef}
      id={study.id}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4 }}
      className={`rounded-xl border transition-all duration-300 overflow-hidden ${
        isExpanded ? 'border-gray-300' : 'border-gray-200 hover:border-gray-300'
      } bg-white`}
    >
      {/* ── Collapsed header (always visible) ── */}
      <div className="px-7 py-6">

        {/* Top row — industry tag + service tags */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-2 flex-wrap">
            {/* Industry pill */}
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-900 text-white">
              <span className="w-3 h-3 flex items-center justify-center">
                <i className="ri-building-2-line text-[10px]" />
              </span>
              {study.industryLabel}
            </span>

            {/* Service tags */}
            {study.services.map((svc) => (
              <span
                key={svc}
                className={`px-2.5 py-1 rounded-md text-xs font-medium ${SERVICE_COLORS[svc] ?? 'bg-gray-100 text-gray-600'}`}
              >
                {svc}
              </span>
            ))}
          </div>

          {/* Expand toggle icon */}
          <button
            onClick={onToggle}
            aria-expanded={isExpanded}
            aria-label={isExpanded ? 'Collapse case study' : 'Expand case study'}
            className={`w-8 h-8 flex items-center justify-center rounded-lg border transition-all duration-200 cursor-pointer shrink-0 ${
              isExpanded
                ? 'border-gray-300 text-gray-600 bg-gray-50'
                : 'border-gray-200 text-gray-400 hover:border-gray-400 hover:text-gray-700'
            }`}
          >
            <i
              className={`ri-arrow-down-s-line text-base transition-transform duration-300 ${
                isExpanded ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>

        {/* Client descriptor */}
        <p
          className="text-lg font-semibold text-gray-900 mb-5 leading-snug tracking-tight"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {study.clientDescriptor}
        </p>

        {/* Stat blocks */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-5">
          {study.collapsedMetrics.map((metric) => (
            <div key={metric.label} className="bg-gray-50 rounded-lg px-2 sm:px-4 py-3 sm:py-3.5">
              <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-1.5">
                {metric.label}
              </p>
              <p
                className="text-lg sm:text-2xl font-bold text-gray-900 tracking-tight leading-none"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {metric.value}
              </p>
              {metric.sub && (
                <p className="text-xs text-gray-400 mt-1">{metric.sub}</p>
              )}
            </div>
          ))}
        </div>

        {/* Outcome statement */}
        <p className="text-sm text-gray-600 leading-relaxed mb-5 border-l-2 border-[#0F9ED9] pl-4">
          {study.outcomeStatement}
        </p>

        {/* Expand CTA row */}
        <button
          onClick={onToggle}
          data-gtm-case-study={study.id}
          className="flex items-center gap-2 text-sm font-medium text-[#0F9ED9] hover:text-[#0B85B8] transition-colors duration-150 cursor-pointer group"
        >
          {isExpanded ? 'Hide the full case study' : 'Read the full case study'}
          <span className="w-4 h-4 flex items-center justify-center">
            <i
              className={`ri-arrow-down-s-line text-sm transition-transform duration-300 ${
                isExpanded ? 'rotate-180' : 'group-hover:translate-y-0.5'
              }`}
            />
          </span>
        </button>
      </div>

      {/* ── Expanded content ── */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            key="expanded"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.38, ease: [0.4, 0, 0.2, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <CaseStudyExpandedContent study={study} onCollapse={onCollapse} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
