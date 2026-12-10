<script setup lang="ts">
defineOptions({ inheritAttrs: false })
import NativeCheckbox from 'ant-design-vue/es/checkbox'
import type { FormSize } from '@form-making/ui'

defineProps<{ size?: FormSize; modelValue?: boolean | 'indeterminate'; disabled?: boolean }>()
const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()
</script>
<template>
  <NativeCheckbox
    v-bind="$attrs"
    :checked="modelValue === true"
    :indeterminate="modelValue === 'indeterminate'"
    :disabled="disabled"
    @update:checked="emit('update:modelValue', $event)"
  />
</template>
