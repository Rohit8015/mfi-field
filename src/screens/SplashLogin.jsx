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

  return (
    <div className="slide-forward flex h-full flex-col bg-gradient-to-br from-navy via-navy-light to-slate-800">
      <StatusBar role="splash" />

      <div className="flex justify-end px-4 pt-3">
        <LangToggle variant="light" />
      </div>

      <div className="flex flex-1 flex-col justify-center px-6 pb-16">
        <div className="mb-12 flex flex-col items-center text-center">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 shadow-xl shadow-teal-500/25 ring-1 ring-white/30 backdrop-blur">
            <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-navy/90">
              <ShieldCheck size={38} className="animate-pulse text-emerald-400" />
            </div>
          </div>
          <h1 className="bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-3xl font-extrabold uppercase tracking-tight text-transparent">
            {app.name}
          </h1>
          <p className="mt-2 text-[12px] font-medium uppercase tracking-wide text-teal-300">
            {t('tagline')}
          </p>
        </div>

        <div className="space-y-4">
          {/* Field Officer gradient card */}
          <button
            onClick={() => navigate('/')}
            className="group tap relative flex w-full items-center gap-4 rounded-2xl border border-white/10 bg-gradient-to-r from-slate-900/60 to-slate-900/20 p-4 text-left shadow-xl backdrop-blur-md transition-all duration-200 hover:border-emerald-500/30 active:scale-[0.97]"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
              👤
            </div>
            <span className="min-w-0 flex-1">
              <span className="block text-[14px] font-bold text-white transition-colors group-hover:text-emerald-300">
                {t('loginOfficer')}
              </span>
              <span className="mt-0.5 block text-[11px] leading-snug text-slate-300">
                {t('officerCaption')}
              </span>
            </span>
            <ChevronRight
              size={18}
              className="shrink-0 text-slate-400 transition-transform group-hover:translate-x-1"
            />
          </button>

          {/* Branch Manager gradient card */}
          <button
            onClick={() => navigate('/dashboard')}
            className="group tap relative flex w-full items-center gap-4 rounded-2xl border border-white/10 bg-gradient-to-r from-slate-900/60 to-slate-900/20 p-4 text-left shadow-xl backdrop-blur-md transition-all duration-200 hover:border-purple-500/30 active:scale-[0.97]"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10 text-purple-400">
              🏢
            </div>
            <span className="min-w-0 flex-1">
              <span className="block text-[14px] font-bold text-white transition-colors group-hover:text-purple-300">
                {t('loginManager')}
              </span>
              <span className="mt-0.5 block text-[11px] leading-snug text-slate-300">
                {t('managerCaption')}
              </span>
            </span>
            <ChevronRight
              size={18}
              className="shrink-0 text-slate-400 transition-transform group-hover:translate-x-1"
            />
          </button>
        </div>
      </div>

      <p className="pb-8 text-center text-[10px] tracking-wide text-white/40">
        {t('version')}
      </p>
    </div>
  )
}
