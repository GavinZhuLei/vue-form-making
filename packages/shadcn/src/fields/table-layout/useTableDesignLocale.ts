import { resolveLocaleChain, useConfigProvider } from '@form-making/ui/provider'
import { tableLayoutLocale } from './locale'

/** 画布交互文案随宿主语言切换；填写控件不读取设计文案。 */
export function useTableDesignLocale() {
  const { locale } = useConfigProvider()

  return (
    key: keyof (typeof tableLayoutLocale.messages)['zh-CN'],
    params: Record<string, string | number> = {},
  ) => {
    const sources = [
      ...resolveLocaleChain(locale.value).map((item) => item.code),
      tableLayoutLocale.defaultLocale,
    ]

    for (const code of sources) {
      const message = tableLayoutLocale.messages[code]?.[key]
      if (typeof message === 'string')
        return message.replace(/\{(\w+)\}/g, (_, name: string) =>
          String(params[name] ?? `{${name}}`),
        )
    }

    return String(key)
  }
}
