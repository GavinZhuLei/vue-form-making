import { defineField, useFieldLocale } from '@form-making/core'
import { Binary } from 'lucide-vue-next'
import NumberInputControl from './NumberInputControl.vue'
import type { NumberInputFieldProps } from './types'
import { numberInputLocale } from './locale'
import { focusValueEvents } from '@form-making/renderer/shared'

export type { NumberInputFieldProps } from './types'

const { t } = useFieldLocale(numberInputLocale)

export const numberInputField = defineField<NumberInputFieldProps>({
  type: 'numberInput',
  title: t('title'),
  icon: { kind: 'component', component: Binary },
  component: NumberInputControl,
  valueType: 'number',

  validateValue: (value) => value === null || (typeof value === 'number' && Number.isFinite(value)),

  events: focusValueEvents,
  defaultSchema: {
    name: 'numberInput',
    meta: { label: t('title') },
    props: {
      placeholder: undefined,
      min: undefined,
      max: undefined,
      step: 1,
      precision: undefined,
      controls: true,
      keyboard: true,
      bordered: true,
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
      placeholder: { label: t('props.placeholder'), setter: 'text' },
      min: { label: t('props.min'), setter: 'number' },
      max: { label: t('props.max'), setter: 'number' },
      step: { label: t('props.step'), setter: 'number' },
      precision: {
        label: t('props.precision'),
        setter: 'number',
        setterProps: { min: 0, integer: true },
      },
      controls: { label: t('props.controls'), setter: 'boolean' },
      keyboard: { label: t('props.keyboard'), setter: 'boolean' },
      bordered: { label: t('props.bordered'), setter: 'boolean' },
      readonly: { label: t('props.readonly'), setter: 'boolean' },
      size: { visible: false },
    },
    validatorsConfig: { required: true, custom: true, min: true, max: true },
  },
})

export { default as NumberInputControl } from './NumberInputControl.vue'
