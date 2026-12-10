<script setup lang="ts">
import {
  computed,
  inject,
  normalizeStyle,
  shallowRef,
  useAttrs,
  useSlots,
  useTemplateRef,
  watchPostEffect,
  type PropType,
} from 'vue'
import {
  FIELD_CONTAINER_CONTEXT_KEY,
  resolveLocalStyleClass,
  resolveFieldStyles,
  type FieldContainerContext,
  type FieldContainerSlotProps,
  type FieldNode,
} from '@form-making/core'
import { STYLE_SHEET_CHANGE_EVENT } from '@form-making/renderer/shared'
import { ScrollArea } from '@form-making/ui'
import type { TableLayoutProps } from './types'
import { cellProps, MIN_COLUMN_WIDTH } from './structure'
import TableLayoutRow from './TableLayoutRow.vue'

defineOptions({ name: 'FmTableLayoutControl', inheritAttrs: false })
const props = defineProps({
  rowCount: { type: Number, required: true },
  columnWidths: { type: Array as PropType<TableLayoutProps['columnWidths']>, required: true },
  borderWidth: { type: Number, default: undefined },
  borderColor: { type: String, default: undefined },
  selectedCellIds: { type: Array as PropType<readonly string[]>, default: undefined },
})
defineSlots<{
  default?: (request: FieldContainerSlotProps) => unknown
  tools?: () => unknown
  'cell-tools'?: (request: { node: FieldNode }) => unknown
  resize?: () => unknown
}>()
const emit = defineEmits<{
  'cell-click': [node: FieldNode, event: MouseEvent]
  'cell-contextmenu': [node: FieldNode, event: MouseEvent]
}>()

const context = inject<FieldContainerContext>(FIELD_CONTAINER_CONTEXT_KEY)!
const attrs = useAttrs()

const importantSuffix = /\s*!\s*important\s*$/i

function cssValue(value: string): string {
  return value.replace(importantSuffix, '').trim()
}

