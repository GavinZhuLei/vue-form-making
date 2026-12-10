<script setup lang="ts">
defineOptions({ name: 'FmInlineSubFormControl' })
import {
  computed,
  inject,
  toRef,
  ref,
  defineComponent,
  h,
  onMounted,
  onUpdated,
  onBeforeUnmount,
} from 'vue'
import {
  FIELD_CONTAINER_CONTEXT_KEY,
  type FieldContainerContext,
  type FieldContainerSlotProps,
} from '@form-making/core'
import { useVirtualList } from '@form-making/ui'
import Button from './SubFormButton.vue'
import Checkbox from './SubFormCheckbox.vue'
import { ElTable, ElTableColumn } from 'element-plus/es/components/table/index'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-table.css'
import { elementSizes } from '../../utils/size'
import { useElementTheme } from '../../utils/useElementTheme'
import type { InlineSubFormProps } from './types'
import InlineTableFrame from './InlineTableFrame.vue'
import SubFormRowActions from './SubFormRowActions.vue'
import { useSubFormSelection } from './useSubFormSelection'
import {
  inlineActionsWidth,
  inlineColumnHeaderStyles,
  inlineColumnRequired,
  inlineColumnWidth,
} from './inlineTable'
import { useRendererLocale } from '@form-making/renderer/shared'

const props = withDefaults(defineProps<{ invalid?: boolean } & InlineSubFormProps>(), {
  allowAdd: true,
  allowDelete: true,
  allowCopy: true,
  allowSort: true,
  verticalBorder: false,
  verticalAlign: 'top',
  showSelection: false,
})
defineSlots<{
  default?: (props: FieldContainerSlotProps) => unknown
  record?: (props: FieldContainerSlotProps) => unknown
}>()

const context = inject<FieldContainerContext>(FIELD_CONTAINER_CONTEXT_KEY)!
const { t } = useRendererLocale()

const records = computed(() => context.records)

const { selected, selectionState, select, selectAll, batch } = useSubFormSelection(
  context,
  toRef(props, 'showSelection'),
)

const hasActions = computed(() => props.allowCopy || props.allowSort || props.allowDelete)
const actionsWidth = computed(() => inlineActionsWidth(props))
const measurementFields = computed<FieldContainerContext['fields']>((previous) => {
  const next = context.fields

  return previous &&
    previous.length === next.length &&
    next.every((field, index) => field === previous[index])
    ? previous
    : next
})
const measurementVersion = computed(() => [props.size, measurementFields.value])
const root = ref<HTMLElement | null>(null)

const { themeClass, themeStyle } = useElementTheme()
const list = useVirtualList(
  {
    items: () => records.value,

    itemKey: (record) => record.key,

    estimateSize: 64,
    estimateFromMeasurements: true,

    measurementVersion: () => measurementVersion.value,
  },
  root,
)

const entries = computed(() => list.entries.value)

type Entry = (typeof entries.value)[number]

const columnCount = computed(
  () => Math.max(context.fields.length, 1) + Number(props.showSelection) + Number(hasActions.value),
)

function spanMethod({ row, columnIndex }: { row: Entry; columnIndex: number }) {
  return row.kind === 'space' ? (columnIndex === 0 ? [1, columnCount.value] : [0, 0]) : [1, 1]
}

// 用单元格内的无布局标记接入真实行测量，不修改 ElTable 的内部状态或 DOM 结构。
const RowProbe = defineComponent({
  props: { entry: { type: Object, required: true } },

  setup(probe) {
    const marker = ref<HTMLElement | null>(null)
    let key: string | number | undefined
    let release: (() => void) | undefined
    let observer: MutationObserver | undefined
    let row: HTMLElement | null = null

    const focusout = () => queueMicrotask(sync)

    let releasePointer: (() => void) | undefined

    function endPointer() {
      releasePointer?.()
      releasePointer = undefined
      window.removeEventListener('pointerup', endPointer)
      window.removeEventListener('pointercancel', endPointer)
    }

    function startPointer() {
      if (key === undefined || releasePointer) return

      releasePointer = list.retain(key)
      window.addEventListener('pointerup', endPointer, { once: true })
      window.addEventListener('pointercancel', endPointer, { once: true })
    }

    function sync() {
      if (!row || key === undefined) return

      const active =
        row.contains(document.activeElement) ||
        !!row.querySelector('[aria-expanded="true"], [data-state="open"], [data-virtual-retain]')
      if (active && !release) release = list.retain(key)
      if (!active && release) {
        release()
        release = undefined
      }
    }

    function bind() {
      const entry = probe.entry as Entry

      row = marker.value?.closest('tr') ?? null
      if (entry.kind === 'space') list.measureSpacer(entry, row)
      else {
        key = entry.key
        list.measure(entry.key, row)
      }
      if (row) {
        row.dataset.recordKey = entry.kind === 'item' ? String(entry.key) : ''
        if (!observer) {
          row.addEventListener('pointerdown', startPointer, true)
          row.addEventListener('focusin', sync)
          row.addEventListener('focusout', focusout)
          observer = new MutationObserver(sync)
          observer.observe(row, {
            subtree: true,
            attributes: true,
            attributeFilter: ['aria-expanded', 'data-state', 'data-virtual-retain'],
          })
        }
      }
    }

    onMounted(bind)
    onUpdated(bind)
    onBeforeUnmount(() => {
      const entry = probe.entry as Entry
      if (entry.kind === 'space') list.measureSpacer(entry, null)
      else list.measure(entry.key, null)
      release?.()
      observer?.disconnect()
      endPointer()
      row?.removeEventListener('pointerdown', startPointer, true)
      row?.removeEventListener('focusin', sync)
      row?.removeEventListener('focusout', focusout)
    })

    return () =>
      h('span', {
        ref: marker,
        style: { display: 'contents' },
        onFocusin: sync,

        onFocusout: () => queueMicrotask(sync),
      })
  },
})

