import { useState } from 'react'
import { ChevronDown, ChevronRight, TrendingUp } from 'lucide-react'
import Screen from '../components/Screen'
import StatusBadge from '../components/StatusBadge'
import TopBar from '../components/TopBar'
import { useLang } from '../i18n'
import { dashboardActivity, dashboardStats, riskTrend } from '../data/mockData'

const STAT_TONE = {
  green: 'border-brand-green/25 bg-emerald-50 text-brand-green',
  amber: 'border-brand-amber/25 bg-amber-50 text-brand-amber',
  red: 'border-brand-red/25 bg-red-50 text-brand-red',
}

const STAT_KEY = { green: 'statVerified', amber: 'statPending', red: 'statEscalated' }

// Geometry for the SVG area chart, derived from the real riskTrend values so
// the visual always matches the data. Plot area: x 15→305, y 15 (=10.0) →
// 95 (=0.0); baseline at 95; threshold line at value 6.0.
const fillForValue = (v) =>
  v <= 3 ? 'fill-brand-green' : v <= 6 ? 'fill-brand-amber' : 'fill-brand-red'

const TREND = (() => {
  const n = riskTrend.length
  const yFor = (v) => 95 - (v / 10) * 80
  const points = riskTrend.map((w, i) => ({
    x: 15 + i * (290 / (n - 1)),
    y: yFor(w.value),
    value: w.value,
  }))
  const line =
    'M ' + points.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L ')
  const area =
    `M ${points[0].x.toFixed(1)} 95 ` +
    points.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ') +
    ` L ${points[n - 1].x.toFixed(1)} 95 Z`
  return { points, line, area, thresholdY: yFor(6), ring: fillForValue }
})()

export default function Dashboard() {
  const { t, L } = useLang()
  const [expanded, setExpanded] = useState(null)

  return (
    <>
      <TopBar
        title={t('s8Title')}
        subtitle={t('s8Subtitle')}
        backTo="/tasks"
        role="manager"
      />
      <Screen>
        <div className="mb-3 grid grid-cols-3 gap-2">
          {dashboardStats.map((s) => (
            <div
              key={s.tone}
              className={`rounded-xl border px-2 py-3 text-center ${STAT_TONE[s.tone]}`}
            >
              <p className="text-2xl font-bold leading-none">{s.count}</p>
              <p className="mt-1 text-[11px] font-semibold">{t(STAT_KEY[s.tone])}</p>
            </div>
          ))}
        </div>

        {/* A climbing branch average means something systemic, not one bad
            case. Premium SVG area chart, driven by the real riskTrend data. */}
        <section className="card mb-4 bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {t('riskTrendTitle')}
          </h2>

          <div className="relative mt-2 h-32 w-full">
            <svg viewBox="0 0 320 110" className="h-full w-full overflow-visible">
              <defs>
                <linearGradient id="chartAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#c0392b" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#c0392b" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Warning threshold at value 6.0 */}
              <line
                x1="0"
                y1={TREND.thresholdY}
                x2="320"
                y2={TREND.thresholdY}
                stroke="#fecaca"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <text
                x="318"
                y={TREND.thresholdY - 4}
                textAnchor="end"
                className="text-[8px] font-bold fill-red-400"
              >
                RED THRESHOLD
              </text>

              {/* Area + spline */}
              <path d={TREND.area} fill="url(#chartAreaGrad)" />
              <path
                d={TREND.line}
                fill="none"
                stroke="#c0392b"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Data markers + labels */}
              {TREND.points.map((p, i) => (
                <g key={i}>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="5"
                    className={`${TREND.ring(p.value)}`}
                  />
                  <text
                    x={p.x}
                    y="105"
                    textAnchor="middle"
                    className="text-[9px] font-semibold fill-slate-400"
                  >
                    {t('week')} {i + 1}
                  </text>
                </g>
              ))}

              {/* Latest value callout */}
              <text
                x={TREND.points[TREND.points.length - 1].x}
                y={TREND.points[TREND.points.length - 1].y - 12}
                textAnchor="middle"
                className="text-[10px] font-black fill-brand-red"
              >
                {riskTrend[riskTrend.length - 1].value.toFixed(1)} / 10
              </text>
            </svg>
          </div>

          <p className="mt-4 flex items-center gap-1.5 border-t border-hairline pt-2 text-[11px] font-bold text-brand-red">
            <TrendingUp size={13} className="animate-pulse" />
            {t('trendRising')}
          </p>
        </section>

        <h2 className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
          {t('weeksActivity')}
        </h2>

        <div className="space-y-2">
          {dashboardActivity.map((row) => {
            const open = expanded === row.id
            const tone = row.status === 'verified' ? 'green' : 'red'
            return (
              <div key={row.id} className="card overflow-hidden p-0">
                <button
                  onClick={() =>
                    row.expandable && setExpanded(open ? null : row.id)
                  }
                  disabled={!row.expandable}
                  className="tap flex w-full items-center gap-2 p-3.5 text-left"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-semibold text-navy">
                      {L(row.name)}
                    </p>
                    <p className="truncate text-[11px] text-slate-500">
                      {L(row.purpose)} · {row.date}
                    </p>
                  </div>
                  <StatusBadge tone={tone}>
                    {row.status === 'verified'
                      ? t('badgeVerified')
                      : t('badgeEscalated')}
                  </StatusBadge>
                  {row.expandable &&
                    (open ? (
                      <ChevronDown
                        size={16}
                        className="shrink-0 text-slate-300"
                      />
                    ) : (
                      <ChevronRight
                        size={16}
                        className="shrink-0 text-slate-300"
                      />
                    ))}
                </button>

                {row.status === 'escalated' && !row.expandable && (
                  <p className="border-t border-hairline px-3.5 py-2 text-[11px] text-brand-red">
                    {L(row.statusLabel)}
                  </p>
                )}

                {open && row.detail && (
                  <div className="border-t border-hairline bg-slate-50/70 p-3.5">
                    <div className="relative mb-3 flex h-36 items-center justify-center rounded-lg bg-gradient-to-br from-slate-500 to-slate-700">
                      <span className="px-4 text-center text-[12px] font-medium text-white/90">
                        📷 {row.detail.photo.filename}
                      </span>
                      <span className="absolute bottom-2 right-2 rounded bg-black/60 px-2 py-1 text-[10px] text-white">
                        {row.detail.photo.timestamp}
                      </span>
                    </div>
                    <p className="text-[12px] font-semibold text-brand-red">
                      {L(row.detail.reason)}
                    </p>
                    <p className="mt-1 text-[12px] leading-snug text-slate-600">
                      {L(row.detail.note)}
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <button className="tap rounded-lg bg-plum px-3 py-2.5 text-[12px] font-semibold text-white transition active:scale-[0.98]">
                        {t('scheduleFollowUp')}
                      </button>
                      <button className="tap rounded-lg bg-brand-red px-3 py-2.5 text-[12px] font-semibold text-white transition active:scale-[0.98]">
                        {t('issueWarning')}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </Screen>
    </>
  )
}