function canWrapWidth(value: string): boolean {
  const width = cssValue(value)

  return /^(?:[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[a-z]+|%)$|(?:calc|min|max|clamp)\()/i.test(width)
}

function usesWidthVariable(value: string): boolean {
  return /^var\(/i.test(cssValue(value))
}

function boundWidth(value: string, bound: 'min' | 'max'): string {
  const priority = importantSuffix.test(value) ? ' !important' : ''

  return `${bound}(100%, ${cssValue(value)})${priority}`
}

function layoutStyles() {
  const normalized = normalizeStyle([attrs.style])
  const outer: Record<string, string | number> =
    typeof normalized === 'object' ? { ...normalized } : {}
  const source = resolveFieldStyles(context.node.styles)

  // 表格尺寸经过滚动外框约束换算；基础装饰仍读取作用域样式表的级联结果。
  for (const key of ['width', 'minWidth', 'maxWidth', 'min-width', 'max-width']) {
    if (source[key] !== undefined && outer[key] === undefined) outer[key] = source[key]!
  }

  const decoration: Record<string, string | number> = {}

  for (const key of Object.keys(outer)) {
    if (/^(padding|border|background)/.test(key)) {
      decoration[key] = outer[key]!
      delete outer[key]
    }
  }

  const minWidth = outer.minWidth ?? outer['min-width']
  const maxWidth = outer.maxWidth ?? outer['max-width']
  const width = outer.width
  const content: Record<string, string | number> = {}

  delete outer['min-width']
  delete outer['max-width']
  // 外框参与父布局，宽内容和装饰留在滚动视口内。
  const percentMaxWidth = typeof maxWidth === 'string' && cssValue(maxWidth).endsWith('%')
  if (typeof width === 'string') {
    if (!cssValue(width).endsWith('%') && !percentMaxWidth) content.width = width
    // 可配置的 max-width 可能解析为 none，可用空间仍约束外框宽度及其下限。
    if (canWrapWidth(width) || usesWidthVariable(width)) outer.width = boundWidth(width, 'min')
  }
  if (minWidth !== undefined) {
    outer.minWidth = minWidth
    if (typeof minWidth === 'string' && (canWrapWidth(minWidth) || usesWidthVariable(minWidth))) {
      outer.minWidth = boundWidth(minWidth, 'min')
      if (!cssValue(minWidth).endsWith('%')) content.minWidth = boundWidth(minWidth, 'max')
    }
  }
  // 未设上限时由外框的 max-w-full 约束视口，内部内容仍可横向滚动。
  if (
    maxWidth === undefined ||
    (typeof maxWidth === 'string' && /^none$/i.test(cssValue(maxWidth)))
  ) {
    delete outer.maxWidth
  } else {
    outer.maxWidth = maxWidth
  }
  if (typeof maxWidth === 'string' && canWrapWidth(maxWidth)) {
    outer.maxWidth = boundWidth(maxWidth, 'min')
    if (!percentMaxWidth) content.maxWidth = maxWidth
  } else if (typeof maxWidth === 'string' && usesWidthVariable(maxWidth)) {
    content.maxWidth = maxWidth
  }

  return { outer, content, decoration }
}

const appearance = computed(() => layoutStyles())

const root = useTemplateRef<HTMLElement>('root')

const classDecoration = shallowRef<Record<string, string>>()

const decorationProperties = [
  'background',
  'background-blend-mode',
  'padding',
  'border-top',
  'border-right',
  'border-bottom',
  'border-left',
  'border-radius',
  'border-image',
]

watchPostEffect((onCleanup) => {
  const element = root.value
  const inline = appearance.value.decoration
  const view = element?.ownerDocument.defaultView
  if (!element || !view || !context.node || !attrs.class) {
    classDecoration.value = undefined

    return
  }

  let frame: number | undefined
  let decorationSignature = ''

  const update = () => {
    frame = undefined
    const outerStyle = element.getAttribute('style')

    element.removeAttribute('data-table-styled')
    // 在原节点上求出装饰属性的层叠结果，样式类与伪元素仍只匹配外框。
    for (const [key, value] of Object.entries(inline)) {
      const property = key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)
      const css = String(value)

      element.style.setProperty(
        property,
        cssValue(css),
        importantSuffix.test(css) ? 'important' : '',
      )
    }

    const computedStyle = view.getComputedStyle(element)
    const decoration: Record<string, string> = {}

    for (const key of decorationProperties) {
      const value = computedStyle.getPropertyValue(key)
      if (value) decoration[key] = value
    }
    if (outerStyle === null) element.removeAttribute('style')
    else element.setAttribute('style', outerStyle)
    element.setAttribute('data-table-styled', '')
    // 尺寸变化但装饰未变时保留引用，避免重写滚动层样式和重复布局。
    const signature = JSON.stringify(decoration)
    if (signature !== decorationSignature) {
      decorationSignature = signature
      classDecoration.value = decoration
    }
  }

  const schedule = () => {
    if (frame === undefined) frame = view.requestAnimationFrame(update)
  }

  update()
  const resize = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(schedule)

  resize?.observe(element)
  view.addEventListener('resize', schedule)
  const events = ['pointerenter', 'pointerleave', 'focusin', 'focusout']

  for (const event of events) element.addEventListener(event, schedule)

  const scope = element.closest('[data-fm-style-scope]')?.getAttribute('data-fm-style-scope')

  const onSheetChange = (event: Event) => {
    if (
      !(event.target instanceof Element) ||
      event.target.getAttribute('data-fm-style-sheet') !== scope
    )
      return

    const keys = (event as CustomEvent<{ keys: string[] }>).detail.keys
    if (
      keys.some((key) => {
        if (!key.startsWith('field:') && !key.startsWith('container:')) return true

        const separator = key.indexOf(':')

        return (
          element.closest(
            `.${resolveLocalStyleClass(key.slice(separator + 1), key.startsWith('field:') ? 'field' : 'container')}`,
          ) !== null
        )
      })
    )
      schedule()
  }

  element.ownerDocument.addEventListener(STYLE_SHEET_CHANGE_EVENT, onSheetChange)
  const sheet = scope && element.ownerDocument.querySelector(`[data-fm-style-sheet="${scope}"]`)
  const mutation =
    typeof MutationObserver === 'undefined' ? undefined : new MutationObserver(schedule)
  if (sheet) mutation?.observe(sheet, { childList: true, subtree: true, characterData: true })
  mutation?.observe(element.ownerDocument.head, {
    childList: true,
    subtree: true,
    characterData: true,
  })
  // 主题和祖先上的 CSS 变量可以在表格尺寸不变时更新装饰。
  for (let parent = element.parentElement; parent; parent = parent.parentElement) {
    mutation?.observe(parent, {
      attributes: true,
      attributeFilter: ['class', 'style', 'data-theme'],
    })
  }

  onCleanup(() => {
    if (frame !== undefined) view.cancelAnimationFrame(frame)
    resize?.disconnect()
    mutation?.disconnect()
    element.ownerDocument.removeEventListener(STYLE_SHEET_CHANGE_EVENT, onSheetChange)
    view.removeEventListener('resize', schedule)
    for (const event of events) element.removeEventListener(event, schedule)

    element.removeAttribute('data-table-styled')
  })
})

const slots = useSlots()

// Vue 编译后的稳定插槽由各自的响应式依赖驱动；滚动组件转发后会丢失这项优化。
// 未带稳定标记的手写或动态插槽以函数身份作为失效键，确保替换内容不会被缓存挡住。
function slotKey(name: 'default' | 'cell-tools') {
  return (slots as { _?: number })._ === 1 ? undefined : slots[name]
}

const designing = computed(() => context.surface === 'design')

const scrollArea = useTemplateRef<InstanceType<typeof ScrollArea>>('scrollArea')
const tableElement = useTemplateRef<HTMLTableElement>('tableElement')

const hasHorizontalOverflow = shallowRef(false)

watchPostEffect((onCleanup) => {
  const viewport = scrollArea.value?.viewportEl
  const table = tableElement.value
  if (designing.value || !viewport || !table) return

  // 没有横向滚动空间时，让手势传给外层视口。
  const update = () => {
    hasHorizontalOverflow.value = viewport.scrollWidth > viewport.clientWidth
  }

  update()
  if (typeof ResizeObserver === 'undefined') return

  const observer = new ResizeObserver(update)

  observer.observe(viewport)
  observer.observe(table, { box: 'border-box' })
  const decoration = table.closest('[data-table-decoration]')
  if (decoration) observer.observe(decoration, { box: 'border-box' })
  onCleanup(() => observer.disconnect())
})

const selectedIds = computed(() => new Set(props.selectedCellIds))
// 容器仅修改列宽时沿用 children 引用，避免重新分组和通知单元格。
const fields = computed(() => context.fields)
// 行列边框不能按单元格局部撤掉；存在自定义边框时统一交回 td/th 原生折叠。
// 自定义类可能包含边框规则，同样不能让基础网格压过调用方的样式。
const designGrid = computed(
  () =>
    designing.value &&
    !fields.value.some(
      (cell) =>
        cell.styleClass?.length ||
        Object.keys(cell.styles ?? {}).some(
          (name) => name.startsWith('border') && !name.toLowerCase().includes('radius'),
        ),
    ),
)
const total = computed(() => props.columnWidths.reduce((a, b) => a + b, 0))
const minimum = computed(() => (MIN_COLUMN_WIDTH * total.value) / Math.min(...props.columnWidths))
const rows = computed(() => {
  const result = Array.from({ length: props.rowCount }, () => [] as FieldNode[])

  for (const cell of fields.value) result[cellProps(cell).row]?.push(cell)

  return result.map((row) => row.sort((a, b) => cellProps(a).column - cellProps(b).column))
})

function click(cell: FieldNode, event: MouseEvent) {
  emit('cell-click', cell, event)
}

function contextmenu(cell: FieldNode, event: MouseEvent) {
  emit('cell-contextmenu', cell, event)
}
</script>

<template>
  <div
    ref="root"
    v-bind="{ ...$attrs, style: undefined }"
    :style="appearance.outer"
    class="fm-table-layout relative min-w-0 max-w-full w-full"
    :data-table-design="designing || undefined"
  >
    <slot name="tools" />
    <ScrollArea
      ref="scrollArea"
      orientation="horizontal"
      class="w-full min-w-0 pointer-events-auto"
      data-table-scroll
      :viewport-class="
        designing
          ? 'overscroll-x-contain outline-none'
          : ['[&>div]:min-w-0!', hasHorizontalOverflow && 'overscroll-x-contain']
              .filter(Boolean)
              .join(' ')
      "
    >
      <div data-table-surface class="w-full min-w-full" :style="appearance.content">
        <div data-table-decoration :style="classDecoration ?? appearance.decoration">
          <div class="fm-table-layout-surface relative">
            <table
              ref="tableElement"
              class="fm-table-layout-table w-full table-fixed border-collapse text-left"
              :style="{
                minWidth: `${minimum}px`,
                '--fm-table-border-width': `${borderWidth ?? 1}px`,
                '--fm-table-border-color': borderColor?.trim() || 'var(--color-border)',
              }"
            >
              <colgroup>
                <col
                  v-for="(columnWidth, index) in columnWidths"
                  :key="index"
                  :class="designGrid ? 'fm-table-layout-design-column' : undefined"
                  :style="{ width: `${(columnWidth / total) * 100}%` }"
                />
              </colgroup>
              <tbody>
                <TableLayoutRow
                  v-for="(row, index) in rows"
                  :key="index"
                  :cells="row"
                  :designing="designing"
                  :grid="designGrid"
                  :selected-ids="selectedIds"
                  :content-key="slotKey('default')"
                  :tools-key="slotKey('cell-tools')"
                  @cell-click="click"
                  @cell-contextmenu="contextmenu"
                >
                  <template #cell-tools="request"
                    ><slot name="cell-tools" v-bind="request"
                  /></template>
                  <template #default="request"><slot v-bind="request" /></template>
                </TableLayoutRow>
              </tbody>
            </table>
            <slot name="resize" />
          </div>
        </div>
      </div>
    </ScrollArea>
  </div>
</template>

<style scoped>
@layer base {
  /* 外框保留排版，装饰交由内部滚动层绘制。 */
  [data-table-styled] {
    padding: 0 !important;
    border: 0 !important;
    border-radius: 0 !important;
    background: none !important;
  }

  [data-table-decoration] {
    min-width: min-content;
  }
}
</style>

<style>
.fm-print-document .fm-table-layout > [data-table-scroll] {
  overflow: visible !important;
}

.fm-print-document .fm-table-layout [data-table-surface] {
  min-width: 0 !important;
  max-width: 100% !important;
}

.fm-print-document .fm-table-layout [data-table-decoration] {
  min-width: 0 !important;
}

.fm-print-document .fm-table-layout-table {
  min-width: 0 !important;
}
</style>

<style scoped>
.fm-table-layout-design-column {
  border: var(--fm-table-border-width, 1px) solid var(--fm-table-border-color, var(--color-border));
}
.fm-table-layout[data-table-design] :deep(.fm-table-layout-cell) {
  min-height: 50px;
}
</style>
