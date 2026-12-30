import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"

import type { Localized } from "@/data/portfolio"

export type Locale = "es" | "en"

type LocaleContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (es: string, en: string) => string
  localize: (value: Localized) => string
}

const STORAGE_KEY = "portfolio.locale.v1"
const LocaleContext = createContext<LocaleContextValue | null>(null)

function readStoredLocale(): Locale {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored === "en" ? "en" : "es"
  } catch {
    return "es"
  }
}

/** Wrap the application once. Use t for UI copy and localize for portfolio data. */
export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readStoredLocale)

  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState(nextLocale)
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLocale)
    } catch {
      // Language switching still works when browser storage is unavailable.
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const t = useCallback(
    (es: string, en: string) => (locale === "es" ? es : en),
    [locale]
  )

  const localize = useCallback((value: Localized) => value[locale], [locale])

  const value = useMemo(
    () => ({ locale, setLocale, t, localize }),
    [locale, setLocale, t, localize]
  )

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  )
}

export function useLocale() {
  const context = useContext(LocaleContext)

  if (context === null) {
    throw new Error("useLocale must be used within a LocaleProvider")
  }

  return context
}
