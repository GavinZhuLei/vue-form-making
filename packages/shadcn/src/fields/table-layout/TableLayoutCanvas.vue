<script setup lang="ts">
import {
  computed,
  inject,
  nextTick,
  onBeforeUnmount,
  onBeforeUpdate,
  onMounted,
  ref,
  shallowRef,
  useSlots,
  watch,
  type FunctionalComponent,
  type PropType,
} from 'vue'
import { Combine } from 'lucide-vue-next'
import {
  FIELD_CONTAINER_CONTEXT_KEY,
  type FieldContainerContext,
  type FieldNode,
  type FieldContainerSlotProps,
} from '@form-making/core'
import {
  Dialog,
  ContextMenuRoot,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuGroup,
  ContextMenuSeparator,
  useMarqueeSelection,
} from '@form-making/ui'
import TableLayoutControl from './TableLayoutControl.vue'
import { AddColumnIcon, AddRowIcon } from './icons'
import type { TableCommand, TableLayoutProps, TableSelection } from './types'
import {
  cellProps,
  commandEnabled,
  executeTableCommand,
  expandSelection,
  MIN_COLUMN_WIDTH,
  removedFieldCount,
  resizeColumns,
  selectedCells,
  selectionFor,
  tableProps,
} from './structure'
import { useTableDesignLocale } from './useTableDesignLocale'

defineOptions({ name: 'FmTableLayoutCanvas', inheritAttrs: false })
// 显式声明运行时属性，避免开发热更新新增配置后被当作普通 attrs 透传。
const props = defineProps({
  rowCount: { type: Number, required: true },
  columnWidths: { type: Array as PropType<TableLayoutProps['columnWidths']>, required: true },
  borderWidth: { type: Number, default: undefined },
  borderColor: { type: String, default: undefined },
})

const slots = useSlots()

// 选择变化只更新画布自身；宿主真正替换插槽时才通知字段内容，保留最新路径与配置。
const fieldSlot = shallowRef(slots.default)

onBeforeUpdate(() => {
  fieldSlot.value = slots.default
})

const TableFields: FunctionalComponent<FieldContainerSlotProps> = (request) =>
  fieldSlot.value?.(request)

TableFields.props = ['fieldId', 'hosted', 'cell', 'itemComponent', 'recordKey']
TableFields.inheritAttrs = false

const context = inject<FieldContainerContext>(FIELD_CONTAINER_CONTEXT_KEY)!
const t = useTableDesignLocale()

const root = ref<HTMLElement | null>(null)
const anchor = ref<string>()
const selectionSeeds = ref<string[]>([])
// 保存命中的单元格身份，边界随当前结构计算，避免撤销重做后沿用旧跨度。
const selection = computed<TableSelection | undefined>(() => {
  const table = context.node
  const ids = new Set(selectionSeeds.value)
  const bounds = table.children?.filter((node) => ids.has(node.id)).map(selectionFor)
  if (!bounds?.length) return undefined

  return expandSelection(
    table,
    bounds.reduce((result, cell) => ({
      top: Math.min(result.top, cell.top),
      left: Math.min(result.left, cell.left),
      bottom: Math.max(result.bottom, cell.bottom),
      right: Math.max(result.right, cell.right),
    })),
  )
})
const menuOpen = ref(false)
const menuTrigger = ref<HTMLElement | null>(null)
const pending = ref<{ original: FieldNode; result: FieldNode; count: number }>()
const resizePositions = ref<number[]>([])
const resizeSegments = ref<{ top: number; height: number }[][]>([])
const tableWidth = ref(0)
const previewWidths = shallowRef<number[]>()
const displayedWidths = computed(() => previewWidths.value ?? props.columnWidths)
// 分隔条报告左列占整表的比例；可调整范围与相邻列的最小宽度保持一致。
const resizeHandles = computed(() => {
  const widths = displayedWidths.value
  const total = widths.reduce((sum, width) => sum + width, 0)
  const minimum = tableWidth.value > 0 ? (MIN_COLUMN_WIDTH / tableWidth.value) * 100 : 0

  const percent = (value: number) => Number(value.toFixed(2))

  return resizePositions.value.slice(0, widths.length - 1).flatMap((position, index) => {
    const value = (widths[index]! / total) * 100
    const nextValue = (widths[index + 1]! / total) * 100

    return (resizeSegments.value[index] ?? []).map((segment, segmentIndex) => ({
      ...segment,
      key: `${index}:${segmentIndex}`,
      column: index,
      first: segmentIndex === 0,
      position,
      value: percent(value),
      nextValue: percent(nextValue),
      min: percent(minimum),
      max: percent(value + nextValue - minimum),
    }))
  })
})

