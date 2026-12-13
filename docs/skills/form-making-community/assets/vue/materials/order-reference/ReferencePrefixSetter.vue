<script setup lang="ts">
import { Select } from '@form-making/ui'

defineProps<{
  modelValue?: string
  prefixes: string[]
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
  focus: []
  blur: []
}>()

function onSelectUpdate(value: unknown): void {
  // 选择浮层会让触发器失焦，每次选值都单独记录为一步撤销。
  emit('focus')
  emit('update:modelValue', typeof value === 'string' ? value : '')
  emit('blur')
}
</script>

<template>
  <Select
    :model-value="modelValue"
    :options="prefixes.map((value) => ({ label: value, value }))"
    @update:model-value="onSelectUpdate"
    @focus="emit('focus')"
    @blur="emit('blur')"
  />
</template>
