<script setup lang="ts" generic="V extends string | number">
import { useForwardMethods } from '@form-making/renderer/shared'
import { computed } from 'vue'
import { Select, type SelectMode, type SelectOptionsProp } from '@form-making/ui'

/**
 * 下拉选择控件. 不含 FormItem, 由外层统一包裹.
 *
 * options 采用 [{ label, value }]; value 只支持 string / number。
 * 单选空值为 null，多选空值为 []。
 */
const props = defineProps<{
  modelValue?: V | V[] | null
  id?: string
  invalid?: boolean
  options?: SelectOptionsProp<V>
  placeholder?: string
  disabled?: boolean
  mode?: SelectMode | null
  clearable?: boolean
  maxCount?: number
  maxTagCount?: number
  tokenSeparators?: string[]
  size?: 'xs' | 'sm' | 'md' | 'lg'
  ariaDescribedby?: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', v: V | V[] | null): void
  (e: 'blur', event: FocusEvent): void
}>()

const modelValue = computed<V | V[] | null>(() => {
  if (props.mode === 'multiple' || props.mode === 'tags') {
    if (Array.isArray(props.modelValue)) return props.modelValue

    return props.modelValue === null || props.modelValue === undefined ? [] : [props.modelValue]
  }
  if (Array.isArray(props.modelValue)) return props.modelValue[0] ?? null

  return props.modelValue ?? null
})
const mode = computed<SelectMode | undefined>(() => props.mode ?? undefined)
const clearable = computed(
  () => props.mode === 'multiple' || props.mode === 'tags' || Boolean(props.clearable),
)
const options = computed<SelectOptionsProp<V>>(
  () => props.options ?? ([] as unknown as SelectOptionsProp<V>),
)

function onUpdate(v: unknown): void {
  if (props.mode === 'multiple' || props.mode === 'tags') {
    emit('update:modelValue', (Array.isArray(v) ? v : []) as V[])

    return
  }

  emit('update:modelValue', (Array.isArray(v) ? (v[0] ?? null) : (v ?? null)) as V | null)
}

const controlRef = useForwardMethods()
</script>

<template>
  <Select
    :id="id"
    :ref="controlRef"
    :aria-invalid="invalid || undefined"
    :model-value="modelValue as V[]"
    :options="options"
    :placeholder="placeholder"
    :disabled="disabled ?? false"
    :mode="mode"
    :clearable="clearable"
    :max-count="maxCount"
    :max-tag-count="maxTagCount"
    :token-separators="tokenSeparators"
    :size="size"
    :aria-describedby="ariaDescribedby"
    @update:model-value="onUpdate"
  />
</template>
