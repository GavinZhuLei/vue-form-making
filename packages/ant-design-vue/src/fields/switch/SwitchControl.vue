<script setup lang="ts">
import NativeSwitch from 'ant-design-vue/es/switch'
import NativeConfigProvider from 'ant-design-vue/es/config-provider'
import { useAntTheme, useAntSize } from '../../utils/useAntTheme'
import { useAntLocale } from '../../utils/useAntLocale'
import type { SwitchFieldProps } from './types'

defineOptions({ name: 'SwitchControl', inheritAttrs: false })
const props = withDefaults(
  defineProps<
    Omit<SwitchFieldProps, 'defaultValue'> & {
      id?: string
      invalid?: boolean
      disabled?: boolean
      ariaDescribedby?: string
      modelValue?: boolean
    }
  >(),
  {
    id: undefined,
    ariaDescribedby: undefined,
    modelValue: undefined,
    loading: undefined,
    readonly: undefined,
  },
)

const antTheme = useAntTheme()
const antLocale = useAntLocale()
const antSize = useAntSize(() => props.size)

const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()

function update(value: unknown) {
  if (props.readonly || props.disabled) return

  emit('update:modelValue', Boolean(value))
}
</script>

<template>
  <NativeConfigProvider :theme="antTheme" :locale="antLocale">
    <NativeSwitch
      v-bind="$attrs"
      :id="id"
      :aria-invalid="invalid || undefined"
      :aria-describedby="ariaDescribedby"
      :disabled="disabled || readonly"
      :size="antSize === 'small' ? 'small' : 'default'"
      :checked="modelValue ?? false"
      :checked-children="checkedChildren"
      :un-checked-children="unCheckedChildren"
      :loading="loading"
      @update:checked="update"
    />
  </NativeConfigProvider>
</template>
