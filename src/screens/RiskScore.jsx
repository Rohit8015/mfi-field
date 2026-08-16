import { AlertTriangle, ArrowRight, CheckCircle2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import ReasonChip from '../components/ReasonChip'
import Screen from '../components/Screen'
import ScoreRing from '../components/ScoreRing'
import TopBar from '../components/TopBar'
import { useFlow } from '../flowState'
import { MAX_RAW, riskProfiles } from '../data/mockData'

const BAR = {
  red: 'bg-brand-red',
  amber: 'bg-brand-amber',
  green: 'bg-brand-green',
}

const ACTION_BOX = {
  red: 'border-brand-red bg-red-50/70',
  amber: 'border-brand-amber bg-amber-50/70',
  green: 'border-brand-green bg-emerald-50/70',
}

export default function RiskScore() {
  const navigate = useNavigate()
  const { riskLevel } = useFlow()
  const profile = riskProfiles[riskLevel]

  return (
    <>
      <TopBar
        title="Diversion-Risk Assessment"
        subtitle="Auto-scored from KYC + bureau data"
        backTo="/"
      />
      <Screen>
        <div className="space-y-4">
          <div className="card p-5">
            <ScoreRing
              score={profile.score}
              tone={profile.tone}
              band={profile.band}
            />
            <p className="mt-3 text-center text-[11px] text-slate-400">
              Weighted model · raw {profile.raw} of {MAX_RAW} points
            </p>
          </div>

          <section>
            <h2 className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Why this score?
            </h2>
            {profile.reasons.length === 0 ? (
              <div className="flex items-start gap-2 rounded-xl bg-emerald-50/70 p-4 text-[13px] text-slate-700 ring-1 ring-brand-green/20">
                <CheckCircle2
                  size={16}
                  className="mt-0.5 shrink-0 text-brand-green"
                />
                No diversion-risk flags raised on this application.
              </div>
            ) : (
              <div className="space-y-2">
                {profile.reasons.map((r) => (
                  <ReasonChip key={r.text} tone={r.tone} text={r.text} />
                ))}
              </div>
            )}
          </section>

          <section className="card p-4">
            <h2 className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Score breakdown
            </h2>
            <p className="mb-3 text-[11px] leading-snug text-slate-400">
              Six signals, each scored 0–3 and weighted. Explainable by design —
              a manager must be able to say exactly why a case was flagged.
            </p>
            <div className="space-y-3">
              {profile.breakdown.map((b) => (
                <div key={b.label}>
                  <div className="mb-1 flex items-baseline justify-between text-[12px]">
                    <span className="text-slate-600">{b.label}</span>
                    <span className="font-semibold text-navy">
                      {b.value.toFixed(1)}/{b.max.toFixed(1)}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${BAR[profile.tone]} transition-all duration-500`}
                      style={{ width: `${(b.value / b.max) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 border-t border-hairline pt-2 text-[11px] text-slate-400">
              Bands: 0–3.0 low · 3.1–6.0 medium · 6.1–10 high
            </p>
          </section>

          <section
            className={`rounded-xl border-2 p-4 ${ACTION_BOX[profile.tone]}`}
          >
            <p className="flex items-center gap-1.5 text-[13px] font-semibold text-navy">
              <AlertTriangle size={15} />
              {profile.action.title}
            </p>
            <p className="mt-1 text-[12px] leading-snug text-slate-600">
              {profile.action.body}
            </p>
            <button
              onClick={() => navigate(profile.action.to)}
              className={`tap mt-3 flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3.5 text-[15px] font-semibold text-white shadow-md transition active:scale-[0.98] ${BAR[profile.tone]}`}
            >
              {profile.action.cta}
              <ArrowRight size={18} />
            </button>
          </section>
        </div>
      </Screen>
    </>
  )
}
