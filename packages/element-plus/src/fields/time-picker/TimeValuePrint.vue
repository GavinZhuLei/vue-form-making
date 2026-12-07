<script setup lang="ts">
import type { FieldPrintProps } from '@form-making/core'
import DatePickerPrint from '../date-picker/DatePickerPrint.vue'

defineOptions({ inheritAttrs: false })
defineProps<FieldPrintProps>()
</script>

<template>
  <DatePickerPrint
    :value="value"
    :options="options"
    :field-props="{ ...fieldProps, type: 'time' }"
  />
</template>
