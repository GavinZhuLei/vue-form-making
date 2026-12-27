import { methods } from '../../controlMethods'
import { defineField, useFieldLocale } from '@form-making/core'
import { valueEvents } from '@form-making/renderer/shared'
import { Star } from 'lucide-vue-next'
import RateControl from './RateControl.vue'
import type { RateFieldProps } from './types'
import { rateLocale } from './locale'

export type { RateFieldProps } from './types'

const { t } = useFieldLocale(rateLocale)

export const rateField = defineField<RateFieldProps>({
  type: 'rate',
  title: t('title'),
  icon: { kind: 'component', component: Star },
  component: RateControl,
  valueType: 'number',
  events: valueEvents,
  defaultSchema: {
    name: 'rate',
    meta: { label: t('title') },
    props: {
      max: 5,
      allowHalf: false,
      clearable: false,
      showScore: false,
      showText: false,
      defaultValue: 0,
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    methodsConfig: {
      setCurrentValue: methods.setCurrentValue,
      resetCurrentValue: methods.resetCurrentValue,
    },
    propsConfig: {
      max: { label: t('props.max'), setter: 'number' },
      allowHalf: { label: t('props.allowHalf'), setter: 'boolean' },
      clearable: { label: t('props.clearable'), setter: 'boolean' },
      showScore: {
        label: t('props.showScore'),
        setter: 'boolean',

        disabled: ({ field }) => field.props?.showText === true,
      },
      showText: {
        label: t('props.showText'),
        setter: 'boolean',

        disabled: ({ field }) => field.props?.showScore === true,
      },
      defaultValue: {
        setterProps: {
          min: 0,

          max: ({ field }) => (typeof field.props?.max === 'number' ? field.props.max : 5),

          step: ({ field }) => (field.props?.allowHalf ? 0.5 : 1),
        },
      },
    },
    validatorsConfig: { required: true, custom: true, min: true, max: true },
  },
})
