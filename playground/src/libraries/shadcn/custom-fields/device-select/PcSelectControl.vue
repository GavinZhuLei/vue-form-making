<script setup lang="ts">
import { Select } from '@form-making/ui'
import type { DeviceSelectControlProps } from './types'

defineProps<DeviceSelectControlProps & { clearable?: boolean }>()
const emit = defineEmits<{ 'update:modelValue': [value: string | null] }>()

function update(value: unknown): void {
  emit('update:modelValue', typeof value === 'string' ? value : null)
}
</script>

<template>
  <Select
    data-device-select="pc"
    :model-value="modelValue"
    :options="options ?? []"
    :placeholder="placeholder"
    :clearable="clearable"
    :disabled="disabled"
    :size="size"
    @update:model-value="update"
  />
</template>
