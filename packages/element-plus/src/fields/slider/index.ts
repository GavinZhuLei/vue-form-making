import { defineField, useFieldLocale } from '@form-making/core'
import { valueEvents } from '@form-making/renderer/shared'
import { SlidersHorizontal } from 'lucide-vue-next'
import SliderControl from './SliderControl.vue'
import type { SliderFieldProps } from './types'
import { sliderLocale } from './locale'

export type { SliderFieldProps } from './types'

const { t } = useFieldLocale(sliderLocale)

export const sliderField = defineField<SliderFieldProps>({
  type: 'slider',
  title: t('title'),
  icon: { kind: 'component', component: SlidersHorizontal },
  component: SliderControl,
  valueType: 'number',
  events: valueEvents,
  defaultSchema: {
    name: 'slider',
    meta: { label: t('title') },
    props: {
      min: 0,
      max: 100,
      step: 1,
      showInput: false,
      showStops: false,
      showTooltip: true,
      defaultValue: 0,
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    propsConfig: {
      min: { label: t('props.min'), setter: 'number' },
      max: { label: t('props.max'), setter: 'number' },
      step: { label: t('props.step'), setter: 'number', setterProps: { min: 1 } },
      showInput: { label: t('props.showInput'), setter: 'boolean' },
      showStops: { label: t('props.showStops'), setter: 'boolean' },
      showTooltip: { label: t('props.showTooltip'), setter: 'boolean' },
      defaultValue: {
        setterProps: {
          min: ({ field }) => (typeof field.props?.min === 'number' ? field.props.min : undefined),

          max: ({ field }) => (typeof field.props?.max === 'number' ? field.props.max : undefined),

          step: ({ field }) => (typeof field.props?.step === 'number' ? field.props.step : 1),
        },
      },
    },
    validatorsConfig: { required: true, custom: true, min: true, max: true },
  },
})
