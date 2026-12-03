import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import type { IndustryTag } from '@/mocks/case-studies.ts';
import { CASE_STUDIES } from '@/mocks/case-studies.ts';
import CaseStudyCard from './CaseStudyCard';
import InlineCtaBanner from './InlineCtaBanner';

interface Props {
  activeFilter: IndustryTag;
}

// Insert inline CTA after this 0-indexed card position (i.e. after the third card)
const CTA_AFTER_INDEX = 2;

export default function CaseStudiesGrid({ activeFilter }: Props) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const visibleStudies =
    activeFilter === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((s) => s.industry === activeFilter);

  const handleToggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">

        {visibleStudies.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <span className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-100 mb-4">
              <i className="ri-file-search-line text-xl text-gray-400" />
            </span>
            <p className="text-base font-semibold text-gray-700 mb-2">
              No case studies yet in this category
            </p>
            <p className="text-sm text-gray-400 max-w-xs leading-relaxed">
              We&apos;re adding new case studies across industries regularly. Check back soon, or
              view all industries to see current results.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            <AnimatePresence mode="popLayout">
              {visibleStudies.map((study, index) => (
                <>
                  <CaseStudyCard
                    key={study.id}
                    study={study}
                    isExpanded={expandedId === study.id}
                    onToggle={() => handleToggle(study.id)}
                    onCollapse={() => setExpandedId(null)}
                  />
                  {index === CTA_AFTER_INDEX && activeFilter === 'all' && (
                    <InlineCtaBanner key="inline-cta" />
                  )}
                </>
              ))}
            </AnimatePresence>

            {/* Future placeholder card — shown only in All industries view */}
            {activeFilter === 'all' && (
              <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50/40 px-8 py-9">
                <div className="flex items-start gap-5">
                  {/* Coming soon badge */}
                  <div className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-100 shrink-0 mt-0.5">
                    <i className="ri-time-line text-gray-400 text-sm" />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-2">
                      Coming Soon
                    </p>
                    <p
                      className="text-base font-semibold text-gray-600 mb-2 tracking-tight"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      More client stories on the way.
                    </p>
                    <p className="text-sm text-gray-400 leading-relaxed max-w-lg">
                      We add new case studies as engagements are completed. Check back or{' '}
                      <Link
                        to="/contact"
                        className="text-gray-500 hover:text-gray-800 underline underline-offset-2 transition-colors duration-150 cursor-pointer"
                      >
                        schedule a call
                      </Link>{' '}
                      to hear directly from our team about recent client results.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
