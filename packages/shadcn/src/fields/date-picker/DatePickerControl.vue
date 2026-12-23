<script setup lang="ts">
import { useForwardMethods } from '@form-making/renderer/shared'
import {
  DatePicker,
  type DatePickerKind,
  type DatePickerModelValue,
  type DatePickerPreset,
  type DatePickerShowTimeOptions,
  type PickerPlacement,
  type PickerScalar,
  type UiSize,
} from '@form-making/ui'

/**
 * 日期选择器控件. 不含 FormItem, 由外层 FormRenderer / DesignerCanvas 统一包裹.
 *
 * disabled 由字段的 state.disabled 注入；其余配置均来自字段 props.
 */
withDefaults(
  defineProps<{
    modelValue?: DatePickerModelValue
    id?: string
    invalid?: boolean
    mode?: 'single' | 'multiple'
    picker?: DatePickerKind
    showTime?: boolean | DatePickerShowTimeOptions
    format?: string
    valueFormat?: string | 'timestamp'
    minDate?: PickerScalar
    maxDate?: PickerScalar
    presets?: ReadonlyArray<DatePickerPreset>
    placeholder?: string
    allowClear?: boolean
    readonly?: boolean
    disabled?: boolean
    size?: UiSize
    placement?: PickerPlacement
    needConfirm?: boolean
    maxTagCount?: number
    ariaDescribedby?: string
  }>(),
  {
    modelValue: null,
    id: undefined,
    mode: 'single',
    picker: 'date',
    showTime: false,
    format: undefined,
    valueFormat: undefined,
    minDate: undefined,
    maxDate: undefined,

    presets: () => [],

    placeholder: undefined,
    allowClear: false,
    readonly: false,
    disabled: false,
    size: undefined,
    placement: 'bottom-start',
    needConfirm: undefined,
    maxTagCount: 1,
    ariaDescribedby: undefined,
  },
)

const emit = defineEmits<{
  (event: 'update:modelValue', value: DatePickerModelValue): void
}>()

const controlRef = useForwardMethods()
</script>

<template>
  <DatePicker
    :id="id"
    :ref="controlRef"
    :model-value="modelValue"
    :mode="mode === 'multiple' ? 'multiple' : 'single'"
    :picker="picker"
    :show-time="mode !== 'multiple' && showTime"
    :format="format"
    :value-format="valueFormat"
    :min-date="minDate"
    :max-date="maxDate"
    :presets="presets"
    :placeholder="placeholder"
    :allow-clear="allowClear"
    :readonly="readonly"
    :disabled="disabled"
    :size="size"
    :placement="placement"
    :need-confirm="needConfirm"
    :max-tag-count="maxTagCount"
    :aria-invalid="invalid || undefined"
    :aria-describedby="ariaDescribedby"
    @update:model-value="(value) => emit('update:modelValue', value)"
  />
</template>
