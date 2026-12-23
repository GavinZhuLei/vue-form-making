<script setup lang="ts">
import { useForwardMethods } from '@form-making/renderer/shared'
import { useElementValidation } from '../../utils/useElementValidation'

import { ElConfigProvider } from 'element-plus/es/components/config-provider/index'
import { useElementLocale } from '../../utils/useElementLocale'
import { ElInput } from 'element-plus/es/components/input/index'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-config-provider.css'
import 'element-plus/theme-chalk/el-input.css'
import type { TextareaFieldProps } from './types'
import { elementSizes } from '../../utils/size'

defineOptions({ name: 'TextareaControl', inheritAttrs: false })

defineProps<
  Omit<TextareaFieldProps, 'defaultValue'> & {
    id?: string
    invalid?: boolean
    disabled?: boolean
    ariaDescribedby?: string
    modelValue?: string
  }
>()

const elementLocale = useElementLocale()

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

const validationState = useElementValidation()

const controlRef = useForwardMethods()
</script>

<template>
  <ElConfigProvider :locale="elementLocale">
    <ElInput
      v-bind="$attrs"
      :id="id"
      :ref="controlRef"
      :aria-invalid="invalid || undefined"
      :class="validationState(invalid)"
      :disabled="disabled"
      :aria-describedby="ariaDescribedby"
      :size="elementSizes[size ?? 'md']"
      type="textarea"
      :model-value="modelValue ?? ''"
      :placeholder="placeholder"
      :rows="rows"
      :autosize="autosize"
      :minlength="minLength"
      :maxlength="maxLength"
      :showWordLimit="showWordLimit"
      :readonly="readonly"
      style="width: 100%"
      @update:model-value="emit('update:modelValue', $event)"
    />
  </ElConfigProvider>
</template>
