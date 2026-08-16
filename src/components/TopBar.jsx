import { ArrowLeft, ShieldCheck } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import StatusBar from './StatusBar'
import LangToggle from './LangToggle'
import { useLang } from '../i18n'
import { app } from '../data/mockData'

// Gradient header. Manager screens use a deep-purple gradient so the evaluator
// can see the view has switched from field to management without reading the
// title. Carries the app-wide EN/हिं language toggle.
const GRADIENT = {
  officer: 'from-navy to-navy-light',
  manager: 'from-plum to-plum-light',
}

export default function TopBar({
  title,
  subtitle,
  back = true,
  backTo,
  role = 'officer',
}) {
  const navigate = useNavigate()
  const { t } = useLang()

  const goBack = () => {
    if (backTo) navigate(backTo)
    else navigate(-1)
  }

  return (
    <header className="shrink-0">
      <StatusBar role={role} />
      <div
        className={`bg-gradient-to-br px-4 pb-3 pt-1 text-white shadow-md ${GRADIENT[role]}`}
      >
        <div className="flex items-center gap-2">
          {back && (
            <button
              onClick={goBack}
              aria-label={t('back')}
              className="tap -ml-2 flex w-11 items-center justify-start rounded-full transition hover:bg-white/15 active:scale-95"
            >
              <ArrowLeft size={20} className="ml-2" />
            </button>
          )}
          <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-white/75">
            <ShieldCheck size={13} />
            {app.name}
          </span>
          <div className="ml-auto flex items-center gap-2">
            {role === 'manager' && (
              <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold">
                {t('roleBadgeManager')}
              </span>
            )}
            <LangToggle variant="light" />
          </div>
        </div>
        <h1 className="mt-1.5 text-lg font-semibold leading-tight">{title}</h1>
        {subtitle && <p className="text-xs text-white/70">{subtitle}</p>}
      </div>
    </header>
  )
}