let observer: ResizeObserver | undefined
let stopResize: ((cancel: boolean) => void) | undefined

const resizingColumn = ref<number>()

const commandGroups: {
  label: 'insertGroup' | 'deleteGroup' | 'mergeGroup'
  commands: TableCommand[]
}[] = [
  { label: 'mergeGroup', commands: ['merge', 'split'] },
  { label: 'insertGroup', commands: ['row-before', 'row-after', 'column-before', 'column-after'] },
  { label: 'deleteGroup', commands: ['row-delete', 'column-delete'] },
]

const selected = computed(() =>
  selection.value ? selectedCells(context.node, selection.value) : [],
)
const selectedIds = computed(() => selected.value.map((cell) => cell.id))
const selectedIdSet = computed(() => new Set(selectedIds.value))

function select(cell: FieldNode, extend = false, focusToolbar = false) {
  if (!extend || !context.fields.some((node) => node.id === anchor.value)) anchor.value = cell.id
  selectionSeeds.value = [anchor.value!, cell.id]
  syncSelection(focusToolbar)
}

function syncSelection(focusToolbar = false) {
  const id = selected.value.length === 1 ? selected.value[0]!.id : context.node.id
  if (focusToolbar) context.design?.select(id, { focusToolbar: true })
  else if (context.design?.selectedNodeId !== id) context.design?.select(id)
}

let pointerStartId: string | undefined
let snapshot: { anchor: string | undefined; seeds: string[] } | undefined

function restoreSelection() {
  if (!snapshot) return

  anchor.value = snapshot.anchor
  selectionSeeds.value = snapshot.seeds
  snapshot = undefined
}

const marquee = useMarqueeSelection({
  container: computed(
    () => root.value?.querySelector<HTMLElement>('.fm-table-layout-surface') ?? null,
  ),

  getTargets: () =>
    Array.from(tableElement()?.rows ?? []).flatMap((row) =>
      Array.from(row.cells).map((element) => ({ key: element.dataset.tableCellId!, element })),
    ),

  canStart: (event) => {
    if (!context.design || menuOpen.value || pending.value) return false

    const target = event.target as Element
    const cell = target.closest<HTMLElement>('[data-table-cell-id]')
    if (!cell || cell.closest('table') !== tableElement()) return false
    if (target !== cell && !target.matches('.fm-table-cell-content')) return false

    pointerStartId = cell.dataset.tableCellId

    return true
  },

  onStart: () => {
    snapshot = {
      anchor: anchor.value,
      seeds: [...selectionSeeds.value],
    }
    anchor.value = pointerStartId
    // 拖动只更新局部选区，抬起后再切换当前节点，避免属性面板展开引起重排。
  },

  onChange: ({ keys }) => {
    if (
      keys.length !== selectionSeeds.value.length ||
      keys.some((id, index) => id !== selectionSeeds.value[index])
    )
      selectionSeeds.value = keys
  },

  onEnd: () => {
    if (selected.value.length) syncSelection()
    else restoreSelection()
    snapshot = undefined
  },

  onCancel: restoreSelection,
})

const marqueeRect = marquee.rect
function append(command: 'row-after' | 'column-after') {
  const table = context.node
  const { rowCount, columnWidths } = tableProps(table)
  const row = rowCount - 1
  const column = columnWidths.length - 1
  const end = { top: row, bottom: row, left: column, right: column }
  const result = executeTableCommand(table, end, command)

  // 末尾追加不移动原单元格，保留整表选择、选区和扩选起点。
  context.design?.apply({ props: result.props, children: result.children })
}

const unregisterToolbarActions = [
  context.design?.registerToolbarAction?.(() => {
    if (marquee.active.value || selected.value.length < 2) return undefined

    return { label: t('merge'), icon: Combine, run: ({ keyboard }) => run('merge', keyboard) }
  }),
  context.design?.registerToolbarAction?.(() => ({
    label: t('addRow'),
    icon: AddRowIcon,
    run: () => append('row-after'),
  })),
  context.design?.registerToolbarAction?.(() => ({
    label: t('addColumn'),
    icon: AddColumnIcon,
    run: () => append('column-after'),
  })),
]

