<script setup lang="ts">
import { useForwardMethods } from '@form-making/renderer/shared'
import { useElementValidation } from '../../utils/useElementValidation'

import { useElementPopperTheme } from '../../utils/useElementTheme'
import { ElConfigProvider } from 'element-plus/es/components/config-provider/index'
import { useElementLocale } from '../../utils/useElementLocale'
import { ElTimePicker } from 'element-plus/es/components/time-picker/index'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-config-provider.css'
import 'element-plus/theme-chalk/el-input.css'
import 'element-plus/theme-chalk/el-scrollbar.css'
import 'element-plus/theme-chalk/el-popper.css'
import 'element-plus/theme-chalk/el-time-picker.css'
import type { TimePickerFieldProps } from './types'
import { elementSizes } from '../../utils/size'
import { computed } from 'vue'
import { dateValueFormat } from '../../utils/date-value'

defineOptions({ name: 'TimePickerControl', inheritAttrs: false })

const props = defineProps<
  Omit<TimePickerFieldProps, 'defaultValue'> & {
    id?: string
    invalid?: boolean
    disabled?: boolean
    ariaDescribedby?: string
    modelValue?: string | number | null
  }
>()

const elementLocale = useElementLocale()
const { themeClass, themeStyle, popperProps } = useElementPopperTheme()

const emit = defineEmits<{ 'update:modelValue': [value: string | number | null] }>()

const valueFormat = computed(() => dateValueFormat({ ...props, type: 'time' }))

const validationState = useElementValidation()

const controlRef = useForwardMethods()
</script>

<template>
  <ElConfigProvider :locale="elementLocale">
    <ElTimePicker
      v-bind="{ ...$attrs, ...popperProps() }"
      :id="id"
      :ref="controlRef"
      :aria-invalid="invalid || undefined"
      :class="[themeClass, validationState(invalid)]"
      :style="themeStyle"
      :disabled="disabled"
      :aria-describedby="ariaDescribedby"
      :size="elementSizes[size ?? 'md']"
      :model-value="modelValue"
      :value-format="valueFormat"
      :placeholder="placeholder"
      :format="format"
      :clearable="clearable"
      :readonly="readonly"
      style="width: 100%"
      @update:model-value="
        emit(
          'update:modelValue',
          ($event === '' || $event === undefined ? null : $event) as NonNullable<
            typeof props.modelValue
          > | null,
        )
      "
    />
  </ElConfigProvider>
</template>
