<script setup lang="ts">
import { Input } from '@form-making/ui'

defineOptions({ name: 'OrderReferenceControl', inheritAttrs: false })

const props = defineProps<{
  modelValue?: string | null
  id?: string
  ariaDescribedby?: string
  invalid?: boolean
  disabled?: boolean
  readonly?: boolean
  prefix?: string
  placeholder?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
  blur: [event: FocusEvent]
}>()
</script>

<template>
  <Input
    v-bind="$attrs"
    :id="id"
    :aria-describedby="ariaDescribedby"
    :aria-invalid="invalid || undefined"
    :model-value="modelValue ?? ''"
    :disabled="disabled"
    :readonly="readonly"
    :placeholder="[props.prefix, props.placeholder].filter(Boolean).join(' ')"
    @update:model-value="emit('update:modelValue', String($event ?? ''))"
    @blur="emit('blur', $event)"
  />
</template>
