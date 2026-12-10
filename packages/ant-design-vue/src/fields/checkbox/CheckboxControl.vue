<script setup lang="ts">
import NativeCheckbox from 'ant-design-vue/es/checkbox'
import NativeConfigProvider from 'ant-design-vue/es/config-provider'
import { useAntTheme } from '../../utils/useAntTheme'
import { useAntLocale } from '../../utils/useAntLocale'
import type { CheckboxFieldProps } from './types'

defineOptions({ name: 'CheckboxControl', inheritAttrs: false })
const props = withDefaults(
  defineProps<
    Omit<CheckboxFieldProps, 'defaultValue'> & {
      id?: string
      invalid?: boolean
      disabled?: boolean
      ariaDescribedby?: string
      modelValue?: boolean
    }
  >(),
  {
    id: undefined,
    ariaDescribedby: undefined,
    modelValue: undefined,
    indeterminate: undefined,
    readonly: undefined,
  },
)

const antTheme = useAntTheme()
const antLocale = useAntLocale()

const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()

function update(value: unknown) {
  if (props.readonly || props.disabled) return

  emit('update:modelValue', Boolean(value))
}
</script>

<template>
  <NativeConfigProvider :theme="antTheme" :locale="antLocale">
    <NativeCheckbox
      v-bind="$attrs"
      :id="id"
      :aria-invalid="invalid || undefined"
      :aria-describedby="ariaDescribedby"
      :disabled="disabled || readonly"
      :checked="modelValue ?? false"
      :indeterminate="indeterminate"
      @update:checked="update"
      >{{ label }}</NativeCheckbox
    >
  </NativeConfigProvider>
</template>
