const DOT = {
  red: 'bg-brand-red',
  amber: 'bg-brand-amber',
  green: 'bg-brand-green',
}

const RING = {
  red: 'ring-brand-red/20 bg-red-50/60',
  amber: 'ring-brand-amber/20 bg-amber-50/60',
  green: 'ring-brand-green/20 bg-emerald-50/60',
}

export default function ReasonChip({ tone, text }) {
  return (
    <div
      className={`flex items-start gap-2 rounded-full px-3 py-2 text-[13px] leading-snug text-slate-700 ring-1 ${RING[tone]}`}
    >
      <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${DOT[tone]}`} />
      <span>{text}</span>
    </div>
  )
}
