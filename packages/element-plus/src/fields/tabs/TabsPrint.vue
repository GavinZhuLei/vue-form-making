<script setup lang="ts">
import type { TabsFieldProps } from './types'

defineOptions({ name: 'FmTabsPrint' })
defineProps<TabsFieldProps>()
</script>

<template>
  <section class="fm-tabs-print space-y-4"><slot /></section>
</template>
