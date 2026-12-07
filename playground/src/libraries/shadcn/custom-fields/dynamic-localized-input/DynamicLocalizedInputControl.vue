<script setup lang="ts">
import { Input } from '@form-making/ui'

/**
 * 应用侧自定义控件：只消费 FormRenderer / DesignerCanvas 传入的 Schema props，
 * 不读取 SDK locale，也不包含 FormItem。
 */
withDefaults(
  defineProps<{
    modelValue?: string | number | null
    id?: string
    placeholder?: string
    hint?: string
    disabled?: boolean
    size?: 'xs' | 'sm' | 'md' | 'lg'
    ariaDescribedby?: string
  }>(),
  {
    modelValue: '',
    id: undefined,
    placeholder: undefined,
    hint: undefined,
    disabled: false,
    size: undefined,
    ariaDescribedby: undefined,
  },
)

const emit = defineEmits<{
  (event: 'update:modelValue', value: string | number): void
  (event: 'blur', value: FocusEvent): void
}>()
</script>

<template>
  <div class="w-full space-y-1.5" data-dynamic-localized-input>
    <Input
      :id="id"
      :model-value="modelValue ?? ''"
      :placeholder="placeholder"
      :disabled="disabled"
      :size="size"
      :aria-describedby="ariaDescribedby"
      @update:model-value="(value) => emit('update:modelValue', value)"
      @blur="(event) => emit('blur', event)"
    />
    <p v-if="hint" class="text-xs text-muted-foreground" data-dynamic-localized-input-hint>
      {{ hint }}
    </p>
  </div>
</template>