watch(
  () => context.design?.selectedNodeId,
  (id) => {
    if (!marquee.active.value) {
      if (id === context.node.id && selected.value.length > 1) return
      if (selected.value.length === 1 && id === selected.value[0]!.id) return
    }

    // 外部选择优先；取消进行中的手势时不恢复旧的当前节点。
    snapshot = undefined
    marquee.cancel()
    const cell = context.fields.find((node) => node.id === id)
    if (cell) select(cell)
    else {
      anchor.value = undefined
      selectionSeeds.value = []
    }
  },
  { immediate: true },
)

function enabled(command: TableCommand) {
  return Boolean(selection.value && commandEnabled(context.node, selection.value, command))
}

async function apply(result: FieldNode, preserveSelection = false, focusToolbar = false) {
  const previous = selection.value
  const previousId = selected.value[0]?.id
  const previousIds = new Set(preserveSelection ? selectedIds.value : [])
  const previousAnchor = anchor.value
  const p = tableProps(result)
  const row = Math.min(previous?.top ?? 0, p.rowCount - 1)
  const column = Math.min(previous?.left ?? 0, p.columnWidths.length - 1)
  // 插入行列后按身份保留原单元格；原格被删除时再按邻近坐标回退。
  const target =
    result.children?.find((cell) => cell.id === previousId) ??
    result.children?.find((cell) => {
      const c = cellProps(cell)

      return (
        row >= c.row &&
        row < c.row + c.rowSpan &&
        column >= c.column &&
        column < c.column + c.colSpan
      )
    })

  context.design?.apply({ props: result.props, children: result.children })
  // 宿主更新节点后再同步选择，避免用新单元格 ID 查询旧结构而清空选区。
  await nextTick()
  if (preserveSelection) {
    const ids = context.fields.filter((cell) => previousIds.has(cell.id)).map((cell) => cell.id)
    if (ids.length) {
      // 插入只移动原选区，保留全部单元格与 Shift 扩选起点，不包含边界外的新格。
      anchor.value = previousAnchor && ids.includes(previousAnchor) ? previousAnchor : ids[0]
      selectionSeeds.value = ids
      syncSelection()

      return
    }
  }

  const cell = context.fields.find((cell) => cell.id === target?.id)
  if (cell) select(cell, false, focusToolbar)
}

function run(command: TableCommand, focusToolbar = false) {
  if (!selection.value || !enabled(command)) return

  const original = context.node
  const result = executeTableCommand(original, selection.value, command)
  const count = command.endsWith('delete') ? removedFieldCount(original, result) : 0
  if (count > 0) pending.value = { original, result, count }
  else apply(result, command.endsWith('before') || command.endsWith('after'), focusToolbar)
}

function confirmDelete() {
  const value = pending.value

  pending.value = undefined
  // 确认窗口期间若外部改动了结构，不能用旧结果覆盖新数据。
  if (value && value.original === context.node) apply(value.result)
}

function openMenu(event: MouseEvent, cell?: FieldNode) {
  if (cell && !selectedIdSet.value.has(cell.id)) select(cell)
  // 复用单元格与操作按钮入口，由右键菜单原语按屏幕坐标定位。
  menuTrigger.value?.dispatchEvent(
    new MouseEvent('contextmenu', {
      bubbles: true,
      cancelable: true,
      clientX: event.clientX,
      clientY: event.clientY,
      button: 2,
    }),
  )
}

function tableElement() {
  return root.value?.querySelector<HTMLTableElement>('.fm-table-layout-table')
}

