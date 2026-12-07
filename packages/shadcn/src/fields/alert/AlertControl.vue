<script setup lang="ts">
import { Alert, type AlertType } from '@form-making/ui'

defineProps<
  { invalid?: boolean } & {
    modelValue?: unknown
    id?: string
    title?: string
    description?: string
    type?: AlertType
    showIcon?: boolean
    closable?: boolean
    closeText?: string
    color?: string
  }
>()
</script>

<template>
  <Alert
    :id="id"
    :title="title"
    :description="description"
    :type="type"
    :show-icon="showIcon"
    :closable="closable"
    :close-text="closeText"
    :color="color"
  />
</template>
