import { useMemo } from 'react'
import { enUS, type SonaLocale, type SonaLocaleSetting, type TranslationKey } from '@/i18n/locales'

function format(key: TranslationKey, params?: Record<string, string | number>): string {
  const template = enUS[key] ?? key
  if (!params) return template

  return template.replace(/\{(\w+)\}/g, (match, name) => {
    const value = params[name]
    return value == null ? match : String(value)
  })
}

export function translate(key: TranslationKey, params?: Record<string, string | number>): string {
  return format(key, params)
}

export function useI18n() {
  const t = useMemo(() => translate, [])

  return {
    locale: 'en-US' as SonaLocale,
    t,
  }
}

export type { SonaLocale, SonaLocaleSetting, TranslationKey }
