<script setup lang="ts">
import { useAntValidation } from '../../utils/useAntValidation'

import NativeInput from 'ant-design-vue/es/input'
import NativeConfigProvider from 'ant-design-vue/es/config-provider'
import { useAntTheme, useAntSize } from '../../utils/useAntTheme'
import { useAntLocale } from '../../utils/useAntLocale'
import type { InputFieldProps } from './types'

defineOptions({ name: 'InputControl', inheritAttrs: false })
const props = withDefaults(
  defineProps<
    Omit<InputFieldProps, 'defaultValue'> & {
      id?: string
      invalid?: boolean
      disabled?: boolean
      ariaDescribedby?: string
      modelValue?: string
    }
  >(),
  {
    id: undefined,
    ariaDescribedby: undefined,
    modelValue: undefined,
    bordered: undefined,
    clearable: undefined,
    readonly: undefined,
    showCount: undefined,
  },
)

const antTheme = useAntTheme()
const antLocale = useAntLocale()
const antSize = useAntSize(() => props.size)

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

function update(value: unknown) {
  if (props.readonly || props.disabled) return

  emit('update:modelValue', value == null ? '' : String(value))
}

const validationState = useAntValidation()
</script>

<template>
  <NativeConfigProvider :theme="antTheme" :locale="antLocale">
    <NativeInput
      v-bind="$attrs"
      :id="id"
      :aria-invalid="invalid || undefined"
      :status="validationState(invalid)"
      :aria-describedby="ariaDescribedby"
      :disabled="disabled"
      :size="antSize"
      :value="modelValue"
      :type="type ?? 'text'"
      :placeholder="placeholder"
      :readonly="readonly"
      :allow-clear="clearable"
      :maxlength="maxLength"
      :show-count="showCount"
      :prefix="prefix"
      :suffix="suffix"
      :addon-before="addonBefore"
      :addon-after="addonAfter"
      :bordered="bordered"
      style="width: 100%"
      @update:value="update"
    />
  </NativeConfigProvider>
</template>
