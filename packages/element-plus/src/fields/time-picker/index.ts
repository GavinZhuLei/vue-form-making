import { methods } from '../../controlMethods'
import { defineField, useFieldLocale } from '@form-making/core'
import { focusValueEvents } from '@form-making/renderer/shared'
import { Clock } from 'lucide-vue-next'
import TimePickerControl from './TimePickerControl.vue'
import type { TimePickerFieldProps } from './types'
import { timePickerLocale } from './locale'
import { validateDateValue } from '../../utils/date-value'
import TimeValuePrint from './TimeValuePrint.vue'

export type { TimePickerFieldProps } from './types'

const { t } = useFieldLocale(timePickerLocale)

export const timePickerField = defineField<TimePickerFieldProps>({
  type: 'timePicker',
  title: t('title'),
  icon: { kind: 'component', component: Clock },
  component: TimePickerControl,
  printComponent: TimeValuePrint,

  valueType: (field) => (field.props?.valueFormat === 'x' ? 'number' : 'string'),

  validateValue: (value, field) =>
    validateDateValue(value, { ...field.props, type: 'time' }, false),

  events: focusValueEvents,
  defaultSchema: {
    name: 'timePicker',
    meta: { label: t('title') },
    props: {
      placeholder: t('placeholder'),
      clearable: false,
      readonly: false,
      defaultValue: null,
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    methodsConfig: {
      focus: methods.focus,
      blur: methods.blur,
      handleOpen: methods.handleOpen,
      handleClose: methods.handleClose,
    },
    propsConfig: {
      placeholder: { label: t('props.placeholder'), setter: 'text' },
      format: { label: t('props.format'), setter: 'text' },
      valueFormat: { label: t('props.valueFormat'), setter: 'text' },
      clearable: { label: t('props.clearable'), setter: 'boolean' },
      readonly: { label: t('props.readonly'), setter: 'boolean' },
      defaultValue: {
        setter: TimePickerControl,
        setterProps: {
          placeholder: ({ field }) =>
            field.props?.placeholder as TimePickerFieldProps['placeholder'],

          format: ({ field }) => field.props?.format as TimePickerFieldProps['format'],

          valueFormat: ({ field }) =>
            field.props?.valueFormat as TimePickerFieldProps['valueFormat'],

          clearable: ({ field }) => field.props?.clearable as TimePickerFieldProps['clearable'],
        },
      },
    },
    validatorsConfig: { required: true, custom: true },
  },
})
