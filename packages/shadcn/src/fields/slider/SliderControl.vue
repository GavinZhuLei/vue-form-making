<script setup lang="ts">
import { Slider } from '@form-making/ui'

type Size = 'xs' | 'sm' | 'md' | 'lg'

withDefaults(
  defineProps<{
    modelValue?: number
    id?: string
    invalid?: boolean
    min?: number
    max?: number
    step?: number
    orientation?: 'horizontal' | 'vertical'
    disabled?: boolean
    size?: Size
    ariaDescribedby?: string
  }>(),
  {
    modelValue: 0,
    id: undefined,
    min: 0,
    max: 100,
    step: 1,
    orientation: 'horizontal',
    disabled: false,
    size: undefined,
    ariaDescribedby: undefined,
  },
)

const emit = defineEmits<{
  (event: 'update:modelValue', value: number): void
}>()
</script>

<template>
  <Slider
    :id="id"
    :aria-invalid="invalid || undefined"
    data-form-title-align
    :model-value="modelValue"
    :min="min"
    :max="max"
    :step="step"
    :orientation="orientation"
    :disabled="disabled"
    :size="size"
    :aria-describedby="ariaDescribedby"
    @update:model-value="
      (value) => emit('update:modelValue', Array.isArray(value) ? (value[0] ?? 0) : (value ?? 0))
    "
  />
</template>
