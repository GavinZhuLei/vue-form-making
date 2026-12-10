<script setup lang="ts">
import { useElementValidation } from '../../utils/useElementValidation'

import { useElementPopperTheme } from '../../utils/useElementTheme'
import { ElConfigProvider } from 'element-plus/es/components/config-provider/index'
import { useElementLocale } from '../../utils/useElementLocale'
import { ElTreeSelect } from 'element-plus/es/components/tree-select/index'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-config-provider.css'
import 'element-plus/theme-chalk/el-scrollbar.css'
import 'element-plus/theme-chalk/el-popper.css'
import 'element-plus/theme-chalk/el-tag.css'
import 'element-plus/theme-chalk/el-option.css'
import 'element-plus/theme-chalk/el-option-group.css'
import 'element-plus/theme-chalk/el-select.css'
import 'element-plus/theme-chalk/el-checkbox.css'
import 'element-plus/theme-chalk/el-text.css'
import 'element-plus/theme-chalk/el-tree.css'
import 'element-plus/theme-chalk/el-tree-select.css'
import type { TreeSelectFieldProps } from './types'
import { elementSizes } from '../../utils/size'
import type { OptionValue } from '../../utils/options'

defineOptions({ name: 'TreeSelectControl', inheritAttrs: false })

const props = defineProps<
  Omit<TreeSelectFieldProps, 'defaultValue'> & {
    id?: string
    invalid?: boolean
    disabled?: boolean
    ariaDescribedby?: string
    modelValue?: OptionValue | OptionValue[] | null
  }
>()

const elementLocale = useElementLocale()
const { themeClass, themeStyle, popperProps } = useElementPopperTheme()

const emit = defineEmits<{ 'update:modelValue': [value: OptionValue | OptionValue[] | null] }>()

const validationState = useElementValidation()
</script>

<template>
  <ElConfigProvider :locale="elementLocale">
    <ElTreeSelect
      v-bind="{ ...$attrs, ...popperProps() }"
      :id="id"
      :aria-invalid="invalid || undefined"
      :class="[themeClass, validationState(invalid)]"
      :style="themeStyle"
      :disabled="disabled"
      :aria-describedby="ariaDescribedby"
      :size="elementSizes[size ?? 'md']"
      :model-value="modelValue ?? (multiple ? [] : undefined)"
      :data="options ?? []"
      :props="{ label: 'label', children: 'children', disabled: 'disabled' }"
      node-key="value"
      :show-checkbox="multiple"
      :max-collapse-tags="maxTagCount ?? 1"
      :placeholder="placeholder"
      :clearable="clearable"
      :filterable="filterable"
      :multiple="multiple"
      :checkStrictly="checkStrictly"
      :collapseTags="collapseTags"
      :defaultExpandAll="defaultExpandAll"
      style="width: 100%"
      @update:model-value="
        emit(
          'update:modelValue',
          ($event ?? (multiple ? [] : null)) as NonNullable<typeof props.modelValue> | null,
        )
      "
    />
  </ElConfigProvider>
</template>
