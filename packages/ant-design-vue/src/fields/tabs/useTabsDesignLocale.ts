import { useFieldLocale } from '@form-making/core'
import { resolveLocaleValue } from '@form-making/core/internal/locale'
import { resolveLocaleChain, useConfigProvider } from '@form-making/ui/provider'
import { tabsLocale } from './locale'

export function useTabsDesignLocale() {
  const { locale } = useConfigProvider()
  const { t } = useFieldLocale(tabsLocale)

  return (...args: Parameters<typeof t>) =>
    resolveLocaleValue(t(...args), {
      sourcesFor: () => resolveLocaleChain(locale.value).map(({ code }) => ({ code })),
    })
}
