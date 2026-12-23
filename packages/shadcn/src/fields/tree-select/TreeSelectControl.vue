<script setup lang="ts">
import { useForwardMethods } from '@form-making/renderer/shared'
import { computed } from 'vue'
import { TreeSelect, type TreeNode } from '@form-making/ui'

defineOptions({ name: 'TreeSelectControl' })

const props = defineProps<{
  modelValue?: string | number | Array<string | number> | null
  id?: string
  invalid?: boolean
  items?: TreeNode[]
  options?: TreeNode[]
  placeholder?: string
  disabled?: boolean
  multiple?: boolean
  checkStrictly?: boolean
  filterable?: boolean
  clearable?: boolean
  showIcon?: boolean
  defaultExpandAll?: boolean
  maxTagCount?: number
  size?: 'xs' | 'sm' | 'md' | 'lg'
  ariaDescribedby?: string
}>()

const emit = defineEmits<{
  (event: 'update:modelValue', value: typeof props.modelValue): void
  (event: 'blur'): void
}>()

const modelValue = computed(() => {
  if (props.multiple) {
    const value = props.modelValue

    return Array.isArray(value) ? value : value == null ? [] : [value]
  }

  const value = props.modelValue

  return Array.isArray(value) ? (value[0] ?? null) : (value ?? null)
})
const items = computed(() => props.options ?? props.items ?? [])

const controlRef = useForwardMethods()
</script>

<template>
  <TreeSelect
    :id="id"
    :ref="controlRef"
    :aria-invalid="invalid || undefined"
    :model-value="modelValue as never"
    :items="items"
    :placeholder="placeholder"
    :disabled="disabled"
    :multiple="multiple"
    :check-strictly="checkStrictly"
    :filterable="filterable"
    :clearable="clearable"
    :show-icon="showIcon"
    :default-expand-all="defaultExpandAll"
    :max-tag-count="maxTagCount"
    :size="size"
    :aria-describedby="ariaDescribedby"
    @update:model-value="(value) => emit('update:modelValue', value)"
    @blur="emit('blur')"
  />
</template>
