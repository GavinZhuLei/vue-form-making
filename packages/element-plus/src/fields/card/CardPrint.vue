<script setup lang="ts">
import CardControl from './CardControl.vue'

defineOptions({ name: 'FmElementCardPrint', inheritAttrs: false })
</script>
<template>
  <!-- 操作按钮不进入打印，标题、正文和页脚文字保持一致。 -->
  <CardControl v-bind="$attrs" :action-buttons="[]"><slot /></CardControl>
</template>
