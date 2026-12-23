<script setup lang="ts">
import { useForwardMethods } from '@form-making/renderer/shared'
import { NumberInput } from '@form-making/ui'

type Size = 'xs' | 'sm' | 'md' | 'lg'

withDefaults(
  defineProps<{
    modelValue?: number | null
    id?: string
    invalid?: boolean
    placeholder?: string
    min?: number | null
    max?: number | null
    step?: number
    integer?: boolean
    controls?: boolean
    disabled?: boolean
    readonly?: boolean
    clearable?: boolean
    autofocus?: boolean
    size?: Size
    inlineStart?: string
    inlineEnd?: string
    ariaDescribedby?: string
  }>(),
  {
    modelValue: null,
    id: undefined,
    placeholder: undefined,
    min: null,
    max: null,
    step: 1,
    integer: false,
    controls: false,
    disabled: false,
    readonly: false,
    clearable: false,
    autofocus: false,
    size: undefined,
    inlineStart: '',
    inlineEnd: '',
    ariaDescribedby: undefined,
  },
)

const emit = defineEmits<{
  (event: 'update:modelValue', value: number | undefined): void
  (event: 'blur', value: FocusEvent): void
}>()

const controlRef = useForwardMethods()
</script>

<template>
  <NumberInput
    :id="id"
    :ref="controlRef"
    :aria-invalid="invalid || undefined"
    :model-value="modelValue"
    :placeholder="placeholder"
    :min="min ?? undefined"
    :max="max ?? undefined"
    :step="step"
    :integer="integer"
    :controls="controls"
    :disabled="disabled"
    :readonly="readonly"
    :clearable="clearable"
    :autofocus="autofocus"
    :size="size"
    :inline-start="inlineStart"
    :inline-end="inlineEnd"
    :aria-describedby="ariaDescribedby"
    @update:model-value="(value) => emit('update:modelValue', value)"
    @blur="(event) => emit('blur', event)"
  />
</template>
