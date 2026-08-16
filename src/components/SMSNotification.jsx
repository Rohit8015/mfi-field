import { MessageSquare } from 'lucide-react'
import { useLang } from '../i18n'
import { app } from '../data/mockData'

// Simulated outbound SMS. Nothing is sent — this exists to show the loop
// closes for the borrower, not only for the MFI.
export default function SMSNotification({ phone, body }) {
  const { t } = useLang()
  return (
    <div className="pointer-events-none absolute inset-x-3 bottom-4 z-50">
      <div className="sms-up rounded-xl bg-slate-900/95 p-3.5 text-white shadow-2xl">
        <p className="flex items-center gap-1.5 text-[11px] font-semibold text-white/60">
          <MessageSquare size={12} />
          {t('smsSentTo')} {phone}
        </p>
        <p className="mt-1.5 text-[12px] leading-snug">
          "{body} — {app.name}"
        </p>
      </div>
    </div>
  )
}
