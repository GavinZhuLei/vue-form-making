<script setup lang="ts">
import { useForwardMethods } from '@form-making/renderer/shared'
import { computed, inject, provide, ref, watch } from 'vue'
import {
  FIELD_CONTAINER_CONTEXT_KEY,
  type FieldContainerContext,
  type FieldContainerSlotProps,
  type FieldNode,
} from '@form-making/core'
import { REVEAL_CHILD_KEY, type RevealChild } from '@form-making/core/internal/field-container'
import { staticFieldState } from '@form-making/core/internal/expression'
import { NATIVE_ACCORDION_STATE } from './canvasContext'
import {
  ElCollapse as NativeCollapse,
  ElCollapseItem as NativePanel,
} from 'element-plus/es/components/collapse/index'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-collapse.css'
import 'element-plus/theme-chalk/el-collapse-item.css'
import { useElementTheme } from '../../utils/useElementTheme'
import { itemProps } from './structure'
import { useAccordionSurface } from './useAccordionSurface'
import type { AccordionFieldProps } from './types'

defineOptions({ name: 'FmAccordionControl', inheritAttrs: false })
const props = defineProps<AccordionFieldProps & { disabled?: boolean; modelValue?: unknown }>()
// 展开状态属于布局，不向表单模型发送更新。
defineEmits<{ 'update:modelValue': [unknown] }>()
defineSlots<{ default?: (request: FieldContainerSlotProps) => unknown }>()

const context = inject<FieldContainerContext>(FIELD_CONTAINER_CONTEXT_KEY)
const revealChild = inject<RevealChild | undefined>(REVEAL_CHILD_KEY, undefined)

const design = context?.design

const root = ref<HTMLElement>()

const background = useAccordionSurface(root, () => context?.node)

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
    // 选中面板本身不改变展开状态，拖拽排序也会选中面板。
    if (!node || node.id === design?.selectedNodeId) return

    const value = itemProps(node).value
    if (!active.value.includes(value))
      current.value = props.type === 'single' ? [value] : [...current.value, value]
  },
  { immediate: true },
)

// 跨容器接收当前选中的面板后展开正文，便于继续编辑；同层排序不触发。
watch(
  () => context?.fields.map((node) => node.id) ?? [],
  (ids, previous) => {
    const selected = context?.fields.find((node) => node.id === design?.selectedNodeId)
    if (!selected || previous.includes(selected.id) || !ids.includes(selected.id)) return

    updatePanel(itemProps(selected).value, true)
  },
)

function update(value: string | number | (string | number)[] | undefined) {
  current.value = (
    Array.isArray(value) ? value : value === undefined || value === '' ? [] : [value]
  ).map(String)
}

// 单个画布面板只更新自身，单项模式展开时替换其他展开项。

function updatePanel(value: string, expanded: boolean) {
  const remaining = current.value.filter((item) => item !== value)

  current.value = expanded ? (props.type === 'single' ? [value] : [...remaining, value]) : remaining
}

provide(NATIVE_ACCORDION_STATE, {
  active,
  background,
  itemIds: computed(() => context?.fields.map((node) => node.id) ?? []),
  updatePanel,
})

const { themeClass, themeStyle } = useElementTheme()

const controlRef = useForwardMethods()
</script>
<template>
  <div ref="root" v-bind="$attrs" class="fm-accordion-layout min-w-0">
    <slot v-if="design" />
    <NativeCollapse
      v-else
      :ref="controlRef"
      class="fm-native-accordion"
      :data-fm-accordion-background="background || undefined"
      :accordion="type === 'single'"
      :class="themeClass"
      :style="themeStyle"
      :model-value="type === 'single' ? (active[0] ?? '') : active"
      @update:model-value="update"
    >
      <NativePanel
        v-for="panel in panels"
        :key="panel.value"
        :name="panel.value"
        :title="panel.label"
        :disabled="panel.disabled"
      >
        <slot v-if="visited.has(panel.value)" :field-id="panel.id" />
      </NativePanel>
    </NativeCollapse>
  </div>
</template>

<style>
@import './surface.css';
</style>
