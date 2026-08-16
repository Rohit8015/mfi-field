import { useEffect, useRef, useState } from 'react'
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  CheckCircle2,
  XCircle,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import ProgressStepper from '../components/ProgressStepper'
import Screen from '../components/Screen'
import SMSNotification from '../components/SMSNotification'
import TopBar from '../components/TopBar'
import { useFlow } from '../flowState'
import { useLang } from '../i18n'
import { assetTypes } from '../data/assetTypes'
import {
  borrower,
  completionTime,
  fingerprint,
  gps,
  photo,
} from '../data/mockData'

function CheckRow({ ok, label, value }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-hairline py-2.5 last:border-0">
      <span className="text-[13px] text-slate-500">{label}</span>
      <span
        className={`flex items-start gap-1.5 text-right text-[13px] font-semibold ${
          ok ? 'text-brand-green' : 'text-brand-red'
        }`}
      >
        {ok ? (
          <CheckCircle2 size={14} className="mt-0.5 shrink-0" />
        ) : (
          <XCircle size={14} className="mt-0.5 shrink-0" />
        )}
        {value}
      </span>
    </div>
  )
}

export default function VerificationResult() {
  const navigate = useNavigate()
  const { t, L } = useLang()
  const { operatorResult, locationMatch, assetTypeId } = useFlow()
  const escalated = operatorResult !== 'match'
  const loc = locationMatch ? gps.match : gps.mismatch
  const asset = assetTypes.find((a) => a.id === assetTypeId) ?? assetTypes[0]
  const assetLabel = L(asset.label)

  // Simulated borrower SMS: slides up shortly after landing, dismisses itself
  // after 3 seconds.
  const [sms, setSms] = useState(false)
  const timers = useRef([])
  useEffect(() => {
    timers.current.push(setTimeout(() => setSms(true), 700))
    timers.current.push(setTimeout(() => setSms(false), 3700))
    const list = timers.current
    return () => list.forEach(clearTimeout)
  }, [])

  return (
    <>
      <TopBar
        title={escalated ? t('s7FailedTitle') : t('s7VerifiedTitle')}
        subtitle={`${L(borrower.name)} · ${assetLabel}`}
        backTo="/verify-operator"
      />
      <Screen>
        <ProgressStepper current={3} />

        <div className="space-y-4">
          <div className="flex flex-col items-center">
            <div
              className={`flex h-20 w-20 items-center justify-center rounded-full ${
                escalated ? 'bg-red-50' : 'bg-emerald-50'
              }`}
            >
              {escalated ? (
                <AlertTriangle size={40} className="text-brand-red" />
              ) : (
                <CheckCircle2 size={44} className="text-brand-green" />
              )}
            </div>
          </div>

          {/* Stated vs. captured visual truth panel */}
          <section className="card overflow-hidden border-slate-950 bg-gradient-to-b from-slate-900 to-slate-800 p-4">
            <h3 className="mb-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {t('systemAudit')}
            </h3>
            <div className="relative grid grid-cols-2 gap-3">
              {/* Middle crossover badge */}
              <div className="absolute left-1/2 top-1/2 z-20 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-slate-700 bg-slate-900 shadow-lg">
                <span className="text-[10px] font-extrabold text-teal-400">VS</span>
              </div>

              {/* Sanctioned profile */}
              <div className="flex flex-col items-center rounded-xl border border-slate-700 bg-slate-800/80 p-3">
                <span className="mb-2 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                  {t('sanctioned')}
                </span>
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-emerald-500/25 bg-emerald-500/10 text-2xl">
                  {asset.emoji}
                </div>
                <p className="mt-2 w-full truncate text-center text-[12px] font-bold text-white">
                  {assetLabel}
                </p>
                <p className="text-[9px] font-semibold text-slate-400">
                  {t('statedPurpose')}
                </p>
              </div>

              {/* Field reality */}
              <div
                className={`flex flex-col items-center rounded-xl border p-3 ${
                  escalated
                    ? 'border-red-900/40 bg-red-950/40'
                    : 'border-emerald-900/40 bg-emerald-950/40'
                }`}
              >
                <span className="mb-2 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                  {t('fieldReality')}
                </span>
                <div className="relative flex h-12 w-16 items-center justify-center overflow-hidden rounded-md border border-slate-600 bg-slate-700 text-[10px] font-black text-white">
                  📷 {t('photoLabel')}
                </div>
                <p
                  className={`mt-2 w-full truncate text-center text-[12px] font-bold ${
                    escalated ? 'text-red-400' : 'text-emerald-400'
                  }`}
                >
                  {escalated ? t('vsMismatch') : t('vsMatch')}
                </p>
                <p className="text-[9px] font-semibold text-slate-400">
                  {escalated ? t('nonBorrower') : t('aadhaarVerified')}
                </p>
              </div>
            </div>
          </section>

          <section className="card p-4">
            <CheckRow ok label={t('assetPresent')} value={t('verified')} />
            <CheckRow
              ok={loc.ok}
              label={t('locationMatch')}
              value={loc.ok ? t('locationVerified') : t('locationMismatchVal')}
            />
            <CheckRow
              ok={!escalated}
              label={t('operatorMatch')}
              value={
                escalated ? t('operatorMismatchVal') : t('operatorVerifiedVal')
              }
            />
            <CheckRow ok label={t('photoCaptured')} value={photo.filename} />
          </section>

          <section
            className={`rounded-xl border-2 p-4 ${
              escalated
                ? 'border-brand-red bg-red-50/70'
                : 'border-brand-green bg-emerald-50/70'
            }`}
          >
            <p className="text-[13px] font-bold text-navy">
              {escalated ? t('statusEscalated') : t('statusVerified')}
            </p>
            {escalated ? (
              <p className="mt-2 flex items-center gap-1.5 text-[12px] text-slate-600">
                <Bell size={13} className="shrink-0" />
                {t('managerNotified')}
              </p>
            ) : (
              <p className="mt-2 text-[12px] text-slate-600">
                {t('completed')} {completionTime}
              </p>
            )}
          </section>

          <button
            onClick={() => navigate('/tasks')}
            className="tap flex w-full items-center justify-center gap-2 rounded-lg bg-navy px-4 py-3.5 text-[15px] font-semibold text-white shadow-md transition active:scale-[0.98]"
          >
            {t('backToTaskList')}
            <ArrowRight size={18} />
          </button>

          <button
            onClick={() => navigate('/dashboard')}
            className="tap w-full text-center text-[12px] font-semibold text-slate-400"
          >
            {t('viewDashboard')}
          </button>
        </div>
      </Screen>

      {sms && (
        <SMSNotification
          phone={borrower.phone}
          body={(escalated ? t('smsEscalated') : t('smsVerified')).replace(
            '{asset}',
            assetLabel,
          )}
        />
      )}
    </>
  )
}
