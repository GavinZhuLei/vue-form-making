<script setup lang="ts">
import CardControl from './CardControl.vue'

defineOptions({ name: 'AntCardPrint', inheritAttrs: false })
</script>

<template>
  <!-- 打印复用卡片结构，默认按内容确定高度。 -->
  <CardControl v-bind="$attrs" data-ant-card-print :action-buttons="[]"><slot /></CardControl>
</template>
