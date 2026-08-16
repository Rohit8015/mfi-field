import { useLang } from '../i18n'
import { loanHistory } from '../data/mockData'

// Past loans as a curved SVG arc. The ₹25K → ₹60K jump is rendered as an
// amber-to-red high-risk curve — the loan-size-jump signal made visible before
// any score is shown.
export default function LoanTimeline() {
  const { t } = useLang()

  return (
    <section className="card bg-gradient-to-b from-white to-slate-50/50 p-4">
      <h2 className="mb-3.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
        {t('borrowingHistory')}
      </h2>

      <div className="relative py-2">
        <svg viewBox="0 0 320 80" className="h-[80px] w-full overflow-visible">
          {/* Background curved connecting line */}
          <path
            d="M 40 40 Q 120 15 200 40 T 280 40"
            fill="none"
            stroke="#1f8a4c"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Alarm gradient curve for the jump */}
          <path
            d="M 200 40 T 280 40"
            fill="none"
            stroke="url(#jumpGradient)"
            strokeWidth="3.5"
            strokeLinecap="round"
            className="animate-pulse"
          />

          <defs>
            <linearGradient id="jumpGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1f8a4c" />
              <stop offset="60%" stopColor="#d98e2b" />
              <stop offset="100%" stopColor="#c0392b" />
            </linearGradient>
          </defs>

          {loanHistory.map((l, i) => {
            const x = 40 + i * 120
            const y = i === 1 ? 30 : 40
            const flagged = l.state === 'flagged'

            return (
              <g key={l.year} className="group cursor-pointer">
                <circle
                  cx={x}
                  cy={y}
                  r="10"
                  className={`${flagged ? 'animate-ping fill-red-100' : 'fill-emerald-100'} opacity-65`}
                />
                <circle
                  cx={x}
                  cy={y}
                  r="6"
                  className={flagged ? 'fill-brand-red' : 'fill-brand-green'}
                />
                <text
                  x={x}
                  y={y - 12}
                  textAnchor="middle"
                  className={`text-[11px] font-bold ${flagged ? 'fill-brand-red' : 'fill-navy'}`}
                >
                  {l.amount}
                </text>
                <text
                  x={x}
                  y={y + 18}
                  textAnchor="middle"
                  className="text-[10px] font-semibold fill-slate-400"
                >
                  {l.year}
                </text>
              </g>
            )
          })}
        </svg>

        <div className="absolute right-3 top-5 animate-bounce">
          <span className="rounded-full border border-red-200 bg-red-100 px-2 py-0.5 text-[9px] font-extrabold text-brand-red">
            ⚡ 2.4x Jump!
          </span>
        </div>
      </div>

      <p className="mt-4 border-t border-hairline pt-2 text-[11px] leading-relaxed text-slate-500">
        {t('timelineNote')}
      </p>
    </section>
  )
}
