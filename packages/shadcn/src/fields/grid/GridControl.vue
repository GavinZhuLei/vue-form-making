<script setup lang="ts">
/**
 * 24 栅格采用 flex-wrap 排列；容器统一承载行列间距，子列计算宽度与偏移。
 */
import { computed } from 'vue'
import type { FormSize } from '@form-making/ui'
import { resolveGridGutter } from './gutter'

defineOptions({
  name: 'FmGridControl',
  inheritAttrs: false,
})

const props = defineProps<
  { invalid?: boolean } & {
    id?: string
    modelValue?: unknown
    size?: FormSize
    /** 栅格间距 (px), 同时作为行列间距. 未配置时为 0. */
    gutter?: number
    /** 子列垂直对齐. */
    verticalAlign?: 'top' | 'center' | 'bottom' | 'stretch'
    /** 哨兵 prop, 运行时忽略 (仅供属性面板挂载 ColumnsSetter). */
    columns?: unknown
  }
>()

const gutter = computed(() => resolveGridGutter(props.gutter))
const alignItems = computed(() => {
  if (props.verticalAlign === 'center') return 'center'
  if (props.verticalAlign === 'bottom') return 'end'
  if (props.verticalAlign === 'stretch') return 'stretch'

  return 'start'
})
</script>

<template>
  <div
    :id="id"
    v-bind="$attrs"
    role="group"
    class="fm-grid-control flex w-full flex-wrap"
    :style="{
      rowGap: `${gutter}px`,
      columnGap: `${gutter}px`,
      alignItems,
      '--fm-grid-row-gap': `${gutter}px`,
      '--fm-grid-align-items': alignItems,
    }"
  >
    <slot />
  </div>
</template>
