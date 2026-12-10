<script setup lang="ts">
import { useAntValidation } from '../../utils/useAntValidation'

import { computed, ref, useAttrs } from 'vue'
import dayjs from 'dayjs'
import { dateFormat } from '../../utils/date-value'
import NativeDatePicker from 'ant-design-vue/es/date-picker'
import NativeConfigProvider from 'ant-design-vue/es/config-provider'
import { useAntTheme, useAntSize } from '../../utils/useAntTheme'
import { useAntLocale } from '../../utils/useAntLocale'
import type { DateRangePickerFieldProps } from './types'

defineOptions({ name: 'DateRangePickerControl', inheritAttrs: false })

const NativeRangePicker = NativeDatePicker.RangePicker

const props = withDefaults(
  defineProps<
    Omit<DateRangePickerFieldProps, 'defaultValue'> & {
      id?: string
      invalid?: boolean
      disabled?: boolean
      ariaDescribedby?: string
      modelValue?: [string, string] | null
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
  },
)

const attrs = useAttrs()

const defaultOpen = attrs.defaultOpen ?? attrs['default-open']

const internalOpen = ref(defaultOpen === true || defaultOpen === '')
const pickerOpen = computed(() =>
  typeof attrs.open === 'boolean' ? attrs.open : attrs.open === '' ? true : internalOpen.value,
)

const antTheme = useAntTheme()
const antLocale = useAntLocale()
const antSize = useAntSize(() => props.size)

const emit = defineEmits<{ 'update:modelValue': [value: [string, string] | null] }>()

function update(value: unknown) {
  if (props.readonly || props.disabled) return

  emit('update:modelValue', (value ?? null) as [string, string] | null)
}

const resolvedFormat = computed(() => dateFormat(props.type ?? 'date', props.format))
const rangePlaceholder = computed<[string, string] | undefined>(() =>
  props.startPlaceholder || props.endPlaceholder || props.placeholder
    ? [
        props.startPlaceholder ?? props.placeholder ?? '',
        props.endPlaceholder ?? props.placeholder ?? '',
      ]
    : undefined,
)
// 仅在原生控件内部使用日期对象，表单数据仍保留字符串。
const pickerValue = computed<[dayjs.Dayjs, dayjs.Dayjs] | undefined>(() => {
  if (!props.modelValue) return undefined

  const locale = antLocale.value.locale.startsWith('zh') ? 'zh-cn' : 'en'

  const parse = (value: string) =>
    [locale, locale === 'en' ? 'zh-cn' : 'en']
      .map((language) => dayjs(value, resolvedFormat.value, language, true))
      .find((date) => date.isValid())
      ?.locale(locale)

  const start = parse(props.modelValue[0])
  const end = parse(props.modelValue[1])

  return start && end ? [start, end] : undefined
})

const validationState = useAntValidation()
</script>

<template>
  <NativeConfigProvider :theme="antTheme" :locale="antLocale">
    <!-- 原生 RangePicker 的文本缓存未监听语言；仅切换语言时重建内部控件，保留宿主值和浮层开关。 -->
    <NativeRangePicker
      v-bind="$attrs"
      :id="id"
      :key="antLocale.locale"
      :aria-invalid="invalid || undefined"
      :status="validationState(invalid)"
      :aria-describedby="ariaDescribedby"
      :disabled="disabled || readonly"
      :size="antSize"
      :value="pickerValue"
      :open="pickerOpen"
      :picker="type === 'monthrange' ? 'month' : 'date'"
      :show-time="type === 'datetimerange'"
      :format="resolvedFormat"
      :value-format="resolvedFormat"
      :placeholder="rangePlaceholder"
      :allow-clear="clearable"
      :separator="separator"
      :input-read-only="inputReadOnly"
      :bordered="bordered"
      :placement="placement"
      style="width: 100%"
      @update:value="update"
      @update:open="internalOpen = $event"
    />
  </NativeConfigProvider>
</template>
