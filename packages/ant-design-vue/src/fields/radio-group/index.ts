import { defineField, useFieldLocale } from '@form-making/core'
import { CircleDot } from 'lucide-vue-next'
import RadioGroupControl from './RadioGroupControl.vue'
import type { RadioGroupFieldProps } from './types'
import { radioGroupLocale } from './locale'
import {
  valueEvents,
  createDefaultOptions,
  isOptionValue,
  optionValueType,
} from '@form-making/renderer/shared'

export type { RadioGroupFieldProps } from './types'

const { t } = useFieldLocale(radioGroupLocale)

export const radioGroupField = defineField<RadioGroupFieldProps>({
  type: 'radioGroup',
  title: t('title'),
  icon: { kind: 'component', component: CircleDot },
  component: RadioGroupControl,

  valueType: (field) =>
    field.props?.optionsMode === 'dataSource' ? 'object' : optionValueType(field.props?.options),

  validateValue: (value) => value === null || isOptionValue(value),

  events: valueEvents,
  defaultSchema: {
    name: 'radioGroup',
    meta: { label: t('title') },
    props: {
      options: createDefaultOptions((index) => t('option', { index })),
      optionsMode: undefined,
      optionsSource: undefined,
      optionType: 'default',
      buttonStyle: 'outline',
      readonly: false,
      size: undefined,
      defaultValue: null,
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    propsConfig: {
      defaultValue: { setterProps: { allowPrimitives: true } },
      options: { label: '', section: 'opts', setterProps: { showDescription: false } },
      optionType: {
        label: t('props.optionType'),
        setter: 'enum',
        setterProps: { options: ['default', 'button'].map((value) => ({ label: value, value })) },
      },
      buttonStyle: {
        label: t('props.buttonStyle'),
        setter: 'enum',
        setterProps: { options: ['outline', 'solid'].map((value) => ({ label: value, value })) },

        visible: ({ field }) => field.props?.optionType === 'button',
      },
      readonly: { label: t('props.readonly'), setter: 'boolean' },
      size: { visible: false },
    },
    validatorsConfig: { required: true, custom: true },
  },
})

export { default as RadioGroupControl } from './RadioGroupControl.vue'
