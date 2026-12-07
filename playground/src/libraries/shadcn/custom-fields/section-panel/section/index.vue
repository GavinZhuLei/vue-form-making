<script setup lang="ts">
defineOptions({ name: 'ExamplePanelSection', inheritAttrs: false })
defineProps<{
  id?: string
  modelValue?: unknown
  disabled?: boolean
  size?: string
  title?: string
}>()
</script>

<template>
  <section
    :id="id"
    v-bind="$attrs"
    data-panel-section
    :aria-labelledby="title ? `${id}-title` : undefined"
    :aria-disabled="disabled || undefined"
    class="flex w-full flex-col gap-3 rounded-lg border border-border bg-background"
  >
    <h3 v-if="title" :id="`${id}-title`" class="text-sm font-medium">{{ title }}</h3>
    <slot />
  </section>
</template>
