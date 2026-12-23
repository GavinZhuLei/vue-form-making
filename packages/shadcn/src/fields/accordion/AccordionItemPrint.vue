<script setup lang="ts">
import type { AccordionItemProps } from './types'

defineOptions({ name: 'FmAccordionItemPrint' })
defineProps<AccordionItemProps>()
</script>

<template>
  <section class="fm-accordion-item-print space-y-2">
    <h3 class="font-semibold">{{ label }}</h3>
    <div class="fm-item-list"><slot /></div>
  </section>
</template>
