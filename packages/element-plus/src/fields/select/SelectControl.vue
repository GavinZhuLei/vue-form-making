<script setup lang="ts">
import { useForwardMethods } from '@form-making/renderer/shared'
import { useElementValidation } from '../../utils/useElementValidation'

import { useElementPopperTheme } from '../../utils/useElementTheme'
import { ElConfigProvider } from 'element-plus/es/components/config-provider/index'
import { useElementLocale } from '../../utils/useElementLocale'
import { ElSelect, ElOption } from 'element-plus/es/components/select/index'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-config-provider.css'
import 'element-plus/theme-chalk/el-scrollbar.css'
import 'element-plus/theme-chalk/el-popper.css'
import 'element-plus/theme-chalk/el-tag.css'
import 'element-plus/theme-chalk/el-option.css'
import 'element-plus/theme-chalk/el-option-group.css'
import 'element-plus/theme-chalk/el-select.css'
import type { SelectFieldProps } from './types'
import { elementSizes } from '../../utils/size'
import type { OptionValue } from '../../utils/options'

defineOptions({ name: 'SelectControl', inheritAttrs: false })

const props = defineProps<
  Omit<SelectFieldProps, 'defaultValue'> & {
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

const controlRef = useForwardMethods({ include: ['focus', 'blur'] })
</script>

<template>
  <ElConfigProvider :locale="elementLocale">
    <ElSelect
      v-bind="{ ...$attrs, ...popperProps() }"
      :id="id"
      :ref="controlRef"
      :aria-invalid="invalid || undefined"
      :class="[themeClass, validationState(invalid)]"
      :style="themeStyle"
      :disabled="disabled"
      :aria-describedby="ariaDescribedby"
      :size="elementSizes[size ?? 'md']"
      :model-value="modelValue ?? (multiple ? [] : undefined)"
      :multiple-limit="maxCount ?? 0"
      :max-collapse-tags="maxTagCount ?? 1"
      :placeholder="placeholder"
      :clearable="clearable"
      :filterable="filterable"
      :multiple="multiple"
      :collapseTags="collapseTags"
      style="width: 100%"
      @update:model-value="
        emit(
          'update:modelValue',
          ($event ?? (multiple ? [] : null)) as NonNullable<typeof props.modelValue> | null,
        )
      "
    >
      <ElOption
        v-for="option in options ?? []"
        :key="option.value"
        :label="option.label"
        :value="option.value"
        :disabled="option.disabled"
      />
    </ElSelect>
  </ElConfigProvider>
</template>
