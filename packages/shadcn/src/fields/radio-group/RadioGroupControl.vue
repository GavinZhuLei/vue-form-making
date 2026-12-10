<script setup lang="ts" generic="V extends string | number">
import { computed } from 'vue'
import { RadioGroup, type RadioGroupOption, type RadioGroupVariant } from '@form-making/ui'

/**
 * 单选组控件. 不含 FormItem, 由外层统一包裹.
 *
 * options 采用 [{ label, value, description?, disabled? }]; value 只支持 string / number,
 * 空值语义走 null. description 由 ui 的 RadioGroup 逐项渲染.
 */
const props = defineProps<{
  modelValue?: V | null
  id?: string
  invalid?: boolean
  options?: RadioGroupOption<V>[]
  variant?: RadioGroupVariant
  orientation?: 'vertical' | 'horizontal'
  disabled?: boolean
  size?: 'xs' | 'sm' | 'md' | 'lg'
  ariaDescribedby?: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', v: V | null): void
}>()

const modelValue = computed<V | null>(() => props.modelValue ?? null)
const options = computed<RadioGroupOption<V>[]>(() => props.options ?? [])
const orientation = computed(
  () => props.orientation ?? (props.variant === 'segmented' ? 'horizontal' : 'vertical'),
)

function onUpdate(v: unknown): void {
  emit('update:modelValue', (v ?? null) as V | null)
}
</script>

<template>
  <RadioGroup
    :id="id"
    :aria-invalid="invalid || undefined"
    :model-value="modelValue"
    :options="options"
    :variant="variant"
    :orientation="orientation"
    :disabled="disabled ?? false"
    :size="size"
    :aria-describedby="ariaDescribedby"
    @update:model-value="onUpdate"
  />
</template>
