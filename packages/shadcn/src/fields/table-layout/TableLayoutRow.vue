<script setup lang="ts">
import type { FieldNode } from '@form-making/core'
import TableLayoutCell from './TableLayoutCell.vue'

defineOptions({ name: 'FmTableLayoutRow' })
defineProps<{
  cells: readonly FieldNode[]
  selectedIds: ReadonlySet<string>
  designing: boolean
  grid: boolean
  contentKey?: unknown
  toolsKey?: unknown
}>()
const emit = defineEmits<{
  'cell-click': [node: FieldNode, event: MouseEvent]
  'cell-contextmenu': [node: FieldNode, event: MouseEvent]
}>()

function click(node: FieldNode, event: MouseEvent) {
  emit('cell-click', node, event)
}

function contextmenu(node: FieldNode, event: MouseEvent) {
  emit('cell-contextmenu', node, event)
}
</script>

<template>
  <tr :class="grid ? 'fm-table-layout-design-row' : undefined">
    <TableLayoutCell
      v-for="cell in cells"
      :key="cell.id"
      v-memo="[
        cell,
        selectedIds.has(cell.id),
        selectedIds.has(cell.id) && selectedIds.size > 1,
        designing,
        grid,
        contentKey,
        toolsKey,
      ]"
      :node="cell"
      :designing="designing"
      :grid="grid"
      :selected="selectedIds.has(cell.id)"
      :multiple="selectedIds.has(cell.id) && selectedIds.size > 1"
      @cell-click="click"
      @cell-contextmenu="contextmenu"
    >
      <template #tools="request"><slot name="cell-tools" v-bind="request" /></template>
      <template #default="request"><slot v-bind="request" /></template>
    </TableLayoutCell>
  </tr>
</template>

<style scoped>
.fm-table-layout-design-row {
  border: var(--fm-table-border-width, 1px) solid var(--fm-table-border-color, var(--color-border));
}
</style>
