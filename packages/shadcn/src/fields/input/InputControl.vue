<script setup lang="ts">
import { useForwardMethods } from '@form-making/renderer/shared'
import { computed } from 'vue'
import { Input, type AutosizeProp } from '@form-making/ui'

/**
 * 单行文本控件. 不包含 FormItem;
 * 由外层 FormRenderer / DesignerCanvas 用 FormItem 包裹.
 *
 * placeholder 是控件自身 props. 这里保留 placeholder / type / maxLength / disabled / readonly / size /
 * inlineStart / inlineEnd / blockStart / blockEnd 作为具名 prop 以获得类型提示.
 */
type InputType = 'text' | 'password' | 'textarea'
type Size = 'xs' | 'sm' | 'md' | 'lg'

const props = withDefaults(
  defineProps<{
    modelValue?: string | number | null
    id?: string
    invalid?: boolean
    type?: InputType
    placeholder?: string
    disabled?: boolean
    readonly?: boolean
    maxLength?: number
    minLength?: number
    clearable?: boolean
    showCount?: boolean
    autofocus?: boolean
    rows?: number
    autosize?: AutosizeProp
    size?: Size
    inlineStart?: string
    inlineEnd?: string
    blockStart?: string
    blockEnd?: string
    ariaDescribedby?: string
  }>(),
  {
    modelValue: '',
    id: undefined,
    type: 'text',
    placeholder: undefined,
    disabled: false,
    readonly: false,
    maxLength: undefined,
    minLength: undefined,
    clearable: false,
    showCount: false,
    autofocus: false,
    rows: undefined,
    autosize: false,
    size: undefined,
    inlineStart: '',
    inlineEnd: '',
    blockStart: '',
    blockEnd: '',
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
    :type="type"
    :placeholder="placeholder"
    :disabled="disabled"
    :readonly="readonly"
    :size="size"
    :aria-describedby="ariaDescribedby"
    :maxlength="maxLength"
    :minlength="minLength"
    :clearable="clearable"
    :show-count="showCount"
    :autofocus="autofocus"
    :rows="rows"
    :autosize="autosize"
    :inline-start="inlineStart"
    :inline-end="inlineEnd"
    :block-start="blockStart"
    :block-end="blockEnd"
    @update:model-value="(v) => (value = v)"
    @blur="(e) => emit('blur', e)"
  />
</template>
