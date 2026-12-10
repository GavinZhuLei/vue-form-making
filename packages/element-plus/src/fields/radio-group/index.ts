import { defineField, useFieldLocale } from '@form-making/core'
import { valueEvents, isOptionValue, optionValueType } from '@form-making/renderer/shared'
import { createDefaultOptions } from '@form-making/renderer/shared'
import { CircleDot } from 'lucide-vue-next'
import RadioGroupControl from './RadioGroupControl.vue'
import type { RadioGroupFieldProps } from './types'
import { radioGroupLocale } from './locale'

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
      button: false,
      border: false,
      defaultValue: '',
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    propsConfig: {
      options: { label: '', section: 'opts', setterProps: { showDescription: false } },
      button: { label: t('props.button'), setter: 'boolean' },
      border: {
        label: t('props.border'),
        setter: 'boolean',

        visible: ({ field }) => field.props?.button !== true,
      },
      defaultValue: { setterProps: { allowPrimitives: true } },
    },
    validatorsConfig: { required: true, custom: true },
  },
})
