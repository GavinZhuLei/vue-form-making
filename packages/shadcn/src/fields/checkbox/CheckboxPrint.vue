<script setup lang="ts">
import { useRendererLocale } from '@form-making/renderer/shared'
import { computed } from 'vue'
import type { CheckboxFieldProps } from './index'

defineOptions({ inheritAttrs: false })
const props = defineProps<{ value: unknown; fieldProps: Readonly<CheckboxFieldProps> }>()

const { t } = useRendererLocale()

const mark = computed(() =>
  props.value === true ? '✓' : props.value === false ? '✗' : t('print.empty'),
)
</script>

<template>
  <div class="flex items-start gap-1">
    <span class="shrink-0">{{ mark }}</span>
    <div v-if="fieldProps.label || fieldProps.description" class="min-w-0 flex-1">
      <div v-if="fieldProps.label">{{ fieldProps.label }}</div>
      <div v-if="fieldProps.description">{{ fieldProps.description }}</div>
    </div>
  </div>
</template>
