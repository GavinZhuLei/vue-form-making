<script setup lang="ts">
import { computed } from 'vue'
import type { FieldPrintProps } from '@form-making/core'
import { useRendererLocale } from '@form-making/renderer/shared'

defineOptions({ inheritAttrs: false })
const props = defineProps<FieldPrintProps>()

const { t } = useRendererLocale()

const text = computed(() => {
  if (typeof props.value !== 'boolean') return t('print.empty')

  const label =
    props.fieldProps.label ??
    (props.value ? props.fieldProps.activeText : props.fieldProps.inactiveText)

  return `${props.value ? '✓' : '✗'}${label ? ` ${label}` : ''}`
})
</script>

<template>{{ text }}</template>
