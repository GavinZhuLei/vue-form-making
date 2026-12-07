<script setup lang="ts">
import type { FieldPrintProps } from '@form-making/core'
import DatePickerPrint from '../date-picker/DatePickerPrint.vue'

defineOptions({ inheritAttrs: false })
const props = defineProps<FieldPrintProps>()
</script>

<template>
  <DatePickerPrint v-bind="props" range />
</template>
