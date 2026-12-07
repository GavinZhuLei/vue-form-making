<script setup lang="ts">
import type { AlertFieldProps } from './types'
import AlertControl from './AlertControl.vue'

defineOptions({ inheritAttrs: false })
defineProps<{ fieldProps: Readonly<AlertFieldProps> }>()
</script>

<template>
  <AlertControl v-bind="fieldProps" :closable="false" />
</template>
