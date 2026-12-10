import type { FieldContainerContext } from '@form-making/core'
import { computed, ref, watch, type Ref } from 'vue'

/** 两种子表共用记录勾选状态，不将勾选结果写入表单数据。 */
export function useSubFormSelection(
  context: FieldContainerContext,
  enabled: Readonly<Ref<boolean | undefined>>,
) {
  const selected = ref(new Set<string>())
  const records = computed(() => context.records)
  const allSelected = computed(
    () => records.value.length > 0 && selected.value.size === records.value.length,
  )
  const selectionState = computed(() =>
    allSelected.value ? true : selected.value.size ? ('indeterminate' as const) : false,
  )

  function select(key: string, checked: unknown): void {
    const next = new Set(selected.value)
    if (checked === true) next.add(key)
    else next.delete(key)
    selected.value = next
  }

  function selectAll(checked: unknown): void {
    selected.value = new Set(checked === true ? records.value.map((record) => record.key) : [])
  }

  function batch(action: 'copy' | 'remove'): void {
    // 使用稳定记录标识，并逐条检查容量，遵守最少和最多条数约束。
    for (const record of [...records.value]) {
      if (!selected.value.has(record.key)) continue
      if (action === 'copy' && context.canAdd) context.copy(record.key)
      if (action === 'remove' && context.canRemove) context.remove(record.key)
    }

    selected.value = new Set()
  }

  watch(
    () => context.generation,
    () => {
      selected.value = new Set()
    },
  )
  watch(enabled, () => {
    selected.value = new Set()
  })
  watch(
    () => records.value.map((record) => record.key),
    (keys) => {
      selected.value = new Set([...selected.value].filter((key) => keys.includes(key)))
    },
  )

  return { selected, selectionState, select, selectAll, batch }
}
