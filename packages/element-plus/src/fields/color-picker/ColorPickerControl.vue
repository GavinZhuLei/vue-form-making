<script setup lang="ts">
import { useForwardMethods } from '@form-making/renderer/shared'
import { useElementPopperTheme } from '../../utils/useElementTheme'
import { ElConfigProvider } from 'element-plus/es/components/config-provider/index'
import { useElementLocale } from '../../utils/useElementLocale'
import { ElColorPicker } from 'element-plus/es/components/color-picker/index'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-config-provider.css'
import 'element-plus/theme-chalk/el-input.css'
import 'element-plus/theme-chalk/el-button.css'
import 'element-plus/theme-chalk/el-color-picker-panel.css'
import 'element-plus/theme-chalk/el-color-picker.css'
import type { ColorPickerFieldProps } from './types'
import { elementSizes } from '../../utils/size'

defineOptions({ name: 'ColorPickerControl', inheritAttrs: false })

defineProps<
  Omit<ColorPickerFieldProps, 'defaultValue'> & {
    id?: string
    invalid?: boolean
    disabled?: boolean
    ariaDescribedby?: string
    modelValue?: string | null
  }
>()

const elementLocale = useElementLocale()
const { themeClass, themeStyle, popperProps } = useElementPopperTheme()

const emit = defineEmits<{ 'update:modelValue': [value: string | null] }>()

const controlRef = useForwardMethods()
</script>

<template>
  <ElConfigProvider :locale="elementLocale">
    <ElColorPicker
      v-bind="{ ...$attrs, ...popperProps() }"
      :id="id"
      :ref="controlRef"
      :aria-invalid="invalid || undefined"
      :class="themeClass"
      :style="themeStyle"
      :disabled="disabled"
      :aria-describedby="ariaDescribedby"
      :size="elementSizes[size ?? 'md']"
      :model-value="modelValue"
      :showAlpha="showAlpha"
      :colorFormat="colorFormat"
      :predefine="predefine"
      @update:model-value="emit('update:modelValue', $event)"
    />
  </ElConfigProvider>
</template>
