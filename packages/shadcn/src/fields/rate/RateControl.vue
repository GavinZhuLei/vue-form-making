<script setup lang="ts">
import { Rate, type RateSize } from '@form-making/ui'

/**
 * 评分控件. 不含 FormItem, 由外层 FormRenderer / DesignerCanvas 统一包裹.
 *
 * disabled 由字段的 state.disabled 注入；readonly 是评分自身的只读展示配置，
 * 会保留正常的星星颜色但关闭鼠标和键盘交互.
 */
withDefaults(
  defineProps<{
    modelValue?: number | null
    defaultValue?: number | null
    id?: string
    invalid?: boolean
    count?: number
    allowClear?: boolean
    allowHalf?: boolean
    disabled?: boolean
    readonly?: boolean
    readOnly?: boolean
    size?: RateSize
    ariaDescribedby?: string
  }>(),
  {
    modelValue: undefined,
    defaultValue: 0,
    id: undefined,
    count: 5,
    allowClear: true,
    allowHalf: false,
    disabled: false,
    readonly: false,
    readOnly: false,
    size: undefined,
    ariaDescribedby: undefined,
  },
)

const emit = defineEmits<{
  (event: 'update:modelValue', value: number): void
}>()
</script>

<template>
  <Rate
    :id="id"
    :aria-invalid="invalid || undefined"
    data-form-title-align
    :model-value="modelValue"
    :default-value="defaultValue"
    :count="count"
    :allow-clear="allowClear"
    :allow-half="allowHalf"
    :disabled="disabled"
    :readonly="readonly"
    :read-only="readOnly"
    :size="size"
    :aria-describedby="ariaDescribedby"
    @update:model-value="(value) => emit('update:modelValue', value)"
  />
</template>
