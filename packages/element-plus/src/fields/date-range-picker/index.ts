import { methods } from '../../controlMethods'
import { defineField, useFieldLocale } from '@form-making/core'
import { focusValueEvents } from '@form-making/renderer/shared'
import { CalendarRange } from 'lucide-vue-next'
import DateRangePickerControl from './DateRangePickerControl.vue'
import type { DateRangePickerFieldProps } from './types'
import { dateRangePickerLocale } from './locale'
import { validateDateValue } from '../../utils/date-value'
import DateRangePickerPrint from './DateRangePickerPrint.vue'

export type { DateRangePickerFieldProps } from './types'

const { t } = useFieldLocale(dateRangePickerLocale)

export const dateRangePickerField = defineField<DateRangePickerFieldProps>({
  type: 'dateRangePicker',
  title: t('title'),
  icon: { kind: 'component', component: CalendarRange },
  component: DateRangePickerControl,
  printComponent: DateRangePickerPrint,
  valueType: 'object',

  validateValue: (value, field) => validateDateValue(value, field.props ?? {}, true),

  events: focusValueEvents,
  defaultSchema: {
    name: 'dateRangePicker',
    meta: { label: t('title') },
    props: {
      type: 'daterange',
      startPlaceholder: t('startPlaceholder'),
      endPlaceholder: t('endPlaceholder'),
      unlinkPanels: false,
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
            { label: t('values.type.0'), value: 'daterange' },
            { label: t('values.type.1'), value: 'datetimerange' },
            { label: t('values.type.2'), value: 'monthrange' },
          ],
        },
      },
      startPlaceholder: { label: t('props.startPlaceholder'), setter: 'text' },
      endPlaceholder: { label: t('props.endPlaceholder'), setter: 'text' },
      unlinkPanels: { label: t('props.unlinkPanels'), setter: 'boolean' },
      format: { label: t('props.format'), setter: 'text' },
      valueFormat: { label: t('props.valueFormat'), setter: 'text' },
      clearable: { label: t('props.clearable'), setter: 'boolean' },
      readonly: { label: t('props.readonly'), setter: 'boolean' },
      defaultValue: {
        setter: DateRangePickerControl,
        setterProps: {
          type: ({ field }) => field.props?.type as DateRangePickerFieldProps['type'],

          startPlaceholder: ({ field }) =>
            field.props?.startPlaceholder as DateRangePickerFieldProps['startPlaceholder'],

          endPlaceholder: ({ field }) =>
            field.props?.endPlaceholder as DateRangePickerFieldProps['endPlaceholder'],

          unlinkPanels: ({ field }) =>
            field.props?.unlinkPanels as DateRangePickerFieldProps['unlinkPanels'],

          format: ({ field }) => field.props?.format as DateRangePickerFieldProps['format'],

          valueFormat: ({ field }) =>
            field.props?.valueFormat as DateRangePickerFieldProps['valueFormat'],

          clearable: ({ field }) =>
            field.props?.clearable as DateRangePickerFieldProps['clearable'],
        },
      },
    },
    validatorsConfig: { required: true, custom: true },
  },
})