function measure() {
  const table = tableElement()
  if (!table) return

  const rect = table.getBoundingClientRect()
  const scale = rect.width / table.offsetWidth || 1

  tableWidth.value = table.offsetWidth
  resizePositions.value = [
    ...table.querySelectorAll<HTMLTableColElement>(':scope > colgroup > col'),
  ]
    .slice(0, -1)
    .map((col) => (col.getBoundingClientRect().right - rect.left) / scale)
  const height = table.offsetHeight
  const hidden = resizePositions.value.map(() => [] as { top: number; bottom: number }[])
  const cells = new Map(context.fields.map((cell) => [cell.id, cell]))

  // 合并格内部没有实际列边界，按其真实高度（含跨行）切除对应拖拽区域。
  for (const row of table.rows) {
    for (const element of row.cells) {
      const cell = cells.get(element.dataset.tableCellId!)
      if (!cell) continue

      const { row: startRow, rowSpan, column, colSpan } = cellProps(cell)
      if (colSpan <= 1) continue

      const bounds = element.getBoundingClientRect()
      // 首尾行覆盖到整表边缘，避免折叠边框的半像素间隙残留命中区域。
      const top = startRow === 0 ? 0 : Math.max(0, (bounds.top - rect.top) / scale)
      const bottom =
        startRow + rowSpan === props.rowCount
          ? height
          : Math.min(height, (bounds.bottom - rect.top) / scale)
      if (bottom <= top) continue
      for (let index = column; index < column + colSpan - 1; index++)
        hidden[index]?.push({ top, bottom })
    }
  }

  resizeSegments.value = hidden.map((intervals) => {
    if (!intervals.length) return [{ top: 0, height }]

    const segments: { top: number; height: number }[] = []
    let top = 0

    for (const interval of intervals.sort((a, b) => a.top - b.top)) {
      if (interval.top > top) segments.push({ top, height: interval.top - top })
      top = Math.max(top, interval.bottom)
    }
    if (top < height) segments.push({ top, height: height - top })

    return segments
  })
}

function startResize(column: number, event: PointerEvent) {
  if (event.button !== 0 || !context.design) return

  stopResize?.(true)
  const table = tableElement()
  if (!table) return

  const original = [...props.columnWidths]
  const originalProps = context.node.props
  const tableWidth = table.offsetWidth
  const scale = table.getBoundingClientRect().width / tableWidth || 1
  const start = event.clientX
  const design = context.design

  design.beginEdit()
  resizingColumn.value = column
  let frame: number | undefined
  let latestX = start

  function preview() {
    frame = undefined
    // 拖动只刷新本表格，避免每个指针事件都触发整份 Schema 校验和属性面板更新。
    previewWidths.value = resizeColumns(original, column, (latestX - start) / scale, tableWidth)
  }

  function move(moveEvent: PointerEvent) {
    // 按屏幕位移计算，避免画布或滚动容器的位置变化被重复计入。
    latestX = moveEvent.clientX
    frame ??= window.requestAnimationFrame(preview)
  }

  const up = (upEvent: PointerEvent) => {
    latestX = upEvent.clientX
    finish(false)
  }

  const cancel = () => finish(true)

  const key = (keyEvent: KeyboardEvent) => {
    if (keyEvent.key === 'Escape') {
      keyEvent.preventDefault()
      keyEvent.stopPropagation()
      cancel()
    }
  }

  function finish(cancelled: boolean) {
    if (frame !== undefined) window.cancelAnimationFrame(frame)
    window.removeEventListener('pointermove', move)
    window.removeEventListener('pointerup', up)
    window.removeEventListener('pointercancel', cancel)
    window.removeEventListener('blur', cancel)
    window.removeEventListener('keydown', key, true)
    stopResize = undefined
    resizingColumn.value = undefined
    if (cancelled) design.cancel()
    else {
      // 使用松手位置同步提交，不能丢失尚未进入下一帧的最后一次移动。
      if (latestX !== start)
        design.preview({
          props: {
            ...originalProps,
            columnWidths: resizeColumns(original, column, (latestX - start) / scale, tableWidth),
          },
        })
      design.commit()
    }
    previewWidths.value = undefined
  }

  stopResize = finish
  window.addEventListener('pointermove', move)
  window.addEventListener('pointerup', up)
  window.addEventListener('pointercancel', cancel)
  window.addEventListener('blur', cancel)
  window.addEventListener('keydown', key, true)
}

function resizeKey(column: number, event: KeyboardEvent) {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return

  event.preventDefault()
  event.stopPropagation()
  const table = tableElement()
  if (table)
    context.design?.apply({
      props: {
        ...context.node.props,
        columnWidths: resizeColumns(
          props.columnWidths,
          column,
          event.key === 'ArrowLeft' ? -10 : 10,
          table.offsetWidth,
        ),
      },
    })
}

onMounted(() => {
  measure()
  if (typeof ResizeObserver !== 'undefined') {
    observer = new ResizeObserver(measure)
    const table = tableElement()
    if (table) observer.observe(table)
  }
})

watch(displayedWidths, () => nextTick(measure), { deep: true })

watch(
  () => context.node.children,
  () => nextTick(measure),
)

