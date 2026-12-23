<script setup lang="ts">
import { useForwardMethods } from '@form-making/renderer/shared'
import { useElementValidation } from '../../utils/useElementValidation'

import { ElConfigProvider } from 'element-plus/es/components/config-provider/index'
import { useElementLocale } from '../../utils/useElementLocale'
import { ElInputNumber } from 'element-plus/es/components/input-number/index'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-config-provider.css'
import 'element-plus/theme-chalk/el-input.css'
import 'element-plus/theme-chalk/el-input-number.css'
import type { NumberInputFieldProps } from './types'
import { elementSizes } from '../../utils/size'

defineOptions({ name: 'NumberInputControl', inheritAttrs: false })

withDefaults(
  defineProps<
    Omit<NumberInputFieldProps, 'defaultValue'> & {
      id?: string
      invalid?: boolean
      disabled?: boolean
      ariaDescribedby?: string
      modelValue?: number | null
    }
  >(),
  {
    id: undefined,
    ariaDescribedby: undefined,
    modelValue: undefined,
    controls: true,
  },
)

const elementLocale = useElementLocale()

const emit = defineEmits<{ 'update:modelValue': [value: number | null] }>()

const validationState = useElementValidation()

const controlRef = useForwardMethods()
</script>

<template>
  <ElConfigProvider :locale="elementLocale">
    <ElInputNumber
      v-bind="$attrs"
      :id="id"
      :ref="controlRef"
      :aria-invalid="invalid || undefined"
      :class="validationState(invalid)"
      :disabled="disabled"
      :aria-describedby="ariaDescribedby"
      :size="elementSizes[size ?? 'md']"
      :model-value="modelValue"
      :min="min"
      :max="max"
      :step="step ?? 1"
      :stepStrictly="stepStrictly"
      :precision="precision"
      :controls="controls ?? true"
      :controlsPosition="controlsPosition"
      :placeholder="placeholder"
      :readonly="readonly"
      style="width: 100%"
      @update:model-value="emit('update:modelValue', $event ?? null)"
    />
  </ElConfigProvider>
</template>
