import { CheckCircle2 } from 'lucide-react'

export default function Toast({ message }) {
  if (!message) return null
  return (
    <div className="pointer-events-none absolute bottom-24 left-1/2 z-50 w-[85%] -translate-x-1/2">
      <div className="toast-in flex items-center gap-2 rounded-xl bg-navy px-4 py-3 text-[13px] font-medium text-white shadow-lg">
        <CheckCircle2 size={16} className="shrink-0" />
        {message}
      </div>
    </div>
  )
}
