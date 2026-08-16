import { useLang } from '../i18n'

// EN / हिं pill. `variant="light"` for dark gradient headers, `"dark"` for the
// light splash. Flips the whole app between English and Hindi.
export default function LangToggle({ variant = 'light' }) {
  const { lang, setLang } = useLang()
  const langs = [
    ['en', 'EN'],
    ['hi', 'हिं'],
  ]

  const base =
    variant === 'light'
      ? { on: 'bg-white text-navy', off: 'text-white/70', ring: 'bg-white/15' }
      : { on: 'bg-navy text-white', off: 'text-slate-500', ring: 'bg-slate-200' }

  return (
    <div className={`flex items-center gap-0.5 rounded-full p-0.5 ${base.ring}`}>
      {langs.map(([code, label]) => (
        <button
          key={code}
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`rounded-full px-2 py-0.5 text-[11px] font-bold transition ${
            lang === code ? base.on : base.off
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
