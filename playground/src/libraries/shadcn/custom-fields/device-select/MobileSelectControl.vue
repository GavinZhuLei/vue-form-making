<script setup lang="ts">
import { Button } from '@form-making/ui'
import type { DeviceSelectControlProps } from './types'

defineProps<DeviceSelectControlProps & { mobileTitle?: string }>()
const emit = defineEmits<{ 'update:modelValue': [value: string | null] }>()
</script>

<template>
  <div data-device-select="mobile" class="flex w-full flex-col gap-2">
    <p class="text-sm text-muted-foreground">{{ mobileTitle }}</p>
    <Button
      v-for="option in options ?? []"
      :key="option.value"
      type="button"
      :variant="modelValue === option.value ? 'secondary' : 'outline'"
      :aria-pressed="modelValue === option.value"
      :disabled="disabled"
      :size="size"
      class="w-full justify-start"
      @click="emit('update:modelValue', option.value)"
      >{{ option.label }}</Button
    >
    <p v-if="!options?.length" class="text-sm text-muted-foreground">{{ placeholder }}</p>
  </div>
</template>
