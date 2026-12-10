<script setup lang="ts">
import { ElCheckbox } from 'element-plus/es/components/checkbox/index'
import 'element-plus/theme-chalk/el-checkbox.css'
import { elementSizes, type FieldSize } from '../../utils/size'

defineProps<{ size?: FieldSize; modelValue?: boolean | 'indeterminate'; disabled?: boolean }>()
const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()
</script>
<template>
  <ElCheckbox
    :size="elementSizes[size ?? 'md']"
    :model-value="modelValue === true"
    :indeterminate="modelValue === 'indeterminate'"
    :disabled="disabled"
    @update:model-value="emit('update:modelValue', $event === true)"
  />
</template>
