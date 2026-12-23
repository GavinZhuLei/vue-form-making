<script setup lang="ts">
import type { FormSize } from '@form-making/ui'

defineOptions({
  name: 'FmGridItemControl',
  inheritAttrs: false,
})

// 列宽与断点由字段的 resolveLayout 作用于外层节点；控件只承载列内内容。
// 列内内容与外框共用对齐值，保留容器高度时仍能正确居中或贴底。
defineProps<
  { invalid?: boolean } & {
    id?: string
    modelValue?: unknown
    size?: FormSize
    span?: number
    offset?: number
    xsSpan?: number
    xsOffset?: number
    smSpan?: number
    smOffset?: number
    mdSpan?: number
    mdOffset?: number
    lgSpan?: number
    lgOffset?: number
    xlSpan?: number
    xlOffset?: number
  }
>()
</script>

<template>
  <div
    :id="id"
    v-bind="$attrs"
    class="fm-grid-item-control h-full min-w-0 fm-item-list [align-content:var(--fm-grid-align-items,normal)]"
  >
    <slot />
  </div>
</template>
