<script setup lang="ts">
import { useAntValidation } from '../../utils/useAntValidation'

import { computed } from 'vue'
import dayjs from 'dayjs'
import { dateFormat } from '../../utils/date-value'
import NativeTimePicker from 'ant-design-vue/es/time-picker'
import NativeConfigProvider from 'ant-design-vue/es/config-provider'
import { useAntTheme, useAntSize } from '../../utils/useAntTheme'
import { useAntLocale } from '../../utils/useAntLocale'
import type { TimePickerFieldProps } from './types'

defineOptions({ name: 'TimePickerControl', inheritAttrs: false })
const props = withDefaults(
  defineProps<
    Omit<TimePickerFieldProps, 'defaultValue'> & {
      id?: string
      invalid?: boolean
      disabled?: boolean
      ariaDescribedby?: string
      modelValue?: string | null
    }
  >(),
  {
    id: undefined,
    ariaDescribedby: undefined,
    modelValue: undefined,
    bordered: undefined,
    clearable: undefined,
    inputReadOnly: undefined,
    readonly: undefined,
    showNow: undefined,
  },
)

const antTheme = useAntTheme()
const antLocale = useAntLocale()
const antSize = useAntSize(() => props.size)

const emit = defineEmits<{ 'update:modelValue': [value: string | null] }>()

function update(value: unknown) {
  if (props.readonly || props.disabled) return

  emit('update:modelValue', (value ?? null) as string | null)
}

const resolvedFormat = computed(() => dateFormat('time', props.format))
// 原生组件默认按全局语言解析；局部 Provider 必须保留自己的日期语言。
const pickerValue = computed(() => {
  if (!props.modelValue) return undefined

  const locale = antLocale.value.locale.startsWith('zh') ? 'zh-cn' : 'en'

  return [locale, locale === 'en' ? 'zh-cn' : 'en']
    .map((language) => dayjs(props.modelValue, resolvedFormat.value, language, true))
    .find((date) => date.isValid())
    ?.locale(locale)
})

const validationState = useAntValidation()
</script>

<template>
  <NativeConfigProvider :theme="antTheme" :locale="antLocale">
    <NativeTimePicker
      v-bind="$attrs"
      :id="id"
      :aria-invalid="invalid || undefined"
      :status="validationState(invalid)"
      :aria-describedby="ariaDescribedby"
      :disabled="disabled || readonly"
      :size="antSize"
      :value="pickerValue"
      :format="resolvedFormat"
      :value-format="resolvedFormat"
      :placeholder="placeholder"
      :allow-clear="clearable"
      :hour-step="hourStep"
      :minute-step="minuteStep"
      :second-step="secondStep"
      :show-now="showNow"
      :input-read-only="inputReadOnly"
      :bordered="bordered"
      :placement="placement"
      style="width: 100%"
      @update:value="update"
    />
  </NativeConfigProvider>
</template>
