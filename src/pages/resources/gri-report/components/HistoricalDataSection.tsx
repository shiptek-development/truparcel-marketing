import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Source data ──────────────────────────────────────────────────────────────

const GRI_TABLE = [
  { year: 2026, serviceType: 'Air & Ground', ups: '5.9%', fedex: '5.9%', upsVal: 5.9, fedexVal: 5.9 },
  { year: 2025, serviceType: 'Air & Ground', ups: '5.9%', fedex: '5.9%', upsVal: 5.9, fedexVal: 5.9 },
  { year: 2024, serviceType: 'Air & Ground', ups: '5.9%', fedex: '5.9%', upsVal: 5.9, fedexVal: 5.9 },
  { year: 2023, serviceType: 'Air & Ground', ups: '6.9%', fedex: '6.9%', upsVal: 6.9, fedexVal: 6.9 },
  { year: 2022, serviceType: 'Air & Ground', ups: '5.9%', fedex: '5.9%', upsVal: 5.9, fedexVal: 5.9 },
  { year: 2021, serviceType: 'Air & Ground', ups: '4.9%', fedex: '4.9%', upsVal: 4.9, fedexVal: 4.9 },
  { year: 2020, serviceType: 'Air & Ground', ups: '4.9%', fedex: '4.9%', upsVal: 4.9, fedexVal: 4.9 },
  { year: 2019, serviceType: 'Air & Ground', ups: '4.9%', fedex: '4.9%', upsVal: 4.9, fedexVal: 4.9 },
  { year: 2018, serviceType: 'Air & Ground', ups: '4.9%', fedex: '4.9%', upsVal: 4.9, fedexVal: 4.9 },
  { year: 2017, serviceType: 'Air / Ground', ups: '4.9% / 4.9%', fedex: '3.9% / 4.9%', upsVal: 4.9, fedexVal: 3.9 },
  { year: 2016, serviceType: 'Air / Ground', ups: '5.2% / 4.9%', fedex: '4.9% / 4.9%', upsVal: 5.2, fedexVal: 4.9 },
];

const RESIDENTIAL_FEE_TABLE = [
  { year: 2026, fedex: '$6.45', ups: '$6.50', fedexVal: 6.45, upsVal: 6.50 },
  { year: 2025, fedex: '$5.95', ups: '$6.10', fedexVal: 5.95, upsVal: 6.10 },
  { year: 2024, fedex: '$5.65', ups: '$5.65', fedexVal: 5.65, upsVal: 5.65 },
  { year: 2023, fedex: '$5.15', ups: '$5.25', fedexVal: 5.15, upsVal: 5.25 },
  { year: 2022, fedex: '$4.75', ups: '$4.85', fedexVal: 4.75, upsVal: 4.85 },
  { year: 2021, fedex: '$4.35', ups: '$4.45', fedexVal: 4.35, upsVal: 4.45 },
  { year: 2020, fedex: '$4.10', ups: '$4.10', fedexVal: 4.10, upsVal: 4.10 },
  { year: 2019, fedex: '$3.95', ups: '$3.95', fedexVal: 3.95, upsVal: 3.95 },
  { year: 2018, fedex: '$3.60', ups: '$3.80', fedexVal: 3.60, upsVal: 3.80 },
];

const COMMERCIAL_MIN_TABLE = [
  { year: 2026, fedex: '$11.99', ups: '$11.99', fedexVal: 11.99, upsVal: 11.99 },
  { year: 2025, fedex: '$11.32', ups: '$11.32', fedexVal: 11.32, upsVal: 11.32 },
  { year: 2024, fedex: '$10.70', ups: '$10.70', fedexVal: 10.70, upsVal: 10.70 },
  { year: 2023, fedex: '$10.10', ups: '$10.10', fedexVal: 10.10, upsVal: 10.10 },
  { year: 2022, fedex: '$9.36',  ups: '$9.36',  fedexVal: 9.36,  upsVal: 9.36  },
  { year: 2021, fedex: '$8.76',  ups: '$8.76',  fedexVal: 8.76,  upsVal: 8.76  },
  { year: 2020, fedex: '$8.23',  ups: '$8.23',  fedexVal: 8.23,  upsVal: 8.23  },
  { year: 2019, fedex: '$7.85',  ups: '$7.85',  fedexVal: 7.85,  upsVal: 7.85  },
  { year: 2018, fedex: '$7.58',  ups: '$7.57',  fedexVal: 7.58,  upsVal: 7.57  },
];