onBeforeUnmount(() => {
  for (const unregister of unregisterToolbarActions) unregister?.()
  stopResize?.(true)
  observer?.disconnect()
})
</script>

<template>
  <div
    ref="root"
    class="fm-table-layout-canvas contents"
    @pointerdown.capture="marquee.onPointerdown"
  >
    <TableLayoutControl
      v-bind="$attrs"
      :row-count="rowCount"
      :column-widths="displayedWidths"
      :border-width="borderWidth"
      :border-color="borderColor"
      :selected-cell-ids="selectedIds"
      @cell-click="(cell, event) => select(cell, event.shiftKey)"
      @cell-contextmenu="(cell, event) => openMenu(event, cell)"
    >
      <template #default="request"><TableFields v-bind="request" /></template>
      <template #resize>
        <div
          v-if="marqueeRect"
          data-table-marquee
          class="absolute z-[5] pointer-events-none border border-ring bg-ring/10"
          :style="{
            left: `${marqueeRect.left}px`,
            top: `${marqueeRect.top}px`,
            width: `${marqueeRect.width}px`,
            height: `${marqueeRect.height}px`,
          }"
        />
        <button
          v-for="handle in resizeHandles"
          :key="handle.key"
          type="button"
          role="separator"
          aria-orientation="vertical"
          :aria-label="t('resize', { column: handle.column + 1, nextColumn: handle.column + 2 })"
          :aria-valuenow="handle.value"
          :aria-valuemin="handle.min"
          :aria-valuemax="handle.max"
          :aria-valuetext="
            t('resizeValue', {
              column: handle.column + 1,
              nextColumn: handle.column + 2,
              width: handle.value,
              nextWidth: handle.nextValue,
            })
          "
          data-canvas-interactive
          :data-table-resize="handle.column"
          :data-table-resizing="resizingColumn === handle.column || undefined"
          :tabindex="handle.first ? 0 : -1"
          class="absolute z-[4] w-[3px] -translate-x-1/2 cursor-col-resize touch-none bg-transparent pointer-events-auto before:absolute before:inset-y-0 before:-inset-x-px hover:bg-primary/50 focus-visible:bg-primary/50 data-[table-resizing]:bg-primary"
          :style="{
            left: `${handle.position}px`,
            top: `${handle.top}px`,
            height: `${handle.height}px`,
          }"
          @pointerdown.stop.prevent="startResize(handle.column, $event)"
          @mousedown.stop
          @click.stop
          @keydown="resizeKey(handle.column, $event)"
        />
      </template>
    </TableLayoutControl>
    <Teleport to="body">
      <!-- 拖动期间覆盖整页，光标不再随鼠标经过的输入框、单元格或画布切换。 -->
      <div
        v-if="resizingColumn !== undefined"
        data-table-resize-overlay
        class="fixed inset-0 z-[2147483647] cursor-col-resize touch-none select-none"
        @pointerdown.stop.prevent
        @mousedown.stop.prevent
        @click.stop
      />
    </Teleport>
    <ContextMenuRoot :modal="false" @update:open="menuOpen = $event">
      <ContextMenuTrigger as-child
        ><span
          ref="menuTrigger"
          tabindex="-1"
          class="absolute h-px w-px pointer-events-none"
          @contextmenu.stop
      /></ContextMenuTrigger>
      <ContextMenuContent
        :side-offset="2"
        data-canvas-interactive
        @pointerdown.stop
        @mousedown.stop
        @click.stop
      >
        <template v-for="(group, index) in commandGroups" :key="group.label">
          <ContextMenuSeparator v-if="index" />
          <ContextMenuGroup :aria-label="t(group.label)">
            <ContextMenuItem
              v-for="command in group.commands"
              :key="command"
              :disabled="!enabled(command)"
              :data-table-command="command"
              @select="menuOpen && run(command)"
              >{{ t(command) }}</ContextMenuItem
            >
          </ContextMenuGroup>
        </template>
      </ContextMenuContent>
    </ContextMenuRoot>
    <Dialog
      :open="Boolean(pending)"
      :title="t('deleteTitle')"
      :description="t('deleteDescription', { count: pending?.count ?? 0 })"
      :confirm-text="t('confirm')"
      :cancel-text="t('cancel')"
      confirm-variant="destructive"
      @confirm="confirmDelete"
      @update:open="
        (open) => {
          if (!open) pending = undefined
        }
      "
    />
  </div>
</template>
