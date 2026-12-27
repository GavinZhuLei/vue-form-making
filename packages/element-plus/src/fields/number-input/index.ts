import { methods } from '../../controlMethods'
import { defineField, useFieldLocale } from '@form-making/core'
import { focusValueEvents } from '@form-making/renderer/shared'
import { Binary } from 'lucide-vue-next'
import NumberInputControl from './NumberInputControl.vue'
import type { NumberInputFieldProps } from './types'
import { numberInputLocale } from './locale'

export type { NumberInputFieldProps } from './types'

const { t } = useFieldLocale(numberInputLocale)

export const numberInputField = defineField<NumberInputFieldProps>({
  type: 'numberInput',
  title: t('title'),
  icon: { kind: 'component', component: Binary },
  component: NumberInputControl,
  valueType: 'number',
  events: focusValueEvents,
  defaultSchema: {
    name: 'numberInput',
    meta: { label: t('title') },
    props: {
      step: 1,
      stepStrictly: false,
      controls: true,
      controlsPosition: '',
      placeholder: t('placeholder'),
      readonly: false,
      defaultValue: null,
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    methodsConfig: { focus: methods.focus, blur: methods.blur },
    propsConfig: {
      min: { label: t('props.min'), setter: 'number' },
      max: { label: t('props.max'), setter: 'number' },
      step: { label: t('props.step'), setter: 'number', setterProps: { min: 1 } },
      stepStrictly: { label: t('props.stepStrictly'), setter: 'boolean' },
      precision: {
        label: t('props.precision'),
        setter: 'number',
        setterProps: { min: 0, integer: true },
      },
      controls: { label: t('props.controls'), setter: 'boolean' },
      controlsPosition: {
        label: t('props.controlsPosition'),
        setter: 'enum',
        setterProps: {
          options: [
            { label: t('values.controlsPosition.0'), value: '' },
            { label: t('values.controlsPosition.1'), value: 'right' },
          ],
        },
      },
      placeholder: { label: t('props.placeholder'), setter: 'text' },
      readonly: { label: t('props.readonly'), setter: 'boolean' },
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
