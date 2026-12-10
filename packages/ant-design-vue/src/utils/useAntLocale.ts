import { computed } from 'vue'
import zhCN from 'ant-design-vue/es/locale/zh_CN'
import enUS from 'ant-design-vue/es/locale/en_US'
import { useRendererLocale } from '@form-making/renderer/shared'

export function useAntLocale() {
  const { locale } = useRendererLocale()

  return computed(() => (locale.value.code.startsWith('zh') ? zhCN : enUS))
}
