<script setup lang="ts">
import { useForwardMethods } from '@form-making/renderer/shared'
import { useElementValidation } from '../../utils/useElementValidation'

import { useElementPopperTheme } from '../../utils/useElementTheme'
import { ElConfigProvider } from 'element-plus/es/components/config-provider/index'
import { useElementLocale } from '../../utils/useElementLocale'
import { ElDatePicker } from 'element-plus/es/components/date-picker/index'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-config-provider.css'
import 'element-plus/theme-chalk/el-popper.css'
import 'element-plus/theme-chalk/el-input.css'
import 'element-plus/theme-chalk/el-scrollbar.css'
import 'element-plus/theme-chalk/el-button.css'
import 'element-plus/theme-chalk/el-date-picker-panel.css'
import 'element-plus/theme-chalk/el-date-picker.css'
import type { DateRangePickerFieldProps } from './types'
import { elementSizes } from '../../utils/size'
import { computed } from 'vue'
import { dateValueFormat } from '../../utils/date-value'

defineOptions({ name: 'DateRangePickerControl', inheritAttrs: false })

const props = defineProps<
  Omit<DateRangePickerFieldProps, 'defaultValue'> & {
    id?: string
    invalid?: boolean
    disabled?: boolean
    ariaDescribedby?: string
    modelValue?: Array<string | number> | null
  }
>()

const elementLocale = useElementLocale()
const { themeClass, themeStyle, popperProps } = useElementPopperTheme()

const emit = defineEmits<{ 'update:modelValue': [value: Array<string | number> | null] }>()

const pickerValue = computed(
  () => props.modelValue as string | number | string[] | number[] | null | undefined,
)
const valueFormat = computed(() => dateValueFormat(props))

const validationState = useElementValidation()

const controlRef = useForwardMethods()
</script>

<template>
  <ElConfigProvider :locale="elementLocale">
    <ElDatePicker
      v-bind="{ ...$attrs, ...popperProps() }"
      :id="id"
      :ref="controlRef"
      :aria-invalid="invalid || undefined"
      :class="[themeClass, validationState(invalid)]"
      :style="themeStyle"
      :disabled="disabled"
      :aria-describedby="ariaDescribedby"
      :size="elementSizes[size ?? 'md']"
      :model-value="pickerValue"
      :type="type ?? 'daterange'"
      :value-format="valueFormat"
      :startPlaceholder="startPlaceholder"
      :endPlaceholder="endPlaceholder"
      :unlinkPanels="unlinkPanels"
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
