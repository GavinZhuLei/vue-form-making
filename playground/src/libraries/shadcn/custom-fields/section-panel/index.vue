<script setup lang="ts">
defineOptions({ name: 'ExampleSectionPanel', inheritAttrs: false })
defineProps<{ id?: string; modelValue?: unknown; disabled?: boolean; size?: string }>()
</script>

<template>
  <div
    :id="id"
    v-bind="$attrs"
    data-section-panel
    role="group"
    :aria-disabled="disabled || undefined"
    class="flex w-full flex-col gap-3 rounded-lg border border-border bg-background"
  >
    <slot />
  </div>
</template>
