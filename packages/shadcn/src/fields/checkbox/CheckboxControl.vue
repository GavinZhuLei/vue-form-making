<script setup lang="ts">
import { computed } from 'vue'
import { Checkbox, CONTROL_TEXT_SIZE_CLASS, useConfigProvider, type UiSize } from '@form-making/ui'

/**
 * 单个勾选框控件. 不含 FormItem, 由外层统一包裹.
 *
 * 与 checkboxGroup 的区别: 这里是单个 boolean 值, 用于 "是否同意条款" 之类单一声明.
 * - label: 勾选框右侧文字.
 * - description: 勾选框下方的描述说明, 与 label 文字左对齐 (缩进到 checkbox 右侧,
 *   对齐方式与 checkboxGroup 的 option.description 一致); 与 FormItem 的
 *   meta.description 不同 (那是外层标题下方的字段级说明).
 * 勾选框与文字列的首行垂直居中，正文换行和说明继续向下排布。
 * modelValue 为 boolean (trueValue / falseValue 默认 true / false).
 */
const props = withDefaults(
  defineProps<{
    modelValue?: boolean
    id?: string
    invalid?: boolean
    label?: string
    description?: string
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
    description: undefined,
    disabled: false,
    size: undefined,
    trueValue: true,
    falseValue: false,
    ariaDescribedby: undefined,
  },
)

const { size: contextSize } = useConfigProvider()

const textSizeClass = computed(() => CONTROL_TEXT_SIZE_CLASS[props.size ?? contextSize.value])
const firstLineClass = computed(() => {
  if (props.label) return ['fm-control-text-anchor fm-control-text', textSizeClass.value]
  if (props.description) return 'fm-control-text-anchor text-xs leading-snug'

  return 'grid shrink-0 mt-px'
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
}>()

function onUpdate(value: unknown): void {
  // reka-ui Checkbox 在点击时按 trueValue / falseValue 切换; 这里归一为 boolean.
  emit('update:modelValue', value === props.trueValue ? true : false)
}
</script>

<template>
  <label
    data-form-title-align
    class="flex gap-2"
    :class="disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'"
  >
    <span :class="firstLineClass">
      <Checkbox
        :id="id"
        :aria-invalid="invalid || undefined"
        data-form-title-anchor
        :model-value="modelValue"
        :disabled="disabled"
        :size="size"
        :true-value="trueValue"
        :false-value="falseValue"
        :aria-describedby="ariaDescribedby"
        :aria-label="label"
        @update:model-value="onUpdate"
      />
    </span>
    <span v-if="label || description" class="flex flex-col gap-1">
      <span v-if="label" class="fm-control-text font-medium text-foreground" :class="textSizeClass">
        {{ label }}
      </span>
      <span v-if="description" class="text-xs leading-snug text-muted-foreground">
        {{ description }}
      </span>
    </span>
  </label>
</template>
