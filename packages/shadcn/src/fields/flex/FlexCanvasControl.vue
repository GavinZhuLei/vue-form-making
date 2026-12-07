<script setup lang="ts">
import FlexControl from './FlexControl.vue'

defineOptions({ name: 'FmFlexCanvasControl', inheritAttrs: false })

// 横向不换行时，子项按可用宽度压缩，不以整行固有宽度撑开画布纸张。
// 只隔离内容的宽度贡献，容器自身的显式宽度与其他字段仍可撑开纸张。
</script>

<template>
  <FlexControl
    v-bind="$attrs"
    :style="{
      contain:
        ($attrs.direction ?? 'row') === 'row' && $attrs.wrap === false ? 'inline-size' : undefined,
    }"
  >
    <template #default="request"><slot v-bind="request" /></template>
  </FlexControl>
</template>
