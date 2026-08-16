import { Check } from 'lucide-react'

const STEPS = ['Location & Asset Photo', 'Operator Check', 'Result']

// Three-step indicator across Screens 5-7 so the officer always knows where
// she is in the verification. `current` is 1-based.
export default function ProgressStepper({ current }) {
  return (
    <ol className="mb-4 flex items-start">
      {STEPS.map((label, i) => {
        const step = i + 1
        const done = step < current
        const active = step === current
        return (
          <li key={label} className="flex flex-1 items-start">
            <div className="flex min-w-0 flex-1 flex-col items-center">
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${
                  done
                    ? 'bg-brand-green text-white'
                    : active
                      ? 'bg-navy text-white'
                      : 'border border-slate-300 bg-white text-slate-400'
                }`}
              >
                {done ? <Check size={13} /> : step}
              </span>
              <span
                className={`mt-1 text-center text-[10px] leading-tight ${
                  active ? 'font-semibold text-navy' : 'text-slate-400'
                }`}
              >
                {label}
              </span>
            </div>
            {step < STEPS.length && (
              <span
                className={`mt-3 h-px flex-1 shrink-0 ${
                  done ? 'bg-brand-green' : 'bg-slate-300'
                }`}
              />
            )}
          </li>
        )
      })}
    </ol>
  )
}
