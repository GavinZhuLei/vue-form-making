<script setup lang="ts">
import { computed } from 'vue'
import type { TextFieldProps } from './index'

defineOptions({ name: 'FmTextControl' })

const props = defineProps<TextFieldProps & { modelValue?: string | null }>()

const tag = computed(() => (/^h[1-6]$/.test(props.variant ?? '') ? props.variant! : 'p'))
const content = computed(() =>
  props.modelValue === undefined ? (props.defaultValue ?? '') : (props.modelValue ?? ''),
)
</script>

<template>
  <component :is="tag" class="fm-display-text" :data-variant="tag">{{ content }}</component>
</template>

<style scoped>
@layer base {
  :where(.fm-display-text) {
    margin: 0;
  }
}

:where(.fm-display-text) {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  line-height: 1.5;
  min-height: 1lh;
}

:where([data-variant='h1']) {
  font-size: 2.25rem;
  font-weight: 700;
}
:where([data-variant='h2']) {
  font-size: 1.875rem;
  font-weight: 600;
}
:where([data-variant='h3']) {
  font-size: 1.5rem;
  font-weight: 600;
}
:where([data-variant='h4']) {
  font-size: 1.25rem;
  font-weight: 600;
}
:where([data-variant='h5']) {
  font-size: 1.125rem;
  font-weight: 600;
}
:where([data-variant='h6']) {
  font-size: 1rem;
  font-weight: 600;
}
</style>