const tableWidth = ref(0)

let resize: ResizeObserver | undefined

onMounted(() => {
  if (root.value) {
    tableWidth.value = root.value.clientWidth
    resize = new ResizeObserver(() => {
      tableWidth.value = root.value?.clientWidth ?? 0
    })
    resize.observe(root.value)
  }
})

onBeforeUnmount(() => resize?.disconnect())

function columnWidth(field: (typeof context.fields)[number]) {
  void tableWidth.value
  const width = inlineColumnWidth(field)
  if (width === undefined) return undefined
  if (typeof width === 'number') return width
  if (!root.value) return undefined

  const probe = document.createElement('div')

  probe.style.cssText = 'position:absolute;visibility:hidden;height:0;pointer-events:none'
  probe.style.width = width
  root.value.append(probe)
  const measured = probe.getBoundingClientRect().width

  probe.remove()

  return measured || undefined
}

const widths = computed(() => context.fields.map(columnWidth))
</script>
<template>
  <InlineTableFrame
    :class="themeClass"
    :style="themeStyle"
    :size="size"
    :vertical-border="verticalBorder"
    :vertical-align="verticalAlign"
  >
    <div ref="root" class="relative fm-element-inline-table">
      <ElTable
        :data="entries"
        row-key="key"
        :size="elementSizes[size ?? 'md']"
        :border="verticalBorder"
        :span-method="spanMethod"
        :empty-text="t('subForm.empty')"
        :row-class-name="
          ({ row }: { row: Entry }) => (row.kind === 'space' ? 'fm-element-spacer' : '')
        "
        :row-style="
          ({ row }: { row: Entry }) =>
            row.kind === 'space'
              ? { height: row.size + 'px' }
              : { '--fm-cell-placeholder-height': '0px', '--fm-virtual-row-size': row.size + 'px' }
        "
      >
        <ElTableColumn v-if="showSelection" :width="40" align="center">
          <template #header
            ><Checkbox
              :size="size"
              :model-value="selectionState"
              :disabled="context.disabled || !records.length"
              :aria-label="t('subForm.selectAll')"
              @update:model-value="selectAll"
          /></template>
          <template #default="{ row }"
            ><RowProbe :entry="row" /><Checkbox
              v-if="row.kind === 'item'"
              :size="size"
              :model-value="selected.has(row.key)"
              :disabled="context.disabled"
              :aria-label="t('subForm.selectRecord', { index: row.index + 1 })"
              @update:model-value="(value) => select(row.key, value)"
          /></template>
        </ElTableColumn>
        <ElTableColumn
          v-for="(field, fieldIndex) in context.fields"
          :key="field.id"
          :width="widths[fieldIndex]"
          :min-width="widths[fieldIndex] ?? 160"
          class-name="fm-element-field-cell"
        >
          <template #header
            ><div :style="inlineColumnHeaderStyles(field)">
              {{ field.meta?.label
              }}<span v-if="inlineColumnRequired(field)" class="ml-1 text-destructive">*</span>
            </div></template
          >
          <template #default="{ row }"
            ><RowProbe v-if="!showSelection && fieldIndex === 0" :entry="row" /><slot
              v-if="row.kind === 'item'"
              name="record"
              :record-key="row.key"
              :field-id="field.id"
              :cell="true"
          /></template>
        </ElTableColumn>
        <ElTableColumn v-if="!context.fields.length" label="#" :min-width="160"
          ><template #default="{ row }"
            ><RowProbe v-if="!showSelection" :entry="row" /><span v-if="row.kind === 'item'">{{
              row.index + 1
            }}</span></template
          ></ElTableColumn
        >
        <ElTableColumn
          v-if="hasActions"
          fixed="right"
          :width="actionsWidth"
          :label="t('subForm.operations')"
        >
          <template #default="{ row }"
            ><SubFormRowActions
              v-if="row.kind === 'item'"
              :size="size"
              :allow-copy="allowCopy"
              :allow-delete="allowDelete"
              :allow-sort="allowSort"
              :can-add="context.canAdd"
              :can-remove="context.canRemove"
              :disabled="context.disabled"
              :first="row.index === 0"
              :last="row.index === records.length - 1"
              @copy="context.copy(row.key)"
              @remove="context.remove(row.key)"
              @up="context.move(row.key, row.index - 1)"
              @down="context.move(row.key, row.index + 1)"
          /></template>
        </ElTableColumn>
      </ElTable>
    </div>
    <template v-if="allowAdd || (showSelection && selected.size)" #footer>
      <div class="fm-sub-table-footer flex flex-wrap items-center">
        <Button
          v-if="allowAdd"
          variant="ghost"
          :size="size"
          :disabled="!context.canAdd"
          @click="context.add()"
          ><svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12h14" /></svg
          >{{ addText }}</Button
        >
        <template v-if="showSelection && selected.size">
          <span class="text-muted-foreground">{{
            t('subForm.selected', { count: selected.size })
          }}</span>
          <Button
            v-if="allowCopy"
            variant="ghost"
            :size="size"
            :disabled="!context.canAdd"
            @click="batch('copy')"
            >{{ t('subForm.copySelected') }}</Button
          >
          <Button
            v-if="allowDelete"
            variant="ghost"
            :size="size"
            :disabled="!context.canRemove"
            @click="batch('remove')"
            >{{ t('subForm.removeSelected') }}</Button
          >
        </template>
      </div>
    </template>
  </InlineTableFrame>
