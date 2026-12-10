<script setup lang="ts">
import NativeButton from 'ant-design-vue/es/button'
import NativeConfigProvider from 'ant-design-vue/es/config-provider'
import { useAntTheme, useAntSize } from '../../utils/useAntTheme'
import { useAntLocale } from '../../utils/useAntLocale'
import type { ButtonFieldProps } from './types'

defineOptions({ name: 'ButtonControl', inheritAttrs: false })
const props = withDefaults(
  defineProps<
    { invalid?: boolean } & Omit<ButtonFieldProps, 'defaultValue'> & {
        id?: string
        disabled?: boolean
        ariaDescribedby?: string
      }
  >(),
  {
    id: undefined,
    ariaDescribedby: undefined,
    block: undefined,
    danger: undefined,
    ghost: undefined,
  },
)

const antTheme = useAntTheme()
const antLocale = useAntLocale()
const antSize = useAntSize(() => props.size)

const emit = defineEmits<{ click: [event: MouseEvent] }>()
</script>

<template>
  <NativeConfigProvider :theme="antTheme" :locale="antLocale">
    <NativeButton
      v-bind="$attrs"
      :id="id"
      :aria-describedby="ariaDescribedby"
      :disabled="disabled"
      :size="antSize"
      :type="type"
      :shape="shape"
      :danger="danger"
      :ghost="ghost"
      :block="block"
      :loading="loading"
      @click="emit('click', $event)"
      >{{ label }}</NativeButton
    >
  </NativeConfigProvider>
</template>
