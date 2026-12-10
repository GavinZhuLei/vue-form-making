<script setup lang="ts">
import { computed } from 'vue'
import type { FieldPrintProps } from '@form-making/core'
import { useRendererLocale } from '@form-making/renderer/shared'
import type { TreeFieldOption } from '../../utils/options'

defineOptions({ inheritAttrs: false })
const props = defineProps<FieldPrintProps>()

const { t } = useRendererLocale()

function find(value: unknown, options: readonly TreeFieldOption[]): TreeFieldOption | undefined {
  for (const option of options) {
    if (option.value === value) return option

    const child = option.children && find(value, option.children)
    if (child) return child
  }
}

const text = computed(() => {
  const options = props.options as readonly TreeFieldOption[]

  const labelPath = (value: unknown, entries: readonly TreeFieldOption[]): string[] | undefined => {
    for (const entry of entries) {
      if (entry.value === value) return [entry.label]

      const children = entry.children && labelPath(value, entry.children)
      if (children) return [entry.label, ...children]
    }
  }

  const label = (value: unknown) =>
    value == null || value === ''
      ? t('print.empty')
      : ((props.fieldProps.showAllLevels !== false
          ? labelPath(value, options)?.join(' / ')
          : find(value, options)?.label) ?? String(value))

  const path = (value: unknown[]) => {
    let level = options
    const labels = value.map((part) => {
      const option = level.find((entry) => entry.value === part)

      level = option?.children ?? []

      return option?.label ?? String(part)
    })

    return (props.fieldProps.showAllLevels === false ? labels.slice(-1) : labels).join(' / ')
  }

  const value = props.value
  if (!Array.isArray(value)) return label(value)
  if (props.fieldProps.emitPath !== false) {
    if (props.fieldProps.multiple)
      return (
        value.map((entry) => (Array.isArray(entry) ? path(entry) : label(entry))).join('、') ||
        t('print.empty')
      )

    return path(value) || t('print.empty')
  }

  return value.map(label).join('、') || t('print.empty')
})
</script>

<template>{{ text }}</template>
