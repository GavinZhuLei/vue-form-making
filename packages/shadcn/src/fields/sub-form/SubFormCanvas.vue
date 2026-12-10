<script setup lang="ts">
defineOptions({ name: 'FmSubFormCanvas' })
import { type FieldContainerSlotProps } from '@form-making/core'
import { Button, Checkbox } from '@form-making/ui'
import type { InlineSubFormProps } from './types'
import { useRendererLocale } from '@form-making/renderer/shared'
import SubFormColumn from './SubFormColumn.vue'
import InlineTableFrame from './InlineTableFrame.vue'
import SubFormRowActions from './SubFormRowActions.vue'

withDefaults(defineProps<InlineSubFormProps>(), {
  allowAdd: true,
  allowCopy: true,
  allowDelete: true,
  allowSort: true,
  verticalBorder: false,
  verticalAlign: 'top',
  showSelection: false,
})
defineSlots<{ default?: (props: FieldContainerSlotProps) => unknown }>()

const { t } = useRendererLocale()
</script>

<template>
  <InlineTableFrame
    :size="size"
    :vertical-border="verticalBorder"
    :vertical-align="verticalAlign"
    canvas
  >
    <template v-if="showSelection" #leading>
      <div
        class="fm-sub-table-column col-start-1 flex w-10 shrink-0 flex-col"
        data-canvas-hover-ignore
      >
        <div
          class="fm-sub-table-header flex shrink-0 items-center justify-center border-b border-border"
        >
          <Checkbox :size="size" disabled :aria-label="t('subForm.selectAll')" />
        </div>
        <div class="fm-sub-table-cell fm-sub-table-canvas-cell items-center">
          <div class="fm-sub-table-selection-control">
            <Checkbox :size="size" disabled :aria-label="t('subForm.selectRecord', { index: 1 })" />
          </div>
        </div>
      </div>
    </template>
    <slot :cell="true" :item-component="SubFormColumn" />
    <template v-if="allowCopy || allowDelete || allowSort" #trailing>
      <div class="col-start-3 flex shrink-0 flex-col" data-canvas-hover-ignore>
        <div class="fm-sub-table-header shrink-0 border-b border-border">
          <span class="sr-only">{{ t('subForm.operations') }}</span>
        </div>
        <div class="fm-sub-table-cell fm-sub-table-canvas-cell">
          <SubFormRowActions
            :size="size"
            :allow-copy="allowCopy"
            :allow-delete="allowDelete"
            :allow-sort="allowSort"
            disabled
            first
            last
          />
        </div>
      </div>
    </template>
    <template v-if="allowAdd" #footer>
      <div class="fm-sub-table-footer flex flex-wrap items-center">
        <Button variant="ghost" :size="size" disabled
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
      </div>
    </template>
  </InlineTableFrame>
</template>
