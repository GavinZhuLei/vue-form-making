import { methods } from '../../controlMethods'
import { defineField, useFieldLocale } from '@form-making/core'
import { focusValueEvents } from '@form-making/renderer/shared'
import { CalendarDays } from 'lucide-vue-next'
import DatePickerControl from './DatePickerControl.vue'
import type { DatePickerFieldProps } from './types'
import { datePickerLocale } from './locale'
import { validateDateValue } from '../../utils/date-value'
import DatePickerPrint from './DatePickerPrint.vue'

export type { DatePickerFieldProps } from './types'

const { t } = useFieldLocale(datePickerLocale)

export const datePickerField = defineField<DatePickerFieldProps>({
  type: 'datePicker',
  title: t('title'),
  icon: { kind: 'component', component: CalendarDays },
  component: DatePickerControl,
  printComponent: DatePickerPrint,

  valueType: (field) =>
    field.props?.type === 'dates'
      ? 'object'
      : field.props?.valueFormat === 'x'
        ? 'number'
        : 'string',

  validateValue: (value, field) => validateDateValue(value, field.props ?? {}, false),

  events: focusValueEvents,
  defaultSchema: {
    name: 'datePicker',
    meta: { label: t('title') },
    props: {
      type: 'date',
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
      type: {
        label: t('props.type'),
        setter: 'enum',
        setterProps: {
          options: [
            { label: t('values.type.0'), value: 'date' },
            { label: t('values.type.1'), value: 'datetime' },
            { label: t('values.type.2'), value: 'year' },
            { label: t('values.type.3'), value: 'month' },
            { label: t('values.type.4'), value: 'dates' },
          ],
        },
      },
      placeholder: { label: t('props.placeholder'), setter: 'text' },
      format: { label: t('props.format'), setter: 'text' },
      valueFormat: { label: t('props.valueFormat'), setter: 'text' },
      clearable: { label: t('props.clearable'), setter: 'boolean' },
      readonly: { label: t('props.readonly'), setter: 'boolean' },
      defaultValue: {
        setter: DatePickerControl,
        setterProps: {
          type: ({ field }) => field.props?.type as DatePickerFieldProps['type'],

          placeholder: ({ field }) =>
            field.props?.placeholder as DatePickerFieldProps['placeholder'],

          format: ({ field }) => field.props?.format as DatePickerFieldProps['format'],

          valueFormat: ({ field }) =>
            field.props?.valueFormat as DatePickerFieldProps['valueFormat'],

          clearable: ({ field }) => field.props?.clearable as DatePickerFieldProps['clearable'],
        },
      },
    },
    validatorsConfig: { required: true, custom: true },
  },
})
