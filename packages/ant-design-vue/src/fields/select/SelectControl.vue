<script setup lang="ts">
import { useAntValidation } from '../../utils/useAntValidation'

import NativeSelect from 'ant-design-vue/es/select'
import NativeConfigProvider from 'ant-design-vue/es/config-provider'
import { useAntTheme, useAntSize } from '../../utils/useAntTheme'
import { useAntLocale } from '../../utils/useAntLocale'
import type { SelectFieldProps } from './types'

defineOptions({ name: 'SelectControl', inheritAttrs: false })
const props = withDefaults(
  defineProps<
    Omit<SelectFieldProps, 'defaultValue'> & {
      id?: string
      invalid?: boolean
      disabled?: boolean
      ariaDescribedby?: string
      modelValue?: string | number | Array<string | number> | null
    }
  >(),
  {
    id: undefined,
    ariaDescribedby: undefined,
    modelValue: undefined,
    bordered: undefined,
    clearable: undefined,
    filterable: undefined,
    readonly: undefined,
    virtual: undefined,
  },
)

const antTheme = useAntTheme()
const antLocale = useAntLocale()
const antSize = useAntSize(() => props.size)

const emit = defineEmits<{
  'update:modelValue': [value: string | number | Array<string | number> | null]
}>()

function update(value: unknown) {
  if (props.readonly || props.disabled) return

  emit(
    'update:modelValue',
    (value ?? (props.multiple ? [] : null)) as NonNullable<typeof props.modelValue> | null,
  )
}

const validationState = useAntValidation()
</script>

<template>
  <NativeConfigProvider :theme="antTheme" :locale="antLocale">
    <NativeSelect
      v-bind="$attrs"
      :id="id"
      :aria-invalid="invalid || undefined"
      :status="validationState(invalid)"
      :aria-describedby="ariaDescribedby"
      :disabled="disabled || readonly"
      :size="antSize"
      :value="modelValue ?? undefined"
      :options="options"
      :mode="multiple ? 'multiple' : undefined"
      :allow-clear="clearable"
      :show-search="filterable"
      :option-filter-prop="'label'"
      :placeholder="placeholder"
      :max-tag-count="maxTagCount"
      :max-tag-text-length="maxTagTextLength"
      :placement="placement"
      :list-height="listHeight"
      :virtual="virtual"
      :bordered="bordered"
      style="width: 100%"
      @update:value="update"
    />
  </NativeConfigProvider>
</template>