</template>

<style scoped>
/* 条目接管占位尺寸，挂载完成后的行高由内容决定。 */
:deep(.el-table__body tr:has(> td.fm-element-field-cell > .cell > [data-virtual-shell])) {
  height: var(--fm-virtual-row-size);
}
.fm-element-inline-table
  > :deep(
    .el-table.el-table--enable-row-transition
      > .el-table__inner-wrapper
      > .el-table__body-wrapper
      > .el-scrollbar
      > .el-scrollbar__wrap
      > .el-scrollbar__view
      > table.el-table__body
      > tbody
      > tr
      > td.el-table__cell
  ) {
  transition: none;
}

/* 原生固定列按显示索引维护 hover-row，虚拟窗口重排后可能残留。
   子表按真实指针位置着色，不依赖索引缓存，普通列与固定列仍复用原生主题色。 */
:deep(.el-table .el-table__body tr.hover-row > td.el-table__cell),
:deep(.el-table .el-table__body tr.fm-element-spacer > td.el-table__cell) {
  background-color: var(--el-table-tr-bg-color);
}
:deep(.el-table .el-table__body tr:not(.fm-element-spacer):hover > td.el-table__cell) {
  background-color: var(--el-table-row-hover-bg-color);
}

/* 外框与底部操作区负责收口，避免末行边框和原生表格底线叠加。 */
/* 外边框由框架统一绘制，原生表格只负责内部列线。 */
:deep(.el-table--border::before),
:deep(.el-table--border::after),
:deep(.el-table--border .el-table__inner-wrapper::after),
:deep(.el-table__border-left-patch),
:deep(.el-table__border-right-patch),
:deep(.el-table__border-bottom-patch),
:deep(.el-table__inner-wrapper::before) {
  display: none;
}
/* 无外框且无新增区域时，保留原生底线，与高级子表一致。 */
.fm-inline-table[data-has-footer='false'][data-vertical-border='false']
  :deep(.el-table__inner-wrapper::before) {
  display: block;
}
/* 最后一列与框架外沿相接，不再重复绘制右边线。 */
:deep(.el-table--border .el-table__cell:last-child) {
  border-right: 0;
}
:deep(.el-table__body tr:last-child > td.el-table__cell) {
  border-bottom: 0;
}

:deep(.el-table) {
  --el-table-font-size: var(--fm-sub-table-font-size);
}
:deep(.el-table th.el-table__cell) {
  height: var(--fm-sub-table-header-height);
  padding-block: 0;
  font-size: var(--fm-sub-table-label-font-size);
}
:deep(.el-table td.el-table__cell) {
  padding-block: var(--fm-sub-table-cell-padding);
}

:deep(.el-table td.el-table__cell) {
  vertical-align: var(--fm-sub-table-body-vertical-align);
}
:deep(.el-table .fm-element-field-cell),
:deep(.el-table .fm-element-field-cell > .cell) {
  padding: 0;
}
:deep(.el-table .fm-element-spacer .el-table__cell),
:deep(.el-table .fm-element-spacer .cell) {
  padding: 0;
  border: 0;
  line-height: 0;
}
</style>
