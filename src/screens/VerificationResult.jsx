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
  const { operatorResult, locationMatch, assetTypeId } = useFlow()
  const escalated = operatorResult !== 'match'
  const loc = locationMatch ? gps.match : gps.mismatch
  const asset = assetTypes.find((a) => a.id === assetTypeId) ?? assetTypes[0]

  // Simulated borrower SMS: slides up shortly after landing, dismisses itself
  // after 3 seconds.
  const [sms, setSms] = useState(false)
  const timers = useRef([])
  useEffect(() => {
    timers.current.push(setTimeout(() => setSms(true), 700))
    timers.current.push(setTimeout(() => setSms(false), 3700))
    const t = timers.current
    return () => t.forEach(clearTimeout)
  }, [])

  return (
    <>
      <TopBar
        title={escalated ? '⚠️ Verification Failed' : 'Verification Complete ✅'}
        subtitle={`${borrower.name} · ${asset.label}`}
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

          {/* One-glance comparison for the branch manager: what was captured
              against what was sanctioned. */}
          <section className="grid grid-cols-2 gap-3">
            <div className="card overflow-hidden p-0">
              <div className="relative flex h-24 items-center justify-center bg-gradient-to-br from-slate-500 to-slate-700">
                <span className="px-2 text-center text-[10px] font-medium leading-tight text-white/90">
                  📷 Captured photo
                </span>
              </div>
              <p className="truncate px-2 py-1.5 text-center text-[10px] text-slate-500">
                {photo.filename}
              </p>
            </div>
            <div className="card overflow-hidden p-0">
              <div className="flex h-24 flex-col items-center justify-center gap-1 bg-slate-50">
                <span className="text-2xl leading-none">{asset.emoji}</span>
                <span className="text-[11px] font-semibold text-navy">
                  {asset.label}
                </span>
              </div>
              <p className="px-2 py-1.5 text-center text-[10px] text-slate-500">
                Stated purpose
              </p>
            </div>
          </section>

          <section className="card p-4">
            <CheckRow ok label="Asset present" value="Verified" />
            <CheckRow
              ok={loc.ok}
              label="Location match"
              value={
                loc.ok
                  ? `Verified (${loc.distance} from registered address)`
                  : `MISMATCH — ${loc.distance} away`
              }
            />
            <CheckRow
              ok={!escalated}
              label="Operator match"
              value={
                escalated
                  ? 'MISMATCH — Different person operating the asset'
                  : `Verified (${fingerprint.match.confidence} confidence)`
              }
            />
            <CheckRow ok label="Photo captured" value={photo.filename} />
          </section>

          <section
            className={`rounded-xl border-2 p-4 ${
              escalated
                ? 'border-brand-red bg-red-50/70'
                : 'border-brand-green bg-emerald-50/70'
            }`}
          >
            <p className="text-[13px] font-bold text-navy">
              {escalated
                ? 'ESCALATED to branch manager — Reason: Operator mismatch'
                : 'Loan file status: VERIFIED — No diversion detected'}
            </p>
            {escalated ? (
              <p className="mt-2 flex items-center gap-1.5 text-[12px] text-slate-600">
                <Bell size={13} className="shrink-0" />
                The branch manager has been notified
              </p>
            ) : (
              <p className="mt-2 text-[12px] text-slate-600">
                Completed {completionTime}
              </p>
            )}
          </section>

          <button
            onClick={() => navigate('/tasks')}
            className="tap flex w-full items-center justify-center gap-2 rounded-lg bg-navy px-4 py-3.5 text-[15px] font-semibold text-white shadow-md transition active:scale-[0.98]"
          >
            Back to Task List
            <ArrowRight size={18} />
          </button>

          <button
            onClick={() => navigate('/dashboard')}
            className="tap w-full text-center text-[12px] font-semibold text-slate-400"
          >
            View branch dashboard
          </button>
        </div>
      </Screen>

      {sms && (
        <SMSNotification
          phone={borrower.phone}
          body={
            escalated
              ? `Your loan verification for ${asset.label.toLowerCase()} needs a follow-up visit. Our branch team will contact you.`
              : `Your loan verification for ${asset.label.toLowerCase()} has been completed. Status: Verified ✅. Thank you`
          }
        />
      )}
    </>
  )
}
