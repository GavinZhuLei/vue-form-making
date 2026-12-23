<script setup lang="ts">
import { useForwardMethods } from '@form-making/renderer/shared'
import { useElementValidation } from '../../utils/useElementValidation'

import { useElementPopperTheme } from '../../utils/useElementTheme'
import { ElConfigProvider } from 'element-plus/es/components/config-provider/index'
import { useElementLocale } from '../../utils/useElementLocale'
import { ElCascader } from 'element-plus/es/components/cascader/index'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-config-provider.css'
import 'element-plus/theme-chalk/el-input.css'
import 'element-plus/theme-chalk/el-popper.css'
import 'element-plus/theme-chalk/el-tag.css'
import 'element-plus/theme-chalk/el-checkbox.css'
import 'element-plus/theme-chalk/el-radio.css'
import 'element-plus/theme-chalk/el-scrollbar.css'
import 'element-plus/theme-chalk/el-virtual-list.css'
import 'element-plus/theme-chalk/el-cascader-panel.css'
import 'element-plus/theme-chalk/el-cascader.css'
import type { CascaderFieldProps } from './types'
import { elementSizes } from '../../utils/size'
import type { OptionValue } from '../../utils/options'

defineOptions({ name: 'CascaderControl', inheritAttrs: false })

const props = withDefaults(
  defineProps<
    Omit<CascaderFieldProps, 'defaultValue'> & {
      id?: string
      invalid?: boolean
      disabled?: boolean
      ariaDescribedby?: string
      modelValue?: OptionValue | OptionValue[] | OptionValue[][] | null
    }
  >(),
  {
    id: undefined,
    ariaDescribedby: undefined,
    modelValue: undefined,
    emitPath: true,
    showAllLevels: true,
  },
)

const elementLocale = useElementLocale()
const { themeClass, themeStyle, popperProps } = useElementPopperTheme()

const emit = defineEmits<{
  'update:modelValue': [value: OptionValue | OptionValue[] | OptionValue[][] | null]
}>()

function updateValue(value: unknown) {
  emit(
    'update:modelValue',
    (value ?? (props.multiple ? [] : null)) as NonNullable<typeof props.modelValue> | null,
  )
}

const validationState = useElementValidation()

const controlRef = useForwardMethods()
</script>

<template>
  <ElConfigProvider :locale="elementLocale">
    <ElCascader
      v-bind="{ ...$attrs, ...popperProps() }"
      :id="id"
      :ref="controlRef"
      :aria-invalid="invalid || undefined"
      :class="[themeClass, validationState(invalid)]"
      :style="themeStyle"
      :disabled="disabled"
      :aria-describedby="ariaDescribedby"
      :size="elementSizes[size ?? 'md']"
      :model-value="modelValue"
      :props="{ multiple, emitPath: emitPath !== false, checkStrictly }"
      :max-collapse-tags="maxTagCount ?? 1"
      :options="options"
      :placeholder="placeholder"
      :clearable="clearable"
      :filterable="filterable"
      :collapseTags="collapseTags"
      :showAllLevels="showAllLevels"
      style="width: 100%"
      @update:model-value="updateValue"
    />
  </ElConfigProvider>
</template>
