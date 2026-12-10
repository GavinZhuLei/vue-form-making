<script setup lang="ts">
defineOptions({ name: 'FmInlineSubFormControl' })
import { computed, inject, toRef } from 'vue'
import {
  FIELD_CONTAINER_CONTEXT_KEY,
  type FieldContainerContext,
  type FieldContainerSlotProps,
} from '@form-making/core'
import { Button, Checkbox, VirtualList } from '@form-making/ui'
import type { InlineSubFormProps } from './types'
import InlineTableFrame from './InlineTableFrame.vue'
import SubFormRowActions from './SubFormRowActions.vue'
import { useSubFormSelection } from './useSubFormSelection'
import { inlineColumnHeaderStyles, inlineColumnRequired, inlineColumnWidth } from './inlineTable'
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
const actionsWidth = computed(() => {
  const count = Number(props.allowCopy) + Number(props.allowDelete) + (props.allowSort ? 2 : 0)
  const buttonWidth = { xs: 24, sm: 28, md: 32, lg: 36 }[props.size ?? 'md']

  return 16 + count * buttonWidth + Math.max(count - 1, 0) * 4
})
const tableMinWidth = computed(() => {
  const widths = context.fields.map((field) => inlineColumnWidth(field) ?? '160px')

  return `calc(${widths.length ? widths.join(' + ') : '160px'} + ${Number(props.showSelection) * 40 + (hasActions.value ? actionsWidth.value : 0)}px)`
})
const colspan = computed(
  () => Math.max(context.fields.length, 1) + Number(props.showSelection) + Number(hasActions.value),
)
const measurementFields = computed<FieldContainerContext['fields']>((previous) => {
  const next = context.fields

  return previous &&
    previous.length === next.length &&
    next.every((field, index) => field === previous[index])
    ? previous
    : next
})
const measurementVersion = computed(() => [props.size, measurementFields.value])
</script>
<template>
  <InlineTableFrame :size="size" :vertical-border="verticalBorder" :vertical-align="verticalAlign">
    <table
      class="w-full table-fixed border-collapse text-left"
      :style="{ minWidth: tableMinWidth }"
    >
      <thead>
        <tr>
          <th v-if="showSelection" class="fm-sub-table-header fm-sub-table-column w-10 text-center">
            <Checkbox
              :size="size"
              :model-value="selectionState"
              :disabled="context.disabled || !records.length"
              :aria-label="t('subForm.selectAll')"
              @update:model-value="selectAll"
            />
          </th>
          <th
            v-for="field in context.fields"
            :key="field.id"
            class="fm-sub-table-header fm-sub-table-column"
            :style="{
              ...inlineColumnHeaderStyles(field),
              width: inlineColumnWidth(field),
              minWidth: inlineColumnWidth(field) ?? '160px',
            }"
          >
            {{ field.meta?.label
            }}<span v-if="inlineColumnRequired(field)" class="ml-1 text-destructive">*</span>
          </th>
          <th
            v-if="!context.fields.length"
            class="fm-sub-table-header"
            :aria-label="t('subForm.record')"
          >
            #
          </th>
          <th v-if="hasActions" class="fm-sub-table-header" :style="{ width: `${actionsWidth}px` }">
            <span class="sr-only">{{ t('subForm.operations') }}</span>
          </th>
        </tr>
      </thead>
      <VirtualList
        as="tbody"
        :items="records"
        :measurement-version="measurementVersion"
        :item-key="(record) => record.key"
        :estimate-size="64"
        estimate-from-measurements
      >
        <template #default="{ item: record, index, size: estimatedRowHeight }">
          <tr
            class="border-t border-border"
            :data-record-key="record.key"
            :style="{
              '--fm-cell-placeholder-height': '0px',
              '--fm-virtual-row-size': estimatedRowHeight + 'px',
            }"
            :data-selected="selected.has(record.key) || undefined"
          >
            <td v-if="showSelection" class="fm-sub-table-cell fm-sub-table-column text-center">
              <div class="fm-sub-table-selection-control">
                <Checkbox
                  :size="size"
                  :model-value="selected.has(record.key)"
                  :disabled="context.disabled"
                  :aria-label="t('subForm.selectRecord', { index: index + 1 })"
                  @update:model-value="(value) => select(record.key, value)"
                />
              </div>
            </td>
            <td
              v-for="field in context.fields"
              :key="field.id"
              class="fm-sub-table-cell fm-sub-table-field-cell fm-sub-table-column"
              :style="{ minWidth: inlineColumnWidth(field) ?? '160px' }"
            >
              <slot name="record" :record-key="record.key" :field-id="field.id" :cell="true" />
            </td>
            <td v-if="!context.fields.length" class="fm-sub-table-cell">
              {{ index + 1 }}
            </td>
            <td v-if="hasActions" class="fm-sub-table-cell">
              <SubFormRowActions
                :size="size"
                :allow-copy="allowCopy"
                :allow-delete="allowDelete"
                :allow-sort="allowSort"
                :can-add="context.canAdd"
                :can-remove="context.canRemove"
                :disabled="context.disabled"
                :first="index === 0"
                :last="index === records.length - 1"
                @copy="context.copy(record.key)"
                @remove="context.remove(record.key)"
                @up="context.move(record.key, index - 1)"
                @down="context.move(record.key, index + 1)"
              />
            </td>
          </tr>
        </template>
        <template #spacer="{ size: height }"
          ><tr aria-hidden="true" data-virtual-spacer>
            <td :colspan="colspan" :style="{ height: `${height}px`, padding: 0, border: 0 }" /></tr
        ></template>
        <template #empty>
          <tr v-if="!records.length" class="border-t border-border">
            <td :colspan="colspan" class="px-6 py-3 text-center text-muted-foreground">
              {{ t('subForm.empty') }}
            </td>
          </tr>
        </template>
      </VirtualList>
    </table>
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
/* 待挂载时保留整行估值，正文完成后由实际内容决定高度。 */
tr:has(> td > [data-virtual-shell]) {
  height: var(--fm-virtual-row-size);
}
</style>
