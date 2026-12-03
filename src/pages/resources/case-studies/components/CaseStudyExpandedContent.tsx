import { Link } from 'react-router-dom';
import type { CaseStudy } from '../../../../mocks/case-studies';

interface Props {
  study: CaseStudy;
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

function SectionLabel({ label }: { label: string }) {
  return (
    <p className="text-[10px] font-bold tracking-widest text-[#0F9ED9] uppercase mb-3">
      {label}
    </p>
  );
}

function Divider() {
  return <div className="border-t border-gray-200 mb-10" />;
}

export default function CaseStudyExpandedContent({ study, onCollapse }: Props) {
  const hasChallengeBlocks = study.challengeBlocks && study.challengeBlocks.length > 0;

  return (
    <div className="border-t border-gray-100 bg-gray-50/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-8 py-6 sm:py-10">

        {/* Section A — The client */}
        <section className="mb-10">
          <SectionLabel label="The Client" />
          <p className="text-sm text-gray-600 leading-7">{study.clientSection}</p>
        </section>

        <Divider />

        {/* Section B — The challenge */}
        <section className="mb-10">
          <SectionLabel label="The Challenge" />
          {hasChallengeBlocks ? (
            <div className="flex flex-col gap-7">
              {study.challengeBlocks!.map((block, bi) => (
                <div key={bi}>
                  <p className="text-sm font-semibold text-gray-800 leading-7 mb-2">
                    {block.headline}
                  </p>
                  <div className="flex flex-col gap-3">
                    {block.paragraphs.map((para, pi) => (
                      <p key={pi} className="text-sm text-gray-600 leading-7">{para}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {study.challengeHeadline && (
                <p className="text-sm font-semibold text-gray-800 leading-7">
                  {study.challengeHeadline}
                </p>
              )}
              {study.challengeSection.map((para, i) => (
                <p key={i} className="text-sm text-gray-600 leading-7">{para}</p>
              ))}
            </div>
          )}
        </section>

        <Divider />

        {/* Section C — What we found */}
        <section className="mb-10">
          <SectionLabel label="What We Found" />
          <div className="flex flex-col gap-4">
            {study.whatWeFoundSection.map((para, i) => (
              <p key={i} className="text-sm text-gray-600 leading-7">{para}</p>
            ))}
          </div>
        </section>

        <Divider />

        {/* Section D — What we did */}
        <section className="mb-10">
          <SectionLabel label="What We Did" />
          <p className="text-sm text-gray-600 leading-7 mb-5">{study.whatWeDidIntro}</p>
          <ul className="flex flex-col gap-2.5">
            {study.whatWeDidBullets.map((bullet, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-4 h-4 flex items-center justify-center text-[#0F9ED9] mt-0.5 shrink-0">
                  <i className="ri-checkbox-circle-line text-sm" />
                </span>
                <span className="text-sm text-gray-600 leading-6">{bullet}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Section D.5 — Before & After comparison (optional) */}
        {study.prePostComparison && study.prePostComparison.length > 0 && (
          <>
            <Divider />
            <section className="mb-10">
              <SectionLabel label="Before & After" />
              <div className="rounded-lg border border-gray-200 bg-white overflow-hidden">
                {/* Table header */}
                <div className="grid grid-cols-3 border-b border-gray-200 bg-gray-50">
                  <div className="px-4 py-3 text-[10px] font-bold tracking-widest text-gray-400 uppercase">
                    Item
                  </div>
                  <div className="px-4 py-3 text-[10px] font-bold tracking-widest text-gray-400 uppercase border-l border-gray-200">
                    Before
                  </div>
                  <div className="px-4 py-3 text-[10px] font-bold tracking-widest text-[#0F9ED9] uppercase border-l border-gray-200">
                    After
                  </div>
                </div>
                {/* Table rows */}
                {study.prePostComparison.map((row, i) => (
                  <div
                    key={i}
                    className={`grid grid-cols-3 ${i < (study.prePostComparison?.length ?? 0) - 1 ? 'border-b border-gray-100' : ''}`}
                  >
                    <div className="px-4 py-3.5 text-sm font-medium text-gray-700 leading-snug">
                      {row.item}
                    </div>
                    <div className="px-4 py-3.5 text-sm text-gray-400 leading-snug border-l border-gray-100">
                      {row.before}
                    </div>
                    <div className="px-4 py-3.5 text-sm font-semibold text-[#0F9ED9] leading-snug border-l border-gray-100 flex items-center gap-1.5">
                      <span className="w-3 h-3 flex items-center justify-center shrink-0">
                        <i className="ri-arrow-right-up-line text-[#0F9ED9] text-xs" />
                      </span>
                      {row.after}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        <Divider />

        {/* Section E — The results */}
        <section className="mb-10">
          <SectionLabel label="The Results" />

          {/* Labeled savings streams */}
          {study.resultStreams && study.resultStreams.length > 0 && (
            <div className="mb-6 rounded-lg border border-gray-200 bg-white overflow-hidden">
              {study.resultStreams.map((stream, i) => {
                const isTotal = stream.isTotal;
                const isSeparate = stream.isSeparate;
                return (
                  <div
                    key={i}
                    className={`flex items-center justify-between px-5 py-3.5 ${
                      i < (study.resultStreams?.length ?? 0) - 1 ? 'border-b border-gray-100' : ''
                    } ${isTotal ? 'bg-[#EAF6FC] border-t border-[#0F9ED9]/20' : ''} ${
                      isSeparate ? 'bg-teal-50/60' : ''
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {isSeparate && (
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-bold tracking-widest uppercase bg-teal-100 text-teal-700">
                          Separate
                        </span>
                      )}
                      <span
                        className={`text-xs font-medium uppercase tracking-wide ${
                          isTotal ? 'font-bold text-gray-700' : isSeparate ? 'text-teal-700' : 'text-gray-500'

                        }`}
                      >
                        {stream.label}
                      </span>
                    </div>
                    <span
                      className={`font-bold tracking-tight ${
                        isTotal
                          ? 'text-lg text-[#2E4F5F]'
                          : isSeparate
                          ? 'text-base text-teal-700'
                          : 'text-base text-gray-900'
                      }`}
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {stream.value}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          <div className="flex flex-col gap-4">
            {study.resultsSection.map((para, i) => (
              <p key={i} className="text-sm text-gray-600 leading-7">{para}</p>
            ))}
          </div>
        </section>

        {/* Pull quote */}
        {study.pullQuote && (
          <>
            <Divider />
            <blockquote className="mb-10 pl-5 border-l-2 border-[#0F9ED9]">
              <p className="text-sm text-gray-700 leading-7 italic">{study.pullQuote}</p>
            </blockquote>
          </>
        )}

        {/* Section F — Key metrics block */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {study.expandedMetrics.map((metric) => (
            <div
              key={metric.label}
              className="bg-white rounded-lg border border-gray-200 px-5 py-4"
            >
              <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-2">
                {metric.label}
              </p>
              <p
                className="text-2xl font-bold text-gray-900 tracking-tight leading-none mb-1"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {metric.value}
              </p>
              {metric.sub && (
                <p className="text-xs text-gray-400">{metric.sub}</p>
              )}
            </div>
          ))}
        </div>

        {/* Services applied row */}
        <div className="flex items-center gap-2 flex-wrap mb-6">
          <span className="text-xs text-gray-400 font-medium mr-1">Services applied —</span>
          {study.services.map((svc) => (
            <span
              key={svc}
              className={`px-2.5 py-1 rounded-md text-xs font-medium ${SERVICE_COLORS[svc] ?? 'bg-gray-100 text-gray-600'}`}
            >
              {svc}
            </span>
          ))}
        </div>

        {/* Related internal links */}
        {study.relatedLinks && study.relatedLinks.length > 0 && (
          <div className="flex items-center gap-3 flex-wrap mb-8">
            <span className="text-xs text-gray-400 font-medium">Related —</span>
            {study.relatedLinks.map((link) => (
              <Link
                key={link.url}
                to={link.url}
                className="text-xs text-[#0B85B8] hover:text-[#0F9ED9] transition-colors duration-150 underline underline-offset-2 decoration-[#0B85B8]/30 hover:decoration-[#0F9ED9]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}

        {/* Collapse button */}
        <button
          onClick={onCollapse}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors duration-150 cursor-pointer group"
        >
          <span className="w-5 h-5 flex items-center justify-center text-gray-400 group-hover:text-gray-700 transition-colors duration-150 border border-gray-200 rounded group-hover:border-gray-400">
            <i className="ri-arrow-up-s-line text-sm" />
          </span>
          Close
        </button>

      </div>
    </div>
  );
}
