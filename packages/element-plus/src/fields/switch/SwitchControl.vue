<script setup lang="ts">
import { useForwardMethods } from '@form-making/renderer/shared'
import { ElConfigProvider } from 'element-plus/es/components/config-provider/index'
import { useElementLocale } from '../../utils/useElementLocale'
import { ElSwitch } from 'element-plus/es/components/switch/index'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-config-provider.css'
import 'element-plus/theme-chalk/el-switch.css'
import type { SwitchFieldProps } from './types'
import { elementSizes } from '../../utils/size'

defineOptions({ name: 'SwitchControl', inheritAttrs: false })

defineProps<
  Omit<SwitchFieldProps, 'defaultValue'> & {
    id?: string
    invalid?: boolean
    disabled?: boolean
    ariaDescribedby?: string
    modelValue?: boolean
  }
>()

const elementLocale = useElementLocale()

const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()

const controlRef = useForwardMethods()
</script>

<template>
  <ElConfigProvider :locale="elementLocale">
    <ElSwitch
      v-bind="$attrs"
      :id="id"
      :ref="controlRef"
      :aria-invalid="invalid || undefined"
      :disabled="disabled"
      :aria-describedby="ariaDescribedby"
      :size="elementSizes[size ?? 'md']"
      :model-value="modelValue ?? false"
      :activeText="activeText"
      :inactiveText="inactiveText"
      :inlinePrompt="inlinePrompt"
      @update:model-value="emit('update:modelValue', $event as boolean)"
    />
  </ElConfigProvider>
</template>
