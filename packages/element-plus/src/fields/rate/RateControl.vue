<script setup lang="ts">
import { ElConfigProvider } from 'element-plus/es/components/config-provider/index'
import { useElementLocale } from '../../utils/useElementLocale'
import { ElRate } from 'element-plus/es/components/rate/index'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-config-provider.css'
import 'element-plus/theme-chalk/el-rate.css'
import type { RateFieldProps } from './types'
import { elementSizes } from '../../utils/size'

defineOptions({ name: 'RateControl', inheritAttrs: false })

defineProps<
  Omit<RateFieldProps, 'defaultValue'> & {
    id?: string
    invalid?: boolean
    disabled?: boolean
    ariaDescribedby?: string
    modelValue?: number
  }
>()

const elementLocale = useElementLocale()

const emit = defineEmits<{ 'update:modelValue': [value: number] }>()
</script>

<template>
  <ElConfigProvider :locale="elementLocale">
    <ElRate
      v-bind="$attrs"
      :id="id"
      :aria-invalid="invalid || undefined"
      :disabled="disabled"
      :aria-describedby="ariaDescribedby"
      :size="elementSizes[size ?? 'md']"
      :model-value="modelValue ?? 0"
      :show-text="showText && !showScore"
      :max="max ?? 5"
      :allowHalf="allowHalf"
      :clearable="clearable"
      :showScore="showScore"
      @update:model-value="emit('update:modelValue', $event)"
    />
  </ElConfigProvider>
</template>
