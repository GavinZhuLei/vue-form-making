<script setup lang="ts">
defineOptions({ name: 'AntSubFormColumn' })
import type { FieldNode } from '@form-making/core'
import { computed, onBeforeUnmount, watchPostEffect, useTemplateRef } from 'vue'
import { inlineColumnHeaderStyles, inlineColumnRequired, inlineColumnWidth } from './inlineTable'

const props = defineProps<{ node: FieldNode }>()

const width = computed(() => inlineColumnWidth(props.node))

const root = useTemplateRef<HTMLElement>('root')

let shell: HTMLElement | null = null

// 画布列宽直接标记所属外壳，避免拖拽 class 变化触发关系选择器重算。
watchPostEffect(() => {
  shell = root.value?.closest<HTMLElement>('.canvas-node') ?? null
  if (shell) shell.dataset.subTableFixedWidth = String(width.value !== undefined)
})

onBeforeUnmount(() => shell?.removeAttribute('data-sub-table-fixed-width'))
</script>
<template>
  <div
    ref="root"
    class="fm-sub-table-column flex h-full flex-col"
    :data-sub-table-fixed-width="width !== undefined"
    :style="{ width: width ?? '100%', minWidth: width ?? '160px' }"
  >
    <div
      class="fm-sub-table-header flex shrink-0 items-center border-b border-border"
      :style="inlineColumnHeaderStyles(node)"
    >
      {{ node.meta?.label
      }}<span v-if="inlineColumnRequired(node)" class="ml-1 text-destructive">*</span>
    </div>
    <div class="fm-sub-table-cell fm-sub-table-field-cell fm-sub-table-canvas-cell">
      <slot />
    </div>
  </div>
</template>
