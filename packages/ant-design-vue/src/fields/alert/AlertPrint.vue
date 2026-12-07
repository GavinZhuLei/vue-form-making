<script setup lang="ts">
import type { FieldPrintProps } from '@form-making/core'

defineOptions({ name: 'AlertPrint' })
defineProps<FieldPrintProps>()
</script>

<template>
  <div>
    <strong>{{ fieldProps.label }}</strong>
    <p v-if="fieldProps.description">{{ fieldProps.description }}</p>
  </div>
</template>
