import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, Undo2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import ReasonChip from '../components/ReasonChip'
import Screen from '../components/Screen'
import Toast from '../components/Toast'
import TopBar from '../components/TopBar'
import { useFlow } from '../flowState'
import { borrower, loan, officerNote, riskProfiles } from '../data/mockData'

const DOT = { red: '🔴', amber: '🟡', green: '🟢' }
const BADGE = { red: '#C0392B', amber: '#D98E2B', green: '#1F8A4C' }

export default function ManagerReview() {
  const navigate = useNavigate()
  const { riskLevel } = useFlow()
  const profile = riskProfiles[riskLevel]
  const [note, setNote] = useState(officerNote)
  const [toast, setToast] = useState(null)
  const timers = useRef([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const showToast = (message, then) => {
    setToast(message)
    timers.current.push(setTimeout(() => setToast(null), 2200))
    if (then) timers.current.push(setTimeout(then, 1400))
  }

  return (
    <>
      <TopBar
        title="Flagged Application Review"
        subtitle="Pre-sanction decision"
        backTo="/risk-score"
        role="manager"
      />
      <Screen>
        <div className="space-y-3">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-bold text-white"
            style={{ backgroundColor: BADGE[profile.tone] }}
          >
            {DOT[profile.tone]} {profile.band} — Score{' '}
            {profile.score.toFixed(1)}
          </span>

          <section className="card p-4">
            <div className="space-y-1 text-[13px]">
              <p className="font-semibold text-navy">{borrower.name}</p>
              <p className="text-slate-600">Amount: {loan.amount}</p>
              <p className="text-slate-600">Purpose: {loan.purpose}</p>
            </div>
          </section>

          {profile.reasons.length > 0 && (
            <section>
              <h2 className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Risk reasons
              </h2>
              <div className="space-y-2">
                {profile.reasons.map((r) => (
                  <ReasonChip key={r.text} tone={r.tone} text={r.text} />
                ))}
              </div>
            </section>
          )}

          <section>
            <h2 className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Field officer's note
            </h2>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={5}
              className="card w-full resize-none p-4 text-[13px] leading-relaxed text-slate-700 outline-none focus:ring-2 focus:ring-plum/40"
            />
          </section>

          <button
            onClick={() =>
              showToast(
                'Asset verification scheduled for next home visit',
                () => navigate('/tasks'),
              )
            }
            className="tap flex w-full items-center justify-center gap-2 rounded-lg bg-brand-green px-4 py-3.5 text-[15px] font-semibold text-white shadow-md transition active:scale-[0.98]"
          >
            <CheckCircle2 size={18} />
            Approve — Schedule Asset Verification
          </button>

          <button
            onClick={() => showToast('Returned to field officer')}
            className="tap flex w-full items-center justify-center gap-2 rounded-lg bg-slate-200 px-4 py-3.5 text-[15px] font-semibold text-slate-600 transition active:scale-[0.98]"
          >
            <Undo2 size={18} />
            Return for More Information
          </button>
        </div>
      </Screen>
      <Toast message={toast} />
    </>
  )
}
