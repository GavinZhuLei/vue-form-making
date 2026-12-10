<script setup lang="ts">
import { computed } from 'vue'
import {
  resolveFieldStyles,
  resolveLocalStyleClass,
  styleSheetInlineStyles,
  type FieldNode,
} from '@form-making/core'
import { cellProps } from './structure'

defineOptions({ name: 'FmTableLayoutCell' })
const props = defineProps<{
  node: FieldNode
  designing: boolean
  grid: boolean
  selected: boolean
  multiple: boolean
}>()
const emit = defineEmits<{
  'cell-click': [node: FieldNode, event: MouseEvent]
  'cell-contextmenu': [node: FieldNode, event: MouseEvent]
}>()

const presentation = computed(() => cellProps(props.node))
const styles = computed(() => ({
  ...styleSheetInlineStyles(resolveFieldStyles(props.node.styles)),
  verticalAlign: presentation.value.verticalAlign ?? 'top',
}))

function ownsEvent(event: Event) {
  return (
    (event.target as Element).closest('table') === (event.currentTarget as Element).closest('table')
  )
}

function preventParentDrag(event: Event) {
  if (props.designing && ownsEvent(event)) event.stopPropagation()
}

function hover(event: PointerEvent) {
  if (!props.designing) return

  const target = event.target as Element
  const cell = event.currentTarget as Element
  const field = target.closest('[data-node-id]')
  // 悬停只更新瞬时 DOM 属性，避免移动鼠标时重新渲染单元格内的字段。
  // 单元格承接结构节点的反馈，内部普通字段仍使用宿主自己的描边。
  const hovered =
    ownsEvent(event) &&
    (!field || !cell.contains(field) || field.getAttribute('data-node-id') === props.node.id)
  if (hovered) {
    if (!cell.hasAttribute('data-table-hovered')) cell.setAttribute('data-table-hovered', 'true')
  } else cell.removeAttribute('data-table-hovered')
}

function leave(event: PointerEvent) {
  const cell = event.currentTarget as Element

  cell.removeAttribute('data-table-hovered')
}

function click(event: MouseEvent) {
  if (!props.designing || !ownsEvent(event)) return

  const target = event.target as Element
  if (target !== event.currentTarget && !target.matches('.fm-table-cell-content')) return

  event.stopPropagation()
  emit('cell-click', props.node, event)
}

function contextmenu(event: MouseEvent) {
  if (!props.designing || !ownsEvent(event)) return

  const cell = event.currentTarget as Element
  const field = (event.target as Element).closest('[data-node-id]')
  // 子字段的控件、标签和工具栏均属于字段自身，不触发宿主单元格菜单。
  if (field && cell.contains(field) && field.getAttribute('data-node-id') !== props.node.id) return

  event.preventDefault()
  event.stopPropagation()
  emit('cell-contextmenu', props.node, event)
}
</script>

<template>
  <component
    :is="presentation.header ? 'th' : 'td'"
    class="fm-table-layout-cell relative min-w-0 border border-border font-normal text-left"
    :class="[
      node.styleClass,
      resolveLocalStyleClass(node.id),
      presentation.header ? 'bg-muted/50' : undefined,
    ]"
    :data-table-cell-id="node.id"
    :data-table-selected="selected || undefined"
    :data-table-design="designing || undefined"
    :data-table-design-grid="grid || undefined"
    :data-table-multiple="multiple || undefined"
    :data-canvas-hover-owner="designing ? node.id : undefined"
    :rowspan="presentation.rowSpan"
    :colspan="presentation.colSpan"
    :style="styles"
    @pointerdown="preventParentDrag"
    @mousedown="preventParentDrag"
    @touchstart="preventParentDrag"
    @pointerover="hover"
    @pointerleave="leave"
    @click.capture="click"
    @contextmenu="contextmenu"
  >
    <slot name="tools" :node="node" />
    <slot :field-id="node.id" :hosted="true" />
  </component>
</template>

<style scoped>
.fm-table-layout-cell {
  /* 为内部百分比高度提供基准，实际行高仍由内容与同行单元格撑开。 */
  height: 1px;
  overflow-wrap: anywhere;
  border-width: var(--fm-table-border-width, 1px);
  border-color: var(--fm-table-border-color, var(--color-border));
}
.fm-table-layout-cell[data-table-hovered],
.fm-table-layout-cell[data-table-selected] {
  /* 单元格边框优先于行列网格线，实线即可完整覆盖四边，不改变宽度。 */
  border-color: var(--color-ring) !important;
  border-style: solid !important;
}
:where(
  .fm-table-layout-cell[data-table-design-grid]:not([data-table-hovered]):not([data-table-selected])
) {
  /* 原生折叠规则让行列提供底线；选中时由单元格原生边框接管高亮。 */
  border-style: none;
}
.fm-table-layout-cell[data-table-multiple]::after {
  content: '';
  position: absolute;
  inset: 0;
  background-color: color-mix(in oklab, var(--color-ring) 15%, transparent);
  pointer-events: none;
  z-index: 2;
}
</style>
