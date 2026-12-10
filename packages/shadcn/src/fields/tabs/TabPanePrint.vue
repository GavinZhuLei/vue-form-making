<script setup lang="ts">
import type { TabPaneProps } from './types'

defineOptions({ name: 'FmTabPanePrint' })
defineProps<TabPaneProps>()
</script>

<template>
  <section class="fm-tab-pane-print space-y-2">
    <h3 class="font-semibold">{{ label }}</h3>
    <slot />
  </section>
</template>
