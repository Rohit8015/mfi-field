import { AlertTriangle, ArrowRight, CheckCircle2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import ReasonChip from '../components/ReasonChip'
import Screen from '../components/Screen'
import ScoreGauge from '../components/ScoreGauge'
import TopBar from '../components/TopBar'
import { useFlow } from '../flowState'
import { useLang } from '../i18n'
import { MAX_RAW, riskModel, riskProfiles } from '../data/mockData'

const BAR = {
  red: 'bg-brand-red',
  amber: 'bg-brand-amber',
  green: 'bg-brand-green',
}

const BAR_HEX = {
  red: '#C0392B',
  amber: '#D98E2B',
  green: '#1F8A4C',
}

const ACTION_BOX = {
  red: 'border-brand-red bg-red-50/70',
  amber: 'border-brand-amber bg-amber-50/70',
  green: 'border-brand-green bg-emerald-50/70',
}

export default function RiskScore() {
  const navigate = useNavigate()
  const { riskLevel } = useFlow()
  const { t, L } = useLang()
  const profile = riskProfiles[riskLevel]

  return (
    <>
      <TopBar title={t('s2Title')} subtitle={t('s2Subtitle')} backTo="/" />
      <Screen>
        <div className="space-y-4">
          <div className="card p-5">
            <p className="mb-1 text-center text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {t('s2Title')}
            </p>
            <ScoreGauge
              score={profile.score}
              tone={profile.tone}
              band={L(profile.band)}
              lowLabel={t('gaugeLow')}
              highLabel={t('gaugeHigh')}
            />
            <p className="mt-2 text-center text-[11px] text-slate-400">
              {t('weightedModelRaw')} {profile.raw} {t('ofPoints')} {MAX_RAW}{' '}
              {t('points')}
            </p>

            {/* Probabilistic layer: logistic-regression likelihood as a
                compact deterministic-probability footer bar. */}
            <div className="-mx-5 mt-4 border-t border-hairline px-5 pt-4">
              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 ring-1 ring-slate-100">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                    {t('deterministicProbability')}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-400">
                    {t('modelCaption')}
                  </p>
                </div>
                <span
                  className="text-3xl font-black tabular-nums leading-none"
                  style={{ color: BAR_HEX[profile.tone] }}
                >
                  {profile.probability}%
                </span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${profile.probability}%`,
                    backgroundColor: BAR_HEX[profile.tone],
                  }}
                />
              </div>
              <p className="mt-2.5 text-[10px] leading-relaxed text-slate-400">
                {riskModel.training.samples} {t('syntheticCases')} ·{' '}
                {Math.round(riskModel.training.trainAccuracy * 100)}%{' '}
                {t('trainAccuracy')}. {t('modelCaptionTail')}
              </p>
            </div>
          </div>

          <section>
            <h2 className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              {t('whyThisScore')}
            </h2>
            {profile.reasons.length === 0 ? (
              <div className="flex items-start gap-2 rounded-xl bg-emerald-50/70 p-4 text-[13px] font-semibold text-brand-green ring-1 ring-brand-green/20">
                <CheckCircle2
                  size={16}
                  className="mt-0.5 shrink-0 text-brand-green"
                />
                {t('noFlags')}
              </div>
            ) : (
              <div className="space-y-2">
                {profile.reasons.map((r) => (
                  <ReasonChip key={L(r.text)} tone={r.tone} text={L(r.text)} />
                ))}
              </div>
            )}
          </section>

          <section className="card p-4">
            <h2 className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              {t('scoreBreakdown')}
            </h2>
            <p className="mb-3 text-[11px] leading-snug text-slate-400">
              {t('scoreBreakdownNote')}
            </p>
            <div className="space-y-3">
              {profile.breakdown.map((b) => (
                <div key={L(b.label)}>
                  <div className="mb-1 flex items-baseline justify-between text-[12px]">
                    <span className="text-slate-600">{L(b.label)}</span>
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
              {t('bandsLegend')}
            </p>
          </section>

          <section
            className={`rounded-xl border-2 p-4 ${ACTION_BOX[profile.tone]}`}
          >
            <p className="flex items-center gap-1.5 text-[13px] font-semibold text-navy">
              <AlertTriangle size={15} />
              {L(profile.action.title)}
            </p>
            <p className="mt-1 text-[12px] leading-snug text-slate-600">
              {L(profile.action.body)}
            </p>
            <button
              onClick={() => navigate(profile.action.to)}
              className={`tap mt-3 flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3.5 text-[15px] font-semibold text-white shadow-md transition active:scale-[0.98] ${BAR[profile.tone]}`}
            >
              {L(profile.action.cta)}
              <ArrowRight size={18} />
            </button>
          </section>
        </div>
      </Screen>
    </>
  )
}
