import { computed } from 'vue'
import { useRendererLocale } from '@form-making/renderer/shared'
import zhCN from 'element-plus/es/locale/lang/zh-cn'
import enUS from 'element-plus/es/locale/lang/en'

export function useElementLocale() {
  const { locale } = useRendererLocale()

  return computed(() => (locale.value.code.startsWith('zh') ? zhCN : enUS))
}
