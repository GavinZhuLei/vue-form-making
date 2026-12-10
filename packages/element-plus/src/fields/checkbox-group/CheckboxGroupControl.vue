<script setup lang="ts">
import { ElConfigProvider } from 'element-plus/es/components/config-provider/index'
import { useElementLocale } from '../../utils/useElementLocale'
import {
  ElCheckboxGroup,
  ElCheckbox,
  ElCheckboxButton,
} from 'element-plus/es/components/checkbox/index'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-config-provider.css'
import 'element-plus/theme-chalk/el-checkbox.css'
import 'element-plus/theme-chalk/el-checkbox-group.css'
import 'element-plus/theme-chalk/el-checkbox-button.css'
import type { CheckboxGroupFieldProps } from './types'
import { elementSizes } from '../../utils/size'
import type { OptionValue } from '../../utils/options'

defineOptions({ name: 'CheckboxGroupControl', inheritAttrs: false })

defineProps<
  Omit<CheckboxGroupFieldProps, 'defaultValue'> & {
    id?: string
    invalid?: boolean
    disabled?: boolean
    ariaDescribedby?: string
    modelValue?: OptionValue[]
  }
>()

const elementLocale = useElementLocale()

const emit = defineEmits<{ 'update:modelValue': [value: OptionValue[]] }>()
</script>

<template>
  <ElConfigProvider :locale="elementLocale">
    <ElCheckboxGroup
      v-bind="$attrs"
      :id="id"
      :aria-invalid="invalid || undefined"
      :disabled="disabled"
      :aria-describedby="ariaDescribedby"
      :size="elementSizes[size ?? 'md']"
      :model-value="modelValue ?? []"
      :min="min"
      :max="max"
      @update:model-value="emit('update:modelValue', $event as OptionValue[])"
    >
      <template v-for="option in options ?? []" :key="option.value">
        <ElCheckboxButton v-if="button" :value="option.value" :disabled="option.disabled">{{
          option.label
        }}</ElCheckboxButton>
        <ElCheckbox v-else :value="option.value" :disabled="option.disabled" :border="border">{{
          option.label
        }}</ElCheckbox>
      </template>
    </ElCheckboxGroup>
  </ElConfigProvider>
</template>
