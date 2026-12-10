<script setup lang="ts">
import { computed, inject } from 'vue'
import { FIELD_CONTAINER_CONTEXT_KEY, type FieldContainerContext } from '@form-making/core'
import type { TableCellProps } from './types'

defineOptions({ name: 'FmTableCellControl', inheritAttrs: false })
const props = withDefaults(defineProps<{ invalid?: boolean } & Partial<TableCellProps>>(), {
  direction: 'column',
  wrap: false,
  gap: 12,
  horizontalAlign: 'stretch',
  verticalAlign: 'top',
})

const horizontal = computed(
  () =>
    ({ start: 'flex-start', center: 'center', end: 'flex-end', stretch: 'flex-start' })[
      props.horizontalAlign
    ],
)
const vertical = computed(
  () => ({ top: 'flex-start', middle: 'center', bottom: 'flex-end' })[props.verticalAlign],
)

const context = inject<FieldContainerContext | undefined>(FIELD_CONTAINER_CONTEXT_KEY, undefined)

// 只限制设计态的投放区域，填写态仍按内容决定最小高度。
const designStyles = computed(() =>
  context?.surface === 'design' ? { minHeight: '50px' } : undefined,
)
</script>

<template>
  <div
    v-bind="$attrs"
    role="group"
    class="fm-table-cell-content flex h-full min-w-0 w-full [&&>*]:max-w-full"
    :class="[
      direction === 'column' && horizontalAlign === 'stretch'
        ? '[&&>:not(.absolute)]:w-full'
        : '[&&>:not(.absolute)]:w-max',
      direction === 'row' && !wrap ? '[&&>*]:min-w-0 [&&>*]:shrink' : '[&&>*]:shrink-0',
      direction === 'row' && horizontalAlign === 'stretch'
        ? wrap
          ? '[&&>:not(.absolute)]:grow'
          : '[&&>:not(.absolute)]:flex-1 [&&>:not(.absolute)]:basis-0'
        : undefined,
    ]"
    :style="[
      {
        flexDirection: direction,
        flexWrap: wrap ? 'wrap' : 'nowrap',
        gap: `${Math.max(0, gap)}px`,
        justifyContent: direction === 'row' ? horizontal : vertical,
        alignContent: direction === 'row' ? vertical : undefined,
        alignItems:
          direction === 'column'
            ? horizontalAlign === 'stretch'
              ? 'stretch'
              : horizontal
            : vertical,
      },
      designStyles,
    ]"
  >
    <slot />
  </div>
</template>
