<script setup lang="ts">
import { ElConfigProvider } from 'element-plus/es/components/config-provider/index'
import { useElementLocale } from '../../utils/useElementLocale'
import { ElRadioGroup, ElRadio, ElRadioButton } from 'element-plus/es/components/radio/index'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-config-provider.css'
import 'element-plus/theme-chalk/el-radio.css'
import 'element-plus/theme-chalk/el-radio-group.css'
import 'element-plus/theme-chalk/el-radio-button.css'
import type { RadioGroupFieldProps } from './types'
import { elementSizes } from '../../utils/size'
import type { OptionValue } from '../../utils/options'

defineOptions({ name: 'RadioGroupControl', inheritAttrs: false })

defineProps<
  Omit<RadioGroupFieldProps, 'defaultValue'> & {
    id?: string
    invalid?: boolean
    disabled?: boolean
    ariaDescribedby?: string
    modelValue?: OptionValue | null
  }
>()

const elementLocale = useElementLocale()

const emit = defineEmits<{ 'update:modelValue': [value: OptionValue | null] }>()
</script>

<template>
  <ElConfigProvider :locale="elementLocale">
    <ElRadioGroup
      v-bind="$attrs"
      :id="id"
      :aria-invalid="invalid || undefined"
      :disabled="disabled"
      :aria-describedby="ariaDescribedby"
      :size="elementSizes[size ?? 'md']"
      :model-value="modelValue ?? undefined"
      @update:model-value="emit('update:modelValue', $event as OptionValue | null)"
    >
      <template v-for="option in options ?? []" :key="option.value">
        <ElRadioButton v-if="button" :value="option.value" :disabled="option.disabled">{{
          option.label
        }}</ElRadioButton>
        <ElRadio v-else :value="option.value" :disabled="option.disabled" :border="border">{{
          option.label
        }}</ElRadio>
      </template>
    </ElRadioGroup>
  </ElConfigProvider>
</template>
