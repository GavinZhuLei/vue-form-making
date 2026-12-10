<script setup lang="ts">
import { useAntValidation } from '../../utils/useAntValidation'

import NativeCascader from 'ant-design-vue/es/cascader'
import NativeConfigProvider from 'ant-design-vue/es/config-provider'
import { useAntTheme, useAntSize } from '../../utils/useAntTheme'
import { useAntLocale } from '../../utils/useAntLocale'
import type { CascaderFieldProps } from './types'

defineOptions({ name: 'CascaderControl', inheritAttrs: false })
const props = withDefaults(
  defineProps<
    Omit<CascaderFieldProps, 'defaultValue'> & {
      id?: string
      invalid?: boolean
      disabled?: boolean
      ariaDescribedby?: string
      modelValue?: Array<string | number>
    }
  >(),
  {
    id: undefined,
    ariaDescribedby: undefined,
    modelValue: undefined,
    bordered: undefined,
    changeOnSelect: undefined,
    clearable: undefined,
    filterable: undefined,
    readonly: undefined,
  },
)

const antTheme = useAntTheme()
const antLocale = useAntLocale()
const antSize = useAntSize(() => props.size)

const emit = defineEmits<{ 'update:modelValue': [value: Array<string | number>] }>()

function update(value: unknown) {
  if (props.readonly || props.disabled) return

  emit('update:modelValue', (value ?? []) as Array<string | number>)
}

const validationState = useAntValidation()
</script>

<template>
  <NativeConfigProvider :theme="antTheme" :locale="antLocale">
    <NativeCascader
      v-bind="$attrs"
      :id="id"
      :aria-invalid="invalid || undefined"
      :status="validationState(invalid)"
      :aria-describedby="ariaDescribedby"
      :disabled="disabled || readonly"
      :size="antSize"
      :value="modelValue ?? []"
      :options="options"
      :allow-clear="clearable"
      :show-search="filterable"
      :placeholder="placeholder"
      :expand-trigger="expandTrigger"
      :change-on-select="changeOnSelect"
      :placement="placement"
      :bordered="bordered"
      style="width: 100%"
      @update:value="update"
    />
  </NativeConfigProvider>
</template>
