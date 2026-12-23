<script setup lang="ts">
import { useForwardMethods } from '@form-making/renderer/shared'
import { useElementValidation } from '../../utils/useElementValidation'

import { ElInput } from 'element-plus/es/components/input/index'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-input.css'
import { elementSizes, type FieldSize } from '../../utils/size'

withDefaults(
  defineProps<{
    modelValue?: string | number | null
    id?: string
    invalid?: boolean
    type?: 'text' | 'password' | 'textarea'
    placeholder?: string
    disabled?: boolean
    readonly?: boolean
    maxLength?: number
    minLength?: number
    clearable?: boolean
    showWordLimit?: boolean
    showPassword?: boolean
    autofocus?: boolean
    rows?: number
    autosize?: boolean | { minRows?: number; maxRows?: number }
    inlineStart?: string
    inlineEnd?: string
    size?: FieldSize
  }>(),
  {
    modelValue: '',
    id: undefined,
    type: 'text',
    placeholder: undefined,
    maxLength: undefined,
    minLength: undefined,
    rows: undefined,
    autosize: false,
    inlineStart: '',
    inlineEnd: '',
    size: 'md',
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  blur: [event: FocusEvent]
}>()

const validationState = useElementValidation()

const controlRef = useForwardMethods({ exclude: ['resizeTextarea'] })
</script>

<template>
  <ElInput
    :id="id"
    :ref="controlRef"
    :aria-invalid="invalid || undefined"
    :class="validationState(invalid)"
    :model-value="modelValue ?? ''"
    :type="type"
    :placeholder="placeholder"
    :disabled="disabled"
    :readonly="readonly"
    :maxlength="maxLength"
    :minlength="minLength"
    :clearable="clearable"
    :show-word-limit="showWordLimit && type !== 'password' && (maxLength ?? 0) > 0"
    :show-password="showPassword && type === 'password'"
    :autofocus="autofocus"
    :rows="rows"
    :autosize="autosize"
    :size="elementSizes[size]"
    @update:model-value="emit('update:modelValue', $event)"
    @blur="emit('blur', $event)"
  >
    <template v-if="type !== 'textarea' && inlineStart" #prepend>{{ inlineStart }}</template>
    <template v-if="type !== 'textarea' && inlineEnd" #append>{{ inlineEnd }}</template>
  </ElInput>
</template>
