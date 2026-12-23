<script setup lang="ts">
import { useForwardMethods } from '@form-making/renderer/shared'
import { computed } from 'vue'
import { Input, type AutosizeProp } from '@form-making/ui'

/**
 * 多行文本控件. 不含 FormItem; 由外层 FormRenderer / DesignerCanvas 用 FormItem 包裹.
 *
 * 复用 ui 层 <Input type="textarea"> 的全部能力 (原生 textarea / autosize / rows /
 * blockStart / blockEnd / showCount / clearable). 这里固定 type='textarea', 不暴露
 * type / inlineStart / inlineEnd (那些是单行文本的能力, 与多行无关).
 */
type Size = 'xs' | 'sm' | 'md' | 'lg'

const props = withDefaults(
  defineProps<{
    modelValue?: string | number | null
    id?: string
    invalid?: boolean
    placeholder?: string
    disabled?: boolean
    readonly?: boolean
    rows?: number
    autosize?: AutosizeProp
    clearable?: boolean
    showCount?: boolean
    autofocus?: boolean
    maxLength?: number
    minLength?: number
    blockStart?: string
    blockEnd?: string
    size?: Size
    ariaDescribedby?: string
  }>(),
  {
    modelValue: '',
    id: undefined,
    placeholder: undefined,
    disabled: false,
    readonly: false,
    rows: undefined,
    autosize: false,
    clearable: false,
    showCount: false,
    autofocus: false,
    maxLength: undefined,
    minLength: undefined,
    blockStart: '',
    blockEnd: '',
    size: undefined,
    ariaDescribedby: undefined,
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void
  (e: 'blur', event: FocusEvent): void
}>()

const value = computed<string | number>({
  get: () => (props.modelValue ?? '') as string | number,

  set: (next) => emit('update:modelValue', next),
})

const controlRef = useForwardMethods()
</script>

<template>
  <Input
    :id="id"
    :ref="controlRef"
    :aria-invalid="invalid || undefined"
    :model-value="value"
    type="textarea"
    :placeholder="placeholder"
    :disabled="disabled"
    :readonly="readonly"
    :size="size"
    :aria-describedby="ariaDescribedby"
    :rows="rows"
    :autosize="autosize"
    :maxlength="maxLength"
    :minlength="minLength"
    :clearable="clearable"
    :show-count="showCount"
    :autofocus="autofocus"
    :block-start="blockStart"
    :block-end="blockEnd"
    @update:model-value="(v) => (value = v)"
    @blur="(e) => emit('blur', e)"
  />
</template>
