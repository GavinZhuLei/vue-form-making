<script setup lang="ts">
defineOptions({ name: 'OrderPanelControl', inheritAttrs: false })

defineProps<{ id?: string; heading?: string; disabled?: boolean }>()
</script>

<template>
  <section :id="id" v-bind="$attrs" :aria-disabled="disabled || undefined">
    <h3 v-if="heading">{{ heading }}</h3>
    <slot />
  </section>
</template>
