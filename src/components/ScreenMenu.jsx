import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../i18n'
import { screens } from '../data/mockData'

// Demo-only shortcut: lets an evaluator jump straight to any screen without
// walking the flow.
export default function ScreenMenu() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { t, L } = useLang()

  const go = (to) => {
    setOpen(false)
    navigate(to)
  }

  return (
    <>
      {open && (
        <div
          className="absolute inset-0 z-30 bg-slate-900/40"
          onClick={() => setOpen(false)}
        />
      )}

      {open && (
        <nav className="toast-in absolute bottom-20 right-4 z-40 max-h-[70%] w-56 overflow-y-auto rounded-xl bg-white shadow-xl ring-1 ring-slate-200">
          <p className="sticky top-0 border-b border-hairline bg-white px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
            {t('jumpToScreen')}
          </p>
          {screens.map((s) => (
            <button
              key={s.n}
              onClick={() => go(s.to)}
              className={`tap flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm transition hover:bg-slate-50 ${
                pathname === s.to ? 'font-semibold text-navy' : 'text-slate-600'
              }`}
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[11px] font-semibold text-slate-500">
                {s.n}
              </span>
              {L(s.label)}
            </button>
          ))}
        </nav>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={t('jumpToScreen')}
        className="absolute bottom-5 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white shadow-lg transition active:scale-95"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
    </>
  )
}
