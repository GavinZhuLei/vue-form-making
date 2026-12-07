<script setup lang="ts">
import { ColorPicker } from '@form-making/ui'

defineOptions({ name: 'FmTableBorderColorSetter' })
defineProps<{ modelValue?: string; placeholder?: string }>()
const emit = defineEmits<{ 'update:modelValue': [value: string | undefined] }>()
</script>

<template>
  <ColorPicker
    :model-value="modelValue || null"
    allow-clear
    show-text
    @update:model-value="emit('update:modelValue', $event ?? undefined)"
  >
    <template #text="{ color, text }">{{ color ? text : placeholder }}</template>
  </ColorPicker>
</template>
