<script setup lang="ts">
import type { AccordionItemProps } from './types'

defineOptions({ name: 'FmAccordionItemControl' })
defineProps<AccordionItemProps>()
</script>
<template>
  <div class="fm-accordion-item min-w-0 fm-item-list"><slot /></div>
</template>
