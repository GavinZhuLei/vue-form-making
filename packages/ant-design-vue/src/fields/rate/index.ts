import { defineField, useFieldLocale } from '@form-making/core'
import { Star } from 'lucide-vue-next'
import RateControl from './RateControl.vue'
import type { RateFieldProps } from './types'
import { rateLocale } from './locale'
import { valueEvents } from '@form-making/renderer/shared'

export type { RateFieldProps } from './types'

const { t } = useFieldLocale(rateLocale)

export const rateField = defineField<RateFieldProps>({
  type: 'rate',
  title: t('title'),
  icon: { kind: 'component', component: Star },
  component: RateControl,
  valueType: 'number',

  validateValue: (value) => value === null || (typeof value === 'number' && Number.isFinite(value)),

  events: valueEvents,
  defaultSchema: {
    name: 'rate',
    meta: { label: t('title') },
    props: {
      max: 5,
      allowHalf: false,
      clearable: true,
      tooltips: undefined,
      readonly: false,
      size: undefined,
      defaultValue: 0,
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    propsConfig: {
      max: { label: t('props.max'), setter: 'number' },
      allowHalf: { label: t('props.allowHalf'), setter: 'boolean' },
      clearable: { label: t('props.clearable'), setter: 'boolean' },
      tooltips: { label: t('props.tooltips'), setter: 'json' },
      readonly: { label: t('props.readonly'), setter: 'boolean' },
      size: { visible: false },
    },
    validatorsConfig: { required: true, custom: true, min: true, max: true },
  },
})

export { default as RateControl } from './RateControl.vue'
