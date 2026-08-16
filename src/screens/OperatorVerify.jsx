import { useEffect, useRef, useState } from 'react'
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Fingerprint,
  Loader2,
  XCircle,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import ProgressStepper from '../components/ProgressStepper'
import Screen from '../components/Screen'
import TopBar from '../components/TopBar'
import { useFlow } from '../flowState'
import { useLang } from '../i18n'
import { borrower, fingerprint } from '../data/mockData'

export default function OperatorVerify() {
  const navigate = useNavigate()
  const { operatorResult, setOperatorResult } = useFlow()
  const { t, L } = useLang()
  const [phase, setPhase] = useState('idle') // idle | scanning | done
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const scan = () => {
    setPhase('scanning')
    timer.current = setTimeout(() => setPhase('done'), 1000)
  }

  const setMode = (mode) => {
    setOperatorResult(mode)
    setPhase('idle')
  }

  const matched = operatorResult === 'match'
  const result = matched ? fingerprint.match : fingerprint.mismatch

  return (
    <>
      <TopBar
        title={t('s6Title')}
        subtitle={t('s6Subtitle')}
        backTo="/verify-asset"
      />
      <Screen>
        <ProgressStepper current={2} />

        {/* Demo control: pick which biometric outcome to simulate */}
        <div className="mb-4 flex items-center gap-2 rounded-lg bg-slate-200/70 p-1">
          <span className="pl-2 text-[11px] font-semibold text-slate-500">
            {t('demo')}:
          </span>
          {[
            ['match', t('match')],
            ['mismatch', t('mismatch')],
          ].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setMode(key)}
              className={`tap flex-1 rounded-md text-xs font-semibold transition ${
                operatorResult === key
                  ? 'bg-white text-navy shadow-sm'
                  : 'text-slate-500'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mb-4 grid grid-cols-2 gap-3">
          {/* KYC registry card */}
          <div className="card bg-gradient-to-b from-white to-slate-50/50 p-4 text-center">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {t('kycRecord')}
            </p>
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy/10 text-base font-bold text-navy ring-4 ring-navy/5">
              {borrower.initials}
            </div>
            <p className="mt-2 text-[13px] font-extrabold text-navy">
              {L(borrower.name)}
            </p>
            <p className="text-[11px] font-semibold text-slate-500">
              {t('aadhaar')} {borrower.aadhaarShort}
            </p>
          </div>

          {/* Living scanner card */}
          <div className="card relative overflow-hidden border-slate-800 bg-slate-900 p-4 text-center">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-teal-400">
              {t('personPresent')}
            </p>

            <div className="relative mx-auto flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-slate-700 bg-slate-800 shadow-inner">
              {phase === 'scanning' && (
                <div className="absolute left-0 right-0 top-0 z-10 h-1 animate-scan-line bg-gradient-to-r from-transparent via-teal-400 to-transparent shadow-[0_0_12px_#2dd4bf]" />
              )}
              <Fingerprint
                size={32}
                className={`transition-colors duration-300 ${
                  phase === 'scanning'
                    ? 'animate-pulse text-teal-400'
                    : phase === 'done'
                      ? matched
                        ? 'text-emerald-400'
                        : 'text-red-400'
                      : 'text-slate-500'
                }`}
              />
            </div>

            <p
              className={`mt-2 text-[13px] font-extrabold ${
                phase === 'done'
                  ? matched
                    ? 'text-emerald-400'
                    : 'text-red-400'
                  : 'text-slate-200'
              }`}
            >
              {phase === 'done'
                ? matched
                  ? L(borrower.name)
                  : t('unknownPerson')
                : phase === 'scanning'
                  ? t('analyzing')
                  : t('awaitingScan')}
            </p>
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              {t('liveBiometric')}
            </p>
          </div>
        </div>

        {/* Simulated fingerprint reader — a 1 second delay, then a scripted
            result. No biometric hardware is used. */}
        {phase !== 'done' && (
          <button
            onClick={scan}
            disabled={phase === 'scanning'}
            className="tap flex w-full items-center justify-center gap-2 rounded-lg bg-navy px-4 py-3.5 text-[15px] font-semibold text-white shadow-md transition active:scale-[0.98] disabled:opacity-70"
          >
            {phase === 'scanning' ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                {t('scanning')}
              </>
            ) : (
              <>
                <Fingerprint size={18} />
                {t('scanFingerprint')}
              </>
            )}
          </button>
        )}

        {phase === 'done' && (
          <div className="space-y-3">
            <div
              className={`rounded-xl border p-4 ${
                matched
                  ? 'border-brand-green/25 bg-emerald-50'
                  : 'border-brand-red/25 bg-red-50'
              }`}
            >
              <p
                className={`flex items-center gap-1.5 text-[14px] font-bold ${
                  matched ? 'text-brand-green' : 'text-brand-red'
                }`}
              >
                {matched ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                {L(result.title)}
              </p>
              <p className="mt-1.5 text-[13px] font-medium text-slate-700">
                {L(result.banner)}
              </p>
              {!matched && (
                <p className="mt-1 flex items-start gap-1.5 text-[12px] leading-snug text-brand-red">
                  <AlertTriangle size={13} className="mt-0.5 shrink-0" />
                  {L(result.detail)}
                </p>
              )}
            </div>

            <button
              onClick={() => navigate('/verification-result')}
              className={`tap flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3.5 text-[15px] font-semibold text-white shadow-md transition active:scale-[0.98] ${
                matched ? 'bg-brand-green' : 'bg-brand-red'
              }`}
            >
              {matched ? t('completeVerification') : t('escalate')}
              <ArrowRight size={18} />
            </button>

            <button
              onClick={() => setPhase('idle')}
              className="tap w-full text-center text-[12px] font-semibold text-slate-400"
            >
              {t('rescan')}
            </button>
          </div>
        )}
      </Screen>
    </>
  )
}
