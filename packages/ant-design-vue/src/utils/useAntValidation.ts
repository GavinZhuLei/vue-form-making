import { useAttrs } from 'vue'

/** 错误清除后恢复调用方配置的原生状态。 */
export function useAntValidation() {
  const attrs = useAttrs()

  return (invalid: boolean) =>
    invalid ? 'error' : (attrs.status as 'error' | 'warning' | undefined)
}