const RESIDENTIAL_MIN_TOTAL_TABLE = [
  { year: 2026, fedex: '$18.44', ups: '$18.49', fedexVal: 18.44, upsVal: 18.49 },
  { year: 2025, fedex: '$17.27', ups: '$17.42', fedexVal: 17.27, upsVal: 17.42 },
  { year: 2024, fedex: '$16.35', ups: '$16.35', fedexVal: 16.35, upsVal: 16.35 },
  { year: 2023, fedex: '$15.25', ups: '$15.35', fedexVal: 15.25, upsVal: 15.35 },
  { year: 2022, fedex: '$14.11', ups: '$14.21', fedexVal: 14.11, upsVal: 14.21 },
  { year: 2021, fedex: '$13.11', ups: '$13.21', fedexVal: 13.11, upsVal: 13.21 },
  { year: 2020, fedex: '$12.33', ups: '$12.33', fedexVal: 12.33, upsVal: 12.33 },
  { year: 2019, fedex: '$11.80', ups: '$11.80', fedexVal: 11.80, upsVal: 11.80 },
  { year: 2018, fedex: '$11.18', ups: '$11.37', fedexVal: 11.18, upsVal: 11.37 },
];

// ─── Generic mini line chart ──────────────────────────────────────────────────

interface ChartPoint { year: number; fedexVal: number; upsVal: number; }

interface MiniLineChartProps {
  data: ChartPoint[];
  yMin: number;
  yMax: number;
  yStep: number;
  yPrefix?: string;
  ySuffix?: string;
  title: string;
  subtitle: string;
  fedexLabel?: string;
  upsLabel?: string;
  showPctChange?: boolean;
}

const CW = 680;
const CH = 190;
const PL = 52;
const PR = 20;
const PT = 22;
const PB = 30;

function cx(year: number, years: number[]): number {
  const innerW = CW - PL - PR;
  const idx = years.indexOf(year);
  return PL + (idx / (years.length - 1)) * innerW;
}

function cy(val: number, yMin: number, yMax: number): number {
  const innerH = CH - PT - PB;
  return PT + ((yMax - val) / (yMax - yMin)) * innerH;
}

function buildPolyline(
  data: ChartPoint[],
  key: 'fedexVal' | 'upsVal',
  yMin: number,
  yMax: number,
  years: number[],
): string {
  return [...data]
    .sort((a, b) => a.year - b.year)
    .map((d) => `${cx(d.year, years)},${cy(d[key], yMin, yMax)}`)
    .join(' ');
}

