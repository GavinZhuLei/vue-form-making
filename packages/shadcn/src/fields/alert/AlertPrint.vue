<script setup lang="ts">
import { Alert } from '@form-making/ui'
import type { AlertFieldProps } from './index'

defineProps<{ fieldProps: Readonly<AlertFieldProps> }>()
</script>

<template>
  <Alert
    :title="fieldProps.title"
    :description="fieldProps.description"
    :type="fieldProps.type"
    :show-icon="fieldProps.showIcon"
    :color="fieldProps.color"
  />
</template>
