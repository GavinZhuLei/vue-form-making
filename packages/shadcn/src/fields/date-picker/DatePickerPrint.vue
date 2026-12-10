<script setup lang="ts">
import type { FieldPrintProps } from '@form-making/core'
import { useRendererLocale } from '@form-making/renderer/shared'
import { formatDatePickerValue, type DatePickerModelValue } from '@form-making/ui'
import { computed } from 'vue'

defineOptions({ inheritAttrs: false })
const props = defineProps<FieldPrintProps & { range?: boolean }>()

const { locale, t } = useRendererLocale()

const text = computed(() => {
  const mode = props.range ? 'range' : props.fieldProps.mode === 'multiple' ? 'multiple' : 'single'
  const values = formatDatePickerValue(
    props.value as DatePickerModelValue,
    { ...props.fieldProps, mode },
    locale.value.code,
  )

  return values.join(props.range ? ' – ' : '、') || t('print.empty')
})
</script>

<template>{{ text }}</template>
