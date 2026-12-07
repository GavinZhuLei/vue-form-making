<script setup lang="ts">
import NativeAlert from 'ant-design-vue/es/alert'
import NativeConfigProvider from 'ant-design-vue/es/config-provider'
import { useAntTheme } from '../../utils/useAntTheme'
import { useAntLocale } from '../../utils/useAntLocale'
import type { AlertFieldProps } from './index'

defineOptions({ name: 'AlertControl', inheritAttrs: false })
withDefaults(
  defineProps<
    { invalid?: boolean } & Omit<AlertFieldProps, 'defaultValue'> & {
        id?: string
        disabled?: boolean
        ariaDescribedby?: string
      }
  >(),
  {
    id: undefined,
    ariaDescribedby: undefined,
    banner: undefined,
    closable: undefined,
    showIcon: undefined,
  },
)
const antTheme = useAntTheme()
const antLocale = useAntLocale()
</script>

<template>
  <NativeConfigProvider :theme="antTheme" :locale="antLocale">
    <NativeAlert
      v-bind="$attrs"
      :id="id"
      :aria-describedby="ariaDescribedby"
      :message="label"
      :description="description"
      :type="type"
      :show-icon="showIcon"
      :banner="banner"
      :closable="closable"
      :close-text="closeText"
    />
  </NativeConfigProvider>
</template>
