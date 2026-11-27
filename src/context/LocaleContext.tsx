import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { L, Locale } from '../content/types'

/**
 * 语言上下文：全站中英文切换。
 * - 默认英文（可用 DEFAULT_LOCALE 调整）
 * - 用户选择会写入 localStorage，下次访问保持不变
 * - t() 用于读取任意双语文案
 */

const STORAGE_KEY = 'oakcrumb.locale'
const DEFAULT_LOCALE: Locale = 'en'

interface LocaleContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  toggleLocale: () => void
  /** 读取双语文案 */
  t: (value: L) => string
  /** 当前是否为中文 */
  isZh: boolean
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

function readInitialLocale(): Locale {
  if (typeof window === 'undefined') return DEFAULT_LOCALE
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'en' || stored === 'zh') return stored
  } catch {
    /* 忽略隐私模式下的存储异常 */
  }
  return DEFAULT_LOCALE
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readInitialLocale)

  useEffect(() => {
    document.documentElement.lang = locale === 'zh' ? 'zh-Hans' : 'en'
    try {
      window.localStorage.setItem(STORAGE_KEY, locale)
    } catch {
      /* 忽略存储异常 */
    }
  }, [locale])

  const setLocale = useCallback((next: Locale) => setLocaleState(next), [])
  const toggleLocale = useCallback(
    () => setLocaleState((prev) => (prev === 'en' ? 'zh' : 'en')),
    [],
  )
  const t = useCallback((value: L) => (value ? value[locale] : ''), [locale])

  const value = useMemo<LocaleContextValue>(
    () => ({ locale, setLocale, toggleLocale, t, isZh: locale === 'zh' }),
    [locale, setLocale, toggleLocale, t],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale(): LocaleContextValue {
  const context = useContext(LocaleContext)
  if (!context) throw new Error('useLocale 必须在 LocaleProvider 内使用')
  return context
}
