<script setup lang="ts">
import { useAntValidation } from '../../utils/useAntValidation'

import NativeTreeSelect from 'ant-design-vue/es/tree-select'
import NativeConfigProvider from 'ant-design-vue/es/config-provider'
import { useAntTheme, useAntSize } from '../../utils/useAntTheme'
import { useAntLocale } from '../../utils/useAntLocale'
import type { TreeSelectFieldProps } from './types'

defineOptions({ name: 'TreeSelectControl', inheritAttrs: false })
const props = withDefaults(
  defineProps<
    Omit<TreeSelectFieldProps, 'defaultValue'> & {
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
    multiple: undefined,
    readonly: undefined,
    treeDefaultExpandAll: undefined,
    treeLine: undefined,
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
    <NativeTreeSelect
      v-bind="$attrs"
      :id="id"
      :aria-invalid="invalid || undefined"
      :status="validationState(invalid)"
      :aria-describedby="ariaDescribedby"
      :disabled="disabled || readonly"
      :size="antSize"
      :value="modelValue ?? undefined"
      :tree-data="options"
      :field-names="{ label: 'label', value: 'value', children: 'children' }"
      :tree-node-filter-prop="'label'"
      :multiple="multiple"
      :show-search="filterable"
      :allow-clear="clearable"
      :placeholder="placeholder"
      :tree-default-expand-all="treeDefaultExpandAll"
      :tree-line="treeLine"
      :max-tag-count="maxTagCount"
      :placement="placement"
      :virtual="virtual"
      :bordered="bordered"
      style="width: 100%"
      @update:value="update"
    />
  </NativeConfigProvider>
</template>
