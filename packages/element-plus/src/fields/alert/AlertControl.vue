<script setup lang="ts">
import { ElConfigProvider } from 'element-plus/es/components/config-provider/index'
import { useElementLocale } from '../../utils/useElementLocale'
import { ElAlert } from 'element-plus/es/components/alert/index'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-config-provider.css'
import 'element-plus/theme-chalk/el-alert.css'
import type { AlertFieldProps } from './types'

defineOptions({ name: 'AlertControl', inheritAttrs: false })

defineProps<
  { invalid?: boolean } & Omit<AlertFieldProps, 'defaultValue'> & {
      id?: string
      disabled?: boolean
      ariaDescribedby?: string
    }
>()

const elementLocale = useElementLocale()
</script>

<template>
  <ElConfigProvider :locale="elementLocale">
    <ElAlert
      v-bind="$attrs"
      :id="id"
      class="fm-element-alert"
      :disabled="disabled"
      :aria-describedby="ariaDescribedby"
      :title="title"
      :description="description"
      :type="type"
      :showIcon="showIcon"
      :closable="closable"
      :closeText="closeText"
      :center="center"
      :effect="effect"
    />
  </ElConfigProvider>
</template>

<style>
/* 原生提示的 margin: 0 会覆盖表单的字段间距，恢复已有工具类的底部外边距。 */
:where(.fm-item-list > :not(:last-child)).el-alert.fm-element-alert {
  margin-block-end: revert-layer;
}
</style>
