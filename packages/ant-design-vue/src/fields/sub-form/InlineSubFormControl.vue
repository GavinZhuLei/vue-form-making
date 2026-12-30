<script setup lang="ts">
defineOptions({ name: 'AntInlineSubFormControl' })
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
import SubFormTableScroll from './SubFormTableScroll.vue'
import NativeTable from 'ant-design-vue/es/table'
import NativeColumn from 'ant-design-vue/es/table/Column'

import { useAntTheme, useAntSize } from '../../utils/useAntTheme'
import NativeConfigProvider from 'ant-design-vue/es/config-provider'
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

const antTheme = useAntTheme()
const antSize = useAntSize(() => (props.size === 'xs' ? 'sm' : props.size))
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

function cell(columnIndex: number) {
  return (value: unknown) => {
    const row = value as Entry
    const [rowSpan, colSpan] = spanMethod({ row, columnIndex })

    return { rowSpan, colSpan }
  }
}

// 用单元格内的无布局标记接入真实行测量，不修改 NativeTable 的内部状态或 DOM 结构。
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
  <div class="w-full min-w-0">
    <NativeConfigProvider :theme="antTheme">
      <InlineTableFrame
        :size="size"
        :vertical-border="verticalBorder"
        :vertical-align="verticalAlign"
      >
        <div ref="root" class="relative fm-ant-inline-table">
          <SubFormTableScroll>
            <NativeTable
              :data-source="entries"
              row-key="key"
              :size="antSize"
              :bordered="verticalBorder"
              :custom-row="
                (row: Entry) => ({
                  class: row.kind === 'space' ? 'fm-ant-spacer' : undefined,
                  style:
                    row.kind === 'space'
                      ? { height: row.size + 'px' }
                      : { '--fm-virtual-row-size': row.size + 'px' },
                })
              "
              :locale="{ emptyText: t('subForm.empty') }"
              :pagination="false"
              :scroll="{
                x: widths.reduce<number>(
                  (sum, width) => sum + (width ?? 160),
                  Number(showSelection) * 40 + (hasActions ? actionsWidth : 0),
                ),
              }"
            >
              <NativeColumn v-if="showSelection" :width="40" align="center" :custom-cell="cell(0)">
                <template #title
                  ><Checkbox
                    :size="size"
                    :model-value="selectionState"
                    :disabled="context.disabled || !records.length"
                    :aria-label="t('subForm.selectAll')"
                    @update:model-value="selectAll"
                /></template>
                <template #default="{ record: row }"
                  ><RowProbe :entry="row" /><Checkbox
                    v-if="row.kind === 'item'"
                    :size="size"
                    :model-value="selected.has(row.key)"
                    :disabled="context.disabled"
                    :aria-label="t('subForm.selectRecord', { index: row.index + 1 })"
                    @update:model-value="(value) => select(row.key, value)"
                /></template>
              </NativeColumn>
              <NativeColumn
                v-for="(field, fieldIndex) in context.fields"
                :key="field.id"
                :custom-cell="cell(fieldIndex + Number(showSelection))"
                :width="widths[fieldIndex]"
                :min-width="widths[fieldIndex] ?? 160"
                class-name="fm-ant-field-cell"
              >
                <template #title
                  ><div :style="inlineColumnHeaderStyles(field)">
                    {{ field.meta?.label
                    }}<span v-if="inlineColumnRequired(field)" class="ml-1 text-destructive"
                      >*</span
                    >
                  </div></template
                >
                <template #default="{ record: row }"
                  ><RowProbe v-if="!showSelection && fieldIndex === 0" :entry="row" /><slot
                    v-if="row.kind === 'item'"
                    name="record"
                    :record-key="row.key"
                    :field-id="field.id"
                    :cell="true"
                /></template>
              </NativeColumn>
              <NativeColumn
                v-if="!context.fields.length"
                :custom-cell="cell(Number(showSelection))"
                title="#"
                :min-width="160"
                ><template #default="{ record: row }"
                  ><RowProbe v-if="!showSelection" :entry="row" /><span
                    v-if="row.kind === 'item'"
                    >{{ row.index + 1 }}</span
                  ></template
                ></NativeColumn
              >
              <NativeColumn
                v-if="hasActions"
                :custom-cell="cell(Math.max(context.fields.length, 1) + Number(showSelection))"
                class-name="fm-ant-actions-cell"
                fixed="right"
                :width="actionsWidth"
                :title="t('subForm.operations')"
              >
                <template #default="{ record: row }"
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
              </NativeColumn>
            </NativeTable>
          </SubFormTableScroll>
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
    </NativeConfigProvider>
  </div>
</template>

<style scoped>
.fm-ant-inline-table :deep(.ant-table .ant-table-cell.fm-ant-actions-cell) {
  padding-inline: 12px;
}
:deep(.ant-table-cell) {
  vertical-align: var(--fm-sub-table-body-vertical-align);
}
:deep(.fm-ant-spacer > td) {
  padding: 0;
  border: 0;
}
:deep(.fm-ant-field-cell) {
  --fm-cell-placeholder-height: 0px;
}
/* 单元格待挂载时保留整行估值，挂载完成后由实际内容决定行高。 */
.fm-ant-inline-table :deep(tr:has(> td.fm-ant-field-cell > [data-virtual-shell])) {
  height: var(--fm-virtual-row-size);
}
</style>
