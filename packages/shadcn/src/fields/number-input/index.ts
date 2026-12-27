import { methods } from '../../controlMethods'
import { Binary } from 'lucide-vue-next'
import { defineField, useFieldLocale } from '@form-making/core'
import NumberInputControl from './NumberInputControl.vue'
import { numberInputLocale } from './locale'
import { focusValueEvents } from '@form-making/renderer/shared'

export interface NumberInputFieldProps {
  placeholder?: string
  min?: number | null
  max?: number | null
  step?: number
  integer?: boolean
  controls?: boolean
  clearable?: boolean
  readonly?: boolean
  autofocus?: boolean
  size?: 'xs' | 'sm' | 'md' | 'lg'
  /** 输入框左侧前缀文字。 */
  inlineStart?: string
  /** 输入框右侧后缀文字，例如单位。 */
  inlineEnd?: string
  defaultValue?: number | null
}

const { t } = useFieldLocale(numberInputLocale)

/**
 * 数字输入字段。
 *
 * 最小值、最大值和默认值用 null 表达“未设置”，让设计器仍能为这些空值渲染
 * NumberSetter；控件层会在传给 UI NumberInput 前将 null 归一化为 undefined。
 */
export const numberInputField = defineField<NumberInputFieldProps>({
  type: 'numberInput',
  valueType: 'number',
  title: t('title'),
  icon: { kind: 'component', component: Binary },
  component: NumberInputControl,
  events: focusValueEvents,
  defaultSchema: {
    name: 'numberInput',
    meta: {
      label: t('title'),
    },
    props: {
      placeholder: t('placeholder'),
      min: null,
      max: null,
      integer: false,
      step: 1,
      controls: false,
      clearable: false,
      readonly: false,
      inlineStart: '',
      inlineEnd: '',
      defaultValue: null,
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    methodsConfig: { focus: methods.focus, blur: methods.blur },
    propsConfig: {
      placeholder: { label: t('props.placeholder') },
      min: { label: t('props.min'), setter: 'number' },
      max: { label: t('props.max'), setter: 'number' },
      integer: { label: t('props.integer') },
      step: {
        label: t('props.step'),
        setter: 'number',
        setterProps: {
          integer: ({ field }) => field.props?.integer === true,

          min: ({ field }) => (field.props?.integer === true ? 1 : undefined),
        },
      },
      controls: { label: t('props.controls') },
      clearable: { label: t('props.clearable') },
      readonly: { label: t('props.readonly') },
      inlineStart: { label: t('props.inlineStart') },
      inlineEnd: { label: t('props.inlineEnd') },
      defaultValue: { setter: 'number' },
    },
    validatorsConfig: {
      required: true,
      min: true,
      max: true,
      custom: true,
    },
  },
})

export { default as NumberInputControl } from './NumberInputControl.vue'
