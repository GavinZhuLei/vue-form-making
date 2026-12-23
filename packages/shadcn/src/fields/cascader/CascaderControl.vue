<script setup lang="ts">
import { useForwardMethods } from '@form-making/renderer/shared'
import { computed } from 'vue'
import { Cascader, type CascaderOption } from '@form-making/ui'

defineOptions({ name: 'CascaderControl' })

const props = defineProps<{
  modelValue?: string | number | Array<string | number> | Array<Array<string | number>> | null
  id?: string
  invalid?: boolean
  options?: CascaderOption[]
  placeholder?: string
  disabled?: boolean
  multiple?: boolean
  emitPath?: boolean
  checkStrictly?: boolean
  changeOnSelect?: boolean
  filterable?: boolean
  clearable?: boolean
  maxTagCount?: number
  size?: 'xs' | 'sm' | 'md' | 'lg'
  ariaDescribedby?: string
}>()

const emit = defineEmits<{
  (event: 'update:modelValue', value: typeof props.modelValue): void
  (event: 'blur'): void
}>()

const modelValue = computed(() => {
  const value = props.modelValue
  if (props.multiple) {
    if (!Array.isArray(value)) return []

    return value
  }

  return value ?? null
})

const controlRef = useForwardMethods()
</script>

<template>
  <Cascader
    :id="id"
    :ref="controlRef"
    :aria-invalid="invalid || undefined"
    :model-value="modelValue as never"
    :options="options ?? []"
    :placeholder="placeholder"
    :disabled="disabled"
    :multiple="multiple"
    :emit-path="emitPath"
    :check-strictly="checkStrictly"
    :change-on-select="changeOnSelect"
    :filterable="filterable"
    :clearable="clearable"
    :max-tag-count="maxTagCount"
    :size="size"
    :aria-describedby="ariaDescribedby"
    @update:model-value="(value) => emit('update:modelValue', value)"
    @blur="emit('blur')"
  />
</template>
