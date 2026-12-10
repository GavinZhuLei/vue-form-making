<script setup lang="ts">
import { ElConfigProvider } from 'element-plus/es/components/config-provider/index'
import { useElementLocale } from '../../utils/useElementLocale'
import { ElCheckbox } from 'element-plus/es/components/checkbox/index'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-config-provider.css'
import 'element-plus/theme-chalk/el-checkbox.css'
import type { CheckboxFieldProps } from './types'
import { elementSizes } from '../../utils/size'

defineOptions({ name: 'CheckboxControl', inheritAttrs: false })

defineProps<
  Omit<CheckboxFieldProps, 'defaultValue'> & {
    id?: string
    invalid?: boolean
    disabled?: boolean
    ariaDescribedby?: string
    modelValue?: boolean
  }
>()

const elementLocale = useElementLocale()

const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()
</script>

<template>
  <ElConfigProvider :locale="elementLocale">
    <ElCheckbox
      v-bind="$attrs"
      :id="id"
      :aria-invalid="invalid || undefined"
      :disabled="disabled"
      :aria-describedby="ariaDescribedby"
      :size="elementSizes[size ?? 'md']"
      :model-value="modelValue ?? false"
      :label="label"
      :border="border"
      @update:model-value="emit('update:modelValue', $event as boolean)"
      >{{ label }}</ElCheckbox
    >
  </ElConfigProvider>
</template>
