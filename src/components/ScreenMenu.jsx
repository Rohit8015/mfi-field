import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  Menu,
  X,
  User,
  LayoutDashboard,
  ClipboardList,
} from 'lucide-react'
import { useLang } from '../i18n'

// Demo-only shortcut: a floating glassmorphic action button that expands into a
// jump-to-any-screen drawer. Navigation only — no app logic.
export default function ScreenMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const { t } = useLang()

  const screens = [
    {
      path: '/login',
      label:
        t('loginOfficer').split(' ')[0] +
        ' / ' +
        t('loginManager').split(' ')[0],
      icon: User,
    },
    { path: '/', label: '1. ' + t('s1Title'), icon: ClipboardList },
    { path: '/risk-score', label: '2. ' + t('s2Title'), icon: ClipboardList },
    {
      path: '/manager-review',
      label: '3. ' + t('s3Title'),
      icon: ClipboardList,
    },
    { path: '/tasks', label: '4. ' + t('s4Title'), icon: ClipboardList },
    { path: '/verify-asset', label: '5. ' + t('s5Title'), icon: ClipboardList },
    {
      path: '/verify-operator',
      label: '6. ' + t('s6Title'),
      icon: ClipboardList,
    },
    {
      path: '/verification-result',
      label: '7. ' + t('stepResult'),
      icon: ClipboardList,
    },
    { path: '/dashboard', label: '8. ' + t('s8Title'), icon: LayoutDashboard },
  ]

  const selectRoute = (path) => {
    navigate(path)
    setIsOpen(false)
  }

  return (
    <div className="absolute bottom-5 right-5 z-50">
      {/* Backdrop overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm transition-opacity duration-300"
        />
      )}

      {/* Expanded menu drawer */}
      <div
        className={`absolute bottom-14 right-0 w-72 origin-bottom-right transform rounded-2xl border border-white/20 bg-white/80 p-3 shadow-2xl backdrop-blur-md transition-all duration-300 ${
          isOpen
            ? 'translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none translate-y-4 scale-90 opacity-0'
        }`}
      >
        <h3 className="mb-2 px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          {t('jumpToScreen')}
        </h3>
        <div className="max-h-[380px] space-y-1 overflow-y-auto pr-1">
          {screens.map((s) => {
            const active = location.pathname === s.path
            const Icon = s.icon
            return (
              <button
                key={s.path}
                onClick={() => selectRoute(s.path)}
                className={`tap flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[12px] font-semibold transition-all duration-150 ${
                  active
                    ? 'bg-navy text-white shadow'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon
                  size={14}
                  className={active ? 'text-white' : 'text-slate-400'}
                />
                <span className="truncate">{s.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Floating action toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={t('jumpToScreen')}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-navy text-white backdrop-blur transition-all duration-200 hover:scale-105 active:scale-90"
        style={{ boxShadow: '0 8px 30px rgba(26,58,85,0.45)' }}
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
    </div>
  )
}
