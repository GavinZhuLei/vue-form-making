<script setup lang="ts">
import NativeRadio from 'ant-design-vue/es/radio'
import NativeConfigProvider from 'ant-design-vue/es/config-provider'
import { useAntTheme, useAntSize } from '../../utils/useAntTheme'
import { useAntLocale } from '../../utils/useAntLocale'
import type { RadioGroupFieldProps } from './types'

defineOptions({ name: 'RadioGroupControl', inheritAttrs: false })

const NativeRadioGroup = NativeRadio.Group

const props = withDefaults(
  defineProps<
    Omit<RadioGroupFieldProps, 'defaultValue'> & {
      id?: string
      invalid?: boolean
      disabled?: boolean
      ariaDescribedby?: string
      modelValue?: string | number | null
    }
  >(),
  { id: undefined, ariaDescribedby: undefined, modelValue: undefined, readonly: undefined },
)

const antTheme = useAntTheme()
const antLocale = useAntLocale()
const antSize = useAntSize(() => props.size)

const emit = defineEmits<{ 'update:modelValue': [value: string | number | null] }>()

function update(value: unknown) {
  if (props.readonly || props.disabled) return

  emit('update:modelValue', (value ?? null) as string | number | null)
}
</script>

<template>
  <NativeConfigProvider :theme="antTheme" :locale="antLocale">
    <NativeRadioGroup
      v-bind="$attrs"
      :id="id"
      :aria-invalid="invalid || undefined"
      :aria-describedby="ariaDescribedby"
      :disabled="disabled || readonly"
      :size="antSize === 'middle' ? 'default' : antSize"
      :value="modelValue ?? undefined"
      :options="options"
      :option-type="optionType"
      :button-style="buttonStyle"
      @update:value="update"
    />
  </NativeConfigProvider>
</template>
