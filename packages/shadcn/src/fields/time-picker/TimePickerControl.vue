<script setup lang="ts">
import { useForwardMethods } from '@form-making/renderer/shared'
import {
  TimePicker,
  type PickerPlacement,
  type TimePickerModelValue,
  type UiSize,
} from '@form-making/ui'

/**
 * 时间选择器控件. 不含 FormItem, 由外层 FormRenderer / DesignerCanvas 统一包裹.
 *
 * disabled 由字段的 state.disabled 注入；其余配置均来自字段 props.
 */
withDefaults(
  defineProps<{
    modelValue?: TimePickerModelValue
    id?: string
    invalid?: boolean
    format?: string
    valueFormat?: string
    hourCycle?: 12 | 24
    hourStep?: number
    minuteStep?: number
    secondStep?: number
    showNow?: boolean
    allowClear?: boolean
    readonly?: boolean
    disabled?: boolean
    size?: UiSize
    placeholder?: string
    placement?: PickerPlacement
    needConfirm?: boolean
    ariaDescribedby?: string
  }>(),
  {
    modelValue: null,
    id: undefined,
    format: undefined,
    valueFormat: undefined,
    hourCycle: 24,
    hourStep: 1,
    minuteStep: 1,
    secondStep: 1,
    showNow: true,
    allowClear: false,
    readonly: false,
    disabled: false,
    size: undefined,
    placeholder: undefined,
    placement: 'bottom-start',
    needConfirm: undefined,
    ariaDescribedby: undefined,
  },
)

const emit = defineEmits<{
  (event: 'update:modelValue', value: TimePickerModelValue): void
}>()

const controlRef = useForwardMethods()
</script>

<template>
  <TimePicker
    :id="id"
    :ref="controlRef"
    :model-value="modelValue"
    :format="format"
    :value-format="valueFormat"
    :hour-cycle="hourCycle"
    :hour-step="hourStep"
    :minute-step="minuteStep"
    :second-step="secondStep"
    :show-now="showNow"
    :allow-clear="allowClear"
    :readonly="readonly"
    :disabled="disabled"
    :size="size"
    :placeholder="placeholder"
    :placement="placement"
    :need-confirm="needConfirm"
    :aria-invalid="invalid || undefined"
    :aria-describedby="ariaDescribedby"
    @update:model-value="(value) => emit('update:modelValue', value)"
  />
</template>
