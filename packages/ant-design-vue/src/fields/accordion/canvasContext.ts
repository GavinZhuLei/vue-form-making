import type { ComputedRef, InjectionKey, Ref } from 'vue'

/** 原生画布面板共享父容器的展开状态。 */
export const NATIVE_ACCORDION_STATE: InjectionKey<{
  active: ComputedRef<string[]>
  background: Ref<boolean>
  itemIds: ComputedRef<string[]>
  updatePanel: (value: string, expanded: boolean) => void
}> = Symbol('native-accordion-state')
