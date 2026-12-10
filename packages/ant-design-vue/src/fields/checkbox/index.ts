import { defineField, useFieldLocale } from '@form-making/core'
import { CheckSquare } from 'lucide-vue-next'
import CheckboxControl from './CheckboxControl.vue'
import type { CheckboxFieldProps } from './types'
import { checkboxLocale } from './locale'
import CheckboxPrint from './CheckboxPrint.vue'
import { valueEvents } from '@form-making/renderer/shared'

export type { CheckboxFieldProps } from './types'

const { t } = useFieldLocale(checkboxLocale)

export const checkboxField = defineField<CheckboxFieldProps>({
  type: 'checkbox',
  title: t('title'),
  icon: { kind: 'component', component: CheckSquare },
  component: CheckboxControl,
  printComponent: CheckboxPrint,
  valueType: 'boolean',

  validateValue: (value) => value === null || typeof value === 'boolean',

  events: valueEvents,
  defaultSchema: {
    name: 'checkbox',
    meta: { label: t('title') },
    props: {
      label: t('title'),
      indeterminate: false,
      readonly: false,
      size: undefined,
      defaultValue: false,
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    propsConfig: {
      label: { label: t('props.label'), setter: 'text' },
      indeterminate: { label: t('props.indeterminate'), setter: 'boolean' },
      readonly: { label: t('props.readonly'), setter: 'boolean' },
      size: { visible: false },
    },
    validatorsConfig: { required: true, custom: true },
  },
})

export { default as CheckboxControl } from './CheckboxControl.vue'
