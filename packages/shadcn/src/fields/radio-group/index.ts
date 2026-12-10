import { CircleDot } from 'lucide-vue-next'
import { defineField, useFieldLocale } from '@form-making/core'
import RadioGroupControl from './RadioGroupControl.vue'
import type { RadioGroupOption, RadioGroupVariant } from '@form-making/ui'
import {
  createDefaultOptions,
  optionValueType,
  isOptionValue,
  valueEvents,
} from '@form-making/renderer/shared'
import { radioGroupLocale } from './locale'

export type RadioGroupFieldOption = RadioGroupOption<string | number>

export interface RadioGroupFieldProps {
  options?: RadioGroupFieldOption[]
  variant?: RadioGroupVariant
  orientation?: 'vertical' | 'horizontal'
  size?: 'xs' | 'sm' | 'md' | 'lg'
  defaultValue?: string | number | null
}

const { t } = useFieldLocale(radioGroupLocale)

/**
 * 单选组字段.
 *
 * - options 归入内置 `opts` 区，orientation 使用 designer 的通用布局设置。
 * - variant 使用通用枚举 setter 的默认选择模式；renderer 不依赖 designer 实现。
 * - options 默认带 description (OptionsSetter 的 showDescription 默认 true),
 *   与 select (showDescription: false) 区别开.
 * - defaultValue 是标量, 由 typeof 推断为 String / Number setter.
 */
export const radioGroupField = defineField<RadioGroupFieldProps>({
  type: 'radioGroup',

  validateValue: (value) => value === null || isOptionValue(value),

  valueType: (field) => optionValueType(field.props?.options),

  title: t('title'),
  icon: { kind: 'component', component: CircleDot },
  component: RadioGroupControl,
  events: valueEvents,
  defaultSchema: {
    name: 'radioGroup',
    meta: {
      label: t('title'),
    },
    props: {
      variant: 'default',
      options: createDefaultOptions((index) => t('option', { index })),
      orientation: 'vertical',
      defaultValue: '',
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
    propsConfig: {
      defaultValue: { setterProps: { allowPrimitives: true } },
      variant: {
        label: t('props.variant'),
        setter: 'enum',
        setterProps: {
          defaultValue: 'default',
          options: [
            { label: t('variant.default'), value: 'default' },
            { label: t('variant.button'), value: 'button' },
            { label: t('variant.segmented'), value: 'segmented' },
          ],
        },
      },
      options: { section: 'opts', label: '' },
    },
  },
})

export { default as RadioGroupControl } from './RadioGroupControl.vue'
