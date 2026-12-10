<script setup lang="ts">
import NativeRate from 'ant-design-vue/es/rate'
import NativeConfigProvider from 'ant-design-vue/es/config-provider'
import { useAntTheme } from '../../utils/useAntTheme'
import { useAntLocale } from '../../utils/useAntLocale'
import type { RateFieldProps } from './types'

defineOptions({ name: 'RateControl', inheritAttrs: false })
const props = withDefaults(
  defineProps<
    Omit<RateFieldProps, 'defaultValue'> & {
      id?: string
      invalid?: boolean
      disabled?: boolean
      ariaDescribedby?: string
      modelValue?: number
    }
  >(),
  {
    id: undefined,
    ariaDescribedby: undefined,
    modelValue: undefined,
    allowHalf: undefined,
    clearable: undefined,
    readonly: undefined,
  },
)

const antTheme = useAntTheme()
const antLocale = useAntLocale()

const emit = defineEmits<{ 'update:modelValue': [value: number] }>()

function update(value: unknown) {
  if (props.readonly || props.disabled) return

  emit('update:modelValue', Number(value))
}
</script>

<template>
  <NativeConfigProvider :theme="antTheme" :locale="antLocale">
    <NativeRate
      v-bind="$attrs"
      :id="id"
      :aria-invalid="invalid || undefined"
      :aria-describedby="ariaDescribedby"
      :disabled="disabled || readonly"
      :value="modelValue"
      :count="max ?? 5"
      :allow-half="allowHalf"
      :allow-clear="clearable"
      :tooltips="tooltips"
      @update:value="update"
    />
  </NativeConfigProvider>
</template>
