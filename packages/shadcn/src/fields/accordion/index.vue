<script setup lang="ts">
import { computed, inject, provide, ref, watch } from 'vue'
import {
  FIELD_CONTAINER_CONTEXT_KEY,
  type FieldContainerContext,
  type FieldContainerSlotProps,
  type FieldNode,
} from '@form-making/core'
import { REVEAL_CHILD_KEY, type RevealChild } from '@form-making/core/internal/field-container'
import { staticFieldState } from '@form-making/core/internal/expression'
import { Accordion, AccordionRoot } from '@form-making/ui'
import { ACCORDION_LAST_ITEM } from './canvasContext'
import { itemProps } from './structure'
import type { AccordionFieldProps } from './types'

defineOptions({ name: 'FmAccordionControl' })
const props = defineProps<AccordionFieldProps & { disabled?: boolean; modelValue?: unknown }>()
// 展开状态属于布局，不向表单模型发送更新。
defineEmits<{ 'update:modelValue': [unknown] }>()
defineSlots<{ default?: (request: FieldContainerSlotProps) => unknown }>()

const context = inject<FieldContainerContext>(FIELD_CONTAINER_CONTEXT_KEY)
const revealChild = inject<RevealChild | undefined>(REVEAL_CHILD_KEY, undefined)

const design = context?.design

provide(
  ACCORDION_LAST_ITEM,
  computed(() => context?.fields.at(-1)?.id),
)

const current = ref<string[]>([...(props.defaultExpandedValues ?? [])])
const visited = ref(new Set(current.value))
const panels = computed(() =>
  (context?.fields ?? []).flatMap((node) => {
    const state = context?.getChildState?.(node.id)
    if (!design && (state?.hidden ?? staticFieldState(node.state?.hidden))) return []

    return [
      {
        ...itemProps(node),
        id: node.id,
        disabled:
          !design &&
          (props.disabled ||
            context?.disabled ||
            (state?.disabled ?? staticFieldState(node.state?.disabled))),
      },
    ]
  }),
)
const active = computed(() => {
  const available = panels.value
    .filter((panel) => current.value.includes(panel.value))
    .map((panel) => panel.value)

  return props.type === 'single' ? available.slice(0, 1) : available
})

watch(
  () => props.defaultExpandedValues,
  (value) => {
    current.value = [...(value ?? [])]
  },
  { deep: true },
)

watch(
  active,
  (values) => {
    values.forEach((value) => visited.value.add(value))
  },
  { immediate: true },
)

function contains(node: FieldNode, id: string): boolean {
  return node.id === id || (node.children ?? node.items ?? []).some((child) => contains(child, id))
}

const selectedPane = computed(() => {
  const id = design?.selectedNodeId ?? (context && revealChild?.(context.node))

  return id ? context?.fields.find((node) => contains(node, id)) : undefined
})

watch(
  [() => design?.selectedNodeId, () => selectedPane.value?.id],
  () => {
    const node = selectedPane.value
    if (!node) return

    const value = itemProps(node).value
    if (!active.value.includes(value))
      current.value = props.type === 'single' ? [value] : [...current.value, value]
  },
  { immediate: true },
)

function update(value: string | string[] | undefined) {
  current.value = typeof value === 'string' ? [value] : (value ?? [])
}
</script>
<template>
  <AccordionRoot
    v-if="design"
    class="fm-accordion-layout"
    :type="type ?? 'multiple'"
    :model-value="type === 'single' ? active[0] : active"
    :unmount-on-hide="false"
    collapsible
    @update:model-value="update"
  >
    <slot />
  </AccordionRoot>
  <Accordion
    v-else
    class="fm-accordion-layout"
    :items="panels"
    :type="type ?? 'multiple'"
    :model-value="type === 'single' ? active[0] : active"
    :unmount-on-hide="false"
    collapsible
    @update:model-value="update"
  >
    <template #content="{ item }">
      <slot
        v-if="visited.has(item.value)"
        :field-id="panels.find((panel) => panel.value === item.value)?.id"
      />
    </template>
  </Accordion>
</template>
