<script setup lang="ts">
import { computed, inject } from 'vue'
import { FORM_CONTEXT_KEY, type FormSize } from '@form-making/ui'
import { ElDivider } from 'element-plus/es/components/divider/index'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-divider.css'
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
const heights = { xs: 24, sm: 24, md: 32, lg: 40 }
const verticalStyle = computed(() => ({
  height: 'auto',
  minHeight: heights[props.size ?? form?.size.value ?? 'md'] + 'px',
  marginInline: '24px',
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
    <ElDivider
      :direction="orientation"
      :content-position="titleAlign"
      :style="orientation === 'vertical' ? verticalStyle : undefined"
    >
      <template v-if="orientation === 'horizontal' && title" #default>{{ title }}</template>
    </ElDivider>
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
  font-size: 14px;
  font-weight: 500;
  text-indent: 80px;
  width: max-content;
  max-width: 100%;
  height: 0;
}

/* 原生居中标题绝对定位在中点，避免可用宽度被限制为横线的一半。 */
.fm-flex-control .fm-divider :deep(.el-divider__text.is-center) {
  width: max-content;
  max-width: calc(100% - 40px);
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
