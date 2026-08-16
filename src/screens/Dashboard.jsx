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

function trendColor(v) {
  if (v <= 3) return 'bg-brand-green'
  if (v <= 6) return 'bg-brand-amber'
  return 'bg-brand-red'
}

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
            case. */}
        <section className="card mb-4 p-4">
          <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
            {t('riskTrendTitle')}
          </h2>
          <div className="space-y-2">
            {riskTrend.map((w, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="w-14 shrink-0 text-[11px] text-slate-500">
                  {t('week')} {i + 1}
                </span>
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${trendColor(w.value)}`}
                    style={{ width: `${(w.value / 10) * 100}%` }}
                  />
                </div>
                <span className="w-7 shrink-0 text-right text-[11px] font-semibold tabular-nums text-navy">
                  {w.value.toFixed(1)}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-3 flex items-center gap-1.5 border-t border-hairline pt-2 text-[11px] font-semibold text-brand-red">
            <TrendingUp size={13} />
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
