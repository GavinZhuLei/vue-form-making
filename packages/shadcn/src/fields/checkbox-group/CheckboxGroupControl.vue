<script setup lang="ts" generic="V extends string | number">
import { computed } from 'vue'
import { CheckboxGroup, type CheckboxGroupOption } from '@form-making/ui'

/**
 * 多选组控件. 不含 FormItem, 由外层统一包裹.
 *
 * options 采用 [{ label, value, description?, disabled? }]; value 只支持 string / number.
 * modelValue 是数组 (选中项 value 的集合), 空选为 []. description 由 ui 的 CheckboxGroup 逐项渲染.
 */
const props = defineProps<{
  modelValue?: V[]
  id?: string
  invalid?: boolean
  options?: CheckboxGroupOption<V>[]
  orientation?: 'vertical' | 'horizontal'
  disabled?: boolean
  size?: 'xs' | 'sm' | 'md' | 'lg'
  ariaDescribedby?: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', v: V[]): void
}>()

const modelValue = computed<V[]>(() => props.modelValue ?? [])
const options = computed<CheckboxGroupOption<V>[]>(() => props.options ?? [])

function onUpdate(v: unknown): void {
  emit('update:modelValue', (Array.isArray(v) ? v : []) as V[])
}
</script>

<template>
  <CheckboxGroup
    :id="id"
    :aria-invalid="invalid || undefined"
    :model-value="modelValue"
    :options="options"
    :orientation="orientation ?? 'vertical'"
    :disabled="disabled ?? false"
    :size="size"
    :aria-describedby="ariaDescribedby"
    @update:model-value="onUpdate"
  />
</template>
