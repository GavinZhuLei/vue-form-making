import { defineField, useFieldLocale } from '@form-making/core'
import { valueEvents } from '@form-making/renderer/shared'
import { CheckSquare } from 'lucide-vue-next'
import CheckboxControl from './CheckboxControl.vue'
import type { CheckboxFieldProps } from './types'
import { checkboxLocale } from './locale'
import CheckboxPrint from './CheckboxPrint.vue'

export type { CheckboxFieldProps } from './types'

const { t } = useFieldLocale(checkboxLocale)

export const checkboxField = defineField<CheckboxFieldProps>({
  type: 'checkbox',
  title: t('title'),
  icon: { kind: 'component', component: CheckSquare },
  component: CheckboxControl,
  printComponent: CheckboxPrint,
  valueType: 'boolean',
  events: valueEvents,
  defaultSchema: {
    name: 'checkbox',
    meta: { label: t('title') },
    props: {
      label: t('title'),
      border: false,
      defaultValue: false,
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    propsConfig: {
      label: { label: t('props.label'), setter: 'text' },
      border: { label: t('props.border'), setter: 'boolean' },
    },
    validatorsConfig: { required: true, custom: true },
  },
})
