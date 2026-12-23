<script setup lang="ts">
import { computed, inject, ref, watch } from 'vue'
import {
  FIELD_CONTAINER_CONTEXT_KEY,
  type FieldContainerContext,
  type FieldContainerSlotProps,
} from '@form-making/core'
import { REVEAL_CHILD_KEY, type RevealChild } from '@form-making/core/internal/field-container'
import { staticFieldState } from '@form-making/core/internal/expression'
import { Tabs, type TabsItem } from '@form-making/ui'
import { paneProps } from './structure'
import type { TabsFieldProps } from './types'

defineOptions({ name: 'FmTabsControl' })
const props = defineProps<TabsFieldProps & { modelValue?: unknown; disabled?: boolean }>()
// 页签选择仅作用于布局，宿主的值更新监听器不接收页签切换。
defineEmits<{ 'update:modelValue': [unknown] }>()
defineSlots<{ default?: (request: FieldContainerSlotProps) => unknown }>()

const context = inject<FieldContainerContext>(FIELD_CONTAINER_CONTEXT_KEY)
const revealChild = inject<RevealChild | undefined>(REVEAL_CHILD_KEY, undefined)

const current = ref<string>()

const visited = new Set<string>()

const panes = computed(() =>
  (context?.fields ?? []).flatMap((node) => {
    const state = context?.getChildState?.(node.id)
    if (state?.hidden ?? staticFieldState(node.state?.hidden)) return []

    return [
      {
        ...paneProps(node),
        id: node.id,
        disabled: state?.disabled ?? staticFieldState(node.state?.disabled),
      },
    ]
  }),
)
watch(
  () => context && revealChild?.(context.node),
  (id) => {
    if (!id) return

    const pane = panes.value.find((item) => item.id === id && !item.disabled)
    if (pane) current.value = pane.value
  },
  { immediate: true },
)

const paneIds = computed(() => new Map(panes.value.map(({ value, id }) => [value, id])))
const active = computed(() => {
  const available = panes.value.filter((pane) => !pane.disabled)

  return (
    available.find((pane) => pane.value === current.value)?.value ??
    available.find((pane) => pane.value === props.defaultActiveValue)?.value ??
    available[0]?.value
  )
})

watch(
  active,
  (value) => {
    current.value = value
    if (value !== undefined) visited.add(value)
  },
  { immediate: true },
)

function select(value: TabsItem['value']): void {
  if (typeof value === 'string') current.value = value
}
</script>

<template>
  <Tabs
    v-if="panes.length"
    class="fm-tabs-layout"
    :data-variant="variant ?? 'default'"
    :items="panes"
    :model-value="active"
    :orientation="orientation"
    :variant="variant"
    :unmount-on-hide="false"
    @update:model-value="select"
  >
    <template #panel="{ item }">
      <slot
        v-if="typeof item.value === 'string' && visited.has(item.value)"
        :field-id="paneIds.get(item.value)"
      />
    </template>
  </Tabs>
</template>
