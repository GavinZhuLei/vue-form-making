<script setup lang="ts">
import { onMounted, onUpdated, ref } from 'vue'
import { ScrollArea } from '@form-making/ui'

// 接管原生横向视口，固定列仍由 Ant Table 定位。
const root = ref<HTMLElement>()
const viewport = ref<HTMLElement | null>(null)
const content = ref<HTMLElement | null>(null)

function sync() {
  viewport.value = root.value?.querySelector('.ant-table-content') ?? null
  content.value = viewport.value?.querySelector('table') ?? null
}

onMounted(sync)

onUpdated(sync)
</script>
<template>
  <div ref="root" class="w-full min-w-0">
    <ScrollArea
      orientation="horizontal"
      type="hover"
      :viewport-element="viewport"
      :content-element="content"
      ><slot
    /></ScrollArea>
  </div>
</template>
