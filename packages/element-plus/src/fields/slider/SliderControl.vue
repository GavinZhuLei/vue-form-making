<script setup lang="ts">
import { ElConfigProvider } from 'element-plus/es/components/config-provider/index'
import { useElementLocale } from '../../utils/useElementLocale'
import { ElSlider } from 'element-plus/es/components/slider/index'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-config-provider.css'
import 'element-plus/theme-chalk/el-popper.css'
import 'element-plus/theme-chalk/el-tooltip.css'
import 'element-plus/theme-chalk/el-input.css'
import 'element-plus/theme-chalk/el-input-number.css'
import 'element-plus/theme-chalk/el-slider.css'
import type { SliderFieldProps } from './types'
import { elementSizes } from '../../utils/size'

defineOptions({ name: 'SliderControl', inheritAttrs: false })

withDefaults(
  defineProps<
    Omit<SliderFieldProps, 'defaultValue'> & {
      id?: string
      invalid?: boolean
      disabled?: boolean
      ariaDescribedby?: string
      modelValue?: number
    }
  >(),
  {
    id: undefined,
    ariaDescribedby: undefined,
    modelValue: undefined,
    showTooltip: true,
  },
)

const elementLocale = useElementLocale()

const emit = defineEmits<{ 'update:modelValue': [value: number] }>()
</script>

<template>
  <ElConfigProvider :locale="elementLocale">
    <ElSlider
      v-bind="$attrs"
      :id="id"
      :aria-invalid="invalid || undefined"
      :disabled="disabled"
      :aria-describedby="ariaDescribedby"
      :size="elementSizes[size ?? 'md']"
      :model-value="modelValue ?? 0"
      :min="min ?? 0"
      :max="max ?? 100"
      :step="step ?? 1"
      :showInput="showInput"
      :showStops="showStops"
      :showTooltip="showTooltip ?? true"
      @update:model-value="emit('update:modelValue', $event as number)"
    />
  </ElConfigProvider>
</template>
