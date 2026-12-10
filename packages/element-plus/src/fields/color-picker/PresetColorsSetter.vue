<script setup lang="ts">
import { useElementPopperTheme } from '../../utils/useElementTheme'
import { ElConfigProvider } from 'element-plus/es/components/config-provider/index'
import { ElSelect, ElOption } from 'element-plus/es/components/select/index'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-config-provider.css'
import 'element-plus/theme-chalk/el-scrollbar.css'
import 'element-plus/theme-chalk/el-popper.css'
import 'element-plus/theme-chalk/el-tag.css'
import 'element-plus/theme-chalk/el-option.css'
import 'element-plus/theme-chalk/el-option-group.css'
import 'element-plus/theme-chalk/el-select.css'
import { useElementLocale } from '../../utils/useElementLocale'

defineProps<{ modelValue?: string[]; disabled?: boolean }>()
const emit = defineEmits<{ 'update:modelValue': [value: string[]] }>()

const locale = useElementLocale()
const { themeClass, themeStyle, popperProps } = useElementPopperTheme()
</script>

<template>
  <ElConfigProvider :locale="locale">
    <ElSelect
      v-bind="popperProps()"
      :class="themeClass"
      :style="themeStyle"
      :model-value="modelValue ?? []"
      :disabled="disabled"
      multiple
      filterable
      allow-create
      default-first-option
      style="width: 100%"
      @update:model-value="emit('update:modelValue', $event)"
    >
      <ElOption v-for="color in modelValue ?? []" :key="color" :value="color" :label="color" />
    </ElSelect>
  </ElConfigProvider>
</template>
