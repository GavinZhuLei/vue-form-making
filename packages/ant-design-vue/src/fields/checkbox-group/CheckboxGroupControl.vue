<script setup lang="ts">
import NativeCheckbox from 'ant-design-vue/es/checkbox'
import NativeConfigProvider from 'ant-design-vue/es/config-provider'
import { useAntTheme } from '../../utils/useAntTheme'
import { useAntLocale } from '../../utils/useAntLocale'
import type { CheckboxGroupFieldProps } from './types'

defineOptions({ name: 'CheckboxGroupControl', inheritAttrs: false })

const NativeCheckboxGroup = NativeCheckbox.Group

const props = withDefaults(
  defineProps<
    Omit<CheckboxGroupFieldProps, 'defaultValue'> & {
      id?: string
      invalid?: boolean
      disabled?: boolean
      ariaDescribedby?: string
      modelValue?: Array<string | number>
    }
  >(),
  { id: undefined, ariaDescribedby: undefined, modelValue: undefined, readonly: undefined },
)

const antTheme = useAntTheme()
const antLocale = useAntLocale()

const emit = defineEmits<{ 'update:modelValue': [value: Array<string | number>] }>()

function update(value: unknown) {
  if (props.readonly || props.disabled) return

  emit('update:modelValue', (value ?? []) as Array<string | number>)
}
</script>

<template>
  <NativeConfigProvider :theme="antTheme" :locale="antLocale">
    <NativeCheckboxGroup
      v-bind="$attrs"
      :id="id"
      class="fm-ant-checkbox-group"
      :aria-invalid="invalid || undefined"
      :aria-describedby="ariaDescribedby"
      :disabled="disabled || readonly"
      :value="modelValue ?? []"
      :options="options"
      @update:value="update"
    />
  </NativeConfigProvider>
</template>

<style scoped>
/* 原生组的 align-self: center 会覆盖宿主的内容对齐。 */
.fm-ant-checkbox-group {
  align-self: auto;
}
</style>
