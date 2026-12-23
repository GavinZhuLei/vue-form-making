<script setup lang="ts">
import { useForwardMethods } from '@form-making/renderer/shared'
import {
  DatePicker,
  resolveUiMessages,
  useConfigProvider,
  type DatePickerModelValue,
  type DatePickerProps,
} from '@form-making/ui'
import { computed } from 'vue'

defineOptions({ inheritAttrs: false })

const {
  invalid = false,
  startPlaceholder = undefined,
  endPlaceholder = undefined,
  open = undefined,
  needConfirm = undefined,
  ...pickerProps
} = defineProps<
  { invalid?: boolean } & Omit<DatePickerProps, 'mode' | 'placeholder' | 'maxTagCount'> & {
      startPlaceholder?: string
      endPlaceholder?: string
    }
>()

const emit = defineEmits<{
  (event: 'update:modelValue', value: DatePickerModelValue): void
}>()

const { locale } = useConfigProvider()

const placeholder = computed<[string, string] | undefined>(() => {
  if (startPlaceholder === undefined && endPlaceholder === undefined) return undefined

  const messages = resolveUiMessages(locale.value).datePicker
  const hasTime = Boolean(pickerProps.showTime) && (pickerProps.picker ?? 'date') === 'date'

  return [
    startPlaceholder ?? (hasTime ? messages.dateTimePlaceholder : messages.placeholder),
    endPlaceholder ?? (hasTime ? messages.dateTimeEndPlaceholder : messages.endPlaceholder),
  ]
})

const controlRef = useForwardMethods()
</script>

<template>
  <DatePicker
    :ref="controlRef"
    v-bind="{ ...$attrs, ...pickerProps }"
    :aria-invalid="invalid || undefined"
    mode="range"
    :open="open"
    :need-confirm="needConfirm"
    :placeholder="placeholder"
    @update:model-value="(value) => emit('update:modelValue', value)"
  />
</template>
