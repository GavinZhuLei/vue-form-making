import { defineField, useFieldLocale } from '@form-making/core'
import { ListChecks } from 'lucide-vue-next'
import CheckboxGroupControl from './CheckboxGroupControl.vue'
import type { CheckboxGroupFieldProps } from './types'
import { checkboxGroupLocale } from './locale'
import { valueEvents, createDefaultOptions, isOptionValueArray } from '@form-making/renderer/shared'

export type { CheckboxGroupFieldProps } from './types'

const { t } = useFieldLocale(checkboxGroupLocale)

export const checkboxGroupField = defineField<CheckboxGroupFieldProps>({
  type: 'checkboxGroup',
  title: t('title'),
  icon: { kind: 'component', component: ListChecks },
  component: CheckboxGroupControl,
  valueType: 'object',

  validateValue: (value) => value === null || isOptionValueArray(value),

  events: valueEvents,
  defaultSchema: {
    name: 'checkboxGroup',
    meta: { label: t('title') },
    props: {
      options: createDefaultOptions((index) => t('option', { index })),
      optionsMode: undefined,
      optionsSource: undefined,
      readonly: false,
      size: undefined,
      defaultValue: [],
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    propsConfig: {
      options: { label: '', section: 'opts', setterProps: { showDescription: false } },
      readonly: { label: t('props.readonly'), setter: 'boolean' },
      size: { visible: false },
    },
    validatorsConfig: { required: true, custom: true },
  },
})

export { default as CheckboxGroupControl } from './CheckboxGroupControl.vue'
