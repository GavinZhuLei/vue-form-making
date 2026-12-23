<script setup lang="ts">
import type { TabsFieldProps } from './types'

defineOptions({ name: 'FmTabsPrint' })
defineProps<TabsFieldProps>()
</script>

<template>
  <section class="fm-tabs-print fm-item-list"><slot /></section>
</template>
