<script setup lang="ts">
import { useForwardMethods } from '@form-making/renderer/shared'
import { ColorPicker, type ColorPickerFormat, type ColorPickerSize } from '@form-making/ui'

/**
 * 颜色选择器控件. 不含 FormItem, 由外层 FormRenderer / DesignerCanvas 统一包裹.
 *
 * disabled 由字段的 state.disabled 注入；其余配置均来自字段 props.
 */
withDefaults(
  defineProps<{
    modelValue?: string | null
    defaultValue?: string
    id?: string
    invalid?: boolean
    format?: ColorPickerFormat
    allowClear?: boolean
    disabledAlpha?: boolean
    disabledFormat?: boolean
    disabled?: boolean
    showText?: boolean
    showArrow?: boolean
    showPreview?: boolean
    size?: ColorPickerSize
    ariaDescribedby?: string
  }>(),
  {
    modelValue: undefined,
    defaultValue: '#1677ff',
    id: undefined,
    format: 'hex',
    allowClear: true,
    disabledAlpha: false,
    disabledFormat: false,
    disabled: false,
    showText: true,
    showArrow: false,
    showPreview: true,
    size: undefined,
    ariaDescribedby: undefined,
  },
)

const emit = defineEmits<{
  (event: 'update:modelValue', value: string | null): void
}>()

const controlRef = useForwardMethods()
</script>

<template>
  <ColorPicker
    :id="id"
    :ref="controlRef"
    :aria-invalid="invalid || undefined"
    :model-value="modelValue"
    :default-value="defaultValue"
    :format="format"
    :allow-clear="allowClear"
    :disabled-alpha="disabledAlpha"
    :disabled-format="disabledFormat"
    :disabled="disabled"
    :show-text="showText"
    :show-arrow="showArrow"
    :show-preview="showPreview"
    :size="size"
    :aria-describedby="ariaDescribedby"
    @update:model-value="(value) => emit('update:modelValue', value)"
  />
</template>
