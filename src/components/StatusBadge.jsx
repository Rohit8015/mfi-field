const TONES = {
  green: 'bg-emerald-50 text-brand-green ring-brand-green/25',
  amber: 'bg-amber-50 text-brand-amber ring-brand-amber/25',
  red: 'bg-red-50 text-brand-red ring-brand-red/25',
  grey: 'bg-slate-100 text-slate-500 ring-slate-300',
}

export default function StatusBadge({ tone = 'grey', children, icon: Icon }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${TONES[tone]}`}
    >
      {Icon && <Icon size={12} />}
      {children}
    </span>
  )
}
