<script setup lang="ts">
import { computed, inject } from 'vue'
import { Separator, FORM_CONTEXT_KEY, type FormSize } from '@form-making/ui'
import type { DividerFieldProps } from './index'

defineOptions({ name: 'DividerControl' })

const props = withDefaults(
  defineProps<
    DividerFieldProps & {
      modelValue?: unknown
      disabled?: boolean
      invalid?: boolean
      size?: FormSize
    }
  >(),
  {
    modelValue: undefined,
    size: undefined,
    orientation: 'horizontal',
    title: '',
    titleAlign: 'center',
  },
)

const form = inject(FORM_CONTEXT_KEY, undefined)
const heights = { xs: 24, sm: 28, md: 32, lg: 36 }
const verticalStyle = computed(() => ({
  height: 'auto',
  minHeight: heights[props.size ?? form?.size.value ?? 'md'] + 'px',
  marginInline: '0.75rem',
}))
</script>

<template>
  <div
    class="fm-divider"
    :data-divider-title="orientation === 'horizontal' ? title : undefined"
    :class="
      orientation === 'vertical'
        ? 'fm-divider-vertical flex w-fit items-stretch justify-center'
        : 'flow-root w-full'
    "
  >
    <Separator v-if="orientation === 'vertical'" orientation="vertical" :style="verticalStyle" />
    <div
      v-else
      class="flex w-full items-center py-3"
      role="separator"
      :aria-label="title || undefined"
    >
      <template v-if="title">
        <Separator :class="titleAlign === 'left' ? 'max-w-5' : 'flex-1'" />
        <span class="mx-3 min-w-0 text-sm font-medium wrap-anywhere">{{ title }}</span>
        <Separator :class="titleAlign === 'right' ? 'max-w-5' : 'flex-1'" />
      </template>
      <Separator v-else />
    </div>
  </div>
</template>

<style scoped>
/* 保留空横线的首选宽度，显式宽度较小时按容器收缩。 */
.fm-divider[data-divider-title]::before {
  content: '';
  display: block;
  width: 128px;
  max-width: 100%;
  height: 0;
}

/* 标题及两侧线段共同参与固有宽度计算，不额外占用行高。 */
.fm-divider[data-divider-title]:not([data-divider-title=''])::after {
  content: attr(data-divider-title);
  display: block;
  visibility: hidden;
  overflow: hidden;
  white-space: nowrap;
  font-size: 0.875rem;
  font-weight: 500;
  text-indent: 80px;
  width: max-content;
  max-width: 100%;
  height: 0;
}
</style>

<style>
/* 竖线和画布选中框按线条、两侧间距及内边距占宽，不参与单元格等分。 */
.fm-divider.fm-divider-vertical,
.canvas-node[data-drag-type='divider']:has(.fm-divider-vertical) {
  min-width: max-content;
  max-width: max-content;
}

/* 横向 Flex 拉伸时，沿画布包装层传递行高。 */
.fm-flex-control > .canvas-node[data-drag-type='divider']:has(.fm-divider-vertical) {
  & > .canvas-node-motion-layer,
  & [data-canvas-field-content],
  & [data-canvas-control-wrapper],
  & .fm-divider-vertical {
    height: 100%;
  }
}
</style>
