import { useState } from 'react'
import { CheckCircle2, ChevronRight, Circle, Clock, Coffee } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Screen from '../components/Screen'
import StatusBadge from '../components/StatusBadge'
import TopBar from '../components/TopBar'
import { visitDate, visits } from '../data/mockData'

const STATUS = {
  done: { tone: 'green', label: 'Done', icon: CheckCircle2 },
  pending: { tone: 'amber', label: 'Pending', icon: Clock },
  upcoming: { tone: 'grey', label: 'Upcoming', icon: Circle },
}

function EmptyState() {
  return (
    <div className="mt-10 flex flex-col items-center px-6 text-center">
      <div className="relative mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50">
        <Coffee size={34} className="text-brand-green" />
        <span className="absolute -right-1 -top-1 flex h-8 w-8 items-center justify-center rounded-full bg-brand-green text-white ring-4 ring-page">
          <CheckCircle2 size={18} />
        </span>
      </div>
      <p className="text-[15px] font-semibold text-navy">
        No pending verifications today ✅
      </p>
      <p className="mt-1 text-[13px] leading-snug text-slate-500">
        All cases verified this week. Great work!
      </p>
    </div>
  )
}

export default function TaskList() {
  const navigate = useNavigate()
  const [empty, setEmpty] = useState(false)

  return (
    <>
      <TopBar
        title="Today's Visits"
        subtitle={visitDate}
        backTo="/manager-review"
      />
      <Screen>
        {/* Demo control: reveals the empty state without waiting for a day
            with no flagged cases */}
        <div className="mb-3 flex items-center gap-2 rounded-lg bg-slate-200/70 p-1">
          <span className="pl-2 text-[11px] font-semibold text-slate-500">
            Demo:
          </span>
          {[
            [false, "Today's list"],
            [true, 'No flagged cases'],
          ].map(([val, label]) => (
            <button
              key={label}
              onClick={() => setEmpty(val)}
              className={`tap flex-1 rounded-md text-xs font-semibold transition ${
                empty === val ? 'bg-white text-navy shadow-sm' : 'text-slate-500'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {empty ? (
          <EmptyState />
        ) : (
          <>
            <div className="mb-3 rounded-lg bg-navy/5 px-4 py-2.5 text-[12px] font-medium text-navy ring-1 ring-navy/10">
              5 visits scheduled &nbsp;|&nbsp; 1 asset verification pending
            </div>

            <div className="space-y-2.5">
              {visits.map((v) => {
                const s = STATUS[v.status]
                const clickable = Boolean(v.to)
                return (
                  <button
                    key={v.id}
                    onClick={() => clickable && navigate(v.to)}
                    disabled={!clickable}
                    className={`card tap flex w-full items-center gap-3 p-4 text-left transition ${
                      v.flagged
                        ? 'border-l-4 border-l-brand-red shadow-lg'
                        : ''
                    } ${clickable ? 'active:scale-[0.99]' : 'opacity-95'}`}
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[14px] font-semibold text-navy">
                        {v.name}
                      </p>
                      <p className="mt-0.5 truncate text-[12px] text-slate-500">
                        {v.flagged && '🔴 '}
                        {v.task}
                      </p>
                      <p className="mt-1.5 text-[11px] text-slate-400">
                        {v.time}
                      </p>
                    </div>
                    <StatusBadge tone={s.tone} icon={s.icon}>
                      {s.label}
                    </StatusBadge>
                    {clickable && (
                      <ChevronRight
                        size={16}
                        className="shrink-0 text-slate-300"
                      />
                    )}
                  </button>
                )
              })}
            </div>
          </>
        )}
      </Screen>
    </>
  )
}
