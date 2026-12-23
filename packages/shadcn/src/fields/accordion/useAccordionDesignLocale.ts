import { useFieldLocale } from '@form-making/core'
import { resolveLocaleValue } from '@form-making/core/internal/locale'
import { resolveLocaleChain, useConfigProvider } from '@form-making/ui/provider'
import { accordionLocale } from './locale'

export function useAccordionDesignLocale() {
  const { locale } = useConfigProvider()
  const { t } = useFieldLocale(accordionLocale)

  return (...args: Parameters<typeof t>) =>
    resolveLocaleValue(t(...args), {
      sourcesFor: () => resolveLocaleChain(locale.value).map(({ code }) => ({ code })),
    })
}
