<script setup lang="ts">
import NativeSlider from 'ant-design-vue/es/slider'
import NativeConfigProvider from 'ant-design-vue/es/config-provider'
import { useAntTheme } from '../../utils/useAntTheme'
import { useAntLocale } from '../../utils/useAntLocale'
import type { SliderFieldProps } from './types'

defineOptions({ name: 'SliderControl', inheritAttrs: false })
const props = withDefaults(
  defineProps<
    Omit<SliderFieldProps, 'defaultValue'> & {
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
    dots: undefined,
    readonly: undefined,
    reverse: undefined,
    tooltipOpen: undefined,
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
    <NativeSlider
      :id="id"
      style="align-self: stretch"
      v-bind="$attrs"
      :aria-invalid="invalid || undefined"
      :aria-describedby="ariaDescribedby"
      :disabled="disabled || readonly"
      :value="modelValue"
      :min="min"
      :max="max"
      :step="step"
      :reverse="reverse"
      :dots="dots"
      :tooltip-open="tooltipOpen"
      :tooltip-placement="tooltipPlacement"
      @update:value="update"
    />
  </NativeConfigProvider>
</template>
