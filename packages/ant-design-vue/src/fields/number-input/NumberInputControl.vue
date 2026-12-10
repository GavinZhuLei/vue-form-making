<script setup lang="ts">
import { useAntValidation } from '../../utils/useAntValidation'

import NativeNumberInput from 'ant-design-vue/es/input-number'
import NativeConfigProvider from 'ant-design-vue/es/config-provider'
import { useAntTheme, useAntSize } from '../../utils/useAntTheme'
import { useAntLocale } from '../../utils/useAntLocale'
import type { NumberInputFieldProps } from './types'

defineOptions({ name: 'NumberInputControl', inheritAttrs: false })
const props = withDefaults(
  defineProps<
    Omit<NumberInputFieldProps, 'defaultValue'> & {
      id?: string
      invalid?: boolean
      disabled?: boolean
      ariaDescribedby?: string
      modelValue?: number | null
    }
  >(),
  {
    id: undefined,
    ariaDescribedby: undefined,
    modelValue: undefined,
    bordered: undefined,
    controls: undefined,
    keyboard: undefined,
    readonly: undefined,
  },
)

const antTheme = useAntTheme()
const antLocale = useAntLocale()
const antSize = useAntSize(() => props.size)

const emit = defineEmits<{ 'update:modelValue': [value: number | null] }>()

function update(value: unknown) {
  if (props.readonly || props.disabled) return

  emit('update:modelValue', value == null || value === '' ? null : Number(value))
}

const validationState = useAntValidation()
</script>

<template>
  <NativeConfigProvider :theme="antTheme" :locale="antLocale">
    <NativeNumberInput
      v-bind="$attrs"
      :id="id"
      :aria-invalid="invalid || undefined"
      :status="validationState(invalid)"
      :aria-describedby="ariaDescribedby"
      :disabled="disabled"
      :size="antSize"
      :value="modelValue ?? undefined"
      :placeholder="placeholder"
      :readonly="readonly"
      :min="min"
      :max="max"
      :step="step"
      :precision="precision"
      :controls="controls"
      :keyboard="keyboard"
      :bordered="bordered"
      style="width: 100%"
      @update:value="update"
    />
  </NativeConfigProvider>
</template>
