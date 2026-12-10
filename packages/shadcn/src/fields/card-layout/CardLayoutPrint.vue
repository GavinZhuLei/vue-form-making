<script setup lang="ts">
import { computed, inject } from 'vue'
import { FIELD_CONTAINER_CONTEXT_KEY, type FieldContainerContext } from '@form-making/core'
import { FORM_CONTEXT_KEY } from '@form-making/ui'
import CardLayoutControl from './index.vue'

defineOptions({ name: 'FmCardLayoutPrint', inheritAttrs: false })

const form = inject(FORM_CONTEXT_KEY)
const context = inject<FieldContainerContext | undefined>(FIELD_CONTAINER_CONTEXT_KEY, undefined)

const size = computed(() => {
  const meta = context?.node.meta

  return (meta?.customForm ? meta.size : undefined) ?? form?.size.value ?? 'md'
})
</script>

<template>
  <CardLayoutControl v-bind="$attrs" :size="size">
    <slot />
  </CardLayoutControl>
</template>
