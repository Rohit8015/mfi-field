import { loanHistory } from '../data/mockData'

// Past loans as connected dots. The ₹25K → ₹60K jump is the loan-size-jump
// signal made visible before any score is shown.
export default function LoanTimeline() {
  return (
    <section className="card p-4">
      <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
        Borrowing history
      </h2>
      <div className="flex items-start">
        {loanHistory.map((l, i) => {
          const flagged = l.state === 'flagged'
          return (
            <div key={l.year} className="flex flex-1 items-start">
              <div className="flex min-w-0 flex-1 flex-col items-center">
                <span
                  className={`h-3.5 w-3.5 rounded-full ring-4 ${
                    flagged
                      ? 'bg-brand-red ring-red-100'
                      : 'bg-brand-green ring-emerald-100'
                  }`}
                />
                <span
                  className={`mt-2 text-[13px] font-bold ${
                    flagged ? 'text-brand-red' : 'text-navy'
                  }`}
                >
                  {l.amount}
                </span>
                <span className="text-[10px] text-slate-400">{l.year}</span>
                {flagged && (
                  <span className="mt-1 rounded-full bg-red-50 px-1.5 py-0.5 text-[9px] font-bold text-brand-red">
                    🔴 Flagged
                  </span>
                )}
              </div>
              {i < loanHistory.length - 1 && (
                <span
                  className={`mt-[7px] h-0.5 flex-1 shrink-0 ${
                    loanHistory[i + 1].state === 'flagged'
                      ? 'bg-gradient-to-r from-brand-green to-brand-red'
                      : 'bg-brand-green'
                  }`}
                />
              )}
            </div>
          )
        })}
      </div>
      <p className="mt-3 border-t border-hairline pt-2 text-[11px] leading-snug text-slate-500">
        Current request is <strong className="text-brand-red">2.4x</strong> her
        last loan — the single largest contributor to the risk score.
      </p>
    </section>
  )
}
