<script setup lang="ts">
import { useForwardMethods } from '@form-making/renderer/shared'
import { computed } from 'vue'
import { CONTROL_TEXT_SIZE_CLASS, Switch, useConfigProvider, type UiSize } from '@form-making/ui'

/**
 * 开关控件. 不含 FormItem, 由外层统一包裹.
 *
 * - label: 开关右侧文字; 不传时只渲染开关本身.
 * - 控件自身的补充说明走 meta.helpText (帮助文案), 由 FormItem 在控件下方统一渲染,
 *   不在本控件内重复实现.
 * modelValue 为 boolean (trueValue / falseValue 默认 true / false).
 */
const props = withDefaults(
  defineProps<{
    modelValue?: boolean
    id?: string
    invalid?: boolean
    label?: string
    disabled?: boolean
    size?: UiSize
    trueValue?: boolean
    falseValue?: boolean
    ariaDescribedby?: string
  }>(),
  {
    modelValue: false,
    id: undefined,
    label: undefined,
    disabled: false,
    size: undefined,
    trueValue: true,
    falseValue: false,
    ariaDescribedby: undefined,
  },
)

const { size: contextSize } = useConfigProvider()

const textSizeClass = computed(() => CONTROL_TEXT_SIZE_CLASS[props.size ?? contextSize.value])

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
}>()

function onUpdate(value: unknown): void {
  // reka-ui Switch 按 trueValue / falseValue 切换; 归一为 boolean.
  emit('update:modelValue', value === props.trueValue ? true : false)
}

const controlRef = useForwardMethods()
</script>

<template>
  <label
    data-form-title-align
    class="inline-flex items-center gap-2"
    :class="disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'"
  >
    <Switch
      :id="id"
      :ref="controlRef"
      :aria-invalid="invalid || undefined"
      :model-value="modelValue"
      :disabled="disabled"
      :size="size"
      :true-value="trueValue"
      :false-value="falseValue"
      :aria-describedby="ariaDescribedby"
      :aria-label="label"
      @update:model-value="onUpdate"
    />
    <span v-if="label" class="fm-control-text text-foreground" :class="textSizeClass">{{
      label
    }}</span>
  </label>
</template>
