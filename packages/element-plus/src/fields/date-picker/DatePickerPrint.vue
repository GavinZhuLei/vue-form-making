<script setup lang="ts">
import { computed } from 'vue'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-input.css'
import 'element-plus/theme-chalk/el-scrollbar.css'
import 'element-plus/theme-chalk/el-popper.css'
import 'element-plus/theme-chalk/el-time-picker.css'
import type { FieldPrintProps } from '@form-making/core'
import { useRendererLocale } from '@form-making/renderer/shared'
import { formatter, parseDate } from 'element-plus/es/components/time-picker/index'
import { dateDisplayFormat, dateValueFormat } from '../../utils/date-value'

defineOptions({ inheritAttrs: false })
const props = defineProps<FieldPrintProps>()

const { t, locale } = useRendererLocale()

const text = computed(() => {
  const format = dateValueFormat(props.fieldProps)
  const displayFormat = dateDisplayFormat(props.fieldProps)
  const values = Array.isArray(props.value) ? props.value : [props.value]
  const language = locale.value.code.startsWith('zh') ? 'zh-cn' : 'en'

  return (
    values
      .map((value) => {
        if (value == null || value === '') return t('print.empty')
        if (typeof value !== 'string' && typeof value !== 'number')
          return t('print.unsupportedValue')

        const date = parseDate(value, format, language)

        return date?.isValid() ? String(formatter(date, displayFormat, language)) : String(value)
      })
      .join(props.fieldProps.type === 'dates' ? '、' : ' ～ ') || t('print.empty')
  )
})
</script>

<template>{{ text }}</template>
