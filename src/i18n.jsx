import { createContext, useContext, useState } from 'react'
import { STRINGS } from './data/strings'

// Language store. `lang` is 'en' | 'hi'. `t(key)` returns the UI string for the
// current language; `L(value)` resolves a bilingual data field ({ en, hi }) or
// passes a plain string through unchanged (numbers, coordinates, filenames).
const LangContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en')

  const t = (key) => {
    const entry = STRINGS[key]
    if (!entry) return key
    return entry[lang] ?? entry.en ?? key
  }

  const L = (value) => {
    if (value && typeof value === 'object') return value[lang] ?? value.en ?? ''
    return value
  }

  return (
    <LangContext.Provider value={{ lang, setLang, t, L }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider')
  return ctx
}
