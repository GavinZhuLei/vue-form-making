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
      class="fm-ant-alert"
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

<style>
/* 原生提示的 margin: 0 会覆盖表单的字段间距，恢复已有工具类的底部外边距。 */
:where(.fm-item-list > :not(:last-child)).ant-alert.fm-ant-alert {
  margin-block-end: revert-layer;
}
</style>
