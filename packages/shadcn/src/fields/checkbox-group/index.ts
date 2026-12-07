import { ListChecks } from 'lucide-vue-next'
import { defineField, useFieldLocale } from '@form-making/core'
import { isOptionValueArray, createDefaultOptions, valueEvents } from '@form-making/renderer/shared'
import CheckboxGroupControl from './CheckboxGroupControl.vue'
import type { CheckboxGroupOption } from '@form-making/ui'
import { checkboxGroupLocale } from './locale'

export type CheckboxGroupFieldOption = CheckboxGroupOption<string | number>

export interface CheckboxGroupFieldProps {
  options?: CheckboxGroupFieldOption[]
  orientation?: 'vertical' | 'horizontal'
  size?: 'xs' | 'sm' | 'md' | 'lg'
  /** 多选默认值，使用通用 JSON 编辑器配置数组。 */
  defaultValue?: Array<string | number>
}

const { t } = useFieldLocale(checkboxGroupLocale)

/**
 * 多选组字段.
 *
 * - options / orientation 由 designer 的内置注册表归入 `opts` 区并提供 setter；
 *   renderer 不依赖 designer.
 * - options 默认带 description (OptionsSetter 的 showDescription 默认 true).
 * - defaultValue 使用通用 JSON 编辑器；缺省即空选 []。
 */
export const checkboxGroupField = defineField<CheckboxGroupFieldProps>({
  type: 'checkboxGroup',
  valueType: 'object',
  validateValue: isOptionValueArray,
  title: t('title'),
  icon: { kind: 'component', component: ListChecks },
  component: CheckboxGroupControl,
  events: valueEvents,
  defaultSchema: {
    name: 'checkboxGroup',
    meta: {
      label: t('title'),
    },
    props: {
      options: createDefaultOptions((index) => t('option', { index })),
      orientation: 'vertical',
      defaultValue: undefined,
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    validatorsConfig: {
      required: true,
      custom: true,
    },
  },
})

export { default as CheckboxGroupControl } from './CheckboxGroupControl.vue'