function MiniLineChart({
  data,
  yMin,
  yMax,
  yStep,
  yPrefix = '',
  ySuffix = '',
  title,
  subtitle,
  fedexLabel = 'FedEx',
  upsLabel = 'UPS',
  showPctChange = true,
}: MiniLineChartProps) {
  const sorted = [...data].sort((a, b) => a.year - b.year);
  const years = sorted.map((d) => d.year);
  const fedexPts = buildPolyline(data, 'fedexVal', yMin, yMax, years);
  const upsPts = buildPolyline(data, 'upsVal', yMin, yMax, years);

  const gridVals: number[] = [];
  for (let v = yMin; v <= yMax; v += yStep) gridVals.push(v);

  const first = sorted[0];
  const last = sorted[sorted.length - 1];
  const fedexPct = Math.round(((last.fedexVal - first.fedexVal) / first.fedexVal) * 100);
  const upsPct = Math.round(((last.upsVal - first.upsVal) / first.upsVal) * 100);

  // Area under FedEx line
  const fedexAreaPoints = [
    `${cx(first.year, years)},${cy(yMin, yMin, yMax)}`,
    ...sorted.map((d) => `${cx(d.year, years)},${cy(d.fedexVal, yMin, yMax)}`),
    `${cx(last.year, years)},${cy(yMin, yMin, yMax)}`,
  ].join(' ');

  return (
    <div className="bg-white rounded-t-xl border border-gray-200 border-b-0 overflow-hidden">
      <div className="px-7 pt-5 pb-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-gray-800">{title}</p>
          <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>
        </div>
        {showPctChange && (
          <div className="flex items-center gap-4 shrink-0">
            <div className="text-right">
              <p className="text-[10px] text-gray-400 uppercase tracking-wider">{fedexLabel}</p>
              <p className="text-sm font-bold text-[#0F9ED9]">+{fedexPct}%</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-gray-400 uppercase tracking-wider">{upsLabel}</p>
              <p className="text-sm font-bold text-gray-500">+{upsPct}%</p>
            </div>
          </div>
        )}
      </div>

      <div className="px-4 pb-4">
        <svg
          viewBox={`0 0 ${CW} ${CH}`}
          className="w-full"
          role="img"
          aria-label={title}
        >
          {/* FedEx area fill */}
          <polygon
            points={fedexAreaPoints}
            fill="#0F9ED9"
            fillOpacity="0.06"
          />

          {/* Gridlines */}
          {gridVals.map((v) => (
            <g key={v}>
              <line
                x1={PL} y1={cy(v, yMin, yMax)}
                x2={CW - PR} y2={cy(v, yMin, yMax)}
                stroke="#f0f0f0" strokeWidth="1" strokeDasharray="4 3"
              />
              <text
                x={PL - 6} y={cy(v, yMin, yMax) + 4}
                textAnchor="end" fontSize="10" fill="#9ca3af" fontFamily="monospace"
              >
                {yPrefix}{v}{ySuffix}
              </text>
            </g>
          ))}

          {/* X labels */}
          {years.map((yr) => (
            <text
              key={yr}
              x={cx(yr, years)}
              y={CH - PB + 18}
              textAnchor="middle" fontSize="10" fill="#9ca3af" fontFamily="monospace"
            >
              {yr}
            </text>
          ))}

          {/* UPS line */}
          <polyline
            points={upsPts} fill="none"
            stroke="#9ca3af" strokeWidth="2"
            strokeLinejoin="round" strokeLinecap="round"
            strokeDasharray="5 3"
          />

          {/* FedEx line */}
          <polyline
            points={fedexPts} fill="none"
            stroke="#0F9ED9" strokeWidth="2.5"
            strokeLinejoin="round" strokeLinecap="round"
          />

          {/* UPS dots */}
          {sorted.map((d) => (
            <circle
              key={`ups-${d.year}`}
              cx={cx(d.year, years)} cy={cy(d.upsVal, yMin, yMax)}
              r="3" fill="#9ca3af" stroke="white" strokeWidth="1.5"
            />
          ))}

          {/* FedEx dots */}
          {sorted.map((d) => (
            <circle
              key={`fedex-${d.year}`}
              cx={cx(d.year, years)} cy={cy(d.fedexVal, yMin, yMax)}
              r="3.5" fill="#0F9ED9" stroke="white" strokeWidth="1.5"
            />
          ))}

          {/* Start annotation */}
          <text
            x={cx(first.year, years) + 9} y={cy(first.fedexVal, yMin, yMax) + 4}
            fontSize="10" fill="#0F9ED9" fontWeight="600" fontFamily="monospace"
          >
            {yPrefix}{first.fedexVal}{ySuffix}
          </text>

          {/* End annotation FedEx */}
          <text
            x={cx(last.year, years) - 9} y={cy(last.fedexVal, yMin, yMax) - 9}
            textAnchor="end" fontSize="10" fill="#0F9ED9" fontWeight="600" fontFamily="monospace"
          >
            {yPrefix}{last.fedexVal}{ySuffix}
          </text>

          {/* End annotation UPS */}
          <text
            x={cx(last.year, years) - 9} y={cy(last.upsVal, yMin, yMax) + 17}
            textAnchor="end" fontSize="10" fill="#9ca3af" fontWeight="600" fontFamily="monospace"
          >
            {yPrefix}{last.upsVal}{ySuffix}
          </text>
        </svg>

        {/* Legend */}
        <div className="flex items-center gap-6 px-3 mt-0.5">
          <div className="flex items-center gap-2">
            <div className="w-5 h-0.5 bg-[#0F9ED9] rounded-full" />
            <span className="text-xs text-gray-500">{fedexLabel}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 border-t border-dashed border-gray-400" />
            <span className="text-xs text-gray-500">{upsLabel}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Collapsible table ────────────────────────────────────────────────────────

interface CollapsibleTableProps {
  title: string;
  headers: string[];
  rows: (string | number)[][];
  note: string;
  index: number;
}

function CollapsibleTable({ title, headers, rows, note, index }: CollapsibleTableProps) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="rounded-b-xl border border-gray-200 border-t-0 overflow-hidden"
    >
      {/* Toggle header */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full px-6 py-3.5 bg-gray-900 flex items-center justify-between gap-3 cursor-pointer"
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          <span className="w-4 h-4 flex items-center justify-center text-[#0F9ED9]">
            <i className="ri-table-line text-sm" />
          </span>
          <span className="text-sm font-semibold text-white">{title}</span>
        </div>
        <span className="w-5 h-5 flex items-center justify-center text-gray-400 shrink-0">
          <i className={`ri-arrow-${open ? 'up' : 'down'}-s-line text-base transition-transform`} />
        </span>
      </button>

      {/* Collapsible body */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="table-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  {headers.map((h) => (
                    <th
                      key={h}
                      className="text-left px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-widest"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => {
                  const isCurrent = row[0] === 2026;
                  return (
                    <tr
                      key={i}
                      className={`border-b border-gray-50 last:border-0 ${
                        isCurrent
                          ? 'bg-[#0F9ED9]/5'
                          : i % 2 === 0
                          ? 'bg-white'
                          : 'bg-gray-50/60'
                      }`}
                    >
                      {row.map((cell, j) => (
                        <td
                          key={j}
                          className={`px-6 py-3.5 ${
                            j === 0
                              ? `font-semibold ${isCurrent ? 'text-[#0F9ED9]' : 'text-gray-700'}`
                              : 'font-mono text-xs text-gray-600'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="px-6 py-3.5 bg-gray-50 border-t border-gray-100 flex items-start gap-2.5">
              <span className="w-3.5 h-3.5 flex items-center justify-center text-gray-400 mt-0.5 shrink-0">
                <i className="ri-information-line text-xs" />
              </span>
              <p className="text-xs text-gray-500 leading-relaxed">{note}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Main section ─────────────────────────────────────────────────────────────

export default function HistoricalDataSection() {
  return (
    <section id="historical-data" className="py-20 bg-gray-50/40 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">

        {/* Label */}
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#0F9ED9] uppercase mb-5"
        >
          <span className="w-4 h-4 flex items-center justify-center">
            <i className="ri-history-line text-sm" />
          </span>
          Historical Data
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
          Eleven years of UPS and FedEx rate increases —{' '}
          <span className="text-gray-400 font-light italic">the cumulative picture.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-sm text-gray-500 leading-relaxed max-w-2xl mb-14"
        >
          Annual GRI percentages look modest in isolation. The cumulative impact across eleven
          years tells a different story.
        </motion.p>

        {/* ── Table 1 ── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <MiniLineChart
            data={GRI_TABLE.map((r) => ({ year: r.year, fedexVal: r.fedexVal, upsVal: r.upsVal }))}
            yMin={3}
            yMax={8}
            yStep={1}
            ySuffix="%"
            title="Annual GRI Percentage, UPS & FedEx (2016–2026)"
            subtitle="Air & Ground combined rate. 2016–2017 reflect air (primary) rate. Source: carrier rate guides."
            fedexLabel="FedEx (Air)"
            upsLabel="UPS (Air)"
            showPctChange={false}
          />
          <CollapsibleTable
            title="Annual GRI Percentage, UPS & FedEx (2016–2026)"
            headers={['Year', 'Service Type', 'UPS Increase', 'FedEx Increase']}
            rows={GRI_TABLE.map((r) => [r.year, r.serviceType, r.ups, r.fedex])}
            note="UPS and FedEx have matched each other's GRI percentage exactly in every year since 2022."
            index={0}
          />
        </motion.div>

        {/* ── Table 2 ── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.06 }}
          className="mb-10"
        >
          <MiniLineChart
            data={RESIDENTIAL_FEE_TABLE}
            yMin={3}
            yMax={7}
            yStep={1}
            yPrefix="$"
            title="Ground Residential Delivery Fee (2018–2026)"
            subtitle="Per-package surcharge applied to all residential ground deliveries. Source: carrier rate guides."
            showPctChange
          />
          <CollapsibleTable
            title="Ground Residential Delivery Fee (2018–2026)"
            headers={['Year', 'FedEx', 'UPS']}
            rows={RESIDENTIAL_FEE_TABLE.map((r) => [r.year, r.fedex, r.ups])}
            note="Ground residential fees have increased 79% for FedEx and 71% for UPS since 2018."
            index={1}
          />
        </motion.div>

        {/* ── Table 3 ── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="mb-10"
        >
          <MiniLineChart
            data={COMMERCIAL_MIN_TABLE}
            yMin={7}
            yMax={13}
            yStep={1}
            yPrefix="$"
            title="Ground Commercial Minimum Charge (2018–2026)"
            subtitle="Minimum charge applied to commercial ground packages before surcharges. Source: carrier rate guides."
            showPctChange
          />
          <CollapsibleTable
            title="Ground Commercial Minimum Charge (2018–2026)"
            headers={['Year', 'FedEx', 'UPS']}
            rows={COMMERCIAL_MIN_TABLE.map((r) => [r.year, r.fedex, r.ups])}
            note="Ground commercial minimum charges have increased 58% for both carriers since 2018."
            index={2}
          />
        </motion.div>

        {/* ── Table 4 ── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="mb-14"
        >
          <MiniLineChart
            data={RESIDENTIAL_MIN_TOTAL_TABLE}
            yMin={10}
            yMax={20}
            yStep={2}
            yPrefix="$"
            title="Ground Residential Minimum Total Charge (2018–2026)"
            subtitle="Includes ground commercial minimum + residential delivery fee. Source: carrier rate guides."
            showPctChange
          />
          <CollapsibleTable
            title="Ground Residential Minimum Total Charge (2018–2026)"
            headers={['Year', 'FedEx', 'UPS']}
            rows={RESIDENTIAL_MIN_TOTAL_TABLE.map((r) => [r.year, r.fedex, r.ups])}
            note="The minimum cost to deliver a single residential ground package has increased from $11.18 (FedEx 2018) to $18.44 (FedEx 2026) — a 65% increase in eight years."
            index={3}
          />
        </motion.div>

        {/* Cumulative impact callout */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-xl border border-gray-900 bg-gray-900 px-8 py-7 max-w-3xl"
        >
          <div className="flex items-start gap-4">
            <span className="w-5 h-5 flex items-center justify-center text-[#0F9ED9] mt-0.5 shrink-0">
              <i className="ri-alert-line text-base" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0F9ED9] mb-3">
                Cumulative Impact
              </p>
              <p className="text-sm text-gray-200 leading-relaxed">
                A company shipping 50,000 residential ground parcels per month in 2018 was paying
                a minimum floor cost of{' '}
                <strong className="text-white">$559,000 per month</strong> (FedEx). The same
                volume in 2026 costs a minimum of{' '}
                <strong className="text-white">$922,000 per month</strong> — an increase of{' '}
                <strong className="text-white">$363,000 per month</strong>, or{' '}
                <strong className="text-white">$4.36M annually</strong>, before any other rate or
                surcharge changes. This is the cost of doing nothing. It is also the reason that
                contract structure — not just contract negotiation — matters more every year.
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
