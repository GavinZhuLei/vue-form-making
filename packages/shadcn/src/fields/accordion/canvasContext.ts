import type { ComputedRef, InjectionKey } from 'vue'

/** 画布外壳使每个 AccordionItem 都成为末元素，因此显式传递实际末项。 */
export const ACCORDION_LAST_ITEM: InjectionKey<ComputedRef<string | undefined>> =
  Symbol('accordion-last-item')
