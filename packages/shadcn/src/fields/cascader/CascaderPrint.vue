<script setup lang="ts">
import type { FieldPrintProps } from '@form-making/core'
import { isOptionValue, useRendererLocale } from '@form-making/renderer/shared'
import type { CascaderOption } from '@form-making/ui'
import { computed } from 'vue'

defineOptions({ inheritAttrs: false })
const props = defineProps<FieldPrintProps>()

const { t } = useRendererLocale()

function findLabelPath(value: unknown, options: readonly CascaderOption[]): string[] | undefined {
  for (const option of options) {
    if (option.value === value) return [option.label]

    const path = option.children && findLabelPath(value, option.children)
    if (path) return [option.label, ...path]
  }

  return undefined
}

function formatScalar(value: unknown): string {
  if (value == null || value === '') return t('print.empty')

  return isOptionValue(value) ? String(value) : t('print.unsupportedValue')
}

const text = computed(() => {
  const { value, options, fieldProps } = props
  const entries = options as readonly CascaderOption[]
  const selections = fieldProps.multiple && Array.isArray(value) ? value : [value]

  return (
    selections
      .map((selection) => {
        if (fieldProps.emitPath === false || !Array.isArray(selection)) {
          return findLabelPath(selection, entries)?.join(' / ') ?? formatScalar(selection)
        }

        let level = entries

        return (
          selection
            .map((part) => {
              const match = level.find((option) => option.value === part)

              level = match?.children ?? []

              return match?.label ?? formatScalar(part)
            })
            .join(' / ') || t('print.empty')
        )
      })
      .join('、') || t('print.empty')
  )
})
</script>

<template>{{ text }}</template>
