<script setup lang="ts">
import TextControl from './index.vue'
import type { TextFieldProps } from './index'

defineOptions({ name: 'FmTextPrint' })
defineProps<{ value?: string | null; fieldProps: Readonly<TextFieldProps> }>()
</script>

<template>
  <TextControl v-bind="fieldProps" :model-value="value" />
</template>
