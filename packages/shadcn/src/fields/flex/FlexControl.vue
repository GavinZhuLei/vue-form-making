<script setup lang="ts">
import { computed } from 'vue'
import type { FormSize } from '@form-making/ui'

defineOptions({ name: 'FmFlexControl', inheritAttrs: false })

const props = withDefaults(
  defineProps<
    { invalid?: boolean } & {
      id?: string
      modelValue?: unknown
      size?: FormSize
      direction?: 'row' | 'column'
      wrap?: boolean
      gap?: number
      justify?:
        | 'flex-start'
        | 'center'
        | 'flex-end'
        | 'space-between'
        | 'space-around'
        | 'space-evenly'
      align?: 'flex-start' | 'center' | 'flex-end' | 'stretch'
    }
  >(),
  {
    id: undefined,
    modelValue: undefined,
    size: undefined,
    direction: 'row',
    wrap: true,
    gap: 12,
    justify: 'flex-start',
    align: 'flex-start',
  },
)

// 双重类提高子项宽度的优先级；排除画布中绝对定位的空态提示。
const childWidthClass = computed(() =>
  props.direction === 'column' && props.align === 'stretch'
    ? '[&&>:not(.absolute)]:w-full'
    : '[&&>:not(.absolute)]:w-max',
)

// 横向不换行时允许子项缩到容器宽度内；换行与纵向布局保留内容宽度。
const childShrinkClass = computed(() =>
  props.direction === 'row' && !props.wrap ? '[&&>*]:min-w-0 [&&>*]:shrink' : '[&&>*]:shrink-0',
)
</script>

<template>
  <div
    :id="props.id"
    v-bind="$attrs"
    role="group"
    class="fm-flex-control flex w-full [&&>*]:max-w-full"
    :class="[childWidthClass, childShrinkClass]"
    :style="{
      flexDirection: props.direction,
      flexWrap: props.wrap ? 'wrap' : 'nowrap',
      gap: `${Math.max(0, props.gap)}px`,
      justifyContent: props.justify,
      alignItems: props.align,
    }"
  >
    <slot />
  </div>
</template>
