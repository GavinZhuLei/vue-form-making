<script setup lang="ts">
import type { TabPaneProps } from './types'

defineOptions({ name: 'FmTabPaneControl' })
defineProps<TabPaneProps>()
</script>
<template>
  <div data-tab-pane-content class="min-w-0"><slot /></div>
</template>
