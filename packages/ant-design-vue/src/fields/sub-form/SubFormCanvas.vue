<script setup lang="ts">
defineOptions({ name: 'AntSubFormCanvas' })
import { computed } from 'vue'
import { inlineActionsWidth } from './inlineTable'
import type { FieldContainerSlotProps } from '@form-making/core'
import Button from './SubFormButton.vue'
import Checkbox from './SubFormCheckbox.vue'
import { useAntTheme } from '../../utils/useAntTheme'
import NativeConfigProvider from 'ant-design-vue/es/config-provider'
import type { InlineSubFormProps } from './types'
import { useRendererLocale } from '@form-making/renderer/shared'

import SubFormColumn from './SubFormColumn.vue'
import InlineTableFrame from './InlineTableFrame.vue'
import SubFormRowActions from './SubFormRowActions.vue'

const props = withDefaults(defineProps<InlineSubFormProps>(), {
  allowAdd: true,
  allowCopy: true,
  allowDelete: true,
  allowSort: true,
  verticalBorder: false,
  verticalAlign: 'top',
  showSelection: false,
})
defineSlots<{ default?: (props: FieldContainerSlotProps) => unknown }>()

const actionsWidth = computed(() => inlineActionsWidth(props))

const { t } = useRendererLocale()
const antTheme = useAntTheme()
</script>

<template>
  <div class="w-full min-w-0">
    <NativeConfigProvider :theme="antTheme">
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
                <Checkbox
                  :size="size"
                  disabled
                  :aria-label="t('subForm.selectRecord', { index: 1 })"
                />
              </div>
            </div>
          </div>
        </template>
        <slot :cell="true" :item-component="SubFormColumn" />
        <template v-if="allowCopy || allowDelete || allowSort" #trailing>
          <div
            class="fm-sub-table-actions col-start-3 row-start-1 flex shrink-0 flex-col"
            :style="{ width: `${actionsWidth}px` }"
            data-canvas-hover-ignore
          >
            <div class="fm-sub-table-header shrink-0 border-b border-border">
              {{ t('subForm.operations') }}
            </div>
            <div class="fm-sub-table-cell fm-sub-table-canvas-cell" style="padding-inline: 12px">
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
    </NativeConfigProvider>
  </div>
</template>
