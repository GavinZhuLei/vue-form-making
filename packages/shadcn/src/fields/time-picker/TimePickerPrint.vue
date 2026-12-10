<script setup lang="ts">
import { useRendererLocale } from '@form-making/renderer/shared'
import { formatTimePickerValue } from '@form-making/ui'
import type { TimePickerFieldProps } from './index'

defineOptions({ inheritAttrs: false })
defineProps<{ value: unknown; fieldProps: Readonly<TimePickerFieldProps> }>()

const { t } = useRendererLocale()
</script>

<template>
  {{
    formatTimePickerValue(typeof value === 'string' ? value : null, fieldProps) || t('print.empty')
  }}
</template>
