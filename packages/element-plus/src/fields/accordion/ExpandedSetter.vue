<script setup lang="ts">
import { Select } from '@form-making/ui'

defineProps<{
  modelValue?: string[]
  multiple?: boolean
  options?: { value: string; label: string }[]
  disabled?: boolean
  size?: 'xs' | 'sm' | 'md' | 'lg'
}>()
const emit = defineEmits<{ 'update:modelValue': [string[]]; focus: []; blur: [] }>()

function update(value: unknown) {
  emit('focus')
  emit('update:modelValue', Array.isArray(value) ? value : typeof value === 'string' ? [value] : [])
  emit('blur')
}
</script>
<template>
  <Select
    v-if="multiple"
    :model-value="modelValue ?? []"
    mode="multiple"
    :options="options"
    :disabled="disabled"
    :size="size"
    clearable
    @update:model-value="update"
    @focus="emit('focus')"
    @blur="emit('blur')"
  />
  <Select
    v-else
    :model-value="modelValue?.[0] ?? null"
    :options="options"
    :disabled="disabled"
    :size="size"
    clearable
    @update:model-value="update"
    @focus="emit('focus')"
    @blur="emit('blur')"
  />
</template>
