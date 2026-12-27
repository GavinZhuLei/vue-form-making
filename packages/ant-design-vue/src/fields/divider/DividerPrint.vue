<script setup lang="ts">
import DividerControl from './DividerControl.vue'
import type { DividerFieldProps } from './index'

defineProps<{ fieldProps: Readonly<DividerFieldProps>; value?: unknown; options?: unknown }>()
</script>

<template>
  <DividerControl
    :orientation="fieldProps.orientation"
    :title="fieldProps.title"
    :title-align="fieldProps.titleAlign"
  />
</template>
