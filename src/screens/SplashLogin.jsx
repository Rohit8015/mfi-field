import { ChevronRight, ShieldCheck } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import StatusBar from '../components/StatusBar'
import LangToggle from '../components/LangToggle'
import { useLang } from '../i18n'
import { app } from '../data/mockData'

// Screen 0. No login form exists — tapping a role card just routes into that
// role's flow.
export default function SplashLogin() {
  const navigate = useNavigate()
  const { t } = useLang()

  const roles = [
    {
      emoji: '👤',
      title: t('loginOfficer'),
      caption: t('officerCaption'),
      to: '/',
    },
    {
      emoji: '🏢',
      title: t('loginManager'),
      caption: t('managerCaption'),
      to: '/dashboard',
    },
  ]

  return (
    <div className="slide-forward flex h-full flex-col bg-gradient-to-br from-navy via-navy-light to-slate-600">
      <StatusBar role="splash" />

      <div className="flex justify-end px-4 pt-2">
        <LangToggle variant="light" />
      </div>

      <div className="flex flex-1 flex-col justify-center px-6 pb-20">
        <div className="mb-10 flex flex-col items-center text-center">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20 backdrop-blur">
            <ShieldCheck size={40} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            {app.name}
          </h1>
          <p className="mt-1 text-[13px] text-white/70">{t('tagline')}</p>
        </div>

        <div className="space-y-3">
          {roles.map((r) => (
            <button
              key={r.to}
              onClick={() => navigate(r.to)}
              className="tap flex w-full items-center gap-3 rounded-xl bg-white p-4 text-left shadow-lg transition active:scale-[0.98]"
            >
              <span className="text-2xl leading-none">{r.emoji}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-[14px] font-semibold text-navy">
                  {r.title}
                </span>
                <span className="block text-[11px] leading-snug text-slate-500">
                  {r.caption}
                </span>
              </span>
              <ChevronRight size={18} className="shrink-0 text-slate-300" />
            </button>
          ))}
        </div>
      </div>

      <p className="pb-6 text-center text-[10px] text-white/45">{t('version')}</p>
    </div>
  )
}
