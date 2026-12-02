import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import { translations, type Locale, type TranslationKeys } from '../i18n/translations'

interface LanguageContextData {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: TranslationKeys) => string
}

function detectBrowserLocale(): Locale {
  // 1. Prioriza escolha manual salva anteriormente
  const saved = localStorage.getItem('app_locale')
  if (saved === 'pt' || saved === 'en') {
    return saved
  }

  // 2. Pega os idiomas preferidos do navegador
  const browserLangs = navigator.languages?.length
    ? navigator.languages
    : [navigator.language]

  for (const lang of browserLangs) {
    if (!lang) continue
    const normalized = lang.toLowerCase()
    if (normalized.startsWith('en')) return 'en'
    if (normalized.startsWith('pt')) return 'pt'
  }

  // 3. Fallback padrão
  return 'en'
}

const LanguageContext = createContext<LanguageContextData>({} as LanguageContextData)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => detectBrowserLocale())

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale)
    localStorage.setItem('app_locale', newLocale)
  }

  // Mantém o atributo lang do <html> sincronizado (bom para acessibilidade e SEO)
  useEffect(() => {
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en'
  }, [locale])

  const t = (key: TranslationKeys): string => {
    return translations[locale][key]
  }

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}