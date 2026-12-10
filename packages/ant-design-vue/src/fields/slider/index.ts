import { defineField, useFieldLocale } from '@form-making/core'
import { SlidersHorizontal } from 'lucide-vue-next'
import SliderControl from './SliderControl.vue'
import type { SliderFieldProps } from './types'
import { sliderLocale } from './locale'
import { valueEvents } from '@form-making/renderer/shared'

export type { SliderFieldProps } from './types'

const { t } = useFieldLocale(sliderLocale)

export const sliderField = defineField<SliderFieldProps>({
  type: 'slider',
  title: t('title'),
  icon: { kind: 'component', component: SlidersHorizontal },
  component: SliderControl,
  valueType: 'number',

  validateValue: (value) => value === null || (typeof value === 'number' && Number.isFinite(value)),

  events: valueEvents,
  defaultSchema: {
    name: 'slider',
    meta: { label: t('title') },
    props: {
      min: 0,
      max: 100,
      step: 1,
      reverse: false,
      dots: false,
      tooltipOpen: undefined,
      tooltipPlacement: undefined,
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
      min: { label: t('props.min'), setter: 'number' },
      max: { label: t('props.max'), setter: 'number' },
      step: { label: t('props.step'), setter: 'number' },
      reverse: { label: t('props.reverse'), setter: 'boolean' },
      dots: { label: t('props.dots'), setter: 'boolean' },
      tooltipOpen: { label: t('props.tooltipOpen'), setter: 'boolean' },
      tooltipPlacement: {
        label: t('props.tooltipPlacement'),
        setter: 'enum',
        setterProps: {
          options: ['top', 'bottom', 'left', 'right'].map((value) => ({ label: value, value })),
        },
      },
      readonly: { label: t('props.readonly'), setter: 'boolean' },
      size: { visible: false },
    },
    validatorsConfig: { required: true, custom: true, min: true, max: true },
  },
})

export { default as SliderControl } from './SliderControl.vue'
