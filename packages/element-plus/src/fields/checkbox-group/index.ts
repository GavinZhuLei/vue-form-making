import { defineField, useFieldLocale } from '@form-making/core'
import { valueEvents, isOptionValueArray } from '@form-making/renderer/shared'
import { createDefaultOptions } from '@form-making/renderer/shared'
import { ListChecks } from 'lucide-vue-next'
import CheckboxGroupControl from './CheckboxGroupControl.vue'
import type { CheckboxGroupFieldProps } from './types'
import { checkboxGroupLocale } from './locale'

export type { CheckboxGroupFieldProps } from './types'

const { t } = useFieldLocale(checkboxGroupLocale)

export const checkboxGroupField = defineField<CheckboxGroupFieldProps>({
  type: 'checkboxGroup',
  title: t('title'),
  icon: { kind: 'component', component: ListChecks },
  component: CheckboxGroupControl,
  valueType: 'object',

  validateValue: (value) => isOptionValueArray(value),

  events: valueEvents,
  defaultSchema: {
    name: 'checkboxGroup',
    meta: { label: t('title') },
    props: {
      options: createDefaultOptions((index) => t('option', { index })),
      button: false,
      border: false,
      defaultValue: [],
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
      min: { label: t('props.min'), setter: 'number' },
      max: { label: t('props.max'), setter: 'number' },
    },
    validatorsConfig: { required: true, custom: true },
  },
})
